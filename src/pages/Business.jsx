import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';
import { useApp } from '../context/AppContext';
import { BUSINESS_PAGE } from '../utils/content';

export default function Business() {
  const { l } = useApp();

  return (
    <>
      <PageHeader title={l(BUSINESS_PAGE.title)} subtitle={l(BUSINESS_PAGE.subtitle)} />

      <PageContainer>
        <Card className="p-5 sm:p-6 mb-6 sm:mb-8">
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">{l(BUSINESS_PAGE.intro)}</p>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {BUSINESS_PAGE.services.map((service) => (
            <Card key={l(service.title)} className="p-4 sm:p-6 min-w-0">
              <div className="flex flex-col xs:flex-row gap-3 xs:gap-4">
                <span className="text-4xl shrink-0">{service.icon}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-primary dark:text-white break-words font-devanagari">
                    {l(service.title)}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 break-words">
                    {l(service.desc)}
                  </p>
                  <Button variant="primary" size="sm" className="mt-3 sm:mt-4 w-full xs:w-auto justify-center font-devanagari">
                    {l({ en: 'Apply Online', mr: 'ऑनलाइन अर्ज करा' })}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
