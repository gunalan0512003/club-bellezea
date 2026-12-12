import { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Curtain from './components/layout/Curtain';
import ScrollProgress from './components/layout/ScrollProgress';
import BookingBar from './components/layout/BookingBar';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import Rooms from './sections/Rooms';
import CafeMacaron from './sections/CafeMacaron';
import Dining from './sections/Dining';
import Amenities from './sections/Amenities';
import Experiences from './sections/Experiences';
import Events from './sections/Events';
import Wellness from './sections/Wellness';
import Accommodation from './sections/Accommodation';
import Gallery from './sections/Gallery';
import Services from './sections/Services';
import Reservations from './sections/Reservations';

// True once the opening curtain has parted — the hero waits for it.
const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  // Smooth in-page navigation that also moves keyboard focus to the target section.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const el = id.length > 1 && document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-midnight">
          Skip to content
        </a>
        <Curtain onDone={() => setIntroDone(true)} />
        <ScrollProgress />
        <Navbar />
        <main id="main">
          <Hero />
          <Intro />
          <Rooms />
          <CafeMacaron />
          <Dining />
          <Amenities />
          <Experiences />
          <Events />
          <Wellness />
          <Accommodation />
          <Gallery />
          <Services />
          <Reservations />
        </main>
        <Footer />
        <BookingBar />
      </IntroContext.Provider>
    </MotionConfig>
  );
}
