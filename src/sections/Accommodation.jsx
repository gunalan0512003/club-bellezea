import { useState } from 'react';
import { Button, Img, Reveal, SectionHeading } from '../components/ui/primitives';
import { ACCOMMODATION } from '../data/content';

/**
 * The official "Peace & Privacy" trio with its three official portrait photographs.
 * Desktop: the panel you point at or tab to opens wider; the others recede.
 */
export default function Accommodation() {
  const [active, setActive] = useState(0);

  return (
    <section id="accommodation" className="relative bg-pearl py-28 sm:py-36 lg:py-44" aria-labelledby="accommodation-title">
      <div className="wrap">
        <SectionHeading id="accommodation-title" align="center" kicker="Stay, dine, unwind" title="Peace and privacy, revel them with us" />

        <Reveal delay={0.1} className="mt-16 lg:mt-20">
          <ul className="flex flex-col gap-5 lg:h-[680px] lg:flex-row lg:gap-4">
            {ACCOMMODATION.map((a, i) => {
              const on = i === active;
              return (
                <li
                  key={a.title}
                  onMouseEnter={() => setActive(i)}
                  onFocusCapture={() => setActive(i)}
                  className={`group relative isolate aspect-[4/5] overflow-hidden rounded-[4px] bg-emerald transition-[flex-grow] duration-[1100ms] ease-luxe sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-w-0 ${
                    on ? 'lg:flex-[2.3]' : 'lg:flex-1'
                  }`}
                >
                  <Img
                    image={a.image}
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className={`absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1800ms] ease-luxe ${on ? 'scale-100' : 'scale-[1.08]'}`}
                  />
                  <div
                    className={`absolute inset-0 -z-10 bg-gradient-to-t from-midnight/90 via-midnight/25 to-transparent transition-opacity duration-700 ${on ? 'opacity-100' : 'lg:opacity-80'}`}
                    aria-hidden="true"
                  />
                  <div className="flex h-full flex-col justify-end p-7 sm:p-9">
                    <h3 className="font-serif text-[2rem] leading-tight text-pearl">{a.title}</h3>
                    <div className={`grid transition-all duration-700 ease-luxe lg:grid-rows-[0fr] lg:opacity-0 ${on ? 'lg:grid-rows-[1fr] lg:opacity-100' : ''}`}>
                      <div className="overflow-hidden">
                        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-pearl/80">{a.text}</p>
                        <div className="mt-6">
                          <Button href={a.href}>{a.cta}</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="pointer-events-none absolute inset-3 rounded-[2px] border border-gold/0 transition-colors duration-700 group-hover:border-gold/45" aria-hidden="true" />
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
