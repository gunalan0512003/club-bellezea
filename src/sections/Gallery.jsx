import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { Img, Reveal, SectionHeading, EASE, SILK } from '../components/ui/primitives';
import { GALLERY } from '../data/content';

const CATEGORIES = ['All', ...new Set(GALLERY.map((g) => g.category))];
const ASPECTS = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[4/3]'];

function useColumns() {
  const get = () => (typeof window === 'undefined' ? 4 : window.innerWidth >= 1280 ? 4 : window.innerWidth >= 768 ? 3 : 2);
  const [cols, setCols] = useState(get);
  useEffect(() => {
    const onResize = () => setCols(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return cols;
}

function Lightbox({ items, index, onClose, onNav }) {
  const closeRef = useRef(null);
  const touch = useRef(null);
  const [dir, setDir] = useState(1);
  const item = items[index];
  const go = useCallback((d) => { setDir(d); onNav(d); }, [onNav]);

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [onClose, go]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.caption}`}
      className="fixed inset-0 z-[95] flex flex-col bg-midnight/95 backdrop-blur-md"
      initial={{ clipPath: 'inset(50% 0% 50% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(50% 0% 50% 0%)' }}
      transition={{ duration: 0.7, ease: SILK }}
      onClick={onClose}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-pearl sm:px-8">
        <p className="font-serif italic text-gold-light">
          {index + 1} of {items.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-pearl/30 transition hover:border-gold hover:bg-gold hover:text-midnight"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 sm:px-24" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.figure
            key={item.image.key}
            custom={dir}
            variants={{
              enter: (d) => ({ opacity: 0, x: d * 80, scale: 0.98 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d) => ({ opacity: 0, x: d * -80, scale: 0.98 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: EASE }}
            className="flex max-h-full flex-col items-center"
          >
            <Img image={item.image} eager sizes="90vw" className="max-h-[74svh] w-auto max-w-full object-contain shadow-2xl" style={{ maxWidth: `min(100%, ${item.image.width}px)` }} />
            <figcaption className="mt-5 text-center">
              <span className="font-serif text-xl text-pearl">{item.caption}</span>
              <span className="ml-3 font-serif text-base italic text-gold-light">{item.category}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        {[
          { d: -1, Icon: ChevronLeft, label: 'Previous photo', pos: 'left-3 sm:left-6' },
          { d: 1, Icon: ChevronRight, label: 'Next photo', pos: 'right-3 sm:right-6' },
        ].map(({ d, Icon, label, pos }) => (
          <button
            key={label}
            type="button"
            onClick={() => go(d)}
            aria-label={label}
            className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-pearl/30 text-pearl transition hover:border-gold hover:bg-gold hover:text-midnight sm:flex ${pos}`}
          >
            <Icon className="h-5 w-5" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const cols = useColumns();
  const items = filter === 'All' ? GALLERY : GALLERY.filter((g) => g.category === filter);

  const close = useCallback(() => setIndex(null), []);
  const nav = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length]);

  return (
    <section id="gallery" className="grain relative bg-charcoal py-28 text-pearl sm:py-36 lg:py-44" aria-labelledby="gallery-title">
      <div className="wrap relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="gallery-title" light kicker="Gallery" title="A glimpse into Bellezea" />
          <Reveal delay={0.15}>
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter photos">
              <div className="flex w-max gap-1 rounded-full border border-pearl/15 p-1">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFilter(c)}
                    aria-pressed={filter === c}
                    className={`relative min-h-[44px] whitespace-nowrap rounded-full px-5 text-[15px] transition-colors duration-300 ${filter === c ? 'text-midnight' : 'text-pearl/70 hover:text-pearl'}`}
                  >
                    {filter === c && <motion.span layoutId="gallery-pill" className="absolute inset-0 -z-0 rounded-full bg-gold" transition={{ duration: 0.5, ease: EASE }} />}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex gap-3 sm:gap-5">
          {Array.from({ length: cols }, (_, c) => (
            <ul key={c} className={`flex min-w-0 flex-1 flex-col gap-3 sm:gap-5 ${c % 2 ? 'pt-10 sm:pt-16' : ''}`}>
              <AnimatePresence mode="popLayout">
                {items.map((item, i) => (i % cols !== c ? null : (
                  <motion.li
                    layout
                    key={item.image.key}
                    initial={{ opacity: 0, y: 40, clipPath: 'inset(20% 0% 0% 0%)' }}
                    whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                    viewport={{ once: true, margin: '0px 0px -5% 0px' }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.9, delay: (Math.floor(i / cols) % 3) * 0.06, ease: EASE }}
                  >
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      className="group relative block w-full overflow-hidden rounded-[3px]"
                      aria-label={`Open photo: ${item.caption}`}
                    >
                      <Img
                        image={item.image}
                        sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
                        className={`w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.08] ${ASPECTS[(i + c) % ASPECTS.length]}`}
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                      <span className="absolute inset-x-0 bottom-0 flex translate-y-4 items-end justify-between p-4 text-left opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                        <span>
                          <span className="block font-serif text-sm italic text-gold-light">{item.category}</span>
                          <span className="mt-0.5 block font-serif text-lg text-pearl">{item.caption}</span>
                        </span>
                        <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-midnight sm:flex">
                          <Expand className="h-4 w-4" />
                        </span>
                      </span>
                    </button>
                  </motion.li>
                )))}
              </AnimatePresence>
            </ul>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && <Lightbox items={items} index={index} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </section>
  );
}
