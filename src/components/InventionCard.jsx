import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Heart, User } from 'lucide-react';
import InventionImage from './InventionImage.jsx';

export default function InventionCard({ invention, isFavorite, onToggleFavorite }) {
  return (
    <article className="group flex flex-col rounded-2xl overflow-hidden bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200/80 dark:border-navy-700/80 shadow-sm hover:shadow-atlas hover:-translate-y-1 transition-all duration-300">
      <div className="relative">
        <Link to={`/icat/${invention.slug}`} aria-label={`${invention.name} detaylarını gör`}>
          <InventionImage
            slug={invention.slug}
            name={invention.name}
            enName={invention.enName}
            className="h-44 sm:h-48"
            compact
          />
        </Link>
        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite(invention);
            }}
            aria-label={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all ${
              isFavorite
                ? 'bg-gold-500 border-gold-300 text-navy-950 shadow'
                : 'bg-navy-900/60 border-cream-200/40 text-cream-100 hover:bg-gold-500 hover:text-navy-950'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        )}
        {invention.category && (
          <span className="absolute bottom-2.5 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-navy-950/80 text-gold-200 backdrop-blur-sm border border-gold-400/30">
            {invention.category}
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col p-5">
        <h3 className="font-display font-bold text-xl text-navy-900 dark:text-cream-50 group-hover:text-gold-700 dark:group-hover:text-gold-300 transition-colors">
          {invention.name}
        </h3>

        <div className="mt-2.5 space-y-1.5 text-xs text-sepia-700 dark:text-cream-300/85">
          <div className="flex items-start gap-1.5">
            <Calendar className="w-3.5 h-3.5 mt-0.5 shrink-0 text-gold-600 dark:text-gold-400" />
            <span>{invention.date}</span>
          </div>
          <div className="flex items-start gap-1.5">
            <User className="w-3.5 h-3.5 mt-0.5 shrink-0 text-gold-600 dark:text-gold-400" />
            <span className="line-clamp-1">{invention.inventor}</span>
          </div>
        </div>

        <p className="mt-3 text-sm text-sepia-800/90 dark:text-cream-200/80 leading-relaxed line-clamp-3 flex-1">
          {invention.shortDescription}
        </p>

        <Link
          to={`/icat/${invention.slug}`}
          className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-navy-900 text-gold-200 dark:bg-gold-500 dark:text-navy-950 font-semibold text-sm hover:bg-navy-800 dark:hover:bg-gold-400 transition-colors"
        >
          İncele
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
