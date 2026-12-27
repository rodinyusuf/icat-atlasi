export function isGeminiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10);
}

export function getGeminiModel() {
  return (process.env.GEMINI_MODEL || 'gemini-3.8-flash').trim();
}

export async function callGemini({
  prompt,
  systemInstruction = '',
  temperature = 0.4,
  maxOutputTokens = 1600,
  responseMimeType = null,
}) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error(
      'GEMINI_API_KEY ortam değişkeni tanımlı değil. Yapay zekâ özellikleri için Vercel veya .env.local dosyasına GEMINI_API_KEY ekleyin.'
    );
    err.code = 'MISSING_API_KEY';
    err.status = 503;
    throw err;
  }

  const model = getGeminiModel();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature,
      maxOutputTokens,
    },
  };

  if (systemInstruction) {
    payload.systemInstruction = {
      parts: [{ text: systemInstruction }],
    };
  }

  if (responseMimeType) {
    payload.generationConfig.responseMimeType = responseMimeType;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let details = '';
    try {
      const errBody = await response.json();
      details = errBody?.error?.message || '';
    } catch {
      details = await response.text().catch(() => '');
    }
    const err = new Error(`Gemini API hatası (${response.status}): ${details || 'Bilinmeyen hata'}`);
    err.code = 'GEMINI_API_ERROR';
    err.status = response.status === 429 ? 429 : 502;
    throw err;
  }

  const data = await response.json();
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join('')
      .trim() || '';

  if (!text) {
    const err = new Error('Gemini API boş yanıt döndürdü.');
    err.code = 'GEMINI_EMPTY_RESPONSE';
    err.status = 502;
    throw err;
  }

  return text;
}

export function extractJson(rawText) {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Yapay zekâ yanıtı geçerli JSON biçiminde değil.');
  }
}
