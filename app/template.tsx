/**
 * Re-mounts on every navigation, so each page eases in.
 */

/**
 * Page-enter wrapper used by the App Router template.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>
}
