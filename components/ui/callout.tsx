/**
 * Note or warning box used for caveats and safety messages.
 */

/**
 * A short aside with a coloured bar.
 * `tone="warn"` is reserved for the room-scam warning.
 */
export function Callout({ tone = "lamp", title, children }: { tone?: "lamp" | "warn"; title: string; children: React.ReactNode }) {
  const warn = tone === "warn"
  return (
    <aside
      className={`reveal relative overflow-hidden rounded-2xl border p-6 sm:p-8 ${warn ? "border-[#9B2C24]/25 bg-[#FBF1EF]" : "border-line bg-white"}`}
      aria-label={title}
    >
      <span className={`absolute inset-y-0 left-0 w-[3px] ${warn ? "bg-[#9B2C24]" : "bg-lamp"}`} aria-hidden="true" />
      <p className={`label ${warn ? "text-[#9B2C24]" : "text-lamp-deep"}`}>{warn ? "Important" : "Note"}</p>
      <p className="mt-2 font-display text-2xl">{title}</p>
      <div className="mt-3 max-w-prose text-ink/85">{children}</div>
    </aside>
  )
}
