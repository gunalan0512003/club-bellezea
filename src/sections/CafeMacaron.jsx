import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone } from 'lucide-react';
import { Aperture, Button, Img, Reveal, SplitText } from '../components/ui/primitives';
import { CAFE_MACARON } from '../data/content';
import { IMG } from '../data/images';
import { LINKS, RESERVATIONS } from '../data/site';

export default function CafeMacaron() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const insetY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="cafe-macaron" ref={ref} className="relative bg-ivory pb-28 pt-28 sm:pb-36 sm:pt-36 lg:pb-44" aria-labelledby="cafe-title">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal y={14}><p className="kicker">Beside the pool</p></Reveal>
            <SplitText id="cafe-title" text="Café Macaron" className="mt-3 font-serif text-display-xl font-normal text-emerald" />
          </div>
          <Reveal delay={0.2} className="lg:pb-5">
            <p className="max-w-xs text-[15px] leading-relaxed text-charcoal/70">Our epicurean multi-cuisine café, cocooned next to the swimming pool and the vibrant courtyard.</p>
          </Reveal>
        </div>
      </div>

      {/* Official Café Macaron photograph, wide and slowly breathing */}
      <div className="wrap mt-12 lg:mt-16">
        <Aperture
          image={IMG.cafeMacaron}
          sizes="(min-width:1360px) 1300px, 100vw"
          className="aspect-[4/5] w-full rounded-[4px] sm:aspect-[16/9]"
          imgClassName="motion-safe:animate-breathe"
          from="inset(18% 18% 18% 18%)"
          parallax={6}
        />
      </div>

      <div className="wrap relative mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:col-start-2">
          <Reveal>
            <p className="font-serif text-[1.3rem] leading-[1.7] text-charcoal/85 sm:text-[1.45rem]">{CAFE_MACARON.text}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-gold-dark" aria-label="Occasions at Café Macaron">
              {CAFE_MACARON.occasions.map((o) => (
                <li key={o} className="flex items-center gap-6 after:h-1 after:w-1 after:rounded-full after:bg-gold last:after:hidden">{o}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={LINKS.enquireDining} variant="emerald">Reserve a table</Button>
              <Button href={RESERVATIONS.phoneHref} variant="dark" icon={Phone}>Call reservations</Button>
            </div>
          </Reveal>
        </div>
        <motion.div style={{ y: insetY }} className="hidden lg:col-span-3 lg:col-start-9 lg:block">
          <div className="overflow-hidden rounded-[3px] shadow-[0_40px_80px_-40px_rgba(11,33,28,0.6)]">
            <Img image={IMG.cafeInterior} sizes="25vw" className="aspect-[4/5] w-full object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
