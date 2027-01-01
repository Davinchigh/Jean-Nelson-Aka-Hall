/**
 * The hall motto, set as a quiet piece of typography.
 * Kept as a shared card even though no current page mounts it.
 */

/**
 * Dark card with the Latin motto and a slow lamplight glow.
 */
export function MottoCard({ className = "" }: { className?: string }) {
  return (
    <figure className={`on-night relative isolate overflow-hidden rounded-[28px] bg-night px-8 py-12 text-mist sm:px-12 sm:py-16 ${className}`}>
      <span
        aria-hidden="true"
        className="breathe absolute -right-24 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgba(212,178,106,0.55),rgba(212,178,106,0.12)_55%,transparent)] blur-2xl"
      />
      <span aria-hidden="true" className="absolute inset-x-8 top-8 h-px bg-white/10 sm:inset-x-12" />
      <p className="label text-lamp">The hall motto</p>
      <blockquote className="mt-10 font-display text-[clamp(2.8rem,5vw,4.4rem)] italic leading-[0.95] tracking-[-0.03em]">
        <p>
          Lux
          <br />
          in Tenebris.
        </p>
      </blockquote>
      <figcaption className="mt-8 max-w-xs text-mist-muted">Light in darkness. For every late night before a paper.</figcaption>
    </figure>
  )
}
