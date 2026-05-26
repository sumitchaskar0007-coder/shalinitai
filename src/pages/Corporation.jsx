import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import Card from '../components/Common/Card';
import { useApp } from '../context/AppContext';
import { CORPORATION_PAGE } from '../utils/content';

export default function Corporation() {
  const { l } = useApp();

  return (
    <>
      <PageHeader title={l(CORPORATION_PAGE.title)} subtitle={l(CORPORATION_PAGE.subtitle)} />

      <PageContainer>
        <section id="info" className="mb-10 sm:mb-12">
          <Card className="p-5 sm:p-6 md:p-8 mb-8">
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              {l(CORPORATION_PAGE.intro)}
            </p>
          </Card>

          <h2 className="text-xl sm:text-2xl font-bold text-primary dark:text-white mb-4 sm:mb-6 font-devanagari">
            {l({ en: 'Departments', mr: 'विभाग' })}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {CORPORATION_PAGE.departments.map((dept) => (
              <Card key={l(dept.name)} className="p-3 sm:p-4 text-center min-w-0">
                <span className="text-2xl sm:text-3xl">{dept.icon}</span>
                <p className="mt-1.5 sm:mt-2 font-medium text-xs sm:text-sm text-primary dark:text-white break-words font-devanagari">
                  {l(dept.name)}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </PageContainer>
    </>
  );
}
