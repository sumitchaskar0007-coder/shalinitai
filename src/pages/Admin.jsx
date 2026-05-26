import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import Card from '../components/Common/Card';
import { useApp } from '../context/AppContext';
import { ADMIN_CONTENT } from '../utils/content';

const MOCK_STATS = { total: 248, pending: 42, resolved: 206 };

export default function Admin() {
  const { l } = useApp();

  return (
    <>
      <PageHeader
        title={l(ADMIN_CONTENT.title)}
        subtitle={l({
          en: 'Manage complaints, news, projects, and gallery (demo UI)',
          mr: 'तक्रारी, बातम्या, प्रकल्प आणि गॅलरी व्यवस्थापन (डेमो)',
        })}
      />

      <PageContainer>
        <div className="grid grid-cols-1 xs:grid-cols-3 gap-4 mb-8">
          {ADMIN_CONTENT.stats.map((stat) => (
            <Card key={stat.key} className="p-5 sm:p-6 text-center">
              <p className="text-3xl font-bold text-accent">{MOCK_STATS[stat.key]}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 font-devanagari">
                {l(stat.label)}
              </p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ADMIN_CONTENT.sections.map((section) => (
            <Card
              key={l(section.label)}
              className="p-5 sm:p-6 hover:border-accent/40 border border-transparent cursor-pointer transition-colors"
            >
              <h3 className="font-bold text-primary dark:text-white font-devanagari">
                {l(section.label)}
              </h3>
              <p className="text-sm text-gray-500 mt-2 font-devanagari">
                {l({ en: 'Backend integration coming soon', mr: 'बॅकएंड लवकरच जोडला जाईल' })}
              </p>
            </Card>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
