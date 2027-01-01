/**
 * Life in hall: traditions, facilities, and the people who run the hall.
 */

import type { Metadata } from "next"
import { Callout, Cite, PageHead, Ph, Section } from "@/components/ui"
import { facilities, traditions } from "@/content/life"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Life in the hall",
  description: "The Royals, Hall Week, basketball, the hall cloth and the facilities at Jean Nelson Aka Hall.",
}

/**
 * Render hall life from the sourced lists in content/life.ts.
 */
export default function LifePage() {
  return (
    <>
      <PageHead
        eyebrow="Life in the hall"
        title="More than a place to sleep"
        intro="Hall life at Legon is a big deal. Here's what we know about the Royals, sourced where we can."
      />

      <section className="wrap py-12 sm:py-16" aria-labelledby="trad-h">
        <h2 id="trad-h" className="text-3xl sm:text-4xl">
          Traditions
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {traditions.map((tradition) => (
            <li key={tradition.title} className="reveal rounded-2xl border border-line bg-white p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(15,17,21,0.35)]">
              <h3 className="text-2xl">{tradition.title}</h3>
              <p className="mt-3 text-ink-muted">
                {tradition.body}
                <Cite id={tradition.cite} />
                {tradition.cite2 ? <Cite id={tradition.cite2} /> : null}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink-muted">
          This year's Hall Week dates: <Ph value={site.hallWeekDates} />
        </p>
      </section>

      <section aria-labelledby="fac-h" className="on-night relative isolate overflow-hidden bg-night text-mist">
        <span aria-hidden="true" className="glow-drift absolute -left-20 top-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(212,178,106,0.3),transparent)] blur-3xl" />
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="reveal">
            <p className="label flex items-center gap-3 text-lamp"><span className="rule" aria-hidden="true" /> In the building</p>
            <h2 id="fac-h" className="mt-5 text-4xl sm:text-5xl">Facilities</h2>
          </div>
          <dl className="reveal grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">
            {facilities.map((facility) => (
              <div key={facility.value} className="bg-night p-7 sm:p-8">
                <dt className="font-display text-4xl text-mist">{facility.value}</dt>
                <dd className="mt-3 text-mist-muted">
                  {facility.label}
                  {facility.cites.map((cite) => (
                    <Cite key={cite} id={cite} />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section title="Who runs the hall" id="people">
        <p>
          Like every hall at Legon, Jean Nelson Aka Hall has a Hall Master and a Senior Tutor, supported by tutors, hall
          administration and the JCR. Names change over time, so we don't list past officers here.
        </p>
        <ul className="mt-4 space-y-1">
          <li>
            Hall Master: <Ph value={site.hallMaster} />
          </li>
          <li>
            Senior Tutor: <Ph value={site.seniorTutor} />
          </li>
          <li>
            Hall office: <Ph value={site.hallOfficePhone} />
          </li>
          <li>
            Porters' lodge: <Ph value={site.portersPhone} />
          </li>
        </ul>
        <div className="mt-6">
          <Callout title="Got something to add?">
            <p>
              Canteen, shop, reading rooms, the gym, block names, favourite spots. We'd rather leave it out than guess. If
              you know, share it on the Memories page and we'll add it.
            </p>
          </Callout>
        </div>
      </Section>
    </>
  )
}
