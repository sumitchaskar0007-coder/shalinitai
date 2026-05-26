import { motion } from 'framer-motion';

export default function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-primary text-white py-8 sm:py-10 md:py-14 lg:py-16"
    >
      <div className="page-container">
        {breadcrumb && (
          <p className="text-accent text-xs sm:text-sm mb-2 font-medium break-words">{breadcrumb}</p>
        )}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight break-words">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 sm:mt-3 text-gray-300 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed break-words">
            {subtitle}
          </p>
        )}
      </div>
    </motion.section>
  );
}
