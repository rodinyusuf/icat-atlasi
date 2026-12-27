import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  Maximize2,
  Minimize2,
  Printer,
  X,
  FileDown,
} from 'lucide-react';
import { NEWSPAPER_ERA_LABELS } from '../data/inventions.js';
import InventionImage from './InventionImage.jsx';
import TtsPlayer from './TtsPlayer.jsx';

export default function NewspaperModal({ newspaper, image, onClose, onSave, isSaved = false }) {
  const [fullscreen, setFullscreen] = useState(false);
  const [savedState, setSavedState] = useState(isSaved);

  if (!newspaper) return null;

  const eraClass = `paper-${newspaper.eraKey || '1800-1950'}`;
  const eraLabel = NEWSPAPER_ERA_LABELS[newspaper.eraKey] || 'Tarihî Gazete Tasarımı';

  const speechText = [
    newspaper.newspaperName,
    newspaper.dateLine,
    newspaper.headline,
    newspaper.subheadline,
    newspaper.mainArticle,
    'İcadın ortaya çıkış hikâyesi.',
    newspaper.originStory,
    'İnsanlık için önemi.',
    newspaper.importance,
    'Geleceğe yönelik olası etkileri.',
    newspaper.futureImpact,
  ]
    .filter(Boolean)
    .join('. ');

  const handleSave = () => {
    if (onSave) {
      onSave({
        ...newspaper,
        image: image || newspaper.image || null,
      });
      setSavedState(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const isMultiCol = ['1450-1800', '1800-1950', '1950-2000'].includes(newspaper.eraKey);

  return (
    <div className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-2 sm:p-6">
      <div
        className={`relative w-full transition-all duration-300 ${
          fullscreen ? 'max-w-none min-h-screen' : 'max-w-4xl my-4'
        }`}
      >
        {/* Action bar */}
        <div className="no-print sticky top-2 z-20 mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-navy-900/95 text-cream-100 px-4 py-2.5 border border-gold-500/40 shadow-lg backdrop-blur">
          <div className="text-xs font-medium text-gold-300">{eraLabel}</div>
          <div className="flex flex-wrap items-center gap-2">
            {onSave && (
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gold-500 text-navy-950 hover:bg-gold-400 transition-colors"
              >
                {savedState ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                {savedState ? 'Kaydedildi' : 'Sakla'}
              </button>
            )}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-navy-800 hover:bg-navy-700 border border-navy-600 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Yazdır
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-navy-800 hover:bg-navy-700 border border-navy-600 transition-colors"
              title="Yazdır penceresinde 'PDF olarak kaydet' seçeneğini kullanabilirsiniz"
            >
              <FileDown className="w-3.5 h-3.5" />
              PDF Kaydet
            </button>
            <button
              type="button"
              onClick={() => setFullscreen((f) => !f)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs bg-navy-800 hover:bg-navy-700 border border-navy-600 transition-colors"
              aria-label="Tam ekran"
            >
              {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-red-900/60 hover:bg-red-800 text-red-100 transition-colors"
              aria-label="Kapat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* TTS Player */}
        <div className="mb-3">
          <TtsPlayer text={speechText} />
        </div>

        {/* Newspaper Sheet */}
        <article
          id="printable-newspaper"
          className={`p-6 sm:p-10 md:p-12 select-text ${eraClass}`}
        >
          {/* Pre-newspaper era notice */}
          {newspaper.recreationNotice && (
            <div className="mb-5 p-3 rounded-lg bg-black/10 border border-current/25 text-xs italic text-center">
              {newspaper.recreationNotice}
            </div>
          )}

          {/* Masthead */}
          <header className="text-center border-b-2 border-current/40 pb-5 mb-6">
            <div className="text-[11px] sm:text-xs uppercase tracking-[0.22em] opacity-80 mb-2">
              {newspaper.editionLine}
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none">
              {newspaper.newspaperName}
            </h1>
            <div className="mt-4 pt-2 border-t border-current/30 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider opacity-85">
              <span>{newspaper.dateLine}</span>
              <span>Özel Tarihî Sayı</span>
              <span>{newspaper.inventionName}</span>
            </div>
          </header>

          {/* Headline */}
          <div className="mb-6 text-center sm:text-left">
            <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight">
              {newspaper.headline}
            </h2>
            {newspaper.subheadline && (
              <p className="mt-3 text-base sm:text-lg italic opacity-85 leading-relaxed">
                {newspaper.subheadline}
              </p>
            )}
          </div>

          {/* Invention visual */}
          <div className="mb-7 max-w-2xl mx-auto">
            <div
              className={`overflow-hidden border border-current/30 ${
                newspaper.eraKey === '1800-1950' ? 'grayscale contrast-125' : ''
              } ${newspaper.eraKey === '1450-1800' ? 'sepia contrast-110' : ''}`}
            >
              <InventionImage
                slug={newspaper.inventionName.toLowerCase()}
                name={newspaper.inventionName}
                providedImage={image || newspaper.image || undefined}
                className="h-56 sm:h-72"
                showAttribution
              />
            </div>
          </div>

          {/* Body text */}
          <div
            className={`text-sm sm:text-[15px] leading-relaxed space-y-6 ${
              isMultiCol ? 'md:columns-2 md:gap-8' : ''
            }`}
          >
            <section className="break-inside-avoid-column space-y-3">
              {newspaper.mainArticle
                .split(/\n+/)
                .filter(Boolean)
                .map((p, idx) => (
                  <p key={idx} className={idx === 0 ? 'first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-none' : ''}>
                    {p}
                  </p>
                ))}
            </section>

            {newspaper.originStory && (
              <section className="break-inside-avoid-column pt-3 border-t border-current/25">
                <h3 className="font-display font-bold text-lg mb-2">
                  İcadın Ortaya Çıkış Hikâyesi
                </h3>
                <div className="space-y-2">
                  {newspaper.originStory
                    .split(/\n+/)
                    .filter(Boolean)
                    .map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                </div>
              </section>
            )}

            {newspaper.importance && (
              <section className="break-inside-avoid-column pt-3 border-t border-current/25">
                <h3 className="font-display font-bold text-lg mb-2">
                  İnsanlık İçin Önemi
                </h3>
                <div className="space-y-2">
                  {newspaper.importance
                    .split(/\n+/)
                    .filter(Boolean)
                    .map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                </div>
              </section>
            )}

            {newspaper.futureImpact && (
              <section className="break-inside-avoid-column pt-3 border-t border-current/25">
                <h3 className="font-display font-bold text-lg mb-2">
                  Geleceğe Yönelik Olası Etkileri
                </h3>
                <div className="space-y-2">
                  {newspaper.futureImpact
                    .split(/\n+/)
                    .filter(Boolean)
                    .map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                </div>
              </section>
            )}
          </div>

          {/* Editorial note & required AI disclaimer */}
          <footer className="mt-8 pt-4 border-t-2 border-current/35 text-xs space-y-1.5 opacity-85 text-center">
            {newspaper.editorialNote && <p className="italic">{newspaper.editorialNote}</p>}
            <p className="font-bold tracking-wide">
              Yapay zekâ tarafından oluşturulmuş temsili tarihî gazetedir.
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
