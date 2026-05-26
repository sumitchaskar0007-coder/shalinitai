import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { SITE } from '../../utils/constants';
import { CHATBOT } from '../../utils/content';
import { PUNE_IMAGES } from '../../utils/puneImages';
import { getComplaintStatus } from '../../services/api';
import toast from 'react-hot-toast';

export default function ChatbotWidget() {
  const { l } = useApp();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('menu');
  const [complaintId, setComplaintId] = useState('');
  const [statusResult, setStatusResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleStatusCheck = async (e) => {
    e.preventDefault();
    if (!complaintId.trim()) {
      toast.error(l({ en: 'Enter complaint ID', mr: 'तक्रार आयडी प्रविष्ट करा' }));
      return;
    }
    setLoading(true);
    try {
      const result = await getComplaintStatus(complaintId.trim());
      setStatusResult(result);
      setView('status-result');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const closePanel = () => {
    setOpen(false);
    setView('menu');
    setStatusResult(null);
  };

  const goMenu = () => setView('menu');

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            className="fixed z-50 inset-x-3 bottom-[4.5rem] sm:inset-x-auto sm:bottom-24 sm:right-4 md:right-6 sm:w-[min(calc(100vw-2rem),360px)] max-h-[min(70vh,420px)] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col"
          >
            <div className="bg-primary text-white px-4 py-3 flex justify-between items-center shrink-0">
              <div className="min-w-0 pr-2">
                <p className="font-semibold truncate font-devanagari">{l(CHATBOT.title)}</p>
                <p className="text-xs text-gray-300 font-devanagari">{l(CHATBOT.subtitle)}</p>
              </div>
              <button
                type="button"
                onClick={closePanel}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0 touch-manipulation"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="p-4 overflow-y-auto overscroll-contain flex-1 min-h-0">
              {view === 'menu' && (
                <div className="space-y-2">
                  {CHATBOT.options.map((opt) =>
                    opt.id === 'register' ? (
                      <Link
                        key={opt.id}
                        to="/complaints"
                        onClick={closePanel}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-surface dark:hover:bg-gray-700 text-left transition-colors touch-manipulation min-h-[48px]"
                      >
                        <span className="text-2xl shrink-0">{opt.icon}</span>
                        <span className="font-medium text-primary dark:text-white break-words font-devanagari">
                          {l(opt.label)}
                        </span>
                      </Link>
                    ) : (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setView(opt.id)}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-surface dark:hover:bg-gray-700 text-left transition-colors touch-manipulation min-h-[48px]"
                      >
                        <span className="text-2xl shrink-0">{opt.icon}</span>
                        <span className="font-medium text-primary dark:text-white break-words font-devanagari">
                          {l(opt.label)}
                        </span>
                      </button>
                    )
                  )}
                </div>
              )}

              {view === 'info' && (
                <div>
                  <button type="button" onClick={goMenu} className="text-sm text-accent mb-3 touch-manipulation py-1 font-devanagari">
                    ← {l({ en: 'Back', mr: 'मागे' })}
                  </button>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300 break-words font-devanagari">
                    <li>🕐 {l(SITE.officeHours)}</li>
                    <li>• {l({ en: 'Online services at /services', mr: '/services वर ऑनलाइन सेवा' })}</li>
                    <li>• {l({ en: 'Complaints at /complaints', mr: '/complaints वर तक्रार नोंदणी' })}</li>
                    <li>• {l({ en: 'Pune gallery at /gallery', mr: '/gallery वर पुणे गॅलरी' })}</li>
                  </ul>
                </div>
              )}

              {view === 'status' && (
                <div>
                  <button type="button" onClick={goMenu} className="text-sm text-accent mb-3 touch-manipulation py-1 font-devanagari">
                    ← {l({ en: 'Back', mr: 'मागे' })}
                  </button>
                  <form onSubmit={handleStatusCheck} className="space-y-3">
                    <input
                      type="text"
                      value={complaintId}
                      onChange={(e) => setComplaintId(e.target.value)}
                      placeholder={l({ en: 'Enter Complaint ID', mr: 'तक्रार आयडी प्रविष्ट करा' })}
                      className="w-full px-3 py-2.5 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white text-base font-devanagari"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-accent text-primary font-semibold rounded-lg disabled:opacity-50 touch-manipulation min-h-[44px] font-devanagari"
                    >
                      {loading
                        ? l({ en: 'Checking...', mr: 'तपासत आहे...' })
                        : l({ en: 'Check Status', mr: 'स्थिती तपासा' })}
                    </button>
                  </form>
                </div>
              )}

              {view === 'status-result' && statusResult && (
                <div>
                  <button type="button" onClick={() => setView('status')} className="text-sm text-accent mb-3 font-devanagari">
                    ← {l({ en: 'Back', mr: 'मागे' })}
                  </button>
                  <div className="p-3 bg-surface dark:bg-gray-700 rounded-lg text-sm space-y-2 break-words font-devanagari">
                    <p>
                      <strong>ID:</strong> {statusResult.complaintId}
                    </p>
                    <p>
                      <strong>{l({ en: 'Status', mr: 'स्थिती' })}:</strong>{' '}
                      <span className="text-accent font-semibold">{statusResult.status}</span>
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">{statusResult.remarks}</p>
                  </div>
                </div>
              )}

              {view === 'contact' && (
                <div>
                  <button type="button" onClick={goMenu} className="text-sm text-accent mb-3 font-devanagari">
                    ← {l({ en: 'Back', mr: 'मागे' })}
                  </button>
                  <div className="text-sm space-y-3 font-devanagari text-gray-700 dark:text-gray-300">
                    <img
                      src={PUNE_IMAGES.contactFeatured}
                      alt={l({ en: 'Pune', mr: 'पुणे' })}
                      className="w-full h-28 object-cover rounded-lg"
                    />
                    <p>🕐 {l(SITE.officeHours)}</p>
                    <Link to="/contact" onClick={closePanel} className="inline-block text-accent font-semibold">
                      {l({ en: 'Contact form →', mr: 'संपर्क फॉर्म →' })}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed z-50 bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent text-primary shadow-lg flex items-center justify-center text-xl sm:text-2xl hover:bg-accent-dark transition-colors touch-manipulation safe-bottom safe-right"
        aria-label={open ? l({ en: 'Close', mr: 'बंद' }) : l(CHATBOT.title)}
      >
        {open ? '✕' : '💬'}
      </motion.button>
    </>
  );
}
