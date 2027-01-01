/**
 * Namesake band on the home page.
 */

import Link from "next/link"
import { Cite } from "@/components/ui"

/**
 * Dark band about Dr. Jean Nelson Aka, with a link to the full story.
 */
export function HomeNamesake() {
  return (
    <section aria-labelledby="name-h" className="on-night relative isolate overflow-hidden bg-night text-mist">
      <span
        aria-hidden="true"
        className="glow-drift absolute left-1/3 top-1/4 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(212,178,106,0.35),transparent)] blur-3xl"
      />
      <div className="wrap grid gap-12 py-24 sm:py-32 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="reveal">
          <p className="label flex items-center gap-3 text-lamp">
            <span className="rule" aria-hidden="true" /> The namesake
          </p>
          <h2 id="name-h" className="mt-5 text-4xl sm:text-5xl">
            Named for an alumnus who gave back.
          </h2>
        </div>
        <div className="reveal space-y-6 text-lg leading-relaxed text-mist/85">
          <p>
            The hall honours the late Dr. Jean Nelson Aka, a distinguished alumnus of the University
            <Cite id="cloth" /> and a former Managing Director of Ecobank.<Cite id="gna" /> He helped raise the funds
            that built Legon&apos;s Jubilee Hall.<Cite id="graphic2013" />
          </p>
          <p className="font-display text-2xl italic text-mist sm:text-3xl">&ldquo;Whatever you do in life, do it well.&rdquo;</p>
          <p className="text-base text-mist-muted">
            His advice, shared by his son Pascal Aka at the hall&apos;s memorial lecture in 2024.<Cite id="rose" />
          </p>
          <Link href="/hall/" className="link-night inline-flex min-h-[44px] items-center">
            Read the full story <span aria-hidden="true">&nbsp;→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
