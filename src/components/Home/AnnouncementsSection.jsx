import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { ANNOUNCEMENTS } from '../../utils/constants';
import { UI_LABELS } from '../../utils/content';
import Card from '../Common/Card';

export default function AnnouncementsSection() {
  const { l } = useApp();

  return (
    <section className="section-padding bg-white dark:bg-gray-900 w-full overflow-hidden">
      <div className="page-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <h2 className="responsive-heading text-primary dark:text-white font-devanagari">
              {l(UI_LABELS.importantNotices)}
            </h2>
            <p className="responsive-subheading mt-1">
              {l({ en: 'Latest public notices for ward residents', mr: 'प्रभाग रहिवाशांसाठी ताज्या सार्वजनिक सूचना' })}
            </p>
          </div>
          <Link
            to="/news"
            className="text-accent font-semibold text-sm hover:underline shrink-0"
          >
            {l({ en: 'View all →', mr: 'सर्व पहा →' })}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {ANNOUNCEMENTS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="p-4 sm:p-5 border-l-4 border-accent h-full">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 bg-accent/15 text-primary dark:text-accent rounded-full font-medium">
                    {l(item.type)}
                  </span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                </div>
                <p className="font-medium text-primary dark:text-white text-sm sm:text-base break-words font-devanagari leading-snug">
                  {l(item.title)}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
