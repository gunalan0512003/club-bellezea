import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Mail, CalendarCheck } from 'lucide-react';
import { LINKS, RESERVATIONS } from '../../data/site';
import { EASE } from '../ui/primitives';

/** Phones and small tablets: a reservations bar that appears once the hero has scrolled away and hides at the footer. */
export default function BookingBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      // Hide once the footer (which has its own Book / Enquire buttons) comes into view.
      const footer = document.querySelector('footer');
      const footerInView = footer ? footer.getBoundingClientRect().top < window.innerHeight - 80 : false;
      setShow(window.scrollY > window.innerHeight * 0.8 && !footerInView);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const item = 'flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 text-[12px] font-medium';
  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Reservations"
          className="fixed inset-x-3 bottom-3 z-[60] flex overflow-hidden rounded-2xl border border-gold/25 bg-midnight/95 text-pearl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md lg:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <a href={RESERVATIONS.phoneHref} className={item} aria-label={`Call reservations on ${RESERVATIONS.phone}`}>
            <Phone className="h-[18px] w-[18px] text-gold" strokeWidth={1.6} aria-hidden="true" /> Call
          </a>
          <a href={RESERVATIONS.emailHref} className={`${item} border-x border-pearl/10`} aria-label={`Email reservations at ${RESERVATIONS.email}`}>
            <Mail className="h-[18px] w-[18px] text-gold" strokeWidth={1.6} aria-hidden="true" /> Email
          </a>
          <a href={LINKS.booking} target="_blank" rel="noopener noreferrer" className={`${item} bg-gold text-midnight`}>
            <CalendarCheck className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" /> Book your stay
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
