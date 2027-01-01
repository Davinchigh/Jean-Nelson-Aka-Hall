/**
 * Annotated aerial plan of the hall.
 * Pins are buttons; the caption card follows the active pin.
 */

"use client"

import { useState } from "react"
import { planPins } from "@/content/cinema"

/**
 * Aerial plate with numbered pins and a live caption.
 */
export function CinemaPlan() {
  const [active, setActive] = useState(1)
  const pin = planPins.find((item) => item.n === active)!
  return (
    <section aria-labelledby="plan-h" className="bg-paper py-24 sm:py-32">
      <div className="wrap grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
        <div className="reveal">
          <p className="label flex items-center gap-3 text-lamp-deep">
            <span className="rule" aria-hidden="true" /> The plan
          </p>
          <h2 id="plan-h" className="mt-5 text-4xl sm:text-6xl">
            A ring of rooms round a long green courtyard.
          </h2>
        </div>
        <p className="reveal max-w-md text-ink-muted">
          About 157 by 79 metres, measured from satellite imagery. Four wings of rooms, two courts, a garden in the middle and
          everything you need along the hallways.
        </p>
      </div>
      <div className="wrap mt-12">
        <div className="relative overflow-hidden rounded-[28px] bg-night shadow-[0_40px_80px_-40px_rgba(15,17,21,0.6)]">
          <img
            src="/plates/aerial.webp"
            alt="Aerial view of the hall at golden hour: a red-roofed ring block round a courtyard with two teal courts, a car park beside it and the next hall to the right."
            className="block w-full"
            loading="lazy"
          />
          {planPins.map((item) => (
            <button
              key={item.n}
              type="button"
              onClick={() => setActive(item.n)}
              aria-pressed={active === item.n}
              aria-label={`${item.n}. ${item.title}`}
              className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-sm font-semibold shadow-lg ring-4 transition duration-300 ${
                active === item.n ? "scale-110 bg-lamp text-ink ring-white/70" : "bg-white/90 text-ink ring-white/25 hover:bg-white"
              }`}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
            >
              {item.n}
            </button>
          ))}
          <div aria-live="polite" className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/85 p-4 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm sm:p-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-lamp-deep">
              {String(pin.n).padStart(2, "0")} {pin.resident && <span className="ml-2 normal-case tracking-normal text-ink-muted">from a former resident</span>}
            </p>
            <p className="mt-1 font-display text-2xl leading-tight">{pin.title}</p>
            <p className="mt-1 text-[0.95rem] leading-snug text-ink-muted">{pin.body}</p>
          </div>
        </div>
        <p className="mt-4 text-[0.8rem] text-ink-muted">
          Positions are approximate. AI-enhanced render of a 3D reconstruction; layout details from a former resident.
        </p>
      </div>
    </section>
  )
}
