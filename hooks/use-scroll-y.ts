/**
 * Current window scroll position.
 * The home hero uses this for a light parallax on the plate and the name.
 */

"use client"

import { useEffect, useState } from "react"

/**
 * Window scrollY, updated on scroll.
 * Starts at 0 so the first paint matches the top of the page.
 */
export function useScrollY() {
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return scrollY
}
