import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import ServicesGrid from '../components/Services/ServicesGrid';
import Card from '../components/Common/Card';
import { useApp } from '../context/AppContext';
import { SERVICES_PAGE } from '../utils/content';

export default function Services() {
  const { l } = useApp();

  return (
    <>
      <PageHeader title={l(SERVICES_PAGE.title)} subtitle={l(SERVICES_PAGE.subtitle)} />

      <PageContainer className="!pb-0">
        <Card className="p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg font-bold text-primary dark:text-white mb-3 sm:mb-4 font-devanagari">
            {l({ en: 'Service Status', mr: 'सेवा स्थिती' })}
          </h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3">
            {SERVICES_PAGE.list.map((s) => (
              <div
                key={l(s.name)}
                className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-1 p-3 bg-surface dark:bg-gray-700 rounded-lg min-w-0"
              >
                <span className="text-xs sm:text-sm font-medium break-words font-devanagari">
                  {l(s.name)}
                </span>
                <span className="text-xs px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full self-start xs:self-auto shrink-0">
                  {l({ en: 'Active', mr: 'सक्रिय' })}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </PageContainer>

      <ServicesGrid />
    </>
  );
}
