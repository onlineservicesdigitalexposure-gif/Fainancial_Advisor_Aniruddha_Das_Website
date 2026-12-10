export function PageBanner({ eyebrow, title, description }) {
  return (
    <section className="navy-architectural-bg border-b-2 border-gold/40 py-14 md:py-16 text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-light before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
          {eyebrow}
        </span>
        <h1 className="mt-3 mb-3.5 font-serif text-3xl sm:text-4xl lg:text-[3rem] font-semibold leading-tight text-white">
          {title}
        </h1>
        <p className="max-w-[64ch] text-base sm:text-[1.04rem] leading-relaxed text-slate-100/80">
          {description}
        </p>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`mb-10 max-w-[68ch] ${centered ? 'mx-auto text-center' : ''}`}>
      <span
        className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold ${
          centered ? 'justify-center' : ''
        }`}
      >
        {eyebrow}
      </span>
      <h2 className="mt-2.5 mb-3 font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-600">{description}</p>
      )}
    </div>
  );
}
