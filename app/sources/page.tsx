/**
 * Sources and credits. The numbered list is the same one citations point at.
 */

import type { Metadata } from "next"
import { Callout, Ext, PageHead, Ph, Section } from "@/components/ui"
import { site } from "@/content/site"
import { sources } from "@/content/sources"
import { credits, unconfirmed } from "@/content/sources-page"

export const metadata: Metadata = {
  title: "Sources and credits",
  description: "Where every fact on this site comes from, plus image and font credits.",
}

/**
 * List every source, the gaps, and the credits.
 */
export default function SourcesPage() {
  return (
    <>
      <PageHead
        eyebrow="Sources and credits"
        title="Where this all comes from"
        intro="Every fact on this site links to a numbered source below. If we couldn't find a source, we left it out."
      />

      <section className="wrap py-12 sm:py-16" aria-labelledby="src-h">
        <h2 id="src-h" className="text-3xl sm:text-4xl">
          Sources
        </h2>
        <ol className="mt-6 max-w-3xl space-y-4">
          {sources.map((source, index) => (
            <li key={source.id} id={`src-${source.id}`} className="scroll-mt-28 rounded-2xl border border-ink/10 bg-white p-5">
              <p className="text-sm font-bold text-ink-muted">
                [{index + 1}] {source.publisher}, {source.date}
              </p>
              <p className="mt-1">
                <Ext href={source.href}>{source.title}</Ext>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <Section title="Still to confirm" id="unknown">
        <p>
          We left these out because we couldn't verify them from a reliable source. If you can help, please get in touch.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {unconfirmed.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title="Credits" id="credits">
        <ul className="list-disc space-y-2 pl-5">
          {credits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-6">
          <Callout title="Corrections">
            <p>
              Spotted something wrong? Email <Ph value={site.email} /> or message <Ph value={site.whatsapp} /> on WhatsApp.
            </p>
          </Callout>
        </div>
      </Section>
    </>
  )
}
