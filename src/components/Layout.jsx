import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  Clock,
  Heart,
  Menu,
  Moon,
  Newspaper,
  Shuffle,
  Sun,
  X,
} from 'lucide-react';
import { FEATURED_INVENTIONS } from '../data/inventions.js';

export default function Layout({ theme, onToggleTheme, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: 'Ana Sayfa', icon: Compass },
    { to: '/zaman-cizelgesi', label: 'Zaman Çizelgesi', icon: Clock },
    { to: '/koleksiyon', label: 'Favoriler & Geçmiş', icon: Heart },
    { to: '/gazeteler', label: 'Gazetelerim', icon: Newspaper },
  ];

  const handleRandom = () => {
    const pick = FEATURED_INVENTIONS[Math.floor(Math.random() * FEATURED_INVENTIONS.length)];
    setMenuOpen(false);
    navigate(`/icat/${pick.slug}`);
  };

  return (
    <div className="min-h-screen flex flex-col atlas-bg-pattern">
      {/* Navbar */}
      <header className="no-print sticky top-0 z-40 border-b border-sepia-200/80 dark:border-navy-700/80 bg-cream-50/90 dark:bg-navy-900/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none"
            onClick={() => setMenuOpen(false)}
          >
            <div className="w-10 h-10 rounded-xl bg-navy-900 dark:bg-gold-500 text-gold-300 dark:text-navy-950 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-base sm:text-lg text-navy-900 dark:text-cream-50 tracking-tight">
                İcat Atlası
              </div>
              <div className="text-[11px] font-medium uppercase tracking-widest text-sepia-600 dark:text-gold-300">
                Zamanda Keşif
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-navy-900 text-gold-200 dark:bg-gold-500 dark:text-navy-950'
                      : 'text-sepia-800 hover:bg-cream-200/80 dark:text-cream-200 dark:hover:bg-navy-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleRandom}
              title="Rastgele icat keşfet"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-gold-400/70 text-sepia-800 dark:text-gold-200 bg-gold-50/80 dark:bg-navy-800 hover:bg-gold-100 dark:hover:bg-navy-700 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Rastgele İcat
            </button>

            <button
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
              className="p-2 rounded-lg border border-sepia-200 dark:border-navy-700 bg-cream-100 dark:bg-navy-800 text-navy-800 dark:text-gold-300 hover:border-gold-400 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Menüyü aç veya kapat"
              className="lg:hidden p-2 rounded-lg border border-sepia-200 dark:border-navy-700 bg-cream-100 dark:bg-navy-800 text-navy-900 dark:text-cream-100"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-sepia-200 dark:border-navy-700 bg-cream-50 dark:bg-navy-900 px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    active
                      ? 'bg-navy-900 text-gold-200 dark:bg-gold-500 dark:text-navy-950'
                      : 'text-sepia-800 dark:text-cream-200 hover:bg-cream-200/70 dark:hover:bg-navy-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={handleRandom}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-gold-800 dark:text-gold-300 bg-gold-50 dark:bg-navy-800 border border-gold-300/60 dark:border-gold-700/60"
            >
              <Shuffle className="w-4 h-4" />
              Rastgele İcat Keşfet
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Footer */}
      <footer className="no-print mt-16 border-t border-sepia-200/90 dark:border-navy-800 bg-navy-900 text-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div>
              <div className="flex items-center gap-2 text-gold-300 font-display font-bold text-lg">
                <BookOpen className="w-5 h-5" />
                İcat Atlası – Zamanda Keşif
              </div>
              <p className="mt-2 text-sm text-cream-300/80 leading-relaxed">
                Geçmişin fikirleri, geleceğin dünyası. Tarih öncesi çağlardan günümüze insanlık
                tarihini şekillendiren icatları güvenilir kaynaklar ve yapay zekâ desteğiyle keşfedin.
              </p>
            </div>
            <div className="text-sm space-y-2">
              <div className="font-semibold text-gold-300">Keşfet</div>
              <div className="flex flex-col gap-1.5 text-cream-300/85">
                <Link to="/" className="hover:text-gold-300 transition-colors">Ana Sayfa</Link>
                <Link to="/zaman-cizelgesi" className="hover:text-gold-300 transition-colors">Zaman Çizelgesi</Link>
                <Link to="/koleksiyon" className="hover:text-gold-300 transition-colors">Favoriler ve Son İncelenenler</Link>
                <Link to="/gazeteler" className="hover:text-gold-300 transition-colors">Oluşturulan Gazeteler</Link>
              </div>
            </div>
            <div className="text-xs text-cream-300/75 leading-relaxed space-y-2">
              <div className="font-semibold text-sm text-gold-300">Kaynak ve Lisans İlkeleri</div>
              <p>
                Temel bilgiler Türkçe ve gerektiğinde İngilizce Wikipedia üzerinden sağlanır.
                Görseller yalnızca Public Domain, CC0, CC BY ve CC BY-SA lisanslı Wikimedia Commons
                kayıtlarından alınır.
              </p>
              <p>
                Tüm favoriler, sohbet geçmişleri ve gazeteler yalnızca cihazınızın tarayıcı
                belleğinde (localStorage) saklanır.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-navy-800 text-center text-xs text-cream-300/60">
            © {new Date().getFullYear()} İcat Atlası – Zamanda Keşif • Eğitim amaçlı web uygulaması
          </div>
        </div>
      </footer>
    </div>
  );
}
