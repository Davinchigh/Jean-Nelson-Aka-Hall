/**
 * Map page: a not-to-scale sketch and the few location facts we can source.
 */

import type { Metadata } from "next"
import { Callout, Cite, PageHead, Section } from "@/components/ui"
import { CampusSketch } from "@/components/map/campus-sketch"
import { mapFacts } from "@/content/map"

export const metadata: Metadata = {
  title: "Getting around",
  description: "A rough, not-to-scale sketch of where Jean Nelson Aka Hall sits on the Legon campus.",
}

/**
 * Show the sketch and the sourced location notes.
 */
export default function MapPage() {
  return (
    <>
      <PageHead
        eyebrow="Getting around"
        title="Where to find us"
        intro="A hand-drawn sketch, not a real map. It's here to give you your bearings, nothing more."
      />
      <div className="wrap pt-10">
        <div className="mx-auto max-w-4xl rounded-2xl border border-line bg-white p-3 sm:p-5">
          <CampusSketch />
        </div>
      </div>
      <Section title="What we actually know" id="known">
        <ul className="list-disc space-y-2 pl-5">
          {mapFacts.map((fact) => (
            <li key={fact.text}>
              {fact.text}
              <Cite id={fact.cite} />
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Callout title="The order of the four halls in the sketch is made up">
            <p>
              We couldn't confirm exactly how the four halls are laid out next to each other, so the boxes are just a
              cluster. For real directions, use a maps app and search for "Jean Nelson Aka Hall, Legon", or ask any
              porter or Royal.
            </p>
          </Callout>
        </div>
      </Section>
    </>
  )
}
