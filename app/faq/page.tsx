/**
 * FAQ page. Questions live in content/faq.ts; the accordion lives in components/faq.
 */

import type { Metadata } from "next"
import { PageHead } from "@/components/ui"
import { FaqList } from "@/components/faq/faq-list"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Quick answers about Jean Nelson Aka Hall and this unofficial site.",
}

/**
 * Render the FAQ heading and the question list.
 */
export default function FaqPage() {
  return (
    <>
      <PageHead eyebrow="FAQ" title="Quick answers" />
      <FaqList />
    </>
  )
}
