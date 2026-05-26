import { Link } from 'react-router-dom';
import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import ServicesGrid from '../components/Services/ServicesGrid';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';
import { useApp } from '../context/AppContext';
import { CITIZENS_PAGE } from '../utils/content';

export default function Citizens() {
  const { l } = useApp();

  return (
    <>
      <PageHeader title={l(CITIZENS_PAGE.title)} subtitle={l(CITIZENS_PAGE.subtitle)} />

      <PageContainer className="!pb-0">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {CITIZENS_PAGE.services.map((link) => (
            <Card key={l(link.title)} className="p-4 sm:p-6 min-w-0 h-full">
              <span className="text-3xl sm:text-4xl">{link.icon}</span>
              <h3 className="font-bold text-primary dark:text-white mt-2 sm:mt-3 text-sm sm:text-base break-words font-devanagari">
                {l(link.title)}
              </h3>
              <Link to={link.path} className="inline-block mt-3 sm:mt-4">
                <Button variant="ghost" size="sm" className="!px-0 font-devanagari">
                  {l({ en: 'Apply →', mr: 'अर्ज करा →' })}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </PageContainer>

      <ServicesGrid />
    </>
  );
}
