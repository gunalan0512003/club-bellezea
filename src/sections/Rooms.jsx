import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Phone } from 'lucide-react';
import { Aperture, Button, Img, Reveal, SectionHeading, Stagger, EASE } from '../components/ui/primitives';
import { ROOMS, ROOMS_INTRO } from '../data/content';
import { IMG } from '../data/images';
import { LINKS, RESERVATIONS } from '../data/site';

/** One room as a cinematic chapter: a wide official photograph with the room's story overlapping it. */
function RoomChapter({ room, reverse, onOpen }) {
  return (
    <article id={`${room.id}-room`} aria-labelledby={`${room.id}-title`} className="relative grid items-center gap-0 lg:grid-cols-12">
      <div className={`group relative lg:col-span-8 ${reverse ? 'lg:col-start-5' : 'lg:col-start-1'} lg:row-start-1`}>
        <Aperture
          image={room.image}
          sizes="(min-width:1024px) 66vw, 100vw"
          className="aspect-[4/5] w-full rounded-[4px] sm:aspect-[16/10]"
          parallax={8}
          hoverZoom
          from={reverse ? 'inset(0% 0% 0% 35%)' : 'inset(0% 35% 0% 0%)'}
        />
      </div>

      <Reveal
        delay={0.25}
        className={`relative z-10 -mt-24 mx-4 bg-pearl p-7 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] sm:mx-10 sm:p-11 lg:mx-0 lg:mt-0 lg:col-span-5 lg:row-start-1 ${
          reverse ? 'lg:col-start-1' : 'lg:col-start-8'
        }`}
      >
        <p className="kicker">{room.tag}</p>
        <h3 id={`${room.id}-title`} className="mt-3 font-serif text-display-sm text-emerald">{room.name}</h3>
        <p className="mt-5 leading-relaxed text-charcoal/80">{room.description}</p>
        <Stagger as="ul" gap={0.05} className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {room.features.map(({ icon: Icon, label }) => (
            <Stagger.Item as="li" y={10} key={label} className="flex items-center gap-3 text-[15px] text-charcoal/85">
              <Icon className="h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
              {label}
            </Stagger.Item>
          ))}
        </Stagger>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={LINKS.booking}>Book now</Button>
          <Button onClick={() => onOpen(room)} variant="dark" aria-haspopup="dialog">View room</Button>
        </div>
      </Reveal>
    </article>
  );
}

function RoomDialog({ room, onClose }) {
  const closeRef = useRef(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-midnight/80 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="room-dialog-title"
        className="relative grid max-h-[92svh] w-full max-w-5xl overflow-y-auto bg-pearl md:grid-cols-2"
        initial={{ y: 60, opacity: 0, clipPath: 'inset(8% 6% 8% 6%)' }}
        animate={{ y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-72 overflow-hidden bg-emerald md:h-full md:min-h-[540px]">
          <AnimatePresence mode="wait">
            <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
              <Img image={room.images[i]} eager sizes="(min-width:768px) 50vw, 100vw" className="h-full w-full object-cover" />
            </motion.div>
          </AnimatePresence>
          {room.images.length > 1 && (
            <div className="absolute bottom-4 left-4 flex gap-2">
              {room.images.map((img, n) => (
                <button
                  key={img.key}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Show photo ${n + 1} of ${room.images.length}`}
                  aria-pressed={i === n}
                  className={`h-14 w-20 overflow-hidden border-2 transition ${i === n ? 'border-gold' : 'border-pearl/40 opacity-70 hover:opacity-100'}`}
                >
                  <Img image={img} sizes="80px" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="p-7 sm:p-11">
          <p className="kicker">{room.tag}</p>
          <h3 id="room-dialog-title" className="mt-3 font-serif text-display-sm text-emerald">{room.name}</h3>
          <p className="mt-5 leading-relaxed text-charcoal/80">{room.description}</p>
          <h4 className="mt-8 font-serif text-lg text-emerald">In your room</h4>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {room.features.map(({ label }) => (
              <li key={label} className="flex items-center gap-3 text-[15px] text-charcoal/85">
                <Check className="h-4 w-4 text-gold-dark" aria-hidden="true" /> {label}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={LINKS.booking}>Book now</Button>
            <Button href={RESERVATIONS.phoneHref} variant="dark" icon={Phone}>Call reservations</Button>
          </div>
          <p className="mt-5 text-sm text-charcoal/60">
            Or email <a className="underline decoration-gold underline-offset-4 hover:text-emerald" href={LINKS.enquireStay}>{RESERVATIONS.email}</a>
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-pearl/95 text-emerald shadow-lg transition hover:bg-gold"
        >
          <X className="h-5 w-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Rooms() {
  const [openRoom, setOpenRoom] = useState(null);
  const close = useCallback(() => setOpenRoom(null), []);

  return (
    <section id="rooms" className="grain relative bg-emerald py-28 text-pearl sm:py-36 lg:py-44" aria-labelledby="rooms-title">
      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="rooms-title" light kicker="Rooms" title="Your private retreat, away from the din of the city" size="lg" />
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.15}><p className="body-lg text-pearl/75">{ROOMS_INTRO}</p></Reveal>
            <Reveal delay={0.25}>
              <div className="mt-8 flex gap-3" aria-label="More room photographs">
                {[IMG.queenRoom, IMG.twinRoom].map((img) => (
                  <div key={img.key} className="group w-1/2 overflow-hidden rounded-[3px]">
                    <Img image={img} sizes="(min-width:1024px) 18vw, 45vw" className="aspect-[3/2] w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.07]" />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 space-y-28 sm:space-y-36 lg:mt-32 lg:space-y-44">
          {ROOMS.map((room, i) => (
            <RoomChapter key={room.id} room={room} reverse={i % 2 === 1} onOpen={setOpenRoom} />
          ))}
        </div>
      </div>

      <AnimatePresence>{openRoom && <RoomDialog room={openRoom} onClose={close} />}</AnimatePresence>
    </section>
  );
}
