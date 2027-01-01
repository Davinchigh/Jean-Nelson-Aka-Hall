/**
 * Two-column editorial section used on the longer reading pages.
 */

/**
 * Heading in its own column on wide screens, body copy beside it.
 * Pass an id when the section needs a labelled heading.
 */
export function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="wrap reveal py-14 sm:py-20" aria-labelledby={id ? `${id}-h` : undefined}>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
        <h2 id={id ? `${id}-h` : undefined} className="text-3xl sm:text-[2.6rem]">
          {title}
        </h2>
        <div className="prose-hall max-w-prose">{children}</div>
      </div>
    </section>
  )
}
