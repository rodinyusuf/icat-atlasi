const USER_AGENT = 'IcatAtlasi/1.0 (Egitim Uygulamasi; Wikimedia API)';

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
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function classifyAllowedLicense(licenseShort = '', usageTerms = '') {
  const combined = `${licenseShort} ${usageTerms}`.trim();
  if (!combined) return null;

  if (REJECTED_LICENSE_PATTERNS.some((re) => re.test(combined))) {
    return null;
  }

  if (!ALLOWED_LICENSE_PATTERNS.some((re) => re.test(combined))) {
    return null;
  }

  if (/public\s*domain|\bpd\b/i.test(combined)) return 'Public Domain';
  if (/\bcc0\b|creative\s*commons\s*zero/i.test(combined)) return 'CC0';
  if (/cc[-\s]?by[-\s]?sa/i.test(combined)) {
    const versionMatch = combined.match(/cc[-\s]?by[-\s]?sa\s*([\d.]+)/i);
    return versionMatch ? `CC BY-SA ${versionMatch[1]}` : 'CC BY-SA';
  }
  if (/cc[-\s]?by/i.test(combined)) {
    const versionMatch = combined.match(/cc[-\s]?by\s*([\d.]+)/i);
    return versionMatch ? `CC BY ${versionMatch[1]}` : 'CC BY';
  }

  return licenseShort.trim() || null;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
  });
  if (!response.ok) return null;
  return response.json().catch(() => null);
}

export async function searchWikipediaOpenSearch(query, lang = 'tr', limit = 6) {
  const base = `https://${lang}.wikipedia.org/w/api.php`;
  const url = `${base}?action=opensearch&format=json&origin=*&limit=${limit}&namespace=0&search=${encodeURIComponent(
    query
  )}`;
  const data = await fetchJson(url);
  if (!Array.isArray(data) || data.length < 4) return [];
  const titles = data[1] || [];
  const descriptions = data[2] || [];
  const links = data[3] || [];
  return titles.map((title, idx) => ({
    title,
    description: descriptions[idx] || '',
    url: links[idx] || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title)}`,
    lang,
  }));
}

export async function searchWikipediaMediaWiki(query, lang = 'tr', limit = 8) {
  const base = `https://${lang}.wikipedia.org/w/api.php`;
  const url = `${base}?action=query&format=json&origin=*&list=search&srlimit=${limit}&srnamespace=0&srsearch=${encodeURIComponent(
    query
  )}`;
  const data = await fetchJson(url);
  const results = data?.query?.search;
  if (!Array.isArray(results)) return [];
  return results.map((item) => ({
    title: item.title,
    snippet: stripHtml(item.snippet || ''),
    url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/\s+/g, '_'))}`,
    lang,
  }));
}

export async function fetchWikipediaExtract(title, lang = 'tr') {
  const base = `https://${lang}.wikipedia.org/w/api.php`;
  const url = `${base}?action=query&format=json&origin=*&prop=extracts|info|pageprops&inprop=url&explaintext=1&exintro=0&exchars=5500&redirects=1&titles=${encodeURIComponent(
    title
  )}`;
  const data = await fetchJson(url);
  const pages = data?.query?.pages;
  if (!pages) return null;
  const page = Object.values(pages)[0];
  if (!page || page.missing !== undefined) return null;
  return {
    title: page.title,
    extract: page.extract || '',
    url: page.fullurl || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
    lang,
  };
}

export async function findLicensedCommonsImage(query, fallbackTerms = []) {
  const terms = [query, ...fallbackTerms].filter(Boolean);

  for (const term of terms) {
    const searchUrl =
      'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*' +
      '&generator=search&gsrnamespace=6&gsrlimit=12' +
      `&gsrsearch=${encodeURIComponent(`${term} filetype:bitmap`)}` +
      '&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=960';

    const data = await fetchJson(searchUrl);
    const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
    if (!pages.length) continue;

    // Sort so higher-relevance (smaller index) come first
    pages.sort((a, b) => (a.index || 999) - (b.index || 999));

    for (const page of pages) {
      const info = page?.imageinfo?.[0];
      if (!info) continue;
      if (!info.mime || !/^image\/(jpeg|png|webp)$/i.test(info.mime)) continue;
      if ((info.width || 0) < 320 || (info.height || 0) < 200) continue;

      const meta = info.extmetadata || {};
      const licenseShort = stripHtml(meta.LicenseShortName?.value || '');
      const usageTerms = stripHtml(meta.UsageTerms?.value || '');
      const normalizedLicense = classifyAllowedLicense(licenseShort, usageTerms);

      if (!normalizedLicense) continue;

      const author = stripHtml(meta.Artist?.value || meta.Credit?.value || 'Bilinmiyor').slice(0, 120);
      const description = stripHtml(meta.ImageDescription?.value || '').slice(0, 220);

      return {
        url: info.thumburl || info.url,
        fullUrl: info.url,
        title: page.title?.replace(/^File:/i, '') || term,
        author: author || 'Wikimedia Commons Katkıcısı',
        license: normalizedLicense,
        licenseUrl: stripHtml(meta.LicenseUrl?.value || ''),
        source: 'Wikimedia Commons',
        sourceUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title || '')}`,
        description,
      };
    }
  }

  return null;
}
