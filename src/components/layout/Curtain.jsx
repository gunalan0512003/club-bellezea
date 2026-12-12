import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE, SILK } from '../ui/primitives';

/**
 * Opening page transition: the club's emblem on a midnight curtain, a
 * champagne line draws across, then the curtain parts like cinema letterbox
 * bars to reveal the hero photograph. Shown once per visit.
 */
export default function Curtain({ onDone }) {
  const reduce = useReducedMotion();
  const seen = (() => {
    try { return sessionStorage.getItem('cb-curtain') === '1'; } catch { return false; }
  })();
  const [show, setShow] = useState(!reduce && !seen);

  useEffect(() => {
    if (!show) { onDone(); return; }
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => {
      setShow(false);
      try { sessionStorage.setItem('cb-curtain', '1'); } catch { /* storage unavailable */ }
    }, 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = '';
        onDone();
      }}
    >
      {show && (
        <motion.div key="curtain" className="fixed inset-0 z-[150]" aria-hidden="true">
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-midnight"
            exit={{ y: '-100%' }}
            transition={{ duration: 1.1, ease: SILK }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-midnight"
            exit={{ y: '100%' }}
            transition={{ duration: 1.1, ease: SILK }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <img src="/brand/club-bellezea-logo-light.svg" alt="" width="250" height="110" className="h-20 w-auto sm:h-24" />
            <motion.span
              className="mt-8 block h-px w-40 origin-left bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.2, ease: SILK }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
