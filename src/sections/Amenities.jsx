import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Img, Reveal, SectionHeading, Stagger, EASE } from '../components/ui/primitives';
import { AMENITIES } from '../data/content';

/**
 * The official amenities list. Desktop: an index of names beside a framed
 * photograph that changes as you hover or tab through. Phones: a swipeable strip.
 */
export default function Amenities() {
  const [active, setActive] = useState(0);
  const current = AMENITIES[active];

  return (
    <section id="amenities" className="relative bg-pearl py-28 sm:py-36 lg:py-44" aria-labelledby="amenities-title">
      <div className="wrap">
        <SectionHeading
          id="amenities-title"
          kicker="Amenities"
          title="Spaces that serve, soothe and spark energy"
          description="Courts, pools, a restaurant and bar, and rooms for meetings and celebrations — all within the club."
        />

        {/* Desktop index + framed photograph */}
        <div className="mt-20 hidden gap-16 lg:grid lg:grid-cols-12">
          <Stagger as="ul" gap={0.05} className="lg:col-span-6" aria-label="Amenities at Nambiar Club Bellezea">
            {AMENITIES.map((a, i) => {
              const on = i === active;
              return (
                <Stagger.Item as="li" y={16} key={a.title} className="border-b border-emerald/10">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-baseline justify-between gap-6 py-4 text-left"
                  >
                    <span className={`font-serif text-[1.9rem] leading-tight transition-all duration-700 ease-luxe ${on ? 'translate-x-4 text-emerald' : 'text-emerald/40 group-hover:text-emerald/70'}`}>
                      {a.title}
                    </span>
                    <span className={`shrink-0 font-serif text-base italic transition-colors duration-500 ${on ? 'text-gold-dark' : 'text-transparent'}`}>{a.group}</span>
                  </button>
                </Stagger.Item>
              );
            })}
          </Stagger>

          <div className="lg:col-span-6">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-emerald">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.image.key}
                    className="absolute inset-0"
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.3 } }}
                    transition={{ duration: 0.9, ease: EASE }}
                  >
                    <motion.div className="h-full w-full" initial={{ scale: 1.2 }} animate={{ scale: 1.02 }} transition={{ duration: 2.4, ease: EASE }}>
                      <Img image={current.image} sizes="45vw" className="h-full w-full object-cover" />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-3 rounded-t-full border border-pearl/35" aria-hidden="true" />
              </div>
              <p className="mt-5 text-center font-serif text-lg italic text-gold-dark" aria-live="polite">{current.title}</p>
            </div>
          </div>
        </div>

        {/* Phones & tablets: swipeable strip */}
        <Reveal className="lg:hidden">
          <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8" aria-label="Amenities at Nambiar Club Bellezea">
            {AMENITIES.map((a) => (
              <li key={a.title} className="w-[72%] shrink-0 snap-start sm:w-[42%]">
                <div className="overflow-hidden rounded-t-full">
                  <Img image={a.image} sizes="(min-width:640px) 42vw, 72vw" className="aspect-[4/5] w-full object-cover" />
                </div>
                <p className="mt-4 font-serif text-xl text-emerald">{a.title}</p>
                <p className="font-serif text-[15px] italic text-gold-dark">{a.group}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
