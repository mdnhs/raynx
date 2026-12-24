"use client"

import { useEffect, useState } from "react"

import { Reveal } from "@/components/site/reveal-block"
import { cn } from "@/lib/utils"

const LABEL =
  "text-xs leading-4 font-medium tracking-[0.04em] text-raynx-faint uppercase"
const SHARE =
  "cursor-pointer border border-raynx-line px-3 py-[7px] text-[13px] leading-[17px] font-medium transition-colors hover:border-raynx-blue hover:text-raynx-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue"

// Figma "Sidebar", node 315:2752: the contents list, which follows the reader,
// and the share buttons. Legal pages use the list alone (node 316:3700).
export function ArticleSidebar({
  sections,
  title,
  label = "On this page",
}: {
  sections: { id: string; title: string }[]
  /** Title to share; without it there are no share buttons. */
  title?: string
  label?: string
}) {
  const [active, setActive] = useState(sections[0].id)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // The current section is the last one whose heading has passed the header.
    const update = () => {
      const passed = sections.filter((section) => {
        const heading = document.getElementById(section.id)
        return heading && heading.getBoundingClientRect().top <= 180
      })
      setActive(passed.at(-1)?.id ?? sections[0].id)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [sections])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const share = (base: string, params: Record<string, string>) =>
    window.open(
      `${base}?${new URLSearchParams(params)}`,
      "_blank",
      "noopener,noreferrer"
    )

  return (
    <div className="flex flex-col gap-10 lg:sticky lg:top-[120px] lg:self-start">
      <Reveal>
        <nav aria-labelledby="toc-title" className="flex flex-col gap-4">
          <p id="toc-title" className={LABEL}>
            {label}
          </p>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={active === section.id ? "location" : undefined}
                  className={cn(
                    "block py-2.5 pl-4 text-[15px] leading-[1.5] transition-colors focus-visible:outline-2 focus-visible:outline-raynx-blue",
                    active === section.id
                      ? "border-l-2 border-raynx-blue font-medium text-raynx-blue"
                      : "border-l border-raynx-line text-raynx-muted hover:text-raynx-black"
                  )}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Reveal>

      {title && (
        <Reveal delay={0.15} className="flex flex-col gap-3">
          <p className={LABEL}>Share</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={SHARE}
              onClick={() =>
                share("https://www.linkedin.com/sharing/share-offsite/", {
                  url: window.location.href,
                })
              }
            >
              LinkedIn
            </button>
            <button
              type="button"
              className={SHARE}
              onClick={() =>
                share("https://x.com/intent/post", {
                  url: window.location.href,
                  text: title,
                })
              }
            >
              X
            </button>
            <button
              type="button"
              className={SHARE}
              onClick={async () => {
                await navigator.clipboard.writeText(window.location.href)
                setCopied(true)
              }}
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
            </button>
          </div>
        </Reveal>
      )}
    </div>
  )
}
