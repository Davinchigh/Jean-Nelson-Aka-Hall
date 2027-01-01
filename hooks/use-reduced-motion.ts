/**
 * Reads the visitor's reduced-motion preference.
 * Cinema and the 3D walk both need this so they can skip camera moves.
 */

"use client"

import { useEffect, useState } from "react"

/**
 * True when the visitor has asked the system to reduce motion.
 * Starts false on the server, then updates after mount.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(media.matches)
    const onChange = () => setReduced(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])
  return reduced
}
