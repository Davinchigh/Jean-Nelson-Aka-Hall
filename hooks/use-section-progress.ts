/**
 * Scroll progress of a tall pinned section.
 * The home-page walk uses this to know which stop is on screen.
 */

"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Returns a ref for the tall section and a 0..1 progress value.
 * Progress is 0 when the section first pins and 1 when it unpins.
 */
export function useSectionProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const tick = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      setProgress(Math.min(1, Math.max(0, total > 0 ? -rect.top / total : 0)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return [ref, progress] as const
}
