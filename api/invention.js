import {
  checkRateLimit,
  cleanText,
  getCache,
  handleOptions,
  normalizeTurkish,
  sendError,
  sendJson,
  setCache,
  slugifyTr,
} from './_utils/http.js';
import { callGemini, extractJson, isGeminiConfigured } from './_utils/gemini.js';
import {
  fetchWikipediaExtract,
  findLicensedCommonsImage,
  searchWikipediaOpenSearch,
} from './_utils/wikimedia.js';

function inferEra(text = '') {
  const lower = text.toLowerCase();
  if (/m\.?\s*ö\.?\s*(?:[3-9]\d{3}|\d{5})|tarih öncesi|paleolitik|neolitik/.test(lower)) {
    return 'tarih-oncesi';
  }
  if (/m\.?\s*ö\.?|antik|mezopotamya|sümer|mısır|yunan|roma/.test(lower)) {
    return 'ilk-cag';
  }
  if (/\b(?:5\d{2}|[6-9]\d{2}|1[0-3]\d{2}|14[0-4]\d)\b|orta çağ/.test(lower)) {
    return 'orta-cag';
  }
  if (/\b(?:14[5-9]\d|15\d{2}|16\d{2}|17[0-4]\d)\b|rönesans|yeni çağ/.test(lower)) {
    return 'yeni-cag';
  }
  if (/\b(?:17[5-9]\d|18\d{2})\b|sanayi devrimi/.test(lower)) {
    return 'sanayi-devrimi';
  }
  if (/\b20\d{2}\b|21\. yüzyıl/.test(lower)) {
    return '21-yuzyil';
  }
  return '20-yuzyil';
}

function splitParagraphs(text = '', limit = 3) {
  return text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 40)
    .slice(0, limit);
}

export default async function handler(req, res) {
  if (handleOptions(req, res, 'GET, OPTIONS')) return;
  if (req.method !== 'GET') {
    return sendError(res, 405, 'Sadece GET istekleri desteklenir.', 'METHOD_NOT_ALLOWED');
  }

  const rate = checkRateLimit(req, 'invention', 30, 60_000);
  if (!rate.allowed) {
    return sendError(res, 429, 'Çok fazla istek gönderildi. Lütfen kısa süre bekleyin.', 'RATE_LIMITED');
  }

  const title = cleanText(req.query?.title || req.query?.slug || '', 120);
  const enHint = cleanText(req.query?.en || '', 120);
  const imageOnly = req.query?.imageOnly === '1';

  if (!title) {
    return sendError(res, 400, 'İcat adı veya slug parametresi gerekli.', 'MISSING_QUERY');
  }

  const cacheKey = `invention:${imageOnly ? 'img' : 'full'}:${normalizeTurkish(title)}`;
  const cached = getCache(cacheKey);
  if (cached) {
    return sendJson(res, 200, cached, 3600);
  }

  try {
    // Fast path: only fetch licensed Wikimedia Commons image for featured cards
    if (imageOnly) {
      const image = await findLicensedCommonsImage(enHint || title, [title]);
      const payload = { ok: true, image };
      setCache(cacheKey, payload, 6 * 60 * 60_000);
      return sendJson(res, 200, payload, 3600);
    }

    // 1. Fetch Wikipedia (TR first, EN fallback)
    const searchQuery = title.replace(/-/g, ' ');
    let wiki = await fetchWikipediaExtract(searchQuery, 'tr');

    if (!wiki) {
      const trHits = await searchWikipediaOpenSearch(searchQuery, 'tr', 3);
      if (trHits.length > 0) {
        wiki = await fetchWikipediaExtract(trHits[0].title, 'tr');
      }
    }

    let enWiki = null;
    if (!wiki || (wiki.extract || '').length < 400) {
      enWiki = await fetchWikipediaExtract(enHint || searchQuery, 'en');
      if (!enWiki) {
        const enHits = await searchWikipediaOpenSearch(enHint || searchQuery, 'en', 3);
        if (enHits.length > 0) {
          enWiki = await fetchWikipediaExtract(enHits[0].title, 'en');
        }
      }
    }

    const image = await findLicensedCommonsImage(enHint || enWiki?.title || wiki?.title || searchQuery, [
      wiki?.title || searchQuery,
    ]);

    if (!wiki && !enWiki && !isGeminiConfigured()) {
      return sendError(
        res,
        404,
        `"${searchQuery}" için Wikipedia kaynağı bulunamadı ve GEMINI_API_KEY yapılandırılmadığı için ek içerik oluşturulamadı.`,
        'NOT_FOUND',
        { image, aiConfigured: false }
      );
    }

    const sources = [];
    if (wiki?.url) {
      sources.push({ label: `Türkçe Vikipedi: ${wiki.title}`, url: wiki.url });
    }
    if (enWiki?.url) {
      sources.push({ label: `İngilizce Wikipedia: ${enWiki.title}`, url: enWiki.url });
    }
    if (image?.sourceUrl) {
      sources.push({ label: `Wikimedia Commons (${image.license})`, url: image.sourceUrl });
    }

    // 2. If Gemini is configured, structure the Wikipedia facts into a rich Turkish educational profile
    if (isGeminiConfigured()) {
      try {
        const contextText = [
          wiki?.extract ? `[Türkçe Wikipedia - ${wiki.title}]\n${wiki.extract.slice(0, 3200)}` : '',
          enWiki?.extract ? `[İngilizce Wikipedia - ${enWiki.title}]\n${enWiki.extract.slice(0, 2600)}` : '',
        ]
          .filter(Boolean)
          .join('\n\n');

        const aiRaw = await callGemini({
          systemInstruction:
            'Sen İcat Atlası için tarihsel doğruluğa önem veren bir bilim tarihi eğitim uzmanısın. Asla hayalî mucit, tarih veya olay uydurma. Kesin bilinmeyen bilgileri "Kesin olarak bilinmemektedir" şeklinde belirt. Birden fazla kişinin katkısı varsa açıkla. Doğadaki bir gerçeği keşfetmek (keşif) ile yeni bir araç/yöntem tasarlamak (icat) arasındaki farkı net açıkla. Yalnızca geçerli JSON döndür.',
          prompt: `Konu: "${wiki?.title || searchQuery}"
Aşağıdaki Wikipedia kaynaklarına dayanarak Türkçe, öğrenci dostu ve tarihsel açıdan doğru bir icat profili hazırla.
Eğer bu konu gerçekte bir icat/keşif değilse veya tarihte yoksa "exists": false döndür.

Kaynak metin:
${contextText || '(Wikipedia metni kısa veya eksik; yalnızca genel kabul görmüş tarihsel gerçekleri kullan.)'}

JSON şeması:
{
  "exists": true,
  "name": "İcadın Türkçe adı",
  "date": "İcat tarihi veya yaklaşık tarih aralığı",
  "yearSort": 1876,
  "era": "tarih-oncesi | ilk-cag | orta-cag | yeni-cag | sanayi-devrimi | 20-yuzyil | 21-yuzyil",
  "category": "İletişim | Ulaşım | Enerji | Bilgi İşlem | Tıp | Günlük Yaşam | Mühendislik | Tarım | Diğer",
  "isDiscoveryOrInvention": "İcat | Keşif | Keşif ve İcat Birleşimi",
  "discoveryVsInventionNote": "Keşif ile icat arasındaki farkı bu örnek üzerinden açıklayan 1-2 cümle",
  "inventor": "Mucit veya geliştiren uygarlık/kişiler (kesin değilse belirt)",
  "contributorsNote": "Birden fazla kişi/uygarlık katkısı varsa kısa açıklama",
  "origin": "Ülke veya uygarlık",
  "shortDescription": "Kartta gösterilecek 1-2 cümlelik özet",
  "purpose": "Hangi amaçla icat edildiği",
  "howDeveloped": "Nasıl geliştirildiği (3-4 cümle)",
  "howItWorks": "Nasıl çalıştığı (anlaşılır Türkçe, 3-4 cümle)",
  "benefits": ["Fayda 1", "Fayda 2", "Fayda 3"],
  "evolution": [
    { "period": "Dönem/Yıl", "title": "Aşama başlığı", "description": "Kısa açıklama" }
  ],
  "modernUses": ["Kullanım alanı 1", "Kullanım alanı 2", "Kullanım alanı 3"],
  "funFacts": ["İlginç bilgi 1", "İlginç bilgi 2", "İlginç bilgi 3"]
}`,
          temperature: 0.25,
          maxOutputTokens: 1800,
          responseMimeType: 'application/json',
        });

        const parsed = extractJson(aiRaw);
        if (parsed && parsed.exists === false) {
          return sendError(
            res,
            404,
            `"${searchQuery}" gerçek bir tarihsel icat olarak doğrulanamadı. Lütfen başka bir icat adı deneyin.`,
            'NOT_A_REAL_INVENTION'
          );
        }

        const invention = {
          slug: slugifyTr(parsed.name || wiki?.title || searchQuery),
          name: cleanText(parsed.name || wiki?.title || searchQuery, 100),
          date: cleanText(parsed.date || 'Tarihi kaynaklarda yaklaşık olarak belirtilir', 100),
          yearSort: Number.isFinite(Number(parsed.yearSort)) ? Number(parsed.yearSort) : 1900,
          era: parsed.era || inferEra(wiki?.extract || enWiki?.extract || ''),
          category: cleanText(parsed.category || 'Bilim ve Teknoloji', 60),
          isDiscoveryOrInvention: cleanText(parsed.isDiscoveryOrInvention || 'İcat', 40),
          discoveryVsInventionNote: cleanText(
            parsed.discoveryVsInventionNote ||
              'Keşif doğada zaten var olan bir şeyi bulmak, icat ise insan aklıyla yeni bir araç veya yöntem tasarlamaktır.',
            400
          ),
          inventor: cleanText(parsed.inventor || 'Tarihsel kaynaklarda birden fazla katkı belirtilir', 180),
          contributorsNote: cleanText(parsed.contributorsNote || '', 500),
          origin: cleanText(parsed.origin || 'Kesin olarak tek bir bölgeye atfedilemez', 140),
          shortDescription: cleanText(parsed.shortDescription || splitParagraphs(wiki?.extract, 1)[0] || '', 300),
          purpose: cleanText(parsed.purpose || '', 600),
          howDeveloped: cleanText(parsed.howDeveloped || '', 900),
          howItWorks: cleanText(parsed.howItWorks || '', 900),
          benefits: Array.isArray(parsed.benefits) ? parsed.benefits.slice(0, 6) : [],
          evolution: Array.isArray(parsed.evolution) ? parsed.evolution.slice(0, 6) : [],
          modernUses: Array.isArray(parsed.modernUses) ? parsed.modernUses.slice(0, 6) : [],
          funFacts: Array.isArray(parsed.funFacts) ? parsed.funFacts.slice(0, 5) : [],
          sources,
          image,
          generatedBy: 'wikipedia+gemini',
          aiConfigured: true,
        };

        const payload = { ok: true, invention };
        setCache(cacheKey, payload, 30 * 60_000);
        return sendJson(res, 200, payload, 1800);
      } catch {
        // Fall through to pure Wikipedia response
      }
    }

    // 3. Fallback: Pure Wikipedia data without Gemini
    const sourceWiki = wiki || enWiki;
    const paragraphs = splitParagraphs(sourceWiki?.extract || '', 4);
    const invention = {
      slug: slugifyTr(sourceWiki?.title || searchQuery),
      name: sourceWiki?.title || searchQuery,
      date: 'Kaynak metinde ayrıntılı belirtilir',
      yearSort: 1900,
      era: inferEra(sourceWiki?.extract || ''),
      category: 'Bilim ve Teknoloji',
      isDiscoveryOrInvention: 'İcat',
      discoveryVsInventionNote:
        'Keşif, doğada hâlihazırda var olan bir olgunun veya nesnenin bulunmasıdır; icat ise bir ihtiyacı çözmek için insan eliyle yeni bir araç ya da yöntem geliştirilmesidir.',
      inventor: 'Ayrıntılı mucit bilgisi için kaynakları inceleyin',
      contributorsNote:
        wiki?.lang === 'tr'
          ? 'Bu içerik doğrudan Türkçe Vikipedi üzerinden alındı. Yapay zekâ özeti için GEMINI_API_KEY tanımlanmalıdır.'
          : 'Türkçe Vikipedi kaynağı bulunamadığı için İngilizce Wikipedia özeti gösteriliyor. Türkçe zengin özet için GEMINI_API_KEY tanımlanmalıdır.',
      origin: 'Wikipedia kaynağında belirtilir',
      shortDescription: (paragraphs[0] || '').slice(0, 260),
      purpose: paragraphs[0] || '',
      howDeveloped: paragraphs[1] || paragraphs[0] || '',
      howItWorks: paragraphs[2] || 'Ayrıntılı çalışma prensibi için aşağıdaki Wikipedia bağlantısını inceleyebilirsiniz.',
      benefits: [],
      evolution: [],
      modernUses: [],
      funFacts: paragraphs[3] ? [paragraphs[3]] : [],
      sources,
      image,
      generatedBy: sourceWiki?.lang === 'tr' ? 'wikipedia-tr' : 'wikipedia-en',
      aiConfigured: isGeminiConfigured(),
    };

    const payload = { ok: true, invention };
    setCache(cacheKey, payload, 15 * 60_000);
    return sendJson(res, 200, payload, 900);
  } catch (err) {
    return sendError(res, 500, err.message || 'İcat bilgileri alınamadı.', 'INVENTION_ERROR');
  }
}
