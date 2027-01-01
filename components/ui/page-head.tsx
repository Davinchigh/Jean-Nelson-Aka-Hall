/**
 * Editorial page header used at the top of inner pages.
 */

/**
 * A small label, a large serif title, an optional intro, and a hairline.
 */
export function PageHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: React.ReactNode }) {
  return (
    <header className="wrap pb-14 pt-16 sm:pb-20 sm:pt-24">
      <p className="label flex items-center gap-3 text-lamp-deep fade-in">
        <span className="rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,6.5vw,5.2rem)]">
        <span className="line-mask">
          <span>{title}</span>
        </span>
      </h1>
      {intro ? <div className="fade-in mt-7 max-w-2xl text-lg leading-relaxed text-ink-muted">{intro}</div> : null}
      <div className="mt-14 h-px w-full bg-line" aria-hidden="true" />
    </header>
  )
}
