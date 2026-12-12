import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Aperture, Img, Reveal, Rule, SplitText, TextLink } from '../components/ui/primitives';
import { IMG } from '../data/images';
import { INTRO } from '../data/content';

export default function Intro() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const floatY = useTransform(scrollYProgress, [0, 1], [60, -90]);
  const wordX = useTransform(scrollYProgress, [0, 1], ['6%', '-14%']);

  return (
    <section id="intro" ref={ref} className="relative overflow-hidden bg-pearl py-28 sm:py-36 lg:py-44" aria-labelledby="intro-title">
      {/* Oversized wordmark drifting behind the content */}
      <motion.p
        style={{ x: wordX }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-0 select-none whitespace-nowrap font-serif text-[30vw] italic leading-none text-emerald/[0.035] lg:text-[22rem]"
      >
        Bellezea
      </motion.p>

      <div className="wrap relative grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <Reveal y={14}><p className="kicker">Nambiar Club Bellezea</p></Reveal>
          <SplitText id="intro-title" text={INTRO.title} className="mt-5 font-serif text-display-md font-normal text-emerald" />
          <Rule className="mt-9" />
          <Reveal delay={0.15}>
            <p className="mt-9 max-w-[38rem] font-serif text-[1.3rem] leading-[1.7] text-charcoal/85 sm:text-[1.45rem]">{INTRO.text}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <TextLink href="#rooms">See the rooms</TextLink>
              <TextLink href="#amenities">Explore the club</TextLink>
            </div>
          </Reveal>
        </div>

        {/* Arched photograph pair */}
        <div className="relative mx-auto w-full max-w-[560px] pb-16 lg:col-span-5 lg:row-start-1 lg:mx-0 lg:pb-0">
          <div className="absolute -left-4 -top-4 h-[92%] w-[80%] rounded-t-full border border-gold/50 sm:-left-6 sm:-top-6" aria-hidden="true" />
          <Aperture
            image={IMG.accommodation}
            sizes="(min-width:1024px) 34vw, 80vw"
            className="aspect-[4/5] w-[80%] rounded-t-full rounded-b-[6px] shadow-[0_40px_80px_-40px_rgba(11,33,28,0.6)]"
            from="inset(30% 20% 0% 20%)"
          />
          <motion.div
            style={{ y: floatY }}
            className="absolute -bottom-2 right-0 w-[48%] overflow-hidden rounded-[6px] border-[8px] border-pearl shadow-[0_30px_60px_-30px_rgba(11,33,28,0.7)]"
          >
            <Img image={IMG.cafeInterior} sizes="(min-width:1024px) 18vw, 45vw" className="aspect-[3/4] w-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
