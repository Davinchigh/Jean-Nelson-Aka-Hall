/**
 * Shows a filled-in value, or a highlighted placeholder when Ben has not supplied it yet.
 */

import { isPlaceholder } from "@/lib/placeholders"

/**
 * Render a site value, marking square-bracket placeholders so they stay visible.
 */
export function Ph({ value }: { value: string }) {
  if (!isPlaceholder(value)) return <>{value}</>
  return (
    <mark className="placeholder" title="Placeholder: to be filled in">
      {value}
    </mark>
  )
}
