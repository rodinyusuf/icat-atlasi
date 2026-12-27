import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Newspaper, Trash2 } from 'lucide-react';
import { NEWSPAPER_ERA_LABELS } from '../data/inventions.js';
import { deleteNewspaper, getSavedNewspapers } from '../services/storage.js';
import NewspaperModal from '../components/NewspaperModal.jsx';

export default function NewspapersPage() {
  const [papers, setPapers] = useState(() => getSavedNewspapers());
  const [activePaper, setActivePaper] = useState(null);

  const handleDelete = (id) => {
    const updated = deleteNewspaper(id);
    setPapers(updated);
    if (activePaper?.id === id) setActivePaper(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-up">
      <div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 dark:text-cream-50 flex items-center gap-3">
          <Newspaper className="w-8 h-8 text-gold-600 dark:text-gold-400" />
          Oluşturulan Gazetelerim
        </h1>
        <p className="mt-2 text-sm text-sepia-700 dark:text-cream-300/80">
          Sakladığınız temsili tarihî gazeteleri yeniden açabilir, sesli dinleyebilir, yazdırabilir
          veya PDF olarak kaydedebilirsiniz.
        </p>
      </div>

      {papers.length === 0 ? (
        <div className="p-10 rounded-3xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 text-center space-y-4">
          <Newspaper className="w-10 h-10 text-gold-500 mx-auto" />
          <div className="text-sm text-sepia-700 dark:text-cream-300/85">
            Henüz saklanmış bir tarihî gazeteniz yok. Herhangi bir icat detay sayfasının altındaki
            “Zamanda Yolculuk: Gazete Oluştur” butonunu kullanarak ilk gazetenizi oluşturun.
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 dark:bg-gold-500 text-gold-200 dark:text-navy-950 font-semibold text-sm"
          >
            İcatları Keşfet
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="p-6 rounded-2xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 flex flex-col justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                  {NEWSPAPER_ERA_LABELS[paper.eraKey] || 'Tarihî Gazete'}
                </div>
                <h2 className="mt-1 font-display font-bold text-xl text-navy-900 dark:text-cream-50">
                  {paper.newspaperName}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-sepia-800 dark:text-cream-200">
                  {paper.headline}
                </p>
                <div className="mt-2 text-xs text-sepia-600 dark:text-cream-300/75">
                  {paper.inventionName} • {paper.dateLine}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-sepia-200/70 dark:border-navy-800">
                <button
                  type="button"
                  onClick={() => setActivePaper(paper)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-900 dark:bg-gold-500 text-gold-200 dark:text-navy-950 text-xs font-semibold hover:bg-navy-800 dark:hover:bg-gold-400 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Gazeteyi Aç
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(paper.id)}
                  className="p-2 rounded-lg text-sepia-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                  title="Gazeteyi sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activePaper && (
        <NewspaperModal
          newspaper={activePaper}
          image={activePaper.image}
          isSaved
          onClose={() => setActivePaper(null)}
        />
      )}
    </div>
  );
}
