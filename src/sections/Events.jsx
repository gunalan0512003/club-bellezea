import { Mail, Phone } from 'lucide-react';
import { Aperture, Button, Img, Reveal, SectionHeading, Stagger } from '../components/ui/primitives';
import { EVENT_SPACES, EVENT_TYPES } from '../data/content';
import { IMG } from '../data/images';
import { LINKS, RESERVATIONS } from '../data/site';

export default function Events() {
  return (
    <section id="events" className="relative bg-ivory py-28 sm:py-36 lg:py-44" aria-labelledby="events-title">
      <div className="wrap">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Official "Celebrate with Elegance" photograph */}
          <div className="lg:col-span-7">
            <Aperture
              image={IMG.restaurantEvening}
              sizes="(min-width:1024px) 58vw, 100vw"
              className="aspect-[4/5] w-full rounded-[4px] sm:aspect-[4/3] lg:aspect-[5/6]"
              from="inset(0% 0% 0% 100%)"
              parallax={10}
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <SectionHeading
              id="events-title"
              kicker="Events & celebrations"
              title="Celebrate with elegance"
              description="Birthdays and anniversaries, office victories, alumni reunions and conferences — hosted in graceful halls and well-equipped meeting spaces."
            />
            <Stagger as="dl" gap={0.08} className="mt-10 border-t border-emerald/15">
              {EVENT_TYPES.map((ev) => (
                <Stagger.Item key={ev.title} y={14} className="group border-b border-emerald/15 py-5">
                  <dt className="font-serif text-xl text-emerald transition-transform duration-700 ease-luxe group-hover:translate-x-2">{ev.title}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-charcoal/70">{ev.text}</dd>
                </Stagger.Item>
              ))}
            </Stagger>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href={LINKS.enquireEvent} variant="emerald" icon={Mail}>Plan your event</Button>
                <Button href={RESERVATIONS.phoneHref} variant="dark" icon={Phone}>Call us</Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Event spaces */}
        <div className="mt-24 grid gap-5 sm:grid-cols-2 lg:mt-32 lg:grid-cols-4">
          {[{ name: 'The banqueting hall', image: IMG.banquetHall }, ...EVENT_SPACES].map((s, i) => (
            <Reveal key={s.image.key} delay={i * 0.08} as="figure" className={`group ${i % 2 ? 'lg:mt-16' : ''}`}>
              <div className="overflow-hidden rounded-[3px]">
                <Img image={s.image} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.07]" />
              </div>
              <figcaption className="mt-4 flex items-center gap-3 font-serif text-lg text-emerald">
                <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-10" aria-hidden="true" />
                {s.name}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
