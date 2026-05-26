import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import Card from '../components/Common/Card';
import { useApp } from '../context/AppContext';
import { ABOUT_PAGE } from '../utils/content';

export default function About() {
  const { l } = useApp();

  return (
    <>
      <PageHeader title={l(ABOUT_PAGE.title)} subtitle={l(ABOUT_PAGE.subtitle)} />

      <PageContainer className="space-y-6 sm:space-y-8">
        <Card className="p-5 sm:p-6 md:p-8">
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            {l(ABOUT_PAGE.intro)}
          </p>
        </Card>

        <section id="vision" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <Card className="p-5 sm:p-6 md:p-8 border-l-4 border-accent">
            <h2 className="text-lg sm:text-xl font-bold text-primary dark:text-white mb-3 font-devanagari">
              {l(ABOUT_PAGE.vision.title)}
            </h2>
            <ul className="space-y-2">
              {ABOUT_PAGE.vision.items.map((item) => (
                <li
                  key={l(item)}
                  className="flex gap-2 text-sm sm:text-base text-gray-600 dark:text-gray-400"
                >
                  <span className="text-accent shrink-0">✓</span>
                  <span className="font-devanagari">{l(item)}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-5 sm:p-6 md:p-8 border-l-4 border-primary">
            <h2 className="text-lg sm:text-xl font-bold text-primary dark:text-white mb-3 font-devanagari">
              {l(ABOUT_PAGE.mission.title)}
            </h2>
            <ul className="space-y-2">
              {ABOUT_PAGE.mission.items.map((item) => (
                <li
                  key={l(item)}
                  className="flex gap-2 text-sm sm:text-base text-gray-600 dark:text-gray-400"
                >
                  <span className="text-accent shrink-0">✓</span>
                  <span className="font-devanagari">{l(item)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </PageContainer>
    </>
  );
}
