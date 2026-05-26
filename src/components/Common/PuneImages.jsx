import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { PUNE_IMAGES } from '../../utils/puneImages';

/** Compact Pune photo grid — used on Contact & Footer */
export function PuneImageGrid({ limit = 4, className = '' }) {
  const { l } = useApp();
  const items = PUNE_IMAGES.gallery.slice(0, limit);

  return (
    <div className={`grid grid-cols-2 gap-2 sm:gap-3 ${className}`}>
      {items.map((item) => (
        <figure key={item.id} className="relative overflow-hidden rounded-lg aspect-[4/3] group">
          <img
            src={item.url}
            alt={l(item.title)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-2">
            <span className="text-white text-[10px] sm:text-xs font-devanagari line-clamp-2">
              {l(item.title)}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function PuneFeaturedImage({ className = '' }) {
  const { l } = useApp();

  return (
    <div className={`overflow-hidden rounded-xl ${className}`}>
      <img
        src={PUNE_IMAGES.contactFeatured}
        alt={l({ en: 'Pune city', mr: 'पुणे शहर' })}
        className="w-full h-48 sm:h-64 md:h-72 object-cover"
        loading="lazy"
      />
      <p className="mt-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-center font-devanagari">
        {l({ en: 'Pune & Pimpri-Chinchwad region', mr: 'पुणे व पिंपरी-चिंचवड परिसर' })}
      </p>
    </div>
  );
}

export function PuneGalleryLink({ className = '' }) {
  const { l } = useApp();

  return (
    <Link
      to="/gallery"
      className={`inline-block text-sm text-accent font-semibold hover:underline font-devanagari ${className}`}
    >
      {l({ en: 'View all Pune photos →', mr: 'सर्व पुणे छायाचित्रे पहा →' })}
    </Link>
  );
}
