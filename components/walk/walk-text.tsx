/**
 * Text version of the 3D walk.
 * Used on its own when WebGL is missing or motion is reduced, and again under the canvas for readers and search.
 */

import { Cite } from "@/components/ui"
import { stops } from "@/content/walk"

/**
 * The same six stops as an ordinary article.
 * `compact` is the copy that sits under the 3D walk.
 */
export function WalkText({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-labelledby="walk-text-h" className={`wrap ${compact ? "py-20" : "py-10"}`}>
      <h2 id="walk-text-h" className={compact ? "text-3xl sm:text-4xl" : "sr-only"}>
        The walk, in words
      </h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-2">
        {stops.map((stop, index) => (
          <li key={stop.id} className="rounded-2xl border border-line bg-white p-7">
            <p className="label text-lamp-deep">
              {String(index + 1).padStart(2, "0")} · {stop.eyebrow}
            </p>
            <h3 className="mt-3 text-2xl">{stop.title}</h3>
            <p className="mt-3 text-ink-muted">
              {stop.body}
              {stop.cites.map((cite) => (
                <Cite key={cite} id={cite} />
              ))}
            </p>
            {stop.illustrative && <p className="mt-3 text-sm text-ink-muted">Illustration: {stop.illustrative}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}
