import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { QUICK_SERVICES } from '../../utils/constants';
import { UI_LABELS } from '../../utils/content';
import Card from '../Common/Card';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ServicesGrid({ limit, items: customItems }) {
  const { l } = useApp();
  const items = customItems ?? (limit ? QUICK_SERVICES.slice(0, limit) : QUICK_SERVICES);

  return (
    <section className="section-padding w-full overflow-hidden">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12 px-2"
        >
          <h2 className="responsive-heading text-primary dark:text-white font-devanagari">
            {l(UI_LABELS.citizenServices)}
          </h2>
          <p className="mt-2 sm:mt-3 responsive-subheading max-w-xl mx-auto">
            {l({
              en: 'Quick access to essential ward services',
              mr: 'आवश्यक प्रभाग सेवांसाठी द्रुत प्रवेश',
            })}
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {items.map((service) => (
            <motion.div key={service.id} variants={item} className="min-w-0">
              <Link to={service.link} className="block h-full">
                <Card className="p-5 sm:p-6 h-full text-center group cursor-pointer border border-transparent hover:border-accent/30">
                  <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-primary dark:text-white group-hover:text-accent transition-colors break-words font-devanagari">
                    {l(service.title)}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 break-words">
                    {l(service.description)}
                  </p>
                  <span className="inline-block mt-3 sm:mt-4 text-accent font-semibold text-sm">
                    {l({ en: 'Learn more →', mr: 'अधिक माहिती →' })}
                  </span>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
