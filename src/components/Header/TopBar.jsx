import { useApp } from '../../context/AppContext';

export default function TopBar() {
  const {
    darkMode,
    toggleDarkMode,
    increaseFont,
    decreaseFont,
    resetFont,
    language,
    setLanguage,
    l,
  } = useApp();

  return (
    <div className="bg-primary text-white text-xs sm:text-sm py-1.5 sm:py-2 border-b border-white/10">
      <div className="page-container !py-0">
        <div className="flex items-center justify-between gap-2">
          <p className="font-devanagari text-gray-300 truncate hidden sm:block">
            {l({ en: 'Official Ward Civic Portal', mr: 'अधिकृत प्रभाग नागरिक पोर्टल' })}
          </p>

          <div className="flex items-center justify-end gap-2 sm:gap-3 flex-wrap ml-auto">
            <div
              className="flex items-center gap-0.5 sm:gap-1 bg-white/5 rounded-md px-1"
              role="group"
              aria-label="Font size"
            >
              <button
                type="button"
                onClick={increaseFont}
                className="min-w-[32px] min-h-[32px] sm:min-w-0 sm:min-h-0 px-2 py-1 rounded hover:bg-white/10 font-bold touch-manipulation"
                title="Increase font size"
              >
                A+
              </button>
              <button
                type="button"
                onClick={resetFont}
                className="min-w-[32px] min-h-[32px] sm:min-w-0 sm:min-h-0 px-2 py-1 rounded hover:bg-white/10 touch-manipulation"
                title="Reset font size"
              >
                A
              </button>
              <button
                type="button"
                onClick={decreaseFont}
                className="min-w-[32px] min-h-[32px] sm:min-w-0 sm:min-h-0 px-2 py-1 rounded hover:bg-white/10 text-xs touch-manipulation"
                title="Decrease font size"
              >
                A-
              </button>
            </div>

            <div className="flex items-center gap-1 border-l border-white/20 pl-2 sm:pl-3">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`min-h-[32px] px-2 py-1 rounded touch-manipulation ${
                  language === 'en'
                    ? 'bg-accent text-primary font-semibold'
                    : 'hover:bg-white/10'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('mr')}
                className={`min-h-[32px] px-2 py-1 rounded font-devanagari touch-manipulation ${
                  language === 'mr'
                    ? 'bg-accent text-primary font-semibold'
                    : 'hover:bg-white/10'
                }`}
              >
                मराठी
              </button>
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded hover:bg-white/10 border-l border-white/20 pl-2 sm:pl-3 touch-manipulation"
              aria-label={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
