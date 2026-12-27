import {
  checkRateLimit,
  cleanText,
  handleOptions,
  parseBody,
  sendError,
  sendJson,
} from './_utils/http.js';
import { callGemini, extractJson, isGeminiConfigured } from './_utils/gemini.js';

export function getEraStyleKey(yearSort) {
  const year = Number(yearSort);
  if (!Number.isFinite(year)) return '1800-1950';
  if (year < -3000) return 'tarih-oncesi';
  if (year < 500) return 'antik-cag';
  if (year < 1450) return 'orta-cag';
  if (year < 1800) return '1450-1800';
  if (year < 1950) return '1800-1950';
  if (year < 2000) return '1950-2000';
  return '2000-sonrasi';
}

export default async function handler(req, res) {
  if (handleOptions(req, res, 'POST, OPTIONS')) return;
  if (req.method !== 'POST') {
    return sendError(res, 405, 'Sadece POST istekleri desteklenir.', 'METHOD_NOT_ALLOWED');
  }

  const rate = checkRateLimit(req, 'newspaper', 15, 60_000);
  if (!rate.allowed) {
    return sendError(
      res,
      429,
      'Çok fazla gazete oluşturma isteği gönderdiniz. Lütfen bir dakika bekleyin.',
      'RATE_LIMITED'
    );
  }

  if (!isGeminiConfigured()) {
    return sendError(
      res,
      503,
      'Tarihî gazete oluşturmak için GEMINI_API_KEY ortam değişkeni tanımlı değil. .env.local dosyasına veya Vercel ortam değişkenlerine GEMINI_API_KEY ekleyin.',
      'MISSING_API_KEY'
    );
  }

  const body = parseBody(req);
  const name = cleanText(body.name || '', 120);
  const date = cleanText(body.date || '', 120);
  const inventor = cleanText(body.inventor || '', 160);
  const origin = cleanText(body.origin || '', 160);
  const summary = cleanText(body.summary || '', 1200);
  const yearSort = Number.isFinite(Number(body.yearSort)) ? Number(body.yearSort) : 1900;
  const eraKey = body.eraKey || getEraStyleKey(yearSort);

  if (!name) {
    return sendError(res, 400, 'İcat adı zorunludur.', 'INVALID_INPUT');
  }

  const preNewspaperEra = ['tarih-oncesi', 'antik-cag', 'orta-cag'].includes(eraKey);

  try {
    const aiRaw = await callGemini({
      systemInstruction: `Sen "İcat Atlası – Zamanda Keşif" için dönemin ruhunu yansıtan temsili tarihî gazeteler hazırlayan bir editörsün.
Kurallar:
- Haberi, icat henüz yeni ortaya çıkmış gibi o dönemin bakış açısıyla Türkçe yaz.
- GERÇEK OLMAYAN röportajlar veya tarihsel kişilere ait UYDURMA tırnak içi sözler yazma!
- Tarihsel gerçeklere sadık kal; kesin olmayan bilgilerde ihtiyatlı dil kullan.
- Öğrencilerin keyifle okuyacağı, akıcı ve canlı bir haber dili kullan.
- Sadece geçerli JSON döndür.`,
      prompt: `İcat: ${name}
İcat tarihi: ${date}
Mucit / Uygarlık: ${inventor}
Ortaya çıktığı yer: ${origin}
Özet bilgi: ${summary}
Tasarım dönemi: ${eraKey}

JSON formatı:
{
  "newspaperName": "Döneme uygun özgün ve temsili gazete/kayıt adı",
  "editionLine": "Örn: Sayı 1 • Özel Baskı • ${origin || 'Tarihî Kayıt'}",
  "dateLine": "İcadın ortaya çıktığı dönemi yansıtan tarih başlığı",
  "headline": "Büyük ve çarpıcı gazete manşeti",
  "subheadline": "Manşeti açıklayan 1-2 cümlelik alt başlık",
  "mainArticle": "Ana haber metni (3-4 akıcı paragraf, paragraflar arasında \\n\\n kullan)",
  "originStory": "İcadın ortaya çıkış hikâyesi (2 kısa paragraf)",
  "importance": "İnsanlık için önemi (1-2 kısa paragraf)",
  "futureImpact": "O dönemin gözünden geleceğe yönelik olası etkileri (1-2 kısa paragraf)",
  "editorialNote": "Tarihsel doğruluk hakkında kısa not (gerçek söz/röportaj içermediği bilgisi dahil)"
}`,
      temperature: 0.65,
      maxOutputTokens: 1800,
      responseMimeType: 'application/json',
    });

    const parsed = extractJson(aiRaw);

    return sendJson(res, 200, {
      ok: true,
      newspaper: {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
        inventionName: name,
        eraKey,
        preNewspaperEra,
        newspaperName: cleanText(parsed.newspaperName || 'Zamanda Keşif Gazetesi', 90),
        editionLine: cleanText(parsed.editionLine || 'Özel Tarihî Sayı', 120),
        dateLine: cleanText(parsed.dateLine || date, 90),
        headline: cleanText(parsed.headline || `${name} İnsanlık Tarihinde Yeni Bir Sayfa Açıyor`, 180),
        subheadline: cleanText(parsed.subheadline || '', 280),
        mainArticle: String(parsed.mainArticle || '').trim().slice(0, 4500),
        originStory: String(parsed.originStory || '').trim().slice(0, 2000),
        importance: String(parsed.importance || '').trim().slice(0, 1500),
        futureImpact: String(parsed.futureImpact || '').trim().slice(0, 1500),
        editorialNote: cleanText(
          parsed.editorialNote ||
            'Bu haberde tarihsel kişilere ait gerçek dışı röportaj veya uydurma alıntı kullanılmamıştır.',
          300
        ),
        disclaimer: 'Yapay zekâ tarafından oluşturulmuş temsili tarihî gazetedir.',
        recreationNotice: preNewspaperEra
          ? 'Bu icat, modern gazetelerin henüz icat edilmediği bir döneme aittir. Bu tasarım eğitici amaçlı hayalî bir tarihî canlandırmadır.'
          : null,
      },
    });
  } catch (err) {
    return sendError(
      res,
      err.status || 502,
      err.message || 'Tarihî gazete oluşturulurken hata oluştu.',
      err.code || 'NEWSPAPER_ERROR'
    );
  }
}
