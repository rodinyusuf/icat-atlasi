import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, Search, Sparkles, AlertCircle } from 'lucide-react';
import { searchInventions } from '../services/api.js';

const EXAMPLE_QUERIES = ['Pusula', 'Röntgen', 'telfon', 'ampül', 'Fotoğraf makinesi', 'Antibiyotik', 'Aşı'];

export default function SearchSection() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced autocomplete suggestions
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await searchInventions(trimmed, 'suggest');
        setSuggestions(res?.results?.slice(0, 6) || []);
      } catch {
        setSuggestions([]);
      }
    }, 320);

    return () => clearTimeout(timer);
  }, [query]);

  const runSearch = async (termToSearch) => {
    const term = (termToSearch ?? query).trim();
    if (term.length < 2) {
      setError('Lütfen en az 2 harf yazın.');
      return;
    }
    setError('');
    setShowDropdown(false);
    setLoading(true);
    try {
      const data = await searchInventions(term, 'full');
      setSearchResult(data);
    } catch (err) {
      setError(err.message || 'Arama yapılırken bir hata oluştu.');
      setSearchResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(query);
  };

  const openResult = (item) => {
    setShowDropdown(false);
    const param = item.source === 'atlas' ? item.slug : encodeURIComponent(item.title);
    navigate(`/icat/${param}`);
  };

  return (
    <section
      id="yeni-icat-ara"
      className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-sepia-900 text-cream-50 p-6 sm:p-10 lg:p-12 shadow-atlas border border-gold-500/30"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-200 text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Yapay Zekâ Destekli Keşif
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-cream-50">
          Yeni İcat Ara
        </h2>
        <p className="mt-3 text-sm sm:text-base text-cream-200/85 leading-relaxed">
          Tarih öncesinden günümüze merak ettiğiniz herhangi bir icadı yazın. Yazım hatalarını,
          Türkçe karakter eksikliklerini ve benzer kelimeleri otomatik olarak algılayalım.
        </p>

        {/* Search input */}
        <div ref={wrapperRef} className="relative mt-7 text-left">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-gold-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
                placeholder="Örn: Pusula, telfon, ampül, buharlı lokomotif..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-cream-50 text-navy-900 placeholder:text-sepia-500 text-base font-medium focus:outline-none focus:ring-2 focus:ring-gold-400 shadow-inner"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-7 py-4 rounded-2xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-base inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-70 shrink-0 shadow-atlas-gold"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Aranıyor...
                </>
              ) : (
                <>
                  Ara
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Autocomplete dropdown */}
          {showDropdown && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-cream-50 dark:bg-navy-900 border border-sepia-200 dark:border-navy-700 shadow-xl overflow-hidden z-30">
              {suggestions.map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  onClick={() => openResult(item)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-cream-200/70 dark:hover:bg-navy-800 border-b last:border-b-0 border-sepia-200/60 dark:border-navy-800 transition-colors"
                >
                  <div>
                    <div className="font-semibold text-sm text-navy-900 dark:text-cream-50">
                      {item.title}
                    </div>
                    {item.description && (
                      <div className="text-xs text-sepia-600 dark:text-cream-300/75 line-clamp-1">
                        {item.description}
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-gold-100 dark:bg-navy-800 text-gold-800 dark:text-gold-300 font-medium shrink-0">
                    {item.source === 'atlas' ? 'Atlas' : 'Wikipedia'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Example chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-cream-300/75">Örnekler:</span>
          {EXAMPLE_QUERIES.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => {
                setQuery(example);
                runSearch(example);
              }}
              className="px-3 py-1 rounded-full bg-cream-50/10 hover:bg-gold-500 hover:text-navy-950 border border-cream-200/20 text-cream-100 transition-colors"
            >
              {example}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-5 p-3.5 rounded-xl bg-red-900/40 border border-red-400/50 text-red-100 text-sm flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Search results */}
        {searchResult && (
          <div className="mt-8 text-left space-y-4">
            {searchResult.correctionMessage && (
              <div className="p-4 rounded-2xl bg-gold-500/20 border border-gold-400/50 text-gold-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-sm sm:text-base">
                  <span className="font-bold text-gold-300">Yazım Önerisi: </span>
                  {searchResult.correctionMessage}
                </div>
                {searchResult.didYouMean && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery(searchResult.didYouMean);
                      runSearch(searchResult.didYouMean);
                    }}
                    className="px-4 py-1.5 rounded-lg bg-gold-500 text-navy-950 text-sm font-bold hover:bg-gold-400 transition-colors shrink-0"
                  >
                    “{searchResult.didYouMean}” ara
                  </button>
                )}
              </div>
            )}

            {searchResult.results?.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display font-semibold text-lg text-gold-200">
                    “{searchResult.query}” için sonuçlar
                  </h3>
                  {searchResult.aiUsed && (
                    <span className="text-xs text-gold-300/90 inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Gemini destekli
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {searchResult.results.map((item, idx) => (
                    <button
                      key={`${item.title}-${idx}`}
                      type="button"
                      onClick={() => openResult(item)}
                      className="p-4 rounded-2xl bg-cream-50/10 hover:bg-cream-50/20 border border-cream-200/20 hover:border-gold-400/60 text-left transition-all group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-display font-bold text-base text-cream-50 group-hover:text-gold-300">
                          {item.title}
                        </div>
                        <ArrowRight className="w-4 h-4 text-gold-300 shrink-0 mt-0.5 transition-transform group-hover:translate-x-1" />
                      </div>
                      {item.description && (
                        <p className="mt-1.5 text-xs text-cream-200/80 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                      <div className="mt-2.5 text-[11px] text-gold-300/85 font-medium">
                        {item.source === 'atlas'
                          ? 'İcat Atlası Koleksiyonu'
                          : item.source === 'gemini'
                          ? 'Yapay Zekâ Önerisi'
                          : item.source === 'wikipedia-en'
                          ? 'İngilizce Wikipedia (Türkçe özetlenir)'
                          : 'Türkçe Wikipedia'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-cream-50/10 border border-cream-200/20 text-center text-sm text-cream-200">
                “{searchResult.query}” ile eşleşen güvenilir bir icat kaydı bulunamadı. Gerçekte
                var olmayan icatlar hakkında bilgi üretmiyoruz. Lütfen yazımını kontrol edip tekrar
                deneyin.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
