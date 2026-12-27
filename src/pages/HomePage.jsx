import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Compass, Sparkles } from 'lucide-react';
import { ERAS, FEATURED_INVENTIONS } from '../data/inventions.js';
import InventionCard from '../components/InventionCard.jsx';
import SearchSection from '../components/SearchSection.jsx';

export default function HomePage({ favorites, onToggleFavorite }) {
  const [selectedEra, setSelectedEra] = useState('tumu');

  const filteredInventions = useMemo(() => {
    if (selectedEra === 'tumu') return FEATURED_INVENTIONS;
    return FEATURED_INVENTIONS.filter((inv) => inv.era === selectedEra);
  }, [selectedEra]);

  const favSlugs = useMemo(() => new Set(favorites.map((f) => f.slug)), [favorites]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
      {/* Hero section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-sepia-900 text-cream-50 px-6 py-12 sm:px-12 sm:py-16 shadow-atlas border border-gold-500/30 animate-fade-up">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-navy-400/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-200 text-xs font-semibold uppercase tracking-widest mb-5">
            <Compass className="w-3.5 h-3.5" />
            Tarih • Bilim • Teknoloji • Keşif
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-cream-50">
            İcat Atlası
            <span className="block text-gold-300 mt-1">Zamanda Keşif</span>
          </h1>
          <p className="mt-4 font-serif italic text-xl sm:text-2xl text-gold-100/95">
            “Geçmişin fikirleri, geleceğin dünyası.”
          </p>
          <p className="mt-4 text-sm sm:text-base text-cream-200/85 max-w-2xl leading-relaxed">
            Tarih öncesi çağlardan günümüze insanlık tarihini değiştiren icatları keşfedin,
            icatlar hakkında yapay zekâ rehberine soru sorun ve her icat için ortaya çıktığı döneme
            özel tarihî gazeteler oluşturup sesli dinleyin.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#yeni-icat-ara"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm transition-colors shadow-atlas-gold"
            >
              <Sparkles className="w-4 h-4" />
              Yeni İcat Ara
            </a>
            <Link
              to="/zaman-cizelgesi"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cream-50/10 hover:bg-cream-50/20 text-cream-50 border border-cream-200/30 font-semibold text-sm transition-colors"
            >
              <Clock className="w-4 h-4" />
              Zaman Çizelgesi
            </Link>
          </div>
        </div>
      </section>

      {/* Featured 10 inventions */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-3xl text-navy-900 dark:text-cream-50">
              İnsanlık Tarihinin Dönüm Noktaları
            </h2>
            <p className="mt-1.5 text-sm text-sepia-700 dark:text-cream-300/80">
              En bilinen 10 icadı inceleyin veya dönemlerine göre filtreleyin.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ERAS.filter((e) => e.id === 'tumu' || FEATURED_INVENTIONS.some((i) => i.era === e.id)).map(
              (era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedEra(era.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                    selectedEra === era.id
                      ? 'bg-navy-900 text-gold-200 border-navy-900 dark:bg-gold-500 dark:text-navy-950 dark:border-gold-500'
                      : 'bg-cream-50 dark:bg-navy-900 text-sepia-800 dark:text-cream-200 border-sepia-200 dark:border-navy-700 hover:border-gold-400'
                  }`}
                >
                  {era.label}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredInventions.map((invention) => (
            <InventionCard
              key={invention.slug}
              invention={invention}
              isFavorite={favSlugs.has(invention.slug)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Large "Yeni İcat Ara" section below cards */}
      <SearchSection />
    </div>
  );
}
