/**
 * Small superscript source link to the Sources page.
 */

import { sourceNumber } from "@/lib/sources"

/**
 * Link to a numbered source.
 * Hidden when the id is not in the source list, so a typo does not print a zero.
 */
export function Cite({ id }: { id: string }) {
  const n = sourceNumber(id)
  if (!n) return null
  return (
    <a
      href={`/sources/#src-${id}`}
      className="relative -top-[0.45em] ml-0.5 inline-flex min-h-[24px] min-w-[24px] items-center justify-center rounded text-[0.7rem] font-medium tabular-nums text-lamp-deep no-underline transition-colors hover:bg-lamp-soft"
      aria-label={`Source ${n}`}
    >
      {n}
    </a>
  )
}
