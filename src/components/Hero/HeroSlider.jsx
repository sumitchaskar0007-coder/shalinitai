import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { HERO_SLIDES } from '../../utils/constants';
import Button from '../Common/Button';

export default function HeroSlider() {
  const { l } = useApp();
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = HERO_SLIDES[current];
  const ctas = slide.ctas ?? [{ label: slide.cta, link: slide.link, variant: 'primary' }];

  return (
    <div className="relative w-full min-h-[320px] h-[55vh] sm:min-h-[380px] sm:h-[58vh] md:h-[520px] lg:h-[600px] max-h-[700px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <img src={slide.image} alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/55 sm:to-primary/45" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center">
        <div className="page-container w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-2xl text-white pr-6 sm:pr-12 md:pr-0"
            >
              <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold leading-tight break-words font-devanagari">
                {l(slide.title)}
              </h1>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
                {l(slide.subtitle)}
              </p>
              <div className="mt-5 sm:mt-8 flex flex-col xs:flex-row flex-wrap gap-2 sm:gap-3">
                {ctas.map((cta) => (
                  <Link key={l(cta.label)} to={cta.link} className="w-full xs:w-auto">
                    <Button
                      variant={cta.variant === 'outline' ? 'outline' : 'primary'}
                      size="lg"
                      className={`w-full xs:w-auto justify-center ${
                        cta.variant === 'outline'
                          ? '!border-white !text-white hover:!bg-white hover:!text-primary'
                          : ''
                      }`}
                    >
                      {l(cta.label)}
                    </Button>
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2 sm:h-3 rounded-full transition-all touch-manipulation ${
              i === current ? 'bg-accent w-6 sm:w-8' : 'bg-white/50 hover:bg-white/80 w-2 sm:w-3'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setCurrent((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
        className="hidden sm:flex absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/20 hover:bg-white/40 text-white items-center justify-center backdrop-blur-sm touch-manipulation"
        aria-label="Previous"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={next}
        className="hidden sm:flex absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/20 hover:bg-white/40 text-white items-center justify-center backdrop-blur-sm touch-manipulation"
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
}
