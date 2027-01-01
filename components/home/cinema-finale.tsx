/**
 * Laptop finale at the end of the home page.
 * Scrolling pulls into the laptop, then the site on its screen grows until it is the hero again.
 */

"use client"

import { useEffect, useRef, useState } from "react"
import { HeroArt } from "@/components/home/hero-art"
import { Banner } from "@/components/layout/banner"
import { LAPTOP_SCREEN, PLATE_H, PLATE_W } from "@/content/cinema"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { quadMatrix, type Point } from "@/lib/cinema-geometry"
import { clamp, easeInOut, easeOut } from "@/lib/motion"

/**
 * The walk ends in a student room. Scrolling pulls the camera to the laptop on the desk; the site on its screen
 * then lifts off the laptop, straightens and grows until it is the hero itself, at full resolution, and you are
 * handed back to the top of the page on the same frame.
 *
 * The screen content is the real hero rendered at viewport size and transformed down onto the screen, so the last
 * frame is pixel-sharp. Motion runs in one rAF loop with smoothed progress and writes transforms directly.
 */
export function CinemaFinale() {
  const section = useRef<HTMLElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const roomShade = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const glare = useRef<HTMLDivElement>(null)
  const intro = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLParagraphElement>(null)
  const notice = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 1440, h: 900, top: 34 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const measure = () =>
      setBox({
        w: window.innerWidth,
        h: Math.max(window.innerHeight, 640), // the hero is 100svh with a 640px floor
        top: (document.querySelector('aside[aria-label="Site notice"]') as HTMLElement | null)?.offsetHeight ?? 0,
      })
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  useEffect(() => {
    const el = section.current
    if (!el) return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const { w: boxW, h: boxH, top: boxTop } = box

    // Geometry that does not change with scroll.
    const cover = Math.max(vw / PLATE_W, vh / PLATE_H)
    const xs = LAPTOP_SCREEN.map((corner) => corner[0])
    const ys = LAPTOP_SCREEN.map((corner) => corner[1])
    const screenCx = (Math.min(...xs) + Math.max(...xs)) / 2
    const screenCy = (Math.min(...ys) + Math.max(...ys)) / 2
    const screenW = Math.max(...xs) - Math.min(...xs)
    const zoomTo = (0.5 * vw) / (screenW * cover) // room scale factor at which the screen spans half the viewport
    const end: Point[] = [
      [0, boxTop],
      [boxW, boxTop],
      [boxW, boxTop + boxH],
      [0, boxTop + boxH],
    ]

    const apply = (progress: number) => {
      // 1. camera moves in on the laptop
      // Zoom eases in and out; the laptop is panned to the centre a little ahead of the zoom so it never leaves the frame.
      const zoom = easeInOut(clamp((progress - 0.04) / 0.56))
      const pan = easeOut(clamp((progress - 0.02) / 0.4))
      const scale = cover * (1 + (zoomTo - 1) * zoom)
      const startX = vw / 2 + (screenCx - PLATE_W / 2) * cover
      const startY = vh / 2 + (screenCy - PLATE_H / 2) * cover // laptop at the start
      const frameX = startX + (vw / 2 - startX) * pan
      const frameY = startY + (vh * 0.52 - startY) * pan // where the laptop sits on screen now
      // never let the edge of the room picture show
      const tx = clamp(frameX - screenCx * scale, vw - PLATE_W * scale, 0)
      const ty = clamp(frameY - screenCy * scale, vh - PLATE_H * scale, 0)
      room.current!.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${scale})`
      // 2. the screen lifts off the laptop and becomes the page
      const lift = easeInOut(clamp((progress - 0.36) / 0.56))
      const quad = LAPTOP_SCREEN.map(([x, y], i) => {
        const ax = tx + x * scale
        const ay = ty + y * scale
        return [ax + (end[i][0] - ax) * lift, ay + (end[i][1] - ay) * lift] as Point
      })
      screen.current!.style.transform = quadMatrix(boxW, boxH, quad)
      glare.current!.style.opacity = String(0.9 * (1 - easeOut(lift)))
      // 3. the room falls away behind it
      const fade = clamp((progress - 0.5) / 0.35)
      room.current!.style.opacity = String(1 - fade)
      roomShade.current!.style.opacity = String(0.25 + 0.5 * clamp((progress - 0.3) / 0.4))
      intro.current!.style.opacity = String(1 - clamp(progress / 0.16))
      intro.current!.style.transform = `translate3d(0,${-40 * clamp(progress / 0.16)}px,0)`
      label.current!.style.opacity = String(1 - clamp((progress - 0.85) / 0.1))
      // At the top of the page the site notice sits above the hero and the nav sits below it: match that as we land.
      const land = clamp((progress - 0.86) / 0.1)
      notice.current!.style.opacity = String(land)
      document.documentElement.style.setProperty("--hdr-shift", `${(boxTop * land).toFixed(2)}px`)
    }

    if (reduced) {
      apply(0)
      return
    }

    let target = 0
    let smooth = 0
    let last = performance.now()
    let raf = 0
    let visible = false
    let landedAt = 0
    const read = () => {
      const rect = el.getBoundingClientRect()
      const total = rect.height - vh
      target = clamp(total > 0 ? -rect.top / total : 0)
    }
    const loop = (now: number) => {
      const dt = Math.min(64, now - last) / 16.667
      last = now
      read()
      smooth += (target - smooth) * (1 - Math.pow(0.86, dt))
      if (Math.abs(target - smooth) < 0.0004) smooth = target
      apply(smooth)
      // Landed on the hero's frame and settled: hand over to the real top of the page, invisibly.
      if (smooth > 0.995 && target > 0.995) {
        landedAt ||= now
        if (now - landedAt > 380) {
          landedAt = 0
          smooth = 0
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
          document.documentElement.style.setProperty("--hdr-shift", "0px")
        }
      } else landedAt = 0
      if (visible) raf = requestAnimationFrame(loop)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        last = performance.now()
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(loop)
      }
    })
    observer.observe(el)
    read()
    smooth = target
    apply(smooth)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      document.documentElement.style.setProperty("--hdr-shift", "0px")
    }
  }, [box, reduced])

  return (
    <section ref={section} aria-labelledby="fin-h" className="relative bg-[#07080f]" style={{ height: reduced ? "auto" : "380vh" }}>
      <div className={`${reduced ? "relative" : "sticky top-0"} h-[100svh] overflow-hidden`}>
        <div ref={room} className="absolute left-0 top-0 origin-top-left will-change-transform" style={{ width: PLATE_W, height: PLATE_H }}>
          <img
            src="/plates/room.webp"
            alt="A student room: two yellow bunk beds, blue curtains at a louvre window, and a laptop open on the desk."
            className="absolute inset-0 h-full w-full select-none"
            draggable={false}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div ref={roomShade} className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,6,12,0.85))]" aria-hidden="true" />

        {/* the site on the laptop screen: the real hero at viewport size, transformed onto the screen */}
        <div
          ref={screen}
          className="absolute left-0 top-0 origin-top-left overflow-hidden bg-[#1b1d3a] text-white will-change-transform [backface-visibility:hidden]"
          style={{ width: box.w, height: box.h }}
          aria-hidden="true"
        >
          <HeroArt t={0} copy />
          <div ref={glare} className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.32)_0%,rgba(255,255,255,0.06)_38%,transparent_55%)]" />
        </div>

        <div ref={intro} className="wrap pointer-events-none absolute inset-x-0 top-[22vh] text-white">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-lamp">The end of the walk</p>
          <h2 id="fin-h" className="mt-4 max-w-xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] [text-shadow:0_4px_30px_rgba(0,0,0,0.45)]">
            And at the end of the day, a desk by the window.
          </h2>
          <p className="mt-4 text-white/70">Keep scrolling.</p>
        </div>
        {/* a copy of the site notice, faded in as we land so the hand-over to the real page top is invisible */}
        <div ref={notice} className="pointer-events-none absolute inset-x-0 top-0 opacity-0" aria-hidden="true">
          <Banner />
        </div>
        <p ref={label} className="absolute bottom-3 left-4 text-[0.7rem] text-white/50 sm:left-8">
          AI-enhanced render of a 3D reconstruction.
        </p>
        {reduced && (
          <div className="absolute inset-x-0 bottom-16 flex justify-center">
            <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-medium text-ink shadow-2xl">
              Back to the start <span aria-hidden="true">↑</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
