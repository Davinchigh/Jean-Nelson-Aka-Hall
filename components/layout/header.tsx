/**
 * Floating site header with desktop links and a mobile menu.
 */

"use client"

import Link from "next/link"
import { Flame } from "@/components/layout/flame"
import { nav } from "@/content/nav"
import { useHeaderState } from "@/hooks/use-header-state"

/**
 * Translucent nav that tightens as you scroll.
 * Desktop skips Home because the logo already goes there.
 */
export function Header() {
  const { open, setOpen, scrolled, isActive } = useHeaderState()

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4" style={{ transform: "translateY(var(--hdr-shift, 0px))" }}>
      <div
        className={`pointer-events-auto mx-auto max-w-6xl rounded-[22px] border transition-[background-color,box-shadow,border-color,padding] duration-500 ease-out ${
          scrolled || open
            ? "border-black/[0.06] bg-white/70 shadow-[0_12px_40px_-18px_rgba(15,17,21,0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-white/40 backdrop-blur-md"
        }`}
      >
        <div className={`flex items-center justify-between gap-4 px-4 transition-[height] duration-500 sm:px-5 ${scrolled ? "h-14" : "h-16"}`}>
          <Link href="/" className="flex min-h-[44px] items-center gap-3 text-ink">
            <Flame />
            <span className="font-display text-[1.15rem] leading-none tracking-[-0.01em]">
              Jean Nelson Aka Hall
              <span className="sr-only">, unofficial site</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative inline-flex min-h-[44px] items-center rounded-full px-3.5 text-[0.92rem] text-ink-muted transition-colors duration-300 hover:text-ink aria-[current=page]:text-ink after:absolute after:inset-x-3.5 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-lamp-deep after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/rooms/" className="btn-ink hidden min-h-[44px] px-5 py-2 lg:inline-flex">
            Getting a room
          </Link>
          <button
            type="button"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 text-[0.95rem] font-medium text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-px w-5 bg-ink transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-5 bg-ink transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <nav id="mobile-nav" aria-label="Main" hidden={!open} className="border-t border-black/[0.06] lg:hidden">
          <ul className="grid gap-0.5 px-3 py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-[52px] items-center justify-between rounded-2xl px-3 font-display text-2xl text-ink hover:bg-paper-2 aria-[current=page]:text-lamp-deep"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-base text-ink-muted">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
