import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, Mail } from 'lucide-react';
import Logo from '../ui/Logo';
import { Button, EASE, SILK } from '../ui/primitives';
import { NAV, LINKS, RESERVATIONS } from '../../data/site';
import { useIntroDone } from '../../App';

export default function Navbar() {
  const introDone = useIntroDone();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Solid after the hero; tucks away while scrolling down, returns on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > 600 && y > last + 4);
      if (y < last - 4 || y < 600) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav item for the section in view.
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
    <motion.header
      className={`fixed inset-x-0 top-0 z-[65] transition-[background-color,padding,box-shadow] duration-700 ease-luxe ${
        scrolled && !open ? 'bg-midnight/90 py-3 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md' : 'py-5 lg:py-7'
      }`}
      initial={{ y: -40, opacity: 0 }}
      animate={introDone ? { y: hidden && !open ? '-110%' : 0, opacity: 1 } : { y: -40, opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {!scrolled && <div className="pointer-events-none absolute inset-0 -z-10 h-[160%] bg-gradient-to-b from-midnight/60 to-transparent" aria-hidden="true" />}
      <nav className="wrap flex items-center justify-between gap-6" aria-label="Main">
        <a href="#home" className="relative z-[70] rounded" aria-label="Nambiar Club Bellezea — back to top">
          <Logo className={`transition-all duration-700 ease-luxe ${scrolled ? 'h-10 lg:h-11' : 'h-12 lg:h-[58px]'}`} />
        </a>

        <ul className="hidden items-center gap-7 xl:flex">
          {NAV.map((item) => {
            const on = active === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={on ? 'true' : undefined}
                  className={`group relative py-2 text-[15px] transition-colors duration-300 ${on ? 'text-gold-light' : 'text-pearl/80 hover:text-pearl'}`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-luxe ${on ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={RESERVATIONS.phoneHref}
            className="hidden h-[50px] w-[50px] items-center justify-center rounded-full border border-pearl/25 text-pearl transition-colors duration-500 hover:border-gold hover:text-gold md:flex"
            aria-label={`Call reservations on ${RESERVATIONS.phone}`}
            title={`Call reservations · ${RESERVATIONS.phone}`}
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </a>
          <Button href={LINKS.booking} className="hidden sm:inline-flex">Book your stay</Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative z-[70] flex h-[50px] w-[50px] items-center justify-center rounded-full border border-gold/50 text-pearl transition-colors hover:bg-gold hover:text-midnight xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

    </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="grain fixed inset-0 z-[64] flex flex-col overflow-y-auto bg-midnight px-6 pb-10 pt-28 xl:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: SILK }}
          >
            <ul className="relative">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: EASE }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-pearl/10 py-3.5 font-serif text-[2rem] leading-tight text-pearl transition-colors hover:text-gold sm:text-[2.5rem]"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="relative mt-10 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Button href={LINKS.booking} className="w-full">Book your stay</Button>
              <div className="grid grid-cols-2 gap-3">
                <Button href={RESERVATIONS.phoneHref} variant="light" icon={Phone}>Call</Button>
                <Button href={RESERVATIONS.emailHref} variant="light" icon={Mail}>Email</Button>
              </div>
              <p className="pt-2 text-center text-sm leading-relaxed text-pearl/60">{RESERVATIONS.phone}<br />{RESERVATIONS.email}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
