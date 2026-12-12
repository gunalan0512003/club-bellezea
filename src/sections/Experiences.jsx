import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Aperture, Img, Reveal, SplitText } from '../components/ui/primitives';
import { SPORTS } from '../data/content';
import { IMG } from '../data/images';

function SportCard({ s, className = '' }) {
  return (
    <article className={`group shrink-0 ${className}`}>
      <div className="overflow-hidden rounded-[3px] bg-emerald">
        <Img image={s.image} sizes="(min-width:1024px) 30vw, 75vw" className="aspect-[4/5] w-full object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.07]" />
      </div>
      <h3 className="mt-5 font-serif text-[1.65rem] text-pearl">{s.title}</h3>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-pearl/65">{s.text}</p>
    </article>
  );
}

/** Desktop: vertical scroll drives a horizontal track of sports, pinned in place. */
function PinnedTrack() {
  const outer = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 96));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={outer} className="relative hidden lg:block" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max gap-10 pl-[max(3rem,calc((100vw-1360px)/2+3rem))] pr-12">
          <div className="flex w-[26rem] shrink-0 flex-col justify-center pr-6">
            <p className="kicker-light">Sport &amp; recreation</p>
            <p className="mt-4 font-serif text-display-sm text-pearl">Five ways to play, from a quick rally to a long game of billiards.</p>
          </div>
          {SPORTS.map((s) => <SportCard key={s.title} s={s} className="w-[24rem] xl:w-[26rem]" />)}
        </motion.div>
        <div className="wrap mt-12">
          <div className="h-px w-full bg-pearl/15"><motion.div className="h-px bg-gold" style={{ width: bar }} /></div>
        </div>
      </div>
    </div>
  );
}

export default function Experiences() {
  return (
    <section id="experiences" className="grain relative bg-emerald text-pearl" aria-labelledby="experiences-title">
      {/* Official "A Court for the Committed" photograph */}
      <div className="relative">
        <Aperture image={IMG.squashPlay} sizes="100vw" className="h-[88svh] min-h-[560px] w-full" from="inset(8% 8% 8% 8%)" parallax={14}>
          <div className="absolute inset-0 bg-gradient-to-t from-emerald via-midnight/30 to-midnight/40" aria-hidden="true" />
        </Aperture>
        <div className="wrap absolute inset-x-0 bottom-0 pb-16 sm:pb-24">
          <Reveal y={14}><p className="kicker-light">Experiences</p></Reveal>
          <SplitText id="experiences-title" text="A court for the committed" className="mt-4 max-w-[12ch] font-serif text-display-lg font-normal text-pearl" />
          <Reveal delay={0.25}>
            <p className="body-lg mt-6 max-w-prose text-pearl/80">
              Squash, badminton, table tennis, billiards and a well-equipped gym — for a morning workout, a friendly match
              or an alumni get-together over a game.
            </p>
          </Reveal>
        </div>
      </div>

      <PinnedTrack />

      {/* Phones & tablets */}
      <div className="py-20 lg:hidden">
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 sm:scroll-px-8 sm:px-8" aria-label="Sport and recreation">
          {SPORTS.map((s) => (
            <li key={s.title} className="snap-start">
              <SportCard s={s} className="w-[75vw] sm:w-[44vw]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
