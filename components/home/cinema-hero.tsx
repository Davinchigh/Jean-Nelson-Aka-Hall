/**
 * Full-viewport home hero.
 * Scroll only drives a light parallax; the picture itself is HeroArt.
 */

"use client"

import { HeroArt } from "@/components/home/hero-art"
import { useScrollY } from "@/hooks/use-scroll-y"
import { clamp } from "@/lib/motion"

/**
 * The opening scene of the home page.
 */
export function CinemaHero() {
  const scrollY = useScrollY()
  return (
    <section aria-labelledby="hero-h" className="relative -mt-[5.5rem] h-[100svh] min-h-[640px] overflow-hidden bg-[#1b1d3a] text-white">
      <HeroArt t={clamp(scrollY / 800)} />
    </section>
  )
}
