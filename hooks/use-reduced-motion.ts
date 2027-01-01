/**
 * Reads the visitor's reduced-motion preference.
 * Cinema and the 3D walk both need this so they can skip camera moves.
 */

"use client"

import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

/** Subscribe to changes in the reduced-motion media query. */
function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener("change", onStoreChange)
  return () => media.removeEventListener("change", onStoreChange)
}

/** Current reduced-motion preference in the browser. */
function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/** Server render assumes motion is allowed; the client snapshot updates after hydration. */
function getServerSnapshot() {
  return false
}

/**
 * True when the visitor has asked the system to reduce motion.
 * Starts false on the server, then updates after mount.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
