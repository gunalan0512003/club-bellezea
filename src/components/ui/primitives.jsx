import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];
export const SILK = [0.65, 0, 0.35, 1];

/** Fade + rise on scroll. MotionConfig reducedMotion="user" removes the movement for reduced-motion visitors. */
export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Container that staggers its <Stagger.Item> children into view. */
export function Stagger({ children, className = '', as = 'div', gap = 0.08, delay = 0, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
Stagger.Item = function StaggerItem({ children, className = '', as = 'div', y = 28, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/**
 * Elegant text reveal: each word rises out of its own mask.
 * Screen readers get the whole sentence once (aria-label), not word by word.
 */
export function SplitText({ text, as = 'h2', className = '', delay = 0, stagger = 0.045, immediate = false, ...rest }) {
  const Tag = motion[as] ?? motion.h2;
  const words = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } };
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      {...trigger}
      {...rest}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={w + i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '108%' }, show: { y: '0%', transition: { duration: 1.1, ease: EASE } } }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Responsive, lazy image. Blurred placeholder while loading (when optimised),
 * focal point per photo, and a quiet branded panel if a source ever fails —
 * never a different photograph.
 */
export function Img({ image, className = '', sizes = '100vw', eager = false, style, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (!image || failed) {
    return <div role="img" aria-label={image?.alt ?? ''} className={`bg-gradient-to-br from-emerald-soft via-emerald to-midnight ${className}`} />;
  }
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchpriority={eager ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={className}
      style={{
        objectPosition: image.focus,
        ...(image.lqip
          ? { backgroundImage: `url(${image.lqip})`, backgroundSize: 'cover', backgroundPosition: image.focus ?? 'center' }
          : { backgroundColor: '#16392F' }),
        ...style,
      }}
      {...rest}
    />
  );
}

/**
 * The site's signature: a cinematic "aperture" reveal.
 * The frame opens from a narrow window to full size, the photograph settles
 * from a slow zoom, and it drifts with a gentle parallax while you scroll.
 * The photo itself is never altered — only framed and moved.
 */
export function Aperture({
  image,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  eager = false,
  parallax = 10,
  from = 'inset(12% 9% 12% 9%)',
  delay = 0,
  hoverZoom = false,
  children,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: from }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.6, delay, ease: SILK }}
    >
      <motion.div
        className="absolute inset-x-0"
        style={{ y: parallax ? y : 0, top: `-${parallax}%`, height: `${100 + parallax * 2}%` }}
      >
        <motion.div
          className="h-full w-full"
          initial={reduce ? false : { scale: 1.22 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.6, delay, ease: EASE }}
        >
          <Img
            image={image}
            eager={eager}
            sizes={sizes}
            className={`h-full w-full object-cover ${hoverZoom ? 'transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.06]' : ''} ${imgClassName}`}
          />
        </motion.div>
      </motion.div>
      {children}
    </motion.div>
  );
}

const BTN =
  'group relative isolate inline-flex min-h-[50px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 text-[15px] font-medium tracking-[0.01em] transition-[color,border-color,box-shadow,transform] duration-500 ease-luxe active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';

const VARIANTS = {
  gold: { base: 'bg-gold text-midnight hover:shadow-[0_18px_40px_-18px_rgba(196,164,108,0.9)]', fill: 'bg-pearl' },
  light: { base: 'border border-pearl/40 text-pearl hover:border-gold hover:text-midnight', fill: 'bg-gold' },
  dark: { base: 'border border-emerald/30 text-emerald hover:border-emerald hover:text-pearl', fill: 'bg-emerald' },
  emerald: { base: 'bg-emerald text-pearl hover:shadow-[0_18px_40px_-20px_rgba(16,45,38,0.9)]', fill: 'bg-midnight' },
};

/** Pill button / link. A soft fill rises on hover; external links open in a new tab. */
export function Button({ href, onClick, variant = 'gold', icon: Icon, children, className = '', external, ...rest }) {
  const isExternal = external ?? (href && /^https?:/.test(href));
  const Tag = href ? 'a' : 'button';
  const v = VARIANTS[variant];
  return (
    <Tag
      href={href}
      onClick={onClick}
      type={href ? undefined : 'button'}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`${BTN} ${v.base} ${className}`}
      {...rest}
    >
      <span
        className={`absolute inset-x-0 bottom-0 -z-10 h-full translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-luxe group-hover:translate-y-0 ${v.fill}`}
        aria-hidden="true"
      />
      {Icon && <Icon className="h-4 w-4 shrink-0 transition-transform duration-500 ease-luxe group-hover:-rotate-6" strokeWidth={1.6} aria-hidden="true" />}
      <span>{children}</span>
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </Tag>
  );
}

/** Underlined text link; the line retracts and redraws on hover. */
export function TextLink({ href, children, light = false, className = '', icon: Icon, ...rest }) {
  const isExternal = href && /^https?:/.test(href);
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`group inline-flex items-center gap-2 text-[15px] font-medium ${light ? 'text-gold-light' : 'text-emerald'} ${className}`}
      {...rest}
    >
      {Icon && <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />}
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-right bg-current transition-transform duration-500 ease-luxe group-hover:scale-x-0" />
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform delay-200 duration-500 ease-luxe group-hover:scale-x-100" />
      </span>
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Hairline that draws itself in. */
export function Rule({ className = '', light = false }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-px w-16 origin-left ${light ? 'bg-gold/70' : 'bg-gold'} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: EASE }}
    />
  );
}

/** Section heading: italic serif kicker (section name), word-reveal title, optional lead paragraph. */
export function SectionHeading({ kicker, title, description, light = false, align = 'left', className = '', size = 'md', id }) {
  const center = align === 'center';
  const sizeCls = size === 'lg' ? 'text-display-lg' : 'text-display-md';
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {kicker && (
        <Reveal y={14}>
          <p className={light ? 'kicker-light' : 'kicker'}>{kicker}</p>
        </Reveal>
      )}
      <SplitText
        text={title}
        className={`mt-4 font-serif font-normal ${sizeCls} ${light ? 'text-pearl' : 'text-emerald'}`}
        delay={0.05}
        {...(id ? { id } : {})}
      />
      {description && (
        <Reveal delay={0.2}>
          <p className={`body-lg mt-7 max-w-prose ${center ? 'mx-auto' : ''} ${light ? 'text-pearl/75' : 'text-charcoal/75'}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
