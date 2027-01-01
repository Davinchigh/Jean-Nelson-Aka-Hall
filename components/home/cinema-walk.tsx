/**
 * Home-page scroll walk through five plates.
 * The section is tall; the pictures stay pinned while captions cross-fade.
 */

"use client"

import { cinemaStops } from "@/content/cinema"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { useSectionProgress } from "@/hooks/use-section-progress"
import { clamp } from "@/lib/motion"

/**
 * Pinned walk used on the home page, linked from the hero as #walk.
 */
export function CinemaWalk() {
  const [ref, progress] = useSectionProgress<HTMLElement>()
  const reduced = useReducedMotion()
  const segment = 1 / cinemaStops.length
  const index = Math.min(cinemaStops.length - 1, Math.floor(progress / segment))
  return (
    <section id="walk" ref={ref} aria-labelledby="walk-h" className="relative bg-night text-white" style={{ height: `${cinemaStops.length * 110}vh` }}>
      <h2 id="walk-h" className="sr-only">
        A walk through the hall
      </h2>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {cinemaStops.map((stop, stopIndex) => {
          const local = (progress - stopIndex * segment) / segment // 0..1 inside its segment
          const fadeIn = stopIndex === 0 ? 1 : clamp((progress - (stopIndex * segment - segment * 0.18)) / (segment * 0.18))
          const visible = stopIndex <= index + 1
          const zoom = reduced ? 1.02 : 1.02 + clamp(local, -0.2, 1.2) * 0.09
          return (
            <img
              key={stop.img}
              src={`/plates/${stop.img}.webp`}
              alt=""
              aria-hidden="true"
              loading={stopIndex === 0 ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
              style={{ opacity: visible ? fadeIn : 0, transform: `scale(${zoom})`, objectPosition: stop.pos, zIndex: stopIndex }}
            />
          )
        })}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 via-black/25 to-transparent" aria-hidden="true" />
        <div className="grain absolute inset-0 z-10 opacity-[0.06] mix-blend-overlay" aria-hidden="true" />

        <div className="wrap relative z-20 flex h-full flex-col justify-end pb-14 sm:justify-center sm:pb-0">
          <ol className="max-w-xl">
            {cinemaStops.map((stop, stopIndex) => (
              <li
                key={stop.k}
                className={`transition-all duration-700 ${stopIndex === index ? "relative opacity-100" : "pointer-events-none absolute opacity-0"} ${stopIndex === index ? "translate-y-0" : stopIndex < index ? "-translate-y-6" : "translate-y-6"}`}
                aria-current={stopIndex === index ? "step" : undefined}
              >
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-lamp">
                  {String(stopIndex + 1).padStart(2, "0")} / {String(cinemaStops.length).padStart(2, "0")} · {stop.k}
                </p>
                <p className="mt-4 font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02]">{stop.title}</p>
                <p className="mt-5 max-w-md text-lg text-white/75">{stop.body}</p>
              </li>
            ))}
          </ol>
        </div>
        {/* progress */}
        <div className="absolute bottom-6 right-5 z-20 flex items-center gap-2 sm:right-8" aria-hidden="true">
          {cinemaStops.map((stop, stopIndex) => (
            <span key={stop.k} className={`h-1 rounded-full transition-all duration-500 ${stopIndex === index ? "w-10 bg-white" : "w-4 bg-white/35"}`} />
          ))}
        </div>
        <p className="absolute right-5 top-[6.5rem] z-20 max-w-[14rem] text-right text-[0.7rem] leading-snug text-white/55 sm:right-8">
          AI-enhanced renders of a 3D reconstruction.
        </p>
      </div>
    </section>
  )
}
