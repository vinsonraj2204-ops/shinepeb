// Uses the supplied SHINEPEB SOLUTIONS lockup artwork.
// Files live in /public/brand: logo-light.png (for light backgrounds)
// and logo-dark.png (light artwork for navy/dark backgrounds).
export default function Logo({ onDark = false, className = '' }) {
  const image = (name, extra) => (
    <>
      {!onDark && <img src={`/brand/${name}-light.png`} alt="" className={`${extra} dark:hidden`} />}
      <img src={`/brand/${name}-dark.png`} alt="" className={`${extra} ${onDark ? '' : 'hidden dark:block'}`} />
    </>
  );

  return (
    <span className={`inline-flex items-center ${className}`} role="img" aria-label="SHINEPEB SOLUTIONS">
      {image('logo', 'h-9 w-auto sm:h-10')}
    </span>
  );
}
