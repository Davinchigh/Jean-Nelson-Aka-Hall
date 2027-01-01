/**
 * Rooms page: the official allocation process, scam warning, and what the rooms are like.
 */

import type { Metadata } from "next"
import { Callout, Cite, Ext, PageHead, Section } from "@/components/ui"
import { roomSteps } from "@/content/rooms"
import { site } from "@/content/site"
import { official } from "@/content/sources"

export const metadata: Metadata = {
  title: "Rooms and how to get one",
  description: "How on-campus accommodation works at the University of Ghana, and where to apply officially.",
}

/**
 * Explain how beds are allocated and send people to the University's own systems.
 */
export default function RoomsPage() {
  return (
    <>
      <PageHead
        eyebrow="Rooms"
        title="Getting a room, the official way"
        intro="This page explains how it has worked. It is not the application. Applications only happen on the University's own systems."
      />

      <div className="wrap pt-10">
        <Callout tone="warn" title="Never pay anyone for a bed">
          <p>
            The University says that under no circumstances should a student or parent pay money to anyone for a bed. Both
            the buyer and the seller can be sanctioned. Staying in a room you weren't allocated ("perching") is also
            banned.<Cite id="alloc" />
          </p>
        </Callout>
      </div>

      <section className="wrap py-12 sm:py-16" aria-labelledby="how-h">
        <h2 id="how-h" className="text-3xl sm:text-4xl">
          How it worked for freshers in 2025/26
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {roomSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4 reveal rounded-2xl border border-line bg-white p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(15,17,21,0.35)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 font-display text-lg text-lamp-deep" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 text-ink-muted">
                  {step.body}
                  <Cite id="alloc" />
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-prose text-ink-muted">
          Dates and rules change every year. Always check the latest notice from the University before you act.
        </p>
      </section>

      <section className="on-night bg-night text-mist">
        <div className="wrap py-14">
          <h2 className="text-3xl sm:text-4xl">Official links</h2>
          <p className="mt-3 max-w-prose text-mist-muted">These take you off this site to the University's own pages.</p>
          <ul className="mt-6 space-y-3 text-lg">
            {[official.sts, official.aad, official.ug, official.allocationNotice].map((link) => (
              <li key={link.href}>
                <Ext href={link.href} night>
                  {link.label}
                </Ext>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-prose text-mist-muted">
            Academic Affairs, as listed by the University: pad@ug.edu.gh, +233 302 213820 or +233 302 213850.
            <a href="/sources/#src-aad" className="link-night ml-1 text-sm">
              [source]
            </a>
          </p>
        </div>
      </section>

      <Section title="What the rooms are like" id="rooms">
        <p>
          The hall has 430 self-contained rooms for about 1,700 residents.<Cite id="cloth" /> In the four new halls, four
          students share a room.<Cite id="graphic2013" /> It's a mixed hall for undergraduates, postgraduates and
          international students.<Cite id="cloth" />
        </p>
        <p>
          Fees: {site.fees}, paid to UGEL at CalBank.<Cite id="fees2526" /> Fees change every year, so always check the
          latest schedule on the University&apos;s website before paying.
        </p>
      </Section>
    </>
  )
}
