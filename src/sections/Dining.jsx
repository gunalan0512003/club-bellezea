import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Aperture, Img, Reveal, SectionHeading, EASE } from '../components/ui/primitives';
import { VENUES } from '../data/content';
import { IMG } from '../data/images';

/**
 * Dining venues as an editorial list. On desktop, hovering a venue floats its
 * photograph beside the cursor; on touch screens each row shows its photo.
 */
export default function Dining() {
  const listRef = useRef(null);
  const [hover, setHover] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22 });
  const sy = useSpring(y, { stiffness: 160, damping: 22 });

  const onMove = (e) => {
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section id="dining" className="grain relative overflow-hidden bg-midnight py-28 text-pearl sm:py-36 lg:py-44" aria-labelledby="dining-title">
      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="dining-title" light kicker="Dining" title="Flavours that bring people together" size="lg" />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="body-lg text-pearl/70">
              From poolside breakfasts to unhurried evenings in the lounge, every table at Bellezea is set for good company.
            </p>
          </Reveal>
        </div>

        <Aperture
          image={IMG.diningHall}
          sizes="(min-width:1360px) 1300px, 100vw"
          className="mt-16 aspect-[16/10] w-full rounded-[4px] sm:aspect-[21/9] lg:mt-20"
          from="inset(0% 0% 100% 0%)"
          parallax={12}
        />

        <ul
          ref={listRef}
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
          className="relative mt-16 border-t border-pearl/15 lg:mt-24"
        >
          {VENUES.map((v, i) => (
            <Reveal as="li" key={v.name} delay={i * 0.08} className="border-b border-pearl/15">
              <a
                href={v.href}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="group grid grid-cols-[88px_1fr_auto] items-center gap-5 py-7 sm:grid-cols-[1fr_1.1fr_auto] sm:gap-10 sm:py-10"
              >
                <div className="h-[88px] w-[88px] overflow-hidden rounded-[3px] sm:hidden">
                  <Img image={v.image} sizes="88px" className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="kicker-light text-[0.95rem]">{v.kicker}</p>
                  <h3 className="mt-1 font-serif text-[1.6rem] leading-tight text-pearl transition-[color,transform] duration-700 ease-luxe group-hover:translate-x-3 group-hover:text-gold-light sm:text-[2.6rem]">
                    {v.name}
                  </h3>
                </div>
                <p className="hidden max-w-sm text-[15px] leading-relaxed text-pearl/65 sm:block">{v.text}</p>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-pearl/20 text-gold transition-all duration-500 ease-luxe group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-midnight">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}

          {/* Floating preview (pointer devices only) */}
          <AnimatePresence>
            {hover !== null && (
              <motion.div
                key="preview"
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[260px] w-[200px] overflow-hidden rounded-[3px] shadow-2xl lg:block"
                style={{ x: sx, y: sy, translateX: '-50%', translateY: '-110%' }}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <AnimatePresence mode="popLayout">
                  <motion.div key={hover} className="absolute inset-0" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                    <Img image={VENUES[hover].image} sizes="200px" className="h-full w-full object-cover" />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
