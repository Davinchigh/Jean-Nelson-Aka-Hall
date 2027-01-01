/**
 * "Start here" index on the home page.
 */

import Link from "next/link"
import { homeIndex } from "@/content/home"

/**
 * Numbered rows that lead into the rest of the guide.
 */
export function HomeIndex() {
  return (
    <section aria-labelledby="index-h" className="wrap py-24 sm:py-32">
      <div className="reveal grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <p className="label flex items-center gap-3 text-lamp-deep">
            <span className="rule" aria-hidden="true" /> Start here
          </p>
          <h2 id="index-h" className="mt-5 text-4xl sm:text-5xl">
            Everything in one quiet place.
          </h2>
        </div>
        <ul className="border-t border-line">
          {homeIndex.map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link href={item.href} className="row-link group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 px-2 py-7 sm:grid-cols-[3.5rem_1fr_auto] sm:px-4">
                <span className="text-sm tabular-nums text-ink-muted">{item.n}</span>
                <span>
                  <span className="block font-display text-2xl leading-tight transition-colors duration-300 group-hover:text-lamp-deep sm:text-3xl">{item.title}</span>
                  <span className="mt-2 block max-w-lg text-ink-muted">{item.body}</span>
                </span>
                <span className="arrow text-xl text-ink" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
