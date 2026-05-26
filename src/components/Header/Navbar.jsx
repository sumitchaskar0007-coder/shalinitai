import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { NAV_ITEMS, SITE } from '../../utils/constants';
import { UI_LABELS } from '../../utils/content';
import MegaMenu from './MegaMenu';

export default function Navbar() {
  const { language, l } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  const label = (item) => (language === 'mr' ? item.label.mr : item.label.en);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
    setActiveMega(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleMobileSub = (path) => {
    setMobileExpanded((prev) => (prev === path ? null : path));
  };

  return (
    <div className="bg-white dark:bg-gray-900 shadow-md relative">
      <nav className="page-container !py-0">
        <div className="flex items-center justify-between gap-2 h-14 sm:h-16 md:h-[4.5rem] min-w-0">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 shrink min-w-0 max-w-[55%] sm:max-w-none"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-primary flex items-center justify-center text-accent font-bold text-sm sm:text-lg border-2 border-accent shrink-0 font-devanagari">
              SG
            </div>
            <div className="min-w-0">
              <p className="font-devanagari font-bold text-primary dark:text-white text-xs sm:text-sm md:text-base leading-tight truncate sm:whitespace-normal">
                {l(SITE.leaderName)}
              </p>
              <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 truncate sm:whitespace-normal hidden xs:block font-devanagari">
                {l(SITE.leaderTitle)} · {l(SITE.orgShort)}
              </p>
            </div>
          </Link>

          {/* Desktop nav — xl+ only (10 items need space) */}
          <ul className="hidden xl:flex items-center gap-0.5 flex-1 justify-center max-w-3xl mx-2">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.path}
                className="relative shrink-0"
                onMouseEnter={() => item.children && setActiveMega(item.path)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `px-2 2xl:px-3 py-2 rounded-lg text-xs 2xl:text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-accent bg-primary/5 dark:bg-white/5'
                        : 'text-gray-700 dark:text-gray-200 hover:text-accent hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`
                  }
                >
                  {label(item)}
                  {item.children && <span className="ml-0.5 text-[10px]">▾</span>}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <Link
              to="/complaints"
              className="hidden sm:inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-dark transition-colors text-xs md:text-sm whitespace-nowrap"
            >
              <span className="hidden md:inline font-devanagari">{l(UI_LABELS.registerComplaint)}</span>
              <span className="md:hidden font-devanagari">{l({ en: 'Complaint', mr: 'तक्रार' })}</span>
            </Link>

            <button
              type="button"
              className="xl:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 touch-manipulation"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <svg
                className="w-6 h-6 text-primary dark:text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Desktop mega menu — rendered at header level */}
      {NAV_ITEMS.map(
        (item) =>
          item.children && (
            <MegaMenu
              key={item.path}
              item={item}
              isOpen={activeMega === item.path}
              onClose={() => setActiveMega(null)}
            />
          )
      )}

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[60] xl:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[min(100%,20rem)] sm:max-w-xs bg-white dark:bg-gray-900 z-[70] shadow-2xl flex flex-col xl:hidden safe-right"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b dark:border-gray-700 shrink-0">
                <span className="font-semibold text-primary dark:text-white font-devanagari">
                  {l({ en: 'Menu', mr: 'मेनू' })}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 touch-manipulation"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <ul className="flex-1 overflow-y-auto overscroll-contain px-3 py-3 space-y-0.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <div className="flex items-center">
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={() => !item.children && setMobileOpen(false)}
                        className={({ isActive }) =>
                          `flex-1 block px-3 py-3 rounded-lg font-medium text-base touch-manipulation ${
                            isActive
                              ? 'bg-accent/20 text-primary dark:text-accent'
                              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
                          }`
                        }
                      >
                        {label(item)}
                      </NavLink>
                      {item.children && (
                        <button
                          type="button"
                          onClick={() => toggleMobileSub(item.path)}
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-500 touch-manipulation"
                          aria-expanded={mobileExpanded === item.path}
                          aria-label={`Expand ${label(item)} submenu`}
                        >
                          <span
                            className={`transition-transform ${mobileExpanded === item.path ? 'rotate-180' : ''}`}
                          >
                            ▾
                          </span>
                        </button>
                      )}
                    </div>
                    <AnimatePresence>
                      {item.children && mobileExpanded === item.path && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-3 pb-1"
                        >
                          {item.children.map((child) => (
                            <li key={child.path}>
                              <NavLink
                                to={child.path}
                                onClick={() => setMobileOpen(false)}
                                className="block px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-accent rounded-lg touch-manipulation"
                              >
                                {language === 'mr' ? child.label.mr : child.label.en}
                              </NavLink>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>

              <div className="p-4 border-t dark:border-gray-700 shrink-0 safe-bottom">
                <Link
                  to="/complaints"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center px-4 py-3.5 bg-accent text-primary font-semibold rounded-lg text-base touch-manipulation"
                >
                  {l(UI_LABELS.registerComplaint)}
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
