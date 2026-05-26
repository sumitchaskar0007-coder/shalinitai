import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import { GALLERY_ITEMS } from '../utils/constants';
import { GALLERY_PAGE } from '../utils/content';
import { useApp } from '../context/AppContext';

export default function Gallery() {
  const { l, language } = useApp();
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('all');

  const categories = useMemo(
    () => ['all', ...GALLERY_PAGE.categories.map((c) => l(c))],
    [language]
  );

  const filtered = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => category === 'all' || l(item.category) === category);
  }, [category, language]);

  return (
    <>
      <PageHeader title={l(GALLERY_PAGE.title)} subtitle={l(GALLERY_PAGE.subtitle)} />

      <PageContainer>
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium touch-manipulation font-devanagari ${
                category === cat
                  ? 'bg-accent text-primary'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat === 'all' ? l({ en: 'All', mr: 'सर्व' }) : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {filtered.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelected(item)}
              className="relative group overflow-hidden rounded-xl aspect-[4/3] focus:ring-2 focus:ring-accent w-full touch-manipulation"
            >
              <img
                src={item.image}
                alt={l(item.title)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-3 sm:p-4">
                <div className="text-left">
                  <p className="text-white font-semibold text-sm sm:text-base break-words font-devanagari">
                    {l(item.title)}
                  </p>
                  <p className="text-gray-300 text-xs mt-0.5 font-devanagari">{l(item.category)}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </PageContainer>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-3 sm:p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-4xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute -top-10 right-0 sm:top-2 sm:right-2 z-10 text-white text-2xl min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
                aria-label="Close"
              >
                ✕
              </button>
              <img
                src={selected.image}
                alt={l(selected.title)}
                className="w-full max-h-[75vh] sm:max-h-[80vh] object-contain rounded-lg"
              />
              <p className="text-white text-center mt-3 sm:mt-4 text-base sm:text-lg font-semibold break-words px-2 font-devanagari">
                {l(selected.title)}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
