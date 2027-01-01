/**
 * The hero picture and words.
 * The laptop finale reuses this so the last frame matches the real hero.
 */

"use client"

import Link from "next/link"
import { heroStats } from "@/content/cinema"

/**
 * Hero plate, name behind the roofline, and the two calls to action.
 * `t` is the scroll parallax. `copy` is the aria-hidden duplicate used on the laptop screen.
 */
export function HeroArt({ t, copy = false }: { t: number; copy?: boolean }) {
  return (
    <>
      {/* sky and building */}
      <img
        src="/plates/entrance.webp"
        alt={copy ? "" : "The hall's entrance at dusk: a four-storey block with a red tiled roof, a gabled entrance tower with a tall arched window, lit windows and trees in the car park."}
        aria-hidden={copy || undefined}
        className="absolute inset-0 h-full w-full select-none object-cover object-[50%_70%]"
        style={{ transform: `scale(${1.04 + t * 0.06})` }}
        fetchPriority={copy ? undefined : "high"}
        draggable={false}
      />
      {/* the name, set in the sky behind the roofline */}
      <h1
        id={copy ? undefined : "hero-h"}
        aria-label={copy ? undefined : "Jean Nelson Aka Hall"}
        aria-hidden={copy || undefined}
        className="pointer-events-none absolute inset-x-0 top-[13vh] select-none text-center font-sans font-black uppercase leading-[0.8] tracking-[-0.045em] text-white/95 sm:top-[11vh]"
        style={{ transform: `translateY(${t * 90}px)`, opacity: 1 - t * 0.7 }}
      >
        <span className="block text-[clamp(3.4rem,12.4vw,13rem)] [text-shadow:0_10px_60px_rgba(20,10,60,0.35)] sm:whitespace-nowrap">Jean Nelson</span>
      </h1>
      {/* the building again, on top of the name */}
      <img
        src="/plates/entrance-front.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_70%]"
        style={{ transform: `scale(${1.04 + t * 0.06})` }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0b0c1a] via-[#0b0c1a]/55 to-transparent" aria-hidden="true" />
      <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" aria-hidden="true" />

      <div aria-hidden={copy || undefined} className="wrap absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-10 sm:pb-14 lg:flex-row lg:items-end lg:justify-between">
        <div className={`max-w-xl ${copy ? "" : "fade-in"}`}>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/70">Aka Hall · University of Ghana, Legon</p>
          <p className="mt-1 text-[0.7rem] text-white/50 sm:hidden">AI-enhanced render of a 3D reconstruction.</p>
          <p className="mt-4 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1]">
            Light in darkness. Home to the Royals since 2011.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#walk" tabIndex={copy ? -1 : undefined} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 font-medium text-ink transition hover:bg-lamp-soft">
              Walk through the hall <span aria-hidden="true">↓</span>
            </a>
            <Link href="/rooms/" tabIndex={copy ? -1 : undefined} className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/40 px-6 font-medium text-white backdrop-blur transition hover:bg-white/10">
              Getting a room
            </Link>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-6 text-white sm:gap-10">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-sans text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums">{stat.value}</dd>
              <dd className="mt-2 max-w-[9rem] text-[0.8rem] leading-snug text-white/65">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="absolute bottom-3 right-4 hidden text-right text-[0.7rem] leading-snug text-white/50 sm:right-8 sm:block">
        AI-enhanced render of a 3D reconstruction. Not a photograph.
      </p>
    </>
  )
}
