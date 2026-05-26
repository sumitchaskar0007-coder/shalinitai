import { useState, useMemo, useEffect } from 'react';
import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import SearchBar from '../components/Common/SearchBar';
import Card from '../components/Common/Card';
import { CardSkeleton } from '../components/Common/Skeleton';
import { PROJECTS } from '../utils/constants';
import { PROJECTS_PAGE } from '../utils/content';
import { useApp } from '../context/AppContext';

export default function Projects() {
  const { l, language } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const title = l(p.title).toLowerCase();
      const cat = l(p.category).toLowerCase();
      const matchSearch = !search || title.includes(search.toLowerCase()) || cat.includes(search.toLowerCase());
      const matchFilter =
        filter === 'all' ||
        (filter === 'ongoing' && p.status === 'Ongoing') ||
        (filter === 'completed' && p.status === 'Completed');
      return matchSearch && matchFilter;
    });
  }, [search, filter, language]);

  const ongoing = filtered.filter((p) => p.status === 'Ongoing');
  const completed = filtered.filter((p) => p.status === 'Completed');

  const ProjectCard = ({ project }) => (
    <Card className="overflow-hidden min-w-0">
      <img src={project.image} alt={l(project.title)} className="w-full h-40 sm:h-48 object-cover" />
      <div className="p-4 sm:p-6">
        <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start gap-2">
          <h3 className="font-bold text-primary dark:text-white break-words font-devanagari">
            {l(project.title)}
          </h3>
          <span
            className={`text-xs px-2 py-1 rounded-full shrink-0 self-start ${
              project.status === 'Completed'
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
            }`}
          >
            {l({ en: project.status, mr: project.statusMr })}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-2 font-devanagari">
          {l(project.category)} • {project.year}
        </p>
      </div>
    </Card>
  );

  return (
    <>
      <PageHeader title={l(PROJECTS_PAGE.title)} subtitle={l(PROJECTS_PAGE.subtitle)} />

      <PageContainer>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={l({ en: 'Search projects...', mr: 'प्रकल्प शोधा...' })}
            className="flex-1 min-w-0"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full sm:w-auto sm:min-w-[180px] px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white text-base font-devanagari"
          >
            <option value="all">{l({ en: 'All Projects', mr: 'सर्व प्रकल्प' })}</option>
            <option value="ongoing">{l(PROJECTS_PAGE.ongoingTitle)}</option>
            <option value="completed">{l(PROJECTS_PAGE.completedTitle)}</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {ongoing.length > 0 && (
              <section>
                <h2 className="text-lg sm:text-xl font-bold text-primary dark:text-white mb-4 font-devanagari">
                  {l(PROJECTS_PAGE.ongoingTitle)}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {ongoing.map((p) => (
                    <ProjectCard key={p.id} project={p} />
                  ))}
                </div>
              </section>
            )}
            {completed.length > 0 && (
              <section>
                <h2 className="text-lg sm:text-xl font-bold text-primary dark:text-white mb-4 font-devanagari">
                  {l(PROJECTS_PAGE.completedTitle)}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {completed.map((p) => (
                    <ProjectCard key={p.id} project={p} />
                  ))}
                </div>
              </section>
            )}
            {filtered.length === 0 && (
              <p className="text-center text-gray-500 py-12 font-devanagari">
                {l({ en: 'No projects found', mr: 'प्रकल्प सापडले नाहीत' })}
              </p>
            )}
          </div>
        )}
      </PageContainer>
    </>
  );
}
