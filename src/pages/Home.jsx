import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/Hero/HeroSection';
import ServicesGrid from '../components/Services/ServicesGrid';
import AnnouncementsSection from '../components/Home/AnnouncementsSection';
import OfficialsSection from '../components/Officials/OfficialsSection';
import { useApp } from '../context/AppContext';
import { HOME_ABOUT } from '../utils/content';
import { UI_LABELS } from '../utils/content';
import Button from '../components/Common/Button';

export default function Home() {
  const { l } = useApp();

  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <AnnouncementsSection />

      <section className="section-padding bg-primary text-white w-full overflow-hidden">
        <div className="page-container">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="responsive-heading font-devanagari">{l(HOME_ABOUT.title)}</h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
                {l(HOME_ABOUT.content)}
              </p>
              <Link to="/about" className="inline-block mt-5 sm:mt-6 w-full sm:w-auto">
                <Button variant="primary" className="w-full sm:w-auto justify-center">
                  {l({ en: 'Read Full Profile', mr: 'संपूर्ण माहिती वाचा' })}
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <OfficialsSection />

      <section className="section-padding w-full">
        <div className="page-container text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-primary dark:text-white mb-3 sm:mb-4 font-devanagari">
            {l({ en: 'Need Help?', mr: 'मदत हवी आहे?' })}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-5 sm:mb-6 max-w-lg mx-auto px-2">
            {l({
              en: 'Register a complaint or contact the ward office',
              mr: 'तक्रार नोंदवा किंवा प्रभाग कार्यालयाशी संपर्क साधा',
            })}
          </p>
          <div className="flex flex-col xs:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-2">
            <Link to="/complaints" className="w-full xs:w-auto">
              <Button variant="primary" className="w-full xs:w-auto justify-center font-devanagari">
                {l(UI_LABELS.registerComplaint)}
              </Button>
            </Link>
            <Link to="/contact" className="w-full xs:w-auto">
              <Button variant="outline" className="w-full xs:w-auto justify-center font-devanagari">
                {l(UI_LABELS.contactUs)}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
