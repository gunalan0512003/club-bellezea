import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarCheck, Mail, MessageSquareText, Phone } from 'lucide-react';
import { Img, Reveal, Rule, SplitText, Stagger } from '../components/ui/primitives';
import { IMG } from '../data/images';
import { LINKS, RESERVATIONS } from '../data/site';

const ACTIONS = [
  { title: 'Book your stay', text: 'Check availability and book online.', href: LINKS.booking, icon: CalendarCheck, external: true, primary: true },
  { title: 'Call reservations', text: RESERVATIONS.phone, href: RESERVATIONS.phoneHref, icon: Phone },
  { title: 'Email reservations', text: RESERVATIONS.email, href: RESERVATIONS.emailHref, icon: Mail },
  { title: 'Enquire now', text: 'Events, dining, spa or a special request.', href: LINKS.enquire, icon: MessageSquareText },
];

export default function Reservations() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section id="reservations" ref={ref} className="relative overflow-hidden py-28 sm:py-36 lg:py-44" aria-labelledby="reservations-title">
      <motion.div style={{ y, scale }} className="absolute inset-0 -top-[14%] h-[128%]">
        <Img image={IMG.poolPanorama} sizes="100vw" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-midnight/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,33,28,0.9)_80%)]" aria-hidden="true" />

      <div className="wrap relative text-center">
        <Reveal y={14}><p className="kicker-light">Reservations</p></Reveal>
        <SplitText id="reservations-title" text="Your escape awaits" className="mt-5 font-serif text-display-lg font-normal text-pearl" />
        <Rule light className="mx-auto mt-8 origin-center" />
        <Reveal delay={0.2}>
          <p className="body-lg mx-auto mt-8 max-w-prose text-pearl/80">
            Our reservations team will help you plan your stay, a table at Café Macaron or your next celebration.
          </p>
        </Reveal>

        <Stagger gap={0.1} delay={0.2} className="mx-auto mt-14 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
          {ACTIONS.map(({ title, text, href, icon: Icon, external, primary }) => (
            <Stagger.Item key={title}>
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className={`group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[4px] border p-6 transition-all duration-500 ease-luxe hover:-translate-y-1 ${
                  primary ? 'border-gold bg-gold text-midnight' : 'border-pearl/20 bg-midnight/40 text-pearl backdrop-blur-sm hover:border-gold/70'
                }`}
              >
                <Icon className={`h-6 w-6 transition-transform duration-500 group-hover:scale-110 ${primary ? '' : 'text-gold'}`} strokeWidth={1.4} aria-hidden="true" />
                <span>
                  <span className="block font-serif text-[1.35rem] leading-tight">{title}</span>
                  <span className={`mt-1.5 block break-words text-[14px] ${primary ? 'text-midnight/75' : 'text-pearl/70'}`}>{text}</span>
                </span>
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </Stagger.Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
