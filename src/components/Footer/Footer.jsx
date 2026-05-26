import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { NAV_ITEMS, SITE } from '../../utils/constants';
import { PuneImageGrid, PuneGalleryLink } from '../Common/PuneImages';
import { UI_LABELS } from '../../utils/content';

export default function Footer() {
  const { l, language } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white mt-auto w-full overflow-hidden">
      <div className="page-container py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="xs:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-accent text-primary flex items-center justify-center font-bold shrink-0 font-devanagari">
                SG
              </div>
              <div className="min-w-0">
                <p className="font-devanagari font-bold">{l(SITE.leaderName)}</p>
                <p className="text-xs sm:text-sm text-gray-400 leading-snug font-devanagari">
                  {l(SITE.orgFull)}
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-devanagari">
              {l({
                en: 'Committed to transparent governance and responsive citizen services.',
                mr: 'पारदर्शक प्रशासन आणि प्रतिसाद देणाऱ्या नागरिक सेवांसाठी वचनबद्ध.',
              })}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-accent mb-3 sm:mb-4 text-sm sm:text-base font-devanagari">
              {l({ en: 'Quick Links', mr: 'द्रुत दुवे' })}
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-accent transition-colors inline-block py-0.5 break-words font-devanagari"
                  >
                    {language === 'mr' ? item.label.mr : item.label.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-accent mb-3 sm:mb-4 text-sm sm:text-base font-devanagari">
              {l(UI_LABELS.citizenServices)}
            </h3>
            <ul className="space-y-2 text-sm text-gray-300 font-devanagari">
              <li>
                <Link to="/services" className="hover:text-accent inline-block py-0.5">
                  {l({ en: 'Property Tax', mr: 'मालमत्ता कर' })}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-accent inline-block py-0.5">
                  {l({ en: 'Water Bill', mr: 'पाणी बिल' })}
                </Link>
              </li>
              <li>
                <Link to="/complaints" className="hover:text-accent inline-block py-0.5">
                  {l(UI_LABELS.registerComplaint)}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent inline-block py-0.5">
                  {l(UI_LABELS.contact)}
                </Link>
              </li>
            </ul>
          </div>

          <div className="xs:col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-accent mb-3 sm:mb-4 text-sm sm:text-base font-devanagari">
              {l({ en: 'Pune Gallery', mr: 'पुणे गॅलरी' })}
            </h3>
            <PuneImageGrid limit={4} />
            <PuneGalleryLink className="mt-3 text-gray-300 hover:text-accent" />
            <p className="mt-3 text-xs text-gray-400 font-devanagari">🕐 {l(SITE.officeHours)}</p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 sm:mt-10 pt-5 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-400 text-center sm:text-left">
          <p className="break-words font-devanagari">
            © {year} {l(SITE.leaderName)}. {l({ en: 'All rights reserved.', mr: 'सर्व हक्क राखीव.' })}
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <a href="#" className="hover:text-accent whitespace-nowrap font-devanagari">
              {l({ en: 'Privacy', mr: 'गोपनीयता' })}
            </a>
            <a href="#" className="hover:text-accent whitespace-nowrap font-devanagari">
              {l({ en: 'Terms', mr: 'अटी' })}
            </a>
            <Link to="/admin" className="hover:text-accent whitespace-nowrap font-devanagari">
              {l({ en: 'Admin', mr: 'प्रशासन' })}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
