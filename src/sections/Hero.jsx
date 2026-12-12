import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import { Button, Img, SplitText, EASE } from '../components/ui/primitives';
import { IMG } from '../data/images';
import { LINKS, RESERVATIONS } from '../data/site';
import { useIntroDone } from '../App';

const HEADLINE =
  'mt-4 max-w-[13ch] font-serif text-display-hero font-normal text-pearl [text-shadow:0_2px_28px_rgba(11,33,28,0.45)] [text-wrap:wrap] sm:mt-5';

export default function Hero() {
  const ref = useRef(null);
  const ready = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const show = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1.1, delay, ease: EASE },
  });

  return (
    // min-h (not a fixed height): if the copy is ever taller than the screen, the hero grows
    // instead of pushing the headline up under the fixed navbar.
    <section id="home" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-midnight" aria-labelledby="hero-title">
      {/* Official hero photograph: parallax + slow cinematic zoom */}
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <div className={`h-full w-full ${ready ? 'motion-safe:animate-kenburns' : 'scale-[1.14]'}`}>
          <Img image={IMG.hero} eager sizes="100vw" className="h-full w-full object-cover" />
        </div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-midnight/45" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/30 to-transparent" aria-hidden="true" />

      {/* Top padding clears the fixed navbar (90px on phones, 114px on desktop) with room to spare. */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="wrap relative z-10 flex flex-1 flex-col justify-end pb-20 pt-36 sm:pb-24 lg:pb-16 lg:pt-36"
      >
        <motion.p className="kicker-light text-base sm:text-lg" {...show(0.1)}>
          Luxury hospitality and club, Bengaluru
        </motion.p>

        {ready ? (
          <SplitText
            as="h1"
            id="hero-title"
            immediate
            delay={0.2}
            stagger={0.06}
            text="An experience beyond the ordinary"
            className={HEADLINE}
          />
        ) : (
          <h1 id="hero-title" className={`${HEADLINE} opacity-0`}>
            An experience beyond the ordinary
          </h1>
        )}

        <div className="mt-7 grid gap-10 sm:mt-9 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.div {...show(0.9)}>
            <p className="body-lg max-w-[34rem] text-pearl/85">
              A luxury hospitality and club destination in Bengaluru — serene rooms, Café Macaron by the pool,
              indoor and outdoor swimming, spa and salon, sport, and elegant spaces for every celebration.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <Button href={LINKS.booking}>Book your stay</Button>
              <Button href={RESERVATIONS.phoneHref} variant="light" icon={Phone}>Call reservations</Button>
            </div>
          </motion.div>

          <motion.dl {...show(1.1)} className="hidden border-l border-gold/40 pl-8 text-sm text-pearl/75 lg:block">
            <dt className="kicker-light text-base">Reservations</dt>
            <dd className="mt-3">
              <a href={RESERVATIONS.phoneHref} className="flex items-center gap-3 transition-colors hover:text-gold-light">
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" /> {RESERVATIONS.phone}
              </a>
            </dd>
            <dd className="mt-2">
              <a href={RESERVATIONS.emailHref} className="flex items-center gap-3 transition-colors hover:text-gold-light">
                <Mail className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" /> {RESERVATIONS.email}
              </a>
            </dd>
          </motion.dl>
        </div>
      </motion.div>

      <motion.a
        href="#intro"
        aria-label="Scroll to the introduction"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span className="relative block h-14 w-px overflow-hidden bg-pearl/25">
          <span className="absolute left-0 top-0 block h-1/2 w-px animate-drip bg-gold" />
        </span>
      </motion.a>
    </section>
  );
}
