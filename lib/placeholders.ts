/**
 * Placeholder checks for values Ben has not filled in yet.
 * The site shows those strings as highlighted marks instead of pretending they are real.
 */

/**
 * True when a value is still a square-bracket placeholder.
 * Used by the Ph component and by the Memories share buttons.
 */
export function isPlaceholder(value: string) {
  return value.startsWith("[") && value.endsWith("]")
}
