import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';

export default function MegaMenu({ item, isOpen, onClose }) {
  const { t, language } = useApp();

  if (!item.children) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="hidden xl:block absolute left-0 right-0 top-full bg-white dark:bg-gray-800 shadow-xl border-t border-gray-100 dark:border-gray-700 z-40"
          onMouseLeave={onClose}
        >
          <div className="page-container py-4 md:py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {item.children.map((child) => (
                <Link
                  key={child.path}
                  to={child.path}
                  onClick={onClose}
                  className="block p-3 md:p-4 rounded-lg hover:bg-surface dark:hover:bg-gray-700 transition-colors group"
                >
                  <span className="font-semibold text-sm md:text-base text-primary dark:text-white group-hover:text-accent transition-colors break-words">
                    {language === 'mr' ? child.label.mr : child.label.en}
                  </span>
                  <span className="block text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {t('Learn more →', 'अधिक जाणून घ्या →')}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
