import {
  checkRateLimit,
  handleOptions,
  parseBody,
  sendError,
  sendJson,
} from './_utils/http.js';
import { getGoogleCloudAccessToken, isServiceAccountConfigured } from './_utils/googleAuth.js';

export default async function handler(req, res) {
  if (handleOptions(req, res, 'POST, OPTIONS')) return;
  if (req.method !== 'POST') {
    return sendError(res, 405, 'Sadece POST istekleri desteklenir.', 'METHOD_NOT_ALLOWED');
  }

  const rate = checkRateLimit(req, 'tts', 20, 60_000);
  if (!rate.allowed) {
    return sendError(res, 429, 'Çok fazla seslendirme isteği gönderdiniz. Lütfen bekleyin.', 'RATE_LIMITED');
  }

  const body = parseBody(req);
  const rawText = typeof body.text === 'string' ? body.text.replace(/\s+/g, ' ').trim() : '';
  const speakingRate = Math.min(2.0, Math.max(0.5, Number(body.speakingRate) || 1.0));

  if (!rawText) {
    return sendError(res, 400, 'Seslendirilecek metin boş olamaz.', 'EMPTY_TEXT');
  }

  // Google Cloud TTS limit per request is 5000 bytes; keep UTF-8 Turkish text safe
  const text = rawText.slice(0, 3600);
  const apiKey = process.env.GOOGLE_TTS_API_KEY?.trim();
  const hasServiceAccount = isServiceAccountConfigured();

  if (!apiKey && !hasServiceAccount) {
    return sendError(
      res,
      503,
      'Google Cloud Text-to-Speech API anahtarı (GOOGLE_TTS_API_KEY) veya servis hesabı (GOOGLE_TTS_SERVICE_ACCOUNT_JSON) tanımlı değil. Tarayıcı seslendirmesi (SpeechSynthesis) alternatif olarak kullanılabilir.',
      'MISSING_TTS_KEY'
    );
  }

  try {
    let endpoint = 'https://texttospeech.googleapis.com/v1/text:synthesize';
    const headers = { 'Content-Type': 'application/json' };

    if (hasServiceAccount) {
      const token = await getGoogleCloudAccessToken();
      headers.Authorization = `Bearer ${token}`;
    } else {
      endpoint = `${endpoint}?key=${encodeURIComponent(apiKey)}`;
    }

    const ttsResponse = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        input: { text },
        voice: {
          languageCode: 'tr-TR',
          name: 'tr-TR-Wavenet-E',
          ssmlGender: 'FEMALE',
        },
        audioConfig: {
          audioEncoding: 'MP3',
          speakingRate,
          pitch: 0,
        },
      }),
    });

    if (!ttsResponse.ok) {
      let msg = '';
      try {
        const errJson = await ttsResponse.json();
        msg = errJson?.error?.message || '';
      } catch {
        msg = await ttsResponse.text().catch(() => '');
      }
      return sendError(
        res,
        502,
        `Google Cloud TTS servisi hata döndürdü (${ttsResponse.status}): ${msg || 'Yapılandırmayı kontrol edin.'}`,
        'TTS_API_ERROR'
      );
    }

    const data = await ttsResponse.json();
    if (!data?.audioContent) {
      return sendError(res, 502, 'Google Cloud TTS ses verisi döndürmedi.', 'TTS_EMPTY');
    }

    return sendJson(res, 200, {
      ok: true,
      provider: 'google-cloud-tts',
      authMode: hasServiceAccount ? 'service-account' : 'api-key',
      voice: 'tr-TR-Wavenet-E',
      audioContent: data.audioContent,
      mimeType: 'audio/mpeg',
    });
  } catch (err) {
    return sendError(
      res,
      502,
      err.message || 'Seslendirme sırasında bir hata oluştu.',
      'TTS_ERROR'
    );
  }
}
