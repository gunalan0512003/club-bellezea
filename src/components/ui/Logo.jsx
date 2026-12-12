/**
 * Official Nambiar Club Bellezea logo (from the nambiarbuilders.com media library).
 * `light` uses the reversed version (ivory lettering) for dark backgrounds.
 */
export default function Logo({ light = true, className = 'h-12' }) {
  return (
    <img
      src={light ? '/brand/club-bellezea-logo-light.svg' : '/brand/club-bellezea-logo.svg'}
      alt="Nambiar Club Bellezea, Bengaluru"
      width="250"
      height="110"
      className={`w-auto ${className}`}
      decoding="async"
    />
  );
}
