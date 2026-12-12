import { Reveal, SectionHeading, Stagger, TextLink } from '../components/ui/primitives';
import { SERVICES } from '../data/content';
import { LINKS, RESERVATIONS } from '../data/site';

export default function Services() {
  return (
    <section id="services" className="relative bg-ivory py-28 sm:py-36 lg:py-44" aria-labelledby="services-title">
      <div className="wrap">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                id="services-title"
                kicker="Services"
                title="Everything taken care of"
                description="From the airport transfer to the cot by your bed, our team looks after the details so your time here is simply yours."
              />
              <Reveal delay={0.25}>
                <div className="mt-9 flex flex-col items-start gap-4">
                  <TextLink href={RESERVATIONS.phoneHref}>Call {RESERVATIONS.phone}</TextLink>
                  <TextLink href={LINKS.enquire}>Email {RESERVATIONS.email}</TextLink>
                </div>
              </Reveal>
            </div>
          </div>

          <Stagger as="ul" gap={0.06} className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {SERVICES.map(({ icon: Icon, title }) => (
              <Stagger.Item as="li" key={title} y={18} className="group flex items-center gap-5 border-b border-emerald/10 py-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold-dark transition-all duration-700 ease-luxe group-hover:rotate-[20deg] group-hover:border-emerald group-hover:bg-emerald group-hover:text-gold">
                  <Icon className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <span className="font-serif text-[1.25rem] leading-snug text-emerald">{title}</span>
              </Stagger.Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
