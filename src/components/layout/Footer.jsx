import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import Logo from '../ui/Logo';
import SocialIcon from '../ui/SocialIcons';
import { Button } from '../ui/primitives';
import { ADDRESS, LINKS, RESERVATIONS, SOCIAL } from '../../data/site';

const COLUMNS = [
  {
    title: 'Stay',
    links: [
      { label: 'Premium Room', href: '#premium-room' },
      { label: 'Standard Room', href: '#standard-room' },
      { label: 'Accommodation', href: '#accommodation' },
      { label: 'Services', href: '#services' },
    ],
  },
  {
    title: 'Dine',
    links: [
      { label: 'Café Macaron', href: '#cafe-macaron' },
      { label: 'Restaurant & Bar', href: '#dining' },
      { label: 'Café, Bistro & Lounge', href: '#dining' },
      { label: 'In-room dining', href: '#services' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Amenities', href: '#amenities' },
      { label: 'Sport & recreation', href: '#experiences' },
      { label: 'Events', href: '#events' },
      { label: 'Wellness', href: '#wellness' },
      { label: 'Gallery', href: '#gallery' },
    ],
  },
];

function FooterLink({ href, children }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group relative inline-block text-[15px] text-pearl/70 transition-colors duration-300 hover:text-gold-light"
    >
      {children}
      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="grain relative overflow-hidden bg-midnight pb-[env(safe-area-inset-bottom)] text-pearl">
      <div className="wrap relative pt-20 sm:pt-24 lg:pt-28">
        {/* Reservations band */}
        <div className="grid gap-10 border-b border-pearl/10 pb-14 sm:pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="kicker-light">Reservations</p>
            <a
              href={RESERVATIONS.phoneHref}
              aria-label={`Call reservations on ${RESERVATIONS.phone}`}
              className="mt-4 inline-flex items-center gap-4 font-serif text-display-md text-pearl transition-colors duration-500 hover:text-gold-light"
            >
              <Phone className="h-6 w-6 shrink-0 text-gold sm:h-7 sm:w-7" strokeWidth={1.4} aria-hidden="true" />
              {RESERVATIONS.phone}
            </a>
            <br />
            <a
              href={RESERVATIONS.emailHref}
              aria-label={`Email reservations at ${RESERVATIONS.email}`}
              className="mt-3 inline-flex items-center gap-4 font-serif text-lg italic text-pearl/75 transition-colors duration-500 hover:text-gold-light sm:text-2xl"
            >
              <Mail className="h-5 w-5 shrink-0 text-gold sm:h-6 sm:w-6" strokeWidth={1.4} aria-hidden="true" />
              <span className="break-all">{RESERVATIONS.email}</span>
            </a>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end lg:pb-1">
            <Button href={LINKS.booking}>Book your stay</Button>
            <Button href={LINKS.enquire} variant="light" icon={Mail}>Enquire now</Button>
          </div>
        </div>

        {/* Brand | Stay · Dine · Discover · Visit — four even columns beside the brand on desktop, 2 × 2 on phones. */}
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4 lg:pr-6">
            <Logo className="h-14 sm:h-16" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-pearl/65">
              Welcome to the world of glorious indulgence — a Nambiar Builders hospitality destination in Bengaluru.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Nambiar Builders on ${s.name} (opens in a new tab)`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 text-gold transition-all duration-500 ease-luxe hover:-translate-y-1 hover:bg-gold hover:text-midnight"
                >
                  <SocialIcon name={s.name} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-11 md:grid-cols-[1fr_1fr_1fr_1.35fr] lg:col-span-8 lg:gap-x-10">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-serif text-lg italic text-gold">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}><FooterLink href={l.href}>{l.label}</FooterLink></li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="font-serif text-lg italic text-gold">Visit</h3>
              <address className="mt-5 flex gap-3 text-[15px] not-italic leading-relaxed text-pearl/75">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{ADDRESS.lines[0]}, {ADDRESS.lines[1]}</span>
              </address>
              <div className="mt-3 pl-7"><FooterLink href={ADDRESS.map}>View on map</FooterLink></div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-pearl/10 py-8 text-[13px] text-pearl/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Nambiar Builders Pvt. Ltd. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><FooterLink href={LINKS.privacy}>Privacy policy</FooterLink></li>
            <li><FooterLink href={LINKS.cookies}>Cookie policy</FooterLink></li>
            <li><FooterLink href={LINKS.disclaimer}>Disclaimer</FooterLink></li>
            <li><FooterLink href={LINKS.hospitality}>nambiarbuilders.com</FooterLink></li>
          </ul>
          <a href="#home" className="group inline-flex items-center gap-2 text-pearl/70 hover:text-gold-light">
            Back to top
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-pearl/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-gold">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
