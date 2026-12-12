import { Mail } from 'lucide-react';
import { Aperture, Button, Img, Reveal, SplitText, Stagger } from '../components/ui/primitives';
import { WELLNESS } from '../data/content';
import { IMG } from '../data/images';
import { LINKS } from '../data/site';

export default function Wellness() {
  return (
    <section id="wellness" className="grain relative bg-midnight text-pearl" aria-labelledby="wellness-title">
      {/* Official "Where Silence Restores the Soul" photograph — the quietest moment on the page */}
      <div className="relative">
        <Aperture
          image={IMG.spaMassage}
          sizes="100vw"
          className="h-[92svh] min-h-[580px] w-full"
          imgClassName="motion-safe:animate-breathe"
          from="inset(50% 0% 50% 0%)"
          parallax={10}
        >
          <div className="absolute inset-0 bg-midnight/45" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,33,28,0.85)_80%)]" aria-hidden="true" />
        </Aperture>
        <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
          <div className="max-w-3xl">
            <Reveal y={14}><p className="kicker-light">Wellness</p></Reveal>
            <SplitText id="wellness-title" text="Where silence restores the soul" stagger={0.09} className="mt-5 font-serif text-display-lg font-normal italic text-pearl" />
            <Reveal delay={0.4}>
              <p className="body-lg mx-auto mt-7 max-w-prose text-pearl/80">
                Unhurried treatments at the spa and salon, warm water in the indoor heated pool, and evenings by the outdoor pool.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="wrap py-24 sm:py-32">
        <Stagger className="grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12" gap={0.12}>
          {WELLNESS.map((w, i) => (
            <Stagger.Item as="article" key={w.title} className={`group ${i === 1 ? 'md:mt-20' : ''}`}>
              <div className="overflow-hidden rounded-t-full border border-gold/30 p-2">
                <div className="overflow-hidden rounded-t-full">
                  <Img image={w.image} sizes="(min-width:768px) 30vw, 100vw" className="aspect-[3/4] w-full object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.08]" />
                </div>
              </div>
              <h3 className="mt-6 font-serif text-2xl text-pearl">{w.title}</h3>
              <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-pearl/65">{w.text}</p>
            </Stagger.Item>
          ))}
        </Stagger>
        <Reveal className="mt-16 flex justify-center">
          <Button href={LINKS.enquireWellness} variant="light" icon={Mail}>Enquire about the spa</Button>
        </Reveal>
      </div>
    </section>
  );
}
