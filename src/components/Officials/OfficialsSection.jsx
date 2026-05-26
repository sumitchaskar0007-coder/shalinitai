import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { LEADER_PROFILE, TEAM_MEMBERS } from '../../utils/constants';
import Card from '../Common/Card';

export default function OfficialsSection() {
  const { l } = useApp();

  const allMembers = [
    { ...LEADER_PROFILE, featured: true },
    ...TEAM_MEMBERS,
  ];

  return (
    <section className="section-padding bg-white dark:bg-gray-900 w-full overflow-hidden">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="responsive-heading text-primary dark:text-white font-devanagari">
            {l({ en: 'Leadership & Team', mr: 'नेतृत्व आणि कार्यसंघ' })}
          </h2>
          <p className="mt-2 sm:mt-3 responsive-subheading">
            {l({
              en: 'Ward office committed to public service',
              mr: 'लोकसेवेसाठी वचनबद्ध प्रभाग कार्यालय',
            })}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {allMembers.map((official, i) => (
            <motion.div
              key={l(official.name)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`min-w-0 ${official.featured ? 'xs:col-span-2 lg:col-span-1' : ''}`}
            >
              <Card
                className={`p-5 sm:p-6 text-center h-full ${
                  official.featured ? 'ring-2 ring-accent/50' : ''
                }`}
              >
                <div
                  className={`relative mx-auto mb-3 sm:mb-4 ${
                    official.featured ? 'w-28 h-28 sm:w-32 sm:h-32' : 'w-24 h-24 sm:w-28 sm:h-28'
                  }`}
                >
                  <img
                    src={official.image}
                    alt={l(official.name)}
                    className="w-full h-full rounded-full object-cover border-4 border-accent shadow-lg"
                  />
                </div>
                <h3 className="font-bold text-primary dark:text-white text-sm sm:text-base break-words font-devanagari">
                  {l(official.name)}
                </h3>
                <p className="text-xs sm:text-sm text-accent font-medium mt-1 break-words">
                  {l(official.role)}
                </p>
                {official.bio && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                    {l(official.bio)}
                  </p>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
