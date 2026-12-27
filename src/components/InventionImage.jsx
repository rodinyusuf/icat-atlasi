import React, { useEffect, useState } from 'react';
import {
  Cog,
  Cpu,
  Feather,
  Globe,
  Lightbulb,
  Phone,
  Plane,
  Printer,
  ScrollText,
  Settings,
  ExternalLink,
} from 'lucide-react';
import { fetchInventionImage } from '../services/api.js';
import { getCachedImage, setCachedImage } from '../services/storage.js';

const ICON_MAP = {
  tekerlek: Settings,
  yazi: Feather,
  kagit: ScrollText,
  matbaa: Printer,
  'buhar-makinesi': Cog,
  telefon: Phone,
  'elektrikli-ampul': Lightbulb,
  ucak: Plane,
  bilgisayar: Cpu,
  internet: Globe,
};

export default function InventionImage({
  slug,
  name,
  enName,
  providedImage = undefined,
  className = 'h-48',
  showAttribution = false,
  compact = false,
}) {
  const [image, setImage] = useState(() => {
    if (providedImage !== undefined) return providedImage;
    return getCachedImage(slug);
  });
  const [loading, setLoading] = useState(() => providedImage === undefined && getCachedImage(slug) === undefined);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    if (providedImage !== undefined) {
      setImage(providedImage);
      setLoading(false);
      return;
    }

    const cached = getCachedImage(slug);
    if (cached !== undefined) {
      setImage(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetchInventionImage(name, enName)
      .then((res) => {
        if (cancelled) return;
        setCachedImage(slug, res || null);
        setImage(res || null);
      })
      .catch(() => {
        if (!cancelled) setImage(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug, name, enName, providedImage]);

  const FallbackIcon = ICON_MAP[slug] || Lightbulb;
  const hasValidImage = image?.url && !imgError;

  return (
    <div className="w-full">
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-sepia-900 ${className}`}
      >
        {loading ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-cream-200 via-cream-100 to-cream-200 dark:from-navy-800 dark:via-navy-700 dark:to-navy-800 bg-[length:200%_100%] animate-shimmer">
            <FallbackIcon className="w-10 h-10 text-sepia-400/60 dark:text-gold-400/40" />
          </div>
        ) : hasValidImage ? (
          <img
            src={image.url}
            alt={name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gold-300/90 p-4 text-center">
            <div className="w-14 h-14 rounded-full border border-gold-400/40 bg-navy-950/40 flex items-center justify-center">
              <FallbackIcon className="w-7 h-7" />
            </div>
            {!compact && (
              <span className="text-[11px] uppercase tracking-wider text-cream-200/75">
                Lisanslı görsel simgesi
              </span>
            )}
          </div>
        )}
      </div>

      {showAttribution && (
        <div className="mt-2 px-1 text-xs text-sepia-700 dark:text-cream-300/80 flex flex-wrap items-center justify-between gap-2">
          {hasValidImage ? (
            <>
              <div className="space-x-1.5">
                <span className="font-semibold text-navy-800 dark:text-gold-300">Kaynak:</span>
                <span>{image.source || 'Wikimedia Commons'}</span>
                <span>•</span>
                <span className="font-semibold text-navy-800 dark:text-gold-300">Eser Sahibi:</span>
                <span>{image.author || 'Belirtilmemiş'}</span>
                <span>•</span>
                <span className="font-semibold text-navy-800 dark:text-gold-300">Lisans:</span>
                <span className="inline-block px-1.5 py-0.5 rounded bg-gold-100 dark:bg-navy-800 text-gold-800 dark:text-gold-300 font-medium">
                  {image.license}
                </span>
              </div>
              {image.sourceUrl && (
                <a
                  href={image.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-navy-700 dark:text-gold-300 hover:underline font-medium"
                >
                  Commons sayfası
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </>
          ) : (
            <span>Telif durumu doğrulanmış görsel bulunamadığından varsayılan icat simgesi gösteriliyor.</span>
          )}
        </div>
      )}
    </div>
  );
}
