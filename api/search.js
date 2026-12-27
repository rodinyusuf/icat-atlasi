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
import { searchWikipediaMediaWiki, searchWikipediaOpenSearch } from './_utils/wikimedia.js';

const KNOWN_ALIASES = [
  { name: 'Tekerlek', slug: 'tekerlek', keywords: ['teker', 'tekerlk', 'tkrlek', 'wheel'] },
  { name: 'Yazı', slug: 'yazi', keywords: ['yazi', 'yazı', 'yzi', 'civi yazisi', 'çivi yazısı', 'hiyeroglif'] },
  { name: 'Kâğıt', slug: 'kagit', keywords: ['kagit', 'kağıt', 'kâğıt', 'kagt', 'papirus', 'paper'] },
  { name: 'Matbaa', slug: 'matbaa', keywords: ['matba', 'matbaa', 'baski makinesi', 'gutenberg', 'printing'] },
  { name: 'Buhar makinesi', slug: 'buhar-makinesi', keywords: ['buhar', 'buhar makinasi', 'buhar makinesi', 'steam engine', 'james watt'] },
  { name: 'Telefon', slug: 'telefon', keywords: ['telefon', 'telfon', 'telefn', 'tlefon', 'tel', 'bell', 'telephone'] },
  { name: 'Elektrikli ampul', slug: 'elektrikli-ampul', keywords: ['ampul', 'ampül', 'ampulü', 'lamba', 'elektrikli ampul', 'edison', 'light bulb'] },
  { name: 'Uçak', slug: 'ucak', keywords: ['ucak', 'uçak', 'uck', 'tayyare', 'wright', 'airplane'] },
  { name: 'Bilgisayar', slug: 'bilgisayar', keywords: ['bilgisayar', 'blgisayar', 'bilgsayar', 'komputer', 'computer', 'pc'] },
  { name: 'İnternet', slug: 'internet', keywords: ['internet', 'intenet', 'intrnet', 'web', 'www', 'ag'] },
];

function levenshtein(a, b) {
  const s = normalizeTurkish(a);
  const t = normalizeTurkish(b);
  if (s === t) return 0;
  if (!s.length) return t.length;
  if (!t.length) return s.length;
  const matrix = Array.from({ length: s.length + 1 }, () => new Array(t.length + 1).fill(0));
  for (let i = 0; i <= s.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= t.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 1; j <= t.length; j++) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[s.length][t.length];
}

function getFuzzyKnownSuggestions(query) {
  const norm = normalizeTurkish(query);
  if (!norm) return [];
  const scored = [];
  for (const item of KNOWN_ALIASES) {
    let bestDist = levenshtein(norm, item.name);
    for (const kw of item.keywords) {
      const kwNorm = normalizeTurkish(kw);
      if (kwNorm.includes(norm) || norm.includes(kwNorm)) {
        bestDist = Math.min(bestDist, kwNorm === norm ? 0 : 1);
      } else {
        bestDist = Math.min(bestDist, levenshtein(norm, kwNorm));
      }
    }
    const maxAllowed = Math.max(2, Math.floor(Math.max(norm.length, item.name.length) * 0.45));
    if (bestDist <= maxAllowed) {
      scored.push({ ...item, dist: bestDist });
    }
  }
  return scored.sort((a, b) => a.dist - b.dist).slice(0, 5);
}

export default async function handler(req, res) {
  if (handleOptions(req, res, 'GET, OPTIONS')) return;
  if (req.method !== 'GET') {
    return sendError(res, 405, 'Sadece GET istekleri desteklenir.', 'METHOD_NOT_ALLOWED');
  }

  const rate = checkRateLimit(req, 'search', 45, 60_000);
  if (!rate.allowed) {
    return sendError(res, 429, 'Çok fazla arama isteği gönderdiniz. Lütfen biraz bekleyin.', 'RATE_LIMITED');
  }

  const rawQuery = cleanText(req.query?.q || '', 120);
  const mode = cleanText(req.query?.mode || 'full', 20);
  if (rawQuery.length < 2) {
    return sendJson(res, 200, {
      ok: true,
      query: rawQuery,
      didYouMean: null,
      correctionMessage: null,
      results: [],
      aiUsed: false,
    });
  }

  const cacheKey = `search:${mode}:${normalizeTurkish(rawQuery)}`;
  const cached = getCache(cacheKey);
  if (cached) {
    return sendJson(res, 200, cached, 300);
  }

  try {
    const fuzzyKnown = getFuzzyKnownSuggestions(rawQuery);
    let correctedQuery = rawQuery;
    let didYouMean = null;
    let correctionMessage = null;
    let aiSuggestions = [];
    let aiUsed = false;

    if (fuzzyKnown.length > 0 && normalizeTurkish(fuzzyKnown[0].name) !== normalizeTurkish(rawQuery)) {
      didYouMean = fuzzyKnown[0].name;
      correctedQuery = fuzzyKnown[0].name;
      correctionMessage = `"${fuzzyKnown[0].name}" mi demek istediniz?`;
    }

    const searchQueries = [rawQuery];
    if (didYouMean && normalizeTurkish(didYouMean) !== normalizeTurkish(rawQuery)) {
      searchQueries.unshift(didYouMean);
    }

    const [openResults, mwResults] = await Promise.all([
      searchWikipediaOpenSearch(searchQueries[0], 'tr', 6),
      mode === 'suggest' ? Promise.resolve([]) : searchWikipediaMediaWiki(searchQueries[0], 'tr', 6),
    ]);

    // If Turkish Wikipedia returned too few results, also ask Gemini for spell-correction & invention names (when configured)
    if (mode !== 'suggest' && openResults.length + mwResults.length < 3 && isGeminiConfigured()) {
      try {
        const aiRaw = await callGemini({
          systemInstruction:
            'Sen Türkçe icatlar ansiklopedisi için bir arama düzeltme asistanısın. Gerçekte var olmayan icat uydurma. Sadece geçerli JSON döndür.',
          prompt: `Kullanıcı "${rawQuery}" aramasını yaptı. Yazım hatası, Türkçe karakter eksikliği veya eksik kelime varsa düzelt ve en yakın 3-5 gerçek icadı öner.
JSON formatı:
{
  "correctedQuery": "düzeltilmiş ifade veya boş string",
  "correctionMessage": "Örn: 'Telefon mu demek istediniz?' veya null",
  "suggestions": ["İcat 1", "İcat 2", "İcat 3"],
  "isRealInvention": true
}`,
          temperature: 0.2,
          maxOutputTokens: 350,
          responseMimeType: 'application/json',
        });
        const parsed = extractJson(aiRaw);
        aiUsed = true;
        if (parsed?.correctedQuery && normalizeTurkish(parsed.correctedQuery) !== normalizeTurkish(rawQuery)) {
          correctedQuery = cleanText(parsed.correctedQuery, 80);
          didYouMean = correctedQuery;
          correctionMessage = cleanText(parsed.correctionMessage || `"${correctedQuery}" mi demek istediniz?`, 140);
        }
        if (Array.isArray(parsed?.suggestions)) {
          aiSuggestions = parsed.suggestions.map((s) => cleanText(s, 80)).filter(Boolean).slice(0, 5);
        }
      } catch {
        // Silently degrade to Wikipedia/fuzzy results when AI helper fails
      }
    }

    // Also try English Wikipedia fallback if Turkish results are sparse
    let enResults = [];
    if (mode !== 'suggest' && openResults.length + mwResults.length < 2) {
      enResults = await searchWikipediaOpenSearch(correctedQuery, 'en', 4);
    }

    const seen = new Set();
    const results = [];

    const pushResult = (item) => {
      const key = normalizeTurkish(item.title);
      if (!key || seen.has(key)) return;
      seen.add(key);
      results.push({
        title: item.title,
        slug: item.slug || slugifyTr(item.title),
        description: item.description || item.snippet || '',
        url: item.url || null,
        lang: item.lang || 'tr',
        source: item.source || 'wikipedia',
      });
    };

    fuzzyKnown.forEach((k) =>
      pushResult({
        title: k.name,
        slug: k.slug,
        description: 'İcat Atlası temel koleksiyonunda yer alan icat.',
        source: 'atlas',
        lang: 'tr',
      })
    );
    openResults.forEach((r) => pushResult({ ...r, source: 'wikipedia' }));
    mwResults.forEach((r) => pushResult({ ...r, source: 'wikipedia' }));
    aiSuggestions.forEach((title) =>
      pushResult({
        title,
        description: 'Yapay zekâ destekli benzer icat önerisi.',
        source: 'gemini',
        lang: 'tr',
      })
    );
    enResults.forEach((r) => pushResult({ ...r, source: 'wikipedia-en' }));

    const response = {
      ok: true,
      query: rawQuery,
      correctedQuery,
      didYouMean,
      correctionMessage,
      results: results.slice(0, 8),
      aiUsed,
      aiConfigured: isGeminiConfigured(),
    };

    setCache(cacheKey, response, 5 * 60_000);
    return sendJson(res, 200, response, 300);
  } catch (err) {
    return sendError(res, 500, err.message || 'Arama sırasında bir hata oluştu.', 'SEARCH_ERROR');
  }
}
