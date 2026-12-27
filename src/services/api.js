import { FEATURED_INVENTIONS } from '../data/inventions.js';

const ALLOWED_LICENSE_PATTERNS = [
  /public\s*domain/i,
  /\bpd\b/i,
  /\bcc0\b/i,
  /\bcc[-\s]?by[-\s]?sa\b/i,
  /\bcc[-\s]?by\b/i,
  /creative\s*commons\s*zero/i,
];

const REJECTED_LICENSE_PATTERNS = [
  /\bnc\b/i,
  /non[-\s]?commercial/i,
  /\bnd\b/i,
  /no[-\s]?deriv/i,
  /fair\s*use/i,
  /copyrighted/i,
  /all\s*rights\s*reserved/i,
];

function stripHtml(value = '') {
  return String(value)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeTr(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugifyTr(str = '') {
  return normalizeTr(str).replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

function classifyLicense(short = '', usage = '') {
  const combined = `${short} ${usage}`.trim();
  if (!combined) return null;
  if (REJECTED_LICENSE_PATTERNS.some((re) => re.test(combined))) return null;
  if (!ALLOWED_LICENSE_PATTERNS.some((re) => re.test(combined))) return null;
  if (/public\s*domain|\bpd\b/i.test(combined)) return 'Public Domain';
  if (/\bcc0\b|creative\s*commons\s*zero/i.test(combined)) return 'CC0';
  if (/cc[-\s]?by[-\s]?sa/i.test(combined)) {
    const m = combined.match(/cc[-\s]?by[-\s]?sa\s*([\d.]+)/i);
    return m ? `CC BY-SA ${m[1]}` : 'CC BY-SA';
  }
  if (/cc[-\s]?by/i.test(combined)) {
    const m = combined.match(/cc[-\s]?by\s*([\d.]+)/i);
    return m ? `CC BY ${m[1]}` : 'CC BY';
  }
  return short.trim() || null;
}

async function fetchJsonSafe(url, options = {}) {
  const res = await fetch(url, options);
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const err = new Error('Sunucu JSON yanıtı döndürmedi (yerel geliştirmede Vercel API çalışmıyor olabilir).');
    err.code = 'NOT_SERVERLESS';
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data?.error || `İstek başarısız (${res.status}).`);
    err.code = data?.code || 'API_ERROR';
    err.status = res.status;
    throw err;
  }
  return data;
}

// Client-side direct Wikimedia Commons fallback (strictly free licenses only)
export async function fetchCommonsImageClient(query, fallbackTerms = []) {
  const terms = [query, ...fallbackTerms].filter(Boolean);
  for (const term of terms) {
    try {
      const url =
        'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*' +
        '&generator=search&gsrnamespace=6&gsrlimit=10' +
        `&gsrsearch=${encodeURIComponent(`${term} filetype:bitmap`)}` +
        '&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=800';
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
      pages.sort((a, b) => (a.index || 999) - (b.index || 999));

      for (const page of pages) {
        const info = page?.imageinfo?.[0];
        if (!info || !/^image\/(jpeg|png|webp)$/i.test(info.mime || '')) continue;
        if ((info.width || 0) < 300 || (info.height || 0) < 180) continue;
        const meta = info.extmetadata || {};
        const license = classifyLicense(
          stripHtml(meta.LicenseShortName?.value || ''),
          stripHtml(meta.UsageTerms?.value || '')
        );
        if (!license) continue;
        return {
          url: info.thumburl || info.url,
          fullUrl: info.url,
          title: page.title?.replace(/^File:/i, '') || term,
          author: stripHtml(meta.Artist?.value || meta.Credit?.value || 'Bilinmiyor').slice(0, 100),
          license,
          source: 'Wikimedia Commons',
          sourceUrl:
            info.descriptionurl ||
            `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title || '')}`,
        };
      }
    } catch {
      // Try next term
    }
  }
  return null;
}

export async function fetchInventionImage(name, enName) {
  try {
    const data = await fetchJsonSafe(
      `/api/invention?imageOnly=1&title=${encodeURIComponent(name)}&en=${encodeURIComponent(enName || '')}`
    );
    return data.image || null;
  } catch {
    return fetchCommonsImageClient(enName || name, [name]);
  }
}

export async function searchInventions(query, mode = 'full') {
  try {
    return await fetchJsonSafe(
      `/api/search?mode=${encodeURIComponent(mode)}&q=${encodeURIComponent(query)}`
    );
  } catch {
    // Graceful client-side Wikipedia OpenSearch fallback
    const norm = normalizeTr(query);
    const localHits = FEATURED_INVENTIONS.filter(
      (i) => normalizeTr(i.name).includes(norm) || norm.includes(normalizeTr(i.name))
    ).map((i) => ({
      title: i.name,
      slug: i.slug,
      description: i.shortDescription,
      source: 'atlas',
      lang: 'tr',
    }));

    try {
      const osUrl = `https://tr.wikipedia.org/w/api.php?action=opensearch&format=json&origin=*&limit=6&search=${encodeURIComponent(
        query
      )}`;
      const osRes = await fetch(osUrl);
      const osData = await osRes.json();
      const titles = Array.isArray(osData?.[1]) ? osData[1] : [];
      const wikiHits = titles.map((t, idx) => ({
        title: t,
        slug: slugifyTr(t),
        description: osData?.[2]?.[idx] || '',
        url: osData?.[3]?.[idx] || null,
        source: 'wikipedia',
        lang: 'tr',
      }));

      const seen = new Set();
      const merged = [];
      for (const item of [...localHits, ...wikiHits]) {
        const k = normalizeTr(item.title);
        if (!seen.has(k)) {
          seen.add(k);
          merged.push(item);
        }
      }

      return {
        ok: true,
        query,
        didYouMean: null,
        correctionMessage: null,
        results: merged.slice(0, 8),
        aiUsed: false,
        aiConfigured: false,
      };
    } catch {
      return {
        ok: true,
        query,
        didYouMean: null,
        correctionMessage: null,
        results: localHits,
        aiUsed: false,
        aiConfigured: false,
      };
    }
  }
}

export async function fetchInventionDetail(slugOrTitle, enHint = '') {
  try {
    return await fetchJsonSafe(
      `/api/invention?title=${encodeURIComponent(slugOrTitle)}&en=${encodeURIComponent(enHint)}`
    );
  } catch (err) {
    // Fallback to direct Turkish Wikipedia summary in browser if serverless endpoint isn't available
    try {
      const query = slugOrTitle.replace(/-/g, ' ');
      const wikiUrl = `https://tr.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=extracts|info&inprop=url&explaintext=1&exchars=3200&redirects=1&titles=${encodeURIComponent(
        query
      )}`;
      const res = await fetch(wikiUrl);
      const data = await res.json();
      const page = Object.values(data?.query?.pages || {})[0];
      if (!page || page.missing !== undefined) throw err;

      const paragraphs = (page.extract || '')
        .split(/\n+/)
        .map((p) => p.trim())
        .filter((p) => p.length > 35);
      const image = await fetchCommonsImageClient(enHint || page.title, [page.title]);

      return {
        ok: true,
        invention: {
          slug: slugifyTr(page.title),
          name: page.title,
          date: 'Kaynak metinde ayrıntılı belirtilir',
          yearSort: 1900,
          era: '20-yuzyil',
          category: 'Bilim ve Teknoloji',
          isDiscoveryOrInvention: 'İcat',
          discoveryVsInventionNote:
            'Keşif doğada zaten var olan bir olguyu bulmak, icat ise yeni bir araç veya yöntem tasarlamaktır.',
          inventor: 'Ayrıntılı mucit bilgisi için kaynakları inceleyin',
          contributorsNote:
            'Bu içerik doğrudan Türkçe Vikipedi üzerinden yüklendi. Yapay zekâ özetleri için Vercel serverless ortamı ve GEMINI_API_KEY gereklidir.',
          origin: 'Wikipedia kaynağında belirtilir',
          shortDescription: (paragraphs[0] || '').slice(0, 240),
          purpose: paragraphs[0] || '',
          howDeveloped: paragraphs[1] || paragraphs[0] || '',
          howItWorks: paragraphs[2] || 'Ayrıntılı bilgi için aşağıdaki Vikipedi bağlantısına göz atın.',
          benefits: [],
          evolution: [],
          modernUses: [],
          funFacts: paragraphs[3] ? [paragraphs[3]] : [],
          sources: [
            { label: `Türkçe Vikipedi: ${page.title}`, url: page.fullurl },
            ...(image?.sourceUrl
              ? [{ label: `Wikimedia Commons (${image.license})`, url: image.sourceUrl }]
              : []),
          ],
          image,
          generatedBy: 'wikipedia-tr',
          aiConfigured: false,
        },
      };
    } catch {
      throw err;
    }
  }
}

export async function askInventionChat({ inventionName, inventionContext, question, history }) {
  return fetchJsonSafe('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ inventionName, inventionContext, question, history }),
  });
}

export async function generateNewspaper({ name, date, inventor, origin, summary, yearSort, eraKey }) {
  return fetchJsonSafe('/api/newspaper', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, date, inventor, origin, summary, yearSort, eraKey }),
  });
}

export async function synthesizeSpeechGoogle(text, speakingRate = 1.0) {
  return fetchJsonSafe('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, speakingRate }),
  });
}
