/**
 * Site footer: motto, unofficial notice, and the full page list.
 */

import Link from "next/link"
import { Flame } from "@/components/layout/flame"
import { footerExtraNav, nav } from "@/content/nav"
import { disclaimer, site } from "@/content/site"

/**
 * Dark footer used on every page.
 */
export function Footer() {
  return (
    <footer className="on-night mt-24 bg-night text-mist-muted">
      <div className="wrap grid gap-14 py-20 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="flex items-center gap-3 text-mist">
            <Flame className="h-11 w-11" />
            <span className="font-display text-3xl">
              <em>Lux in Tenebris</em>
            </span>
          </p>
          <p className="mt-6 max-w-md">{disclaimer}</p>
          <p className="mt-3 max-w-md">
            Made by {site.maker}, a former resident. Spotted a mistake? The{" "}
            <Link href="/sources/" className="link-night">
              sources page
            </Link>{" "}
            says how to tell us.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="label text-mist-muted">Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1">
            {[...nav, ...footerExtraNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-[44px] items-center text-mist/85 transition-colors duration-300 hover:text-lamp">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-6 text-sm leading-relaxed"><span className="block max-w-[40em]">
          No University of Ghana or hall logos are used on this site. For anything official, go to{" "}
          <a href="https://www.ug.edu.gh" className="link-night" target="_blank" rel="noopener noreferrer">
            ug.edu.gh<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </span>
        </p>
      </div>
    </footer>
  )
}
