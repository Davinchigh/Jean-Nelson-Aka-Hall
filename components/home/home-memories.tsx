/**
 * Memories call-to-action near the end of the home page.
 */

import Link from "next/link"

/**
 * Card inviting former residents to share a story.
 */
export function HomeMemories() {
  return (
    <>
      <section aria-labelledby="mem-h" className="wrap pt-24 sm:pt-32">
        <div className="reveal flex flex-col items-start justify-between gap-8 rounded-[28px] border border-line bg-white p-8 sm:p-14 md:flex-row md:items-end">
          <div>
            <p className="label flex items-center gap-3 text-lamp-deep">
              <span className="rule" aria-hidden="true" /> Memories
            </p>
            <h2 id="mem-h" className="mt-5 max-w-xl text-4xl sm:text-5xl">
              Lived here too? Your story belongs on this site.
            </h2>
          </div>
          <Link href="/memories/" className="btn-ink shrink-0">
            Share a memory <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <div className="h-24 sm:h-32" />
    </>
  )
}
