import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Globe2,
  Heart,
  Lightbulb,
  Loader2,
  Newspaper,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Wrench,
} from 'lucide-react';
import { getInventionBySlug, getNewspaperEraKey } from '../data/inventions.js';
import { fetchInventionDetail, generateNewspaper } from '../services/api.js';
import { addRecentInvention, saveNewspaper } from '../services/storage.js';
import InventionImage from '../components/InventionImage.jsx';
import ChatPanel from '../components/ChatPanel.jsx';
import NewspaperModal from '../components/NewspaperModal.jsx';

export default function InventionDetailPage({ favorites, onToggleFavorite }) {
  const { slug } = useParams();
  const decodedSlug = decodeURIComponent(slug || '');
  const curated = getInventionBySlug(decodedSlug);

  const [invention, setInvention] = useState(curated);
  const [loading, setLoading] = useState(!curated);
  const [error, setError] = useState('');

  const [newspaper, setNewspaper] = useState(null);
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsError, setNewsError] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setNewspaper(null);
    setNewsError('');

    const local = getInventionBySlug(decodedSlug);
    if (local) {
      setInvention(local);
      setLoading(false);
      setError('');
      addRecentInvention(local);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError('');
    setInvention(null);

    fetchInventionDetail(decodedSlug)
      .then((res) => {
        if (cancelled) return;
        setInvention(res.invention);
        addRecentInvention(res.invention);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Bu icat hakkında güvenilir kaynak bulunamadı.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [decodedSlug]);

  const handleGenerateNewspaper = async () => {
    if (!invention || newsLoading) return;
    setNewsError('');
    setNewsLoading(true);
    try {
      const eraKey = invention.newspaperEra || getNewspaperEraKey(invention.yearSort);
      const res = await generateNewspaper({
        name: invention.name,
        date: invention.date,
        inventor: invention.inventor,
        origin: invention.origin,
        summary: `${invention.shortDescription} ${invention.purpose} ${invention.howDeveloped}`,
        yearSort: invention.yearSort,
        eraKey,
      });
      setNewspaper(res.newspaper);
    } catch (err) {
      setNewsError(
        err.message ||
          'Gazete oluşturulamadı. Lütfen GEMINI_API_KEY ortam değişkeninin tanımlı olduğundan emin olun.'
      );
    } finally {
      setNewsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <Loader2 className="w-10 h-10 text-gold-600 dark:text-gold-400 animate-spin mx-auto" />
        <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-cream-50">
          Wikipedia ve Wikimedia Commons kaynakları yükleniyor...
        </h2>
        <p className="text-sm text-sepia-600 dark:text-cream-300/80">
          “{decodedSlug}” için tarihsel bilgiler hazırlanıyor.
        </p>
      </div>
    );
  }

  if (error || !invention) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 flex items-center justify-center">
          <AlertTriangle className="w-7 h-7" />
        </div>
        <h1 className="font-display font-bold text-3xl text-navy-900 dark:text-cream-50">
          İcat Bulunamadı
        </h1>
        <p className="text-sm text-sepia-700 dark:text-cream-200/85 leading-relaxed">
          {error || 'Aradığınız icat hakkında doğrulanabilir tarihsel bilgiye ulaşılamadı.'}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-900 dark:bg-gold-500 text-gold-200 dark:text-navy-950 font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.some((f) => f.slug === invention.slug);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 animate-fade-up">
      {/* Top breadcrumb & Favorite */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sepia-800 dark:text-gold-300 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Ana Sayfaya Dön
        </Link>

        <button
          type="button"
          onClick={() => onToggleFavorite(invention)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
            isFavorite
              ? 'bg-gold-500 border-gold-400 text-navy-950'
              : 'bg-cream-50 dark:bg-navy-900 border-sepia-200 dark:border-navy-700 text-navy-900 dark:text-cream-100 hover:border-gold-400'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          {isFavorite ? 'Favorilerde' : 'Favorilere Ekle'}
        </button>
      </div>

      {/* Hero header */}
      <header className="rounded-3xl overflow-hidden bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 shadow-atlas">
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {invention.category && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-navy-900 text-gold-200 dark:bg-gold-500/20 dark:text-gold-300">
                {invention.category}
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold-100 dark:bg-navy-800 text-gold-900 dark:text-gold-200 border border-gold-300/60 dark:border-navy-700">
              {invention.isDiscoveryOrInvention || 'İcat'}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-navy-900 dark:text-cream-50 leading-tight">
            {invention.name}
          </h1>

          {invention.shortDescription && (
            <p className="mt-4 text-base sm:text-lg text-sepia-800 dark:text-cream-200/90 leading-relaxed max-w-3xl">
              {invention.shortDescription}
            </p>
          )}

          {/* Key facts grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-cream-100 dark:bg-navy-950/70 border border-sepia-200/70 dark:border-navy-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-700 dark:text-gold-400 uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                İcat Tarihi
              </div>
              <div className="mt-1.5 text-sm font-semibold text-navy-900 dark:text-cream-100">
                {invention.date}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-cream-100 dark:bg-navy-950/70 border border-sepia-200/70 dark:border-navy-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-700 dark:text-gold-400 uppercase tracking-wider">
                <User className="w-3.5 h-3.5" />
                Mucit / Geliştiren
              </div>
              <div className="mt-1.5 text-sm font-semibold text-navy-900 dark:text-cream-100">
                {invention.inventor}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-cream-100 dark:bg-navy-950/70 border border-sepia-200/70 dark:border-navy-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-700 dark:text-gold-400 uppercase tracking-wider">
                <Globe2 className="w-3.5 h-3.5" />
                Ülke / Uygarlık
              </div>
              <div className="mt-1.5 text-sm font-semibold text-navy-900 dark:text-cream-100">
                {invention.origin}
              </div>
            </div>
          </div>
        </div>

        {/* Licensed image with attribution */}
        <div className="px-6 sm:px-8 lg:px-10 pb-6 sm:pb-8">
          <InventionImage
            slug={invention.slug}
            name={invention.name}
            enName={invention.enName}
            providedImage={invention.image !== undefined ? invention.image : undefined}
            className="h-64 sm:h-96 rounded-2xl"
            showAttribution
          />
        </div>
      </header>

      {/* Discovery vs Invention callout */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gold-50/90 dark:bg-navy-900 border border-gold-400/50 flex items-start gap-3.5">
        <Compass className="w-6 h-6 text-gold-700 dark:text-gold-400 shrink-0 mt-0.5" />
        <div>
          <h2 className="font-display font-bold text-lg text-navy-900 dark:text-gold-300">
            Keşif mi, İcat mı?
          </h2>
          <p className="mt-1 text-sm text-sepia-800 dark:text-cream-200/90 leading-relaxed">
            <strong>Keşif</strong> doğada zaten var olan bir maddeyi veya yasayı bulmaktır;{' '}
            <strong>icat</strong> ise insan aklıyla yeni bir araç, cihaz ya da yöntem tasarlamaktır.{' '}
            {invention.discoveryVsInventionNote}
          </p>
        </div>
      </div>

      {/* Main educational content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {invention.purpose && (
          <section className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-6">
            <h2 className="font-display font-bold text-xl text-navy-900 dark:text-cream-50 flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-gold-600 dark:text-gold-400" />
              Hangi Amaçla İcat Edildi?
            </h2>
            <p className="text-sm leading-relaxed text-sepia-800 dark:text-cream-200/90">
              {invention.purpose}
            </p>
          </section>
        )}

        {invention.howItWorks && (
          <section className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-6">
            <h2 className="font-display font-bold text-xl text-navy-900 dark:text-cream-50 flex items-center gap-2 mb-3">
              <Wrench className="w-5 h-5 text-gold-600 dark:text-gold-400" />
              Nasıl Çalışır?
            </h2>
            <p className="text-sm leading-relaxed text-sepia-800 dark:text-cream-200/90">
              {invention.howItWorks}
            </p>
          </section>
        )}
      </div>

      {/* Development & multiple contributors */}
      {(invention.howDeveloped || invention.contributorsNote) && (
        <section className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-cream-50 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-gold-600 dark:text-gold-400" />
            Nasıl Geliştirildi?
          </h2>
          {invention.howDeveloped && (
            <p className="text-sm sm:text-base leading-relaxed text-sepia-800 dark:text-cream-200/90">
              {invention.howDeveloped}
            </p>
          )}
          {invention.contributorsNote && (
            <div className="p-4 rounded-xl bg-cream-100 dark:bg-navy-950/70 border border-sepia-200/70 dark:border-navy-800 text-xs sm:text-sm text-sepia-800 dark:text-cream-200/85">
              <span className="font-bold text-navy-900 dark:text-gold-300">Tarihsel Katkı Notu: </span>
              {invention.contributorsNote}
            </div>
          )}
        </section>
      )}

      {/* Benefits & Modern uses */}
      {(invention.benefits?.length > 0 || invention.modernUses?.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {invention.benefits?.length > 0 && (
            <section className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-6">
              <h2 className="font-display font-bold text-xl text-navy-900 dark:text-cream-50 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-600 dark:text-gold-400" />
                İnsanlığa Sağladığı Faydalar
              </h2>
              <ul className="space-y-2.5 text-sm text-sepia-800 dark:text-cream-200/90">
                {invention.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 dark:text-gold-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {invention.modernUses?.length > 0 && (
            <section className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-6">
              <h2 className="font-display font-bold text-xl text-navy-900 dark:text-cream-50 mb-4 flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-gold-600 dark:text-gold-400" />
                Günümüzdeki Kullanım Alanları
              </h2>
              <ul className="space-y-2.5 text-sm text-sepia-800 dark:text-cream-200/90">
                {invention.modernUses.map((u, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-navy-700 dark:text-gold-400 shrink-0 mt-0.5" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Evolution over time */}
      {invention.evolution?.length > 0 && (
        <section className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-6 sm:p-8">
          <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-cream-50 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-gold-600 dark:text-gold-400" />
            Zaman İçerisindeki Gelişimi
          </h2>
          <div className="relative border-l-2 border-gold-400/70 pl-6 space-y-6">
            {invention.evolution.map((step, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-gold-500 border-2 border-cream-50 dark:border-navy-900" />
                <div className="text-xs font-bold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                  {step.period}
                </div>
                <h3 className="font-display font-bold text-lg text-navy-900 dark:text-cream-50 mt-0.5">
                  {step.title}
                </h3>
                <p className="text-sm text-sepia-700 dark:text-cream-200/85 mt-1 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Fun facts */}
      {invention.funFacts?.length > 0 && (
        <section className="rounded-2xl bg-gradient-to-br from-navy-900 to-sepia-900 text-cream-50 p-6 sm:p-8 border border-gold-500/30">
          <h2 className="font-display font-bold text-2xl text-gold-300 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            İlginç Bilgiler
          </h2>
          <ul className="space-y-3 text-sm text-cream-100/90 leading-relaxed">
            {invention.funFacts.map((fact, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Sources */}
      {invention.sources?.length > 0 && (
        <section className="rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-6">
          <h2 className="font-display font-bold text-xl text-navy-900 dark:text-cream-50 mb-3">
            Bilgi Kaynakları
          </h2>
          <ul className="space-y-2 text-sm">
            {invention.sources.map((src, idx) => (
              <li key={idx}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-navy-700 dark:text-gold-300 hover:underline font-medium"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* AI Chat Panel */}
      <ChatPanel invention={invention} />

      {/* Historical Newspaper CTA at bottom of detail page */}
      <section className="rounded-3xl bg-gradient-to-r from-navy-900 via-sepia-900 to-navy-900 text-cream-50 p-6 sm:p-10 text-center border border-gold-500/40 shadow-atlas">
        <Newspaper className="w-10 h-10 text-gold-300 mx-auto mb-3" />
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-cream-50">
          Zamanda Yolculuk: Tarihî Gazete Oluştur
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-cream-200/85 max-w-2xl mx-auto leading-relaxed">
          <strong>{invention.name}</strong> ilk ortaya çıktığı gün bir gazete yayımlansaydı nasıl
          görünürdü? Yapay zekâ ile döneme uygun tasarımda temsili bir gazete oluşturun, okuyun ve
          sesli dinleyin.
        </p>

        <div className="mt-6">
          <button
            type="button"
            disabled={newsLoading}
            onClick={handleGenerateNewspaper}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-base shadow-atlas-gold transition-all disabled:opacity-70"
          >
            {newsLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Gazete Hazırlanıyor...
              </>
            ) : (
              <>
                <Newspaper className="w-5 h-5" />
                Zamanda Yolculuk: Gazete Oluştur
              </>
            )}
          </button>
        </div>

        {newsError && (
          <div className="mt-5 max-w-xl mx-auto p-3.5 rounded-xl bg-amber-950/60 border border-amber-400/50 text-amber-100 text-xs sm:text-sm flex items-start gap-2 text-left">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{newsError}</span>
          </div>
        )}
      </section>

      {newspaper && (
        <NewspaperModal
          newspaper={newspaper}
          image={invention.image}
          onClose={() => setNewspaper(null)}
          onSave={(paper) => saveNewspaper(paper)}
        />
      )}
    </div>
  );
}
