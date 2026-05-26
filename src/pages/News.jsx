import { useState, useMemo } from 'react';
import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import SearchBar from '../components/Common/SearchBar';
import Card from '../components/Common/Card';
import { NEWS_ITEMS } from '../utils/constants';
import { NEWS_PAGE } from '../utils/content';
import { useApp } from '../context/AppContext';

export default function News() {
  const { l, language } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => {
    const cats = NEWS_ITEMS.map((n) => l(n.category));
    return ['all', ...new Set(cats)];
  }, [language]);

  const filtered = useMemo(() => {
    return NEWS_ITEMS.filter((item) => {
      const title = l(item.title).toLowerCase();
      const excerpt = l(item.excerpt).toLowerCase();
      const matchSearch =
        !search || title.includes(search.toLowerCase()) || excerpt.includes(search.toLowerCase());
      const matchCat = category === 'all' || l(item.category) === category;
      return matchSearch && matchCat;
    });
  }, [search, category, language]);

  return (
    <>
      <PageHeader title={l(NEWS_PAGE.title)} subtitle={l(NEWS_PAGE.subtitle)} />

      <PageContainer>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={l({ en: 'Search news...', mr: 'बातम्या शोधा...' })}
            className="flex-1 min-w-0"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full sm:w-auto sm:min-w-[180px] px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white text-base font-devanagari"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? l({ en: 'All Categories', mr: 'सर्व वर्ग' }) : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {filtered.map((item) => (
            <Card key={item.id} className="p-4 sm:p-6 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs px-2 py-1 bg-accent/20 text-primary dark:text-accent rounded-full font-medium font-devanagari">
                  {l(item.category)}
                </span>
                <span className="text-xs sm:text-sm text-gray-500">{item.date}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-primary dark:text-white break-words font-devanagari">
                {l(item.title)}
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 break-words">{l(item.excerpt)}</p>
              <button
                type="button"
                className="mt-3 text-accent font-semibold text-sm hover:underline touch-manipulation py-1 font-devanagari"
              >
                {l({ en: 'Read more →', mr: 'अधिक वाचा →' })}
              </button>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 py-12 font-devanagari">
            {l({ en: 'No news found', mr: 'बातम्या सापडल्या नाहीत' })}
          </p>
        )}
      </PageContainer>
    </>
  );
}
