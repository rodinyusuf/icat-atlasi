const KEYS = {
  THEME: 'icat_atlasi_theme',
  FAVORITES: 'icat_atlasi_favorites',
  RECENT: 'icat_atlasi_recent',
  CHATS: 'icat_atlasi_chats',
  NEWSPAPERS: 'icat_atlasi_newspapers',
  IMAGE_CACHE: 'icat_atlasi_image_cache_v1',
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoredTheme() {
  try {
    const saved = localStorage.getItem(KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // ignore
  }
  return 'light';
}

export function setStoredTheme(theme) {
  try {
    localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // ignore
  }
}

export function getFavorites() {
  return readJson(KEYS.FAVORITES, []);
}

export function toggleFavorite(item) {
  const list = getFavorites();
  const exists = list.some((f) => f.slug === item.slug);
  const updated = exists
    ? list.filter((f) => f.slug !== item.slug)
    : [
        {
          slug: item.slug,
          name: item.name,
          date: item.date || '',
          inventor: item.inventor || '',
          era: item.era || '',
          addedAt: new Date().toISOString(),
        },
        ...list,
      ].slice(0, 50);
  writeJson(KEYS.FAVORITES, updated);
  return { favorites: updated, isFavorite: !exists };
}

export function getRecentInventions() {
  return readJson(KEYS.RECENT, []);
}

export function addRecentInvention(item) {
  if (!item?.slug || !item?.name) return [];
  const list = getRecentInventions().filter((r) => r.slug !== item.slug);
  const updated = [
    {
      slug: item.slug,
      name: item.name,
      date: item.date || '',
      inventor: item.inventor || '',
      era: item.era || '',
      viewedAt: new Date().toISOString(),
    },
    ...list,
  ].slice(0, 12);
  writeJson(KEYS.RECENT, updated);
  return updated;
}

export function getChatHistory(slug) {
  const all = readJson(KEYS.CHATS, {});
  return Array.isArray(all[slug]) ? all[slug] : [];
}

export function saveChatHistory(slug, messages) {
  const all = readJson(KEYS.CHATS, {});
  all[slug] = messages.slice(-40);
  writeJson(KEYS.CHATS, all);
}

export function clearChatHistory(slug) {
  const all = readJson(KEYS.CHATS, {});
  delete all[slug];
  writeJson(KEYS.CHATS, all);
}

export function getSavedNewspapers() {
  return readJson(KEYS.NEWSPAPERS, []);
}

export function saveNewspaper(newspaper) {
  const list = getSavedNewspapers().filter((n) => n.id !== newspaper.id);
  const updated = [newspaper, ...list].slice(0, 20);
  writeJson(KEYS.NEWSPAPERS, updated);
  return updated;
}

export function deleteNewspaper(id) {
  const updated = getSavedNewspapers().filter((n) => n.id !== id);
  writeJson(KEYS.NEWSPAPERS, updated);
  return updated;
}

export function getCachedImage(slug) {
  const cache = readJson(KEYS.IMAGE_CACHE, {});
  const entry = cache[slug];
  if (!entry) return undefined;
  if (Date.now() - entry.ts > 24 * 60 * 60 * 1000) return undefined;
  return entry.image;
}

export function setCachedImage(slug, image) {
  const cache = readJson(KEYS.IMAGE_CACHE, {});
  cache[slug] = { image, ts: Date.now() };
  writeJson(KEYS.IMAGE_CACHE, cache);
}
