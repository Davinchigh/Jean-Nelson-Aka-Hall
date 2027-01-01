/**
 * External link that opens in a new tab and says so to screen readers.
 */

/**
 * Outbound link with the site's underline style.
 * Use `night` on dark bands.
 */
export function Ext({ href, children, night = false }: { href: string; children: React.ReactNode; night?: boolean }) {
  return (
    <a href={href} className={night ? "link-night" : "link"} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
      <span aria-hidden="true"> ↗</span>
    </a>
  )
}
