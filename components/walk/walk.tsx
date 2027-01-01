/**
 * Scroll to walk through a clay model of the hall.
 * The page is tall; a canvas stays pinned while you scroll, and scroll only decides how far along the camera path you are.
 * Without WebGL, or with reduced motion, it is a plain illustrated article with the same words.
 */

"use client"

import { useEffect, useRef, useState } from "react"
import { Cite } from "@/components/ui"
import { WalkPlan } from "@/components/walk/walk-plan"
import { WalkText } from "@/components/walk/walk-text"
import { disclaimer } from "@/content/site"
import { stops } from "@/content/walk"

/**
 * Interactive 3D walk, or the text fallback.
 */
export function Walk() {
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const dot = useRef<SVGCircleElement>(null)
  const [mode, setMode] = useState<"loading" | "3d" | "text">("loading")
  const [active, setActive] = useState(0)
  const [stopT, setStopT] = useState<number[]>(stops.map((_, i) => i / (stops.length - 1)))
  const yaw = useRef({ target: 0, now: 0, dragging: false, x0: 0 })

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const gl = (() => {
      try {
        const probe = document.createElement("canvas")
        return !!(probe.getContext("webgl2") || probe.getContext("webgl"))
      } catch {
        return false
      }
    })()
    if (reduce || !gl) {
      // Defer the fallback so this effect only talks to the browser, then updates React.
      const frame = requestAnimationFrame(() => setMode("text"))
      return () => cancelAnimationFrame(frame)
    }
    let disposed = false
    let frame = 0
    let visible = true
    let cleanup = () => {}
    import("./scene").then(({ createWalkScene }) => {
      if (disposed || !canvas.current || !host.current) return
      const small = window.innerWidth < 640
      const walk = createWalkScene(canvas.current, { small })
      setStopT(walk.stopT)
      setMode("3d")
      const el = host.current
      let progress = 0
      const size = () => walk.resize(canvas.current!.clientWidth, canvas.current!.clientHeight)
      size()
      const target = () => {
        const rect = el.getBoundingClientRect()
        const total = rect.height - window.innerHeight
        return total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      }
      let shown = -1
      let lastT = performance.now()
      const tick = () => {
        frame = 0
        const goal = target()
        // 8% per 60 Hz frame, scaled by real frame time so slow devices glide at the same speed.
        const now = performance.now()
        const dt = Math.min(0.1, (now - lastT) / 1000)
        lastT = now
        progress += (goal - progress) * (1 - Math.pow(0.92, dt * 60))
        if (Math.abs(goal - progress) < 0.0004) progress = goal
        const look = yaw.current
        if (!look.dragging) look.target *= 0.86
        look.now += (look.target - look.now) * 0.18
        const pos = walk.render(progress, look.now)
        // Which stop are we nearest to?
        let idx = 0
        walk.stopT.forEach((t, i) => {
          if (progress >= t - 0.04) idx = i
        })
        if (idx !== shown) {
          shown = idx
          setActive(idx)
        }
        if (dot.current) {
          dot.current.setAttribute("cx", String(Math.max(4, Math.min(96, 50 + pos.x * 1.1))))
          dot.current.setAttribute("cy", String(Math.max(4, Math.min(96, 50 + pos.z * 1.1))))
        }
        if (visible) frame = requestAnimationFrame(tick)
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible && !frame) frame = requestAnimationFrame(tick)
      })
      observer.observe(el)
      window.addEventListener("resize", size)
      frame = requestAnimationFrame(tick)
      cleanup = () => {
        observer.disconnect()
        window.removeEventListener("resize", size)
        cancelAnimationFrame(frame)
        walk.dispose()
      }
    })
    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  /** Jump the page so the chosen stop sits at the camera. */
  const goTo = (index: number) => {
    const el = host.current
    if (!el) return
    const total = el.offsetHeight - window.innerHeight
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + stopT[index] * total + 2, behavior: "smooth" })
  }

  // Look around: drag sideways to turn your head up to 15 degrees; let go and it springs back.
  const MAX = (15 * Math.PI) / 180
  const onDown = (event: React.PointerEvent) => {
    yaw.current.dragging = true
    yaw.current.x0 = event.clientX
    ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  }
  const onMove = (event: React.PointerEvent) => {
    const look = yaw.current
    if (!look.dragging) return
    look.target = Math.max(-MAX, Math.min(MAX, ((look.x0 - event.clientX) / 300) * MAX))
  }
  const onUp = () => (yaw.current.dragging = false)

  const stop = stops[active]

  if (mode === "text") return <WalkText />

  return (
    <>
      <div ref={host} className="walk" style={{ height: `${stops.length * 110 + 40}vh` }}>
        <div className="walk-pin">
          <canvas ref={canvas} className="walk-canvas" aria-hidden="true" />
          {mode === "loading" && <p className="walk-loading">Building the hall…</p>}

          <div className="walk-top">
            <p className="walk-count">
              <span className="tabular-nums">{String(active + 1).padStart(2, "0")}</span>
              <span className="opacity-50"> / {String(stops.length).padStart(2, "0")}</span>
            </p>
            <WalkPlan dot={dot} />
          </div>

          <article key={stop.id} className="walk-card" aria-live="polite">
            <p className="label text-lamp-deep">{stop.eyebrow}</p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.05]">{stop.title}</h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-muted">
              {stop.body}
              {stop.cites.map((cite) => (
                <Cite key={cite} id={cite} />
              ))}
            </p>
            {stop.illustrative && <p className="walk-note">Illustration: {stop.illustrative}</p>}
          </article>

          <button
            type="button"
            className="walk-look"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            aria-label="Look around: drag left or right"
          >
            <span aria-hidden="true">↔</span> Look
          </button>

          <nav className="walk-ticks" aria-label="Stops on the walk">
            {stops.map((item, index) => (
              <button key={item.id} type="button" onClick={() => goTo(index)} aria-current={index === active ? "step" : undefined}>
                <i aria-hidden="true" />
                <span>{item.tick}</span>
              </button>
            ))}
          </nav>
          <p className="walk-disclaimer">A clay sketch, not an official plan. {disclaimer}</p>
        </div>
      </div>
      <WalkText compact />
    </>
  )
}
