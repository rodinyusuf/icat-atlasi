import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Heart, Trash2 } from 'lucide-react';

export default function CollectionPage({ favorites, recent, onToggleFavorite }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-up">
      <div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 dark:text-cream-50">
          Favoriler ve Son İncelenenler
        </h1>
        <p className="mt-2 text-sm text-sepia-700 dark:text-cream-300/80">
          Bu liste yalnızca cihazınızın tarayıcı belleğinde (localStorage) saklanır.
        </p>
      </div>

      {/* Favorites */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-cream-50 flex items-center gap-2">
          <Heart className="w-5 h-5 text-gold-600 dark:text-gold-400 fill-current" />
          Favori İcatlarım ({favorites.length})
        </h2>

        {favorites.length === 0 ? (
          <div className="p-8 rounded-2xl bg-cream-50/90 dark:bg-navy-900/90 border border-sepia-200 dark:border-navy-700 text-center text-sm text-sepia-700 dark:text-cream-300/80">
            Henüz favori icat eklemediniz. Ana sayfadaki veya detay sayfalarındaki kalp simgesine
            tıklayarak icatları buraya kaydedebilirsiniz.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {favorites.map((item) => (
              <div
                key={item.slug}
                className="p-5 rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="font-display font-bold text-xl text-navy-900 dark:text-cream-50">
                    {item.name}
                  </h3>
                  {item.date && (
                    <div className="text-xs text-gold-700 dark:text-gold-400 mt-1">{item.date}</div>
                  )}
                  {item.inventor && (
                    <div className="text-xs text-sepia-600 dark:text-cream-300/75 mt-0.5 line-clamp-1">
                      {item.inventor}
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-sepia-200/70 dark:border-navy-800">
                  <Link
                    to={`/icat/${encodeURIComponent(item.slug)}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800 dark:text-gold-300 hover:underline"
                  >
                    İncele
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item)}
                    className="p-1.5 rounded-lg text-sepia-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    title="Favorilerden çıkar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recently viewed */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-cream-50 flex items-center gap-2">
          <Clock className="w-5 h-5 text-gold-600 dark:text-gold-400" />
          Son İncelenen İcatlar ({recent.length})
        </h2>

        {recent.length === 0 ? (
          <div className="p-8 rounded-2xl bg-cream-50/90 dark:bg-navy-900/90 border border-sepia-200 dark:border-navy-700 text-center text-sm text-sepia-700 dark:text-cream-300/80">
            Henüz hiçbir icat detay sayfasını incelemediniz.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recent.map((item) => (
              <Link
                key={item.slug}
                to={`/icat/${encodeURIComponent(item.slug)}`}
                className="p-5 rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 hover:border-gold-400 transition-all group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-lg text-navy-900 dark:text-cream-50 group-hover:text-gold-700 dark:group-hover:text-gold-300">
                      {item.name}
                    </h3>
                    {item.date && (
                      <div className="text-xs text-sepia-600 dark:text-cream-300/75 mt-1">
                        {item.date}
                      </div>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-gold-600 dark:text-gold-400 shrink-0 mt-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
