/**
 * Cited numbers under the home-page cinema walk.
 */

import { Cite } from "@/components/ui"
import { homeFacts } from "@/content/home"

/**
 * Four figures in a hairline grid.
 */
export function HomeFacts() {
  return (
    <section aria-labelledby="facts-h" className="border-y border-line bg-white/60">
      <h2 id="facts-h" className="sr-only">
        The hall in numbers
      </h2>
      <dl className="wrap grid grid-cols-2 md:grid-cols-4">
        {homeFacts.map((fact, index) => (
          <div key={fact.k} className={`reveal py-10 sm:py-12 ${index % 2 ? "pl-6 sm:pl-8" : ""} ${index > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${index === 1 || index === 3 ? "border-l border-line" : ""}`}>
            <dt className="sr-only">{fact.v}</dt>
            <dd className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none tracking-[-0.02em]">{fact.k}</dd>
            <dd className="mt-3 text-[0.95rem] text-ink-muted">
              {fact.v}
              <Cite id={fact.cite} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
