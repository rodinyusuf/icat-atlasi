import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import InventionDetailPage from './pages/InventionDetailPage.jsx';
import TimelinePage from './pages/TimelinePage.jsx';
import CollectionPage from './pages/CollectionPage.jsx';
import NewspapersPage from './pages/NewspapersPage.jsx';
import {
  getFavorites,
  getRecentInventions,
  getStoredTheme,
  setStoredTheme,
  toggleFavorite,
} from './services/storage.js';

export default function App() {
  const [theme, setTheme] = useState(() => getStoredTheme());
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [recent, setRecent] = useState(() => getRecentInventions());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    setStoredTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleFavorite = (item) => {
    const res = toggleFavorite(item);
    setFavorites(res.favorites);
  };

  // Refresh recent list smoothly when navigating back to collection
  const handleRefreshRecent = () => {
    setRecent(getRecentInventions());
  };

  return (
    <BrowserRouter>
      <Layout theme={theme} onToggleTheme={handleToggleTheme}>
        <Routes>
          <Route
            path="/"
            element={<HomePage favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
          />
          <Route
            path="/icat/:slug"
            element={
              <InventionDetailPage
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="/zaman-cizelgesi" element={<TimelinePage />} />
          <Route
            path="/koleksiyon"
            element={
              <div onMouseEnter={handleRefreshRecent}>
                <CollectionPage
                  favorites={favorites}
                  recent={getRecentInventions().length ? getRecentInventions() : recent}
                  onToggleFavorite={handleToggleFavorite}
                />
              </div>
            }
          />
          <Route path="/gazeteler" element={<NewspapersPage />} />
          <Route
            path="*"
            element={<HomePage favorites={favorites} onToggleFavorite={handleToggleFavorite} />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
