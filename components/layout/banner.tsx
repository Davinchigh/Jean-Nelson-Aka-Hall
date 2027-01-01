/**
 * Site-wide notice that this guide is unofficial.
 * The laptop finale also fades in a copy of this banner so the hand-off to the top of the page is invisible.
 */

/**
 * Quiet bar above the header.
 */
export function Banner() {
  return (
    <aside aria-label="Site notice" className="border-b border-line bg-paper-2">
      <p className="wrap flex items-center justify-center gap-2 py-2 text-center text-[0.8rem] text-ink-muted">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lamp" aria-hidden="true" />
        An unofficial guide by a former resident. Not affiliated with the University of Ghana.
      </p>
    </aside>
  )
}
