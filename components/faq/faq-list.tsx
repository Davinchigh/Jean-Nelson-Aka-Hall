/**
 * FAQ accordion.
 * Answers come from content/faq.ts as text, citation, and link parts.
 */

import Link from "next/link"
import { Cite } from "@/components/ui"
import { faqs, type FaqPart } from "@/content/faq"

/**
 * Render one answer part.
 */
function FaqAnswerPart({ part }: { part: FaqPart }) {
  if (part.type === "cite") return <Cite id={part.id} />
  if (part.type === "link") {
    return (
      <Link href={part.href} className="link">
        {part.label}
      </Link>
    )
  }
  return <>{part.value}</>
}

/**
 * The list of questions on the FAQ page.
 */
export function FaqList() {
  return (
    <section className="wrap py-12 sm:py-16" aria-label="Questions and answers">
      <div className="max-w-3xl divide-y divide-ink/10 rounded-2xl border border-line bg-white">
        {faqs.map((item) => (
          <details key={item.q} className="group p-0">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-lg font-bold">
              {item.q}
              <span aria-hidden="true" className="text-2xl text-lamp-deep transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="px-6 pb-5 text-ink-muted">
              {item.a.map((part, index) => (
                <FaqAnswerPart key={index} part={part} />
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
