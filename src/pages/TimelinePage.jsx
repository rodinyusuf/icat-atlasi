import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import { ERAS, FEATURED_INVENTIONS } from '../data/inventions.js';

const EXTRA_TIMELINE_EVENTS = [
  { slug: 'pusula', name: 'Pusula', date: 'MS 11. yüzyıl (denizcilikte)', yearSort: 1050, era: 'orta-cag', note: 'Çin’de geliştirilip denizcilikte yön bulmayı kolaylaştırdı.' },
  { slug: 'gozluk', name: 'Gözlük', date: '13. yüzyıl sonu', yearSort: 1286, era: 'orta-cag', note: 'İtalya’da okuma zorluğu çekenler için mercekli çerçeveler üretildi.' },
  { slug: 'teleskop', name: 'Teleskop', date: '1608', yearSort: 1608, era: 'yeni-cag', note: 'Hans Lippershey ve Galileo Galilei ile gökyüzü gözlemi devrim yaşadı.' },
  { slug: 'mikroskop', name: 'Mikroskop', date: '1590’lar', yearSort: 1595, era: 'yeni-cag', note: 'Gözle görülmeyen mikroorganizmaların keşfini sağladı.' },
  { slug: 'akilli-telefon', name: 'Akıllı Telefon', date: '2007 sonrası yaygınlaşma', yearSort: 2007, era: '21-yuzyil', note: 'Telefon, kamera, internet ve bilgisayarı cep boyutunda birleştirdi.' },
  { slug: 'yapay-zeka', name: 'Üretken Yapay Zekâ', date: '2020’ler', yearSort: 2022, era: '21-yuzyil', note: 'Eğitimden bilime ve günlük yaşama yeni bir dönüşüm getiriyor.' },
];

export default function TimelinePage() {
  const [activeEra, setActiveEra] = useState('tumu');

  const allItems = useMemo(() => {
    const combined = [
      ...FEATURED_INVENTIONS.map((i) => ({
        slug: i.slug,
        name: i.name,
        date: i.date,
        yearSort: i.yearSort,
        era: i.era,
        note: i.shortDescription,
        isFeatured: true,
      })),
      ...EXTRA_TIMELINE_EVENTS.map((e) => ({ ...e, isFeatured: false })),
    ];
    return combined.sort((a, b) => a.yearSort - b.yearSort);
  }, []);

  const filtered = useMemo(() => {
    if (activeEra === 'tumu') return allItems;
    return allItems.filter((item) => item.era === activeEra);
  }, [activeEra, allItems]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-up">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100 dark:bg-navy-800 text-gold-800 dark:text-gold-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Clock className="w-3.5 h-3.5" />
          Kronolojik Keşif
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-navy-900 dark:text-cream-50">
          Zaman Çizelgesi
        </h1>
        <p className="mt-3 text-sm sm:text-base text-sepia-700 dark:text-cream-300/85">
          Bir dönem seçerek insanlık tarihinin önemli icatlarını kronolojik sırayla inceleyin.
        </p>
      </div>

      {/* Era filter bar */}
      <div className="flex flex-wrap justify-center gap-2">
        {ERAS.map((era) => (
          <button
            key={era.id}
            type="button"
            onClick={() => setActiveEra(era.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
              activeEra === era.id
                ? 'bg-navy-900 text-gold-200 border-navy-900 dark:bg-gold-500 dark:text-navy-950 dark:border-gold-500 shadow-sm'
                : 'bg-cream-50 dark:bg-navy-900 text-sepia-800 dark:text-cream-200 border-sepia-200 dark:border-navy-700 hover:border-gold-400'
            }`}
          >
            <div>{era.label}</div>
            {era.id !== 'tumu' && (
              <div className="text-[10px] font-normal opacity-75">{era.range}</div>
            )}
          </button>
        ))}
      </div>

      {/* Timeline list */}
      <div className="relative border-l-2 border-gold-400/70 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-6">
        {filtered.map((item) => {
          const eraLabel = ERAS.find((e) => e.id === item.era)?.label || '';
          return (
            <div key={item.slug} className="relative group">
              <span className="absolute -left-[33px] sm:-left-[49px] top-5 w-4 h-4 rounded-full bg-gold-500 border-4 border-cream-100 dark:border-navy-950 shadow" />
              <div className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-5 sm:p-6 hover:border-gold-400 hover:shadow-atlas transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                    {item.date}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-cream-200/80 dark:bg-navy-800 text-sepia-800 dark:text-gold-200">
                    {eraLabel}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-navy-900 dark:text-cream-50 flex items-center gap-2">
                  {item.name}
                  {item.isFeatured && (
                    <Sparkles className="w-4 h-4 text-gold-500 shrink-0" title="Öne çıkan icat" />
                  )}
                </h2>
                <p className="mt-2 text-sm text-sepia-700 dark:text-cream-200/85 leading-relaxed">
                  {item.note}
                </p>
                <Link
                  to={`/icat/${encodeURIComponent(item.slug)}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 dark:text-gold-300 hover:underline"
                >
                  Detayları İncele
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
