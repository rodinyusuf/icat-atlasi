import {
  checkRateLimit,
  cleanText,
  handleOptions,
  parseBody,
  sendError,
  sendJson,
} from './_utils/http.js';
import { callGemini, isGeminiConfigured } from './_utils/gemini.js';

export default async function handler(req, res) {
  if (handleOptions(req, res, 'POST, OPTIONS')) return;
  if (req.method !== 'POST') {
    return sendError(res, 405, 'Sadece POST istekleri desteklenir.', 'METHOD_NOT_ALLOWED');
  }

  const rate = checkRateLimit(req, 'chat', 25, 60_000);
  if (!rate.allowed) {
    return sendError(res, 429, 'Çok fazla sohbet isteği gönderdiniz. Lütfen biraz bekleyin.', 'RATE_LIMITED');
  }

  if (!isGeminiConfigured()) {
    return sendError(
      res,
      503,
      'Yapay zekâ sohbeti için GEMINI_API_KEY ortam değişkeni tanımlı değil. .env.local dosyasına veya Vercel ortam değişkenlerine GEMINI_API_KEY ekleyin.',
      'MISSING_API_KEY'
    );
  }

  const body = parseBody(req);
  const inventionName = cleanText(body.inventionName || '', 120);
  const inventionContext = cleanText(body.inventionContext || '', 1500);
  const question = cleanText(body.question || '', 600);
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!inventionName || !question) {
    return sendError(res, 400, 'İcat adı ve soru metni zorunludur.', 'INVALID_INPUT');
  }

  const formattedHistory = history
    .map((m) => {
      const role = m.role === 'user' ? 'Öğrenci' : 'İcat Atlası Öğretmeni';
      const content = cleanText(m.content || '', 600);
      return content ? `${role}: ${content}` : '';
    })
    .filter(Boolean)
    .join('\n');

  try {
    const answer = await callGemini({
      systemInstruction: `Sen "İcat Atlası – Zamanda Keşif" uygulamasının Türkçe eğitim rehberisin.
Şu an sadece "${inventionName}" icadı hakkında öğrencilerin sorularını yanıtlıyorsun.
Kurallar:
- Anlaşılır, merak uyandırıcı, sade ve öğrenci seviyesine uygun Türkçe kullan.
- Tarihsel gerçekler ile varsayım/tahminleri (örneğin "olmasaydı ne olurdu?" gibi sorular) açıkça birbirinden ayır.
- Kesin bilinmeyen tarihleri veya mucitleri kesinmiş gibi söyleme; "tarihsel kaynaklarda kesin değildir" veya "tartışmalıdır" de.
- Gerekirse keşif ve icat arasındaki farka kısaca değin.
- Başka bir icatla karıştırma. Gereksiz uzatma, düzenli ve okunabilir paragraflar kullan (en fazla 2-4 kısa paragraf veya kısa maddeler).`,
      prompt: `İcat bilgisi özeti:
${inventionContext || inventionName}

${formattedHistory ? `Önceki sohbet:\n${formattedHistory}\n` : ''}
Öğrencinin sorusu:
${question}`,
      temperature: 0.45,
      maxOutputTokens: 900,
    });

    return sendJson(res, 200, {
      ok: true,
      answer,
      model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
    });
  } catch (err) {
    return sendError(
      res,
      err.status || 502,
      err.message || 'Yapay zekâ yanıtı alınırken hata oluştu.',
      err.code || 'CHAT_ERROR'
    );
  }
}
