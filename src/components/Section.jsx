export function SectionHeading({ label, title, text, action, dark = false }) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        {label && <p className={`mb-4 flex items-center gap-3 text-sm font-semibold ${dark ? 'text-cyan' : 'text-accent'}`}><span className="tick" aria-hidden="true" />{label}</p>}
        <h2 className={`text-3xl font-extrabold leading-tight sm:text-[2.6rem] ${dark ? 'text-white' : ''}`}>{title}</h2>
        {text && <p className={`mt-4 leading-7 ${dark ? 'text-[#a9bce0]' : 'text-muted'}`}>{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ label, title, text }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-[36rem] rounded-full bg-royal/25 blur-[120px]" aria-hidden="true" />
      <div className="wrap relative rise pb-20 pt-36 sm:pb-24 sm:pt-44">
        <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-cyan"><span className="tick" aria-hidden="true" />{label}</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-8 text-[#b9c9e4]">{text}</p>}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-royal/50 to-transparent" aria-hidden="true" />
    </section>
  );
}
