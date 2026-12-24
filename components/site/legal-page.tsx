import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/site/reveal-block"
import { ArticleSidebar } from "@/components/site/article-sidebar"
import { GridBackdrop } from "@/components/site/grid-backdrop"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

const TABS = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refunds" },
]

// The layout of Figma's legal pages (node 316:3607): header with tabs, a
// contents list that follows the reader, numbered sections and a contact note.
export function LegalPage({
  path,
  title,
  updated,
  intro,
  sections,
  note,
}: {
  /** This page's address, which selects its tab. */
  path: string
  /** Two words: the second takes the brand gradient. */
  title: [string, string]
  updated: string
  intro: string
  sections: { id: string; title: string; content: React.ReactNode }[]
  /** Text of the closing contact box. */
  note: React.ReactNode
}) {
  const numbered = sections.map((section, index) => ({
    ...section,
    title: `${index + 1}. ${section.title}`,
  }))

  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <header className="relative flex flex-col items-center gap-8 px-5 py-16 text-center [clip-path:inset(0_-20px)] lg:pt-[100px] lg:pb-20">
        <GridBackdrop className="h-full lg:-inset-x-5 lg:h-[660px]" />
        <div className="relative flex flex-col items-center gap-5">
          <SectionBadge>Legal</SectionBadge>
          <RevealHeading
            as="h1"
            by="word"
            className="font-display text-[length:clamp(2.5rem,5.6vw,5rem)] leading-none font-medium tracking-[-0.04em]"
          >
            <RevealWords text={title[0]} className="block" />
            <RevealWords text={title[1]} gradient className="block" />
          </RevealHeading>
          <Reveal
            as="p"
            delay={0.4}
            margin="0px"
            className="text-[15px] leading-5 font-medium text-raynx-muted"
          >
            Last updated: {updated}
          </Reveal>
        </div>
        <Reveal delay={0.5} margin="0px" className="relative">
          <nav
            aria-label="Legal pages"
            className="relative flex flex-wrap justify-center gap-2"
          >
            {TABS.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={tab.href === path ? "page" : undefined}
                className={cn(
                  "px-3.5 py-[9px] text-[13px] leading-[17px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue",
                  tab.href === path
                    ? "bg-raynx-blue text-white"
                    : "bg-[#f4f4f4] hover:bg-raynx-line"
                )}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        </Reveal>
      </header>

      <div className="bg-white">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-12 px-5 py-16 lg:grid-cols-[300px_minmax(0,1fr)] lg:py-24 xl:gap-[100px]">
          <ArticleSidebar
            label="Contents"
            sections={numbered.map(({ id, title }) => ({ id, title }))}
          />

          <Reveal
            as="article"
            stagger
            y={24}
            className="flex min-w-0 flex-col items-start"
          >
            <p className="text-lg leading-[1.6] lg:text-xl">{intro}</p>
            {numbered.map((section) => (
              <section
                key={section.id}
                aria-labelledby={section.id}
                className="flex flex-col gap-3.5 pt-10 text-[17px] leading-[1.7] text-raynx-muted"
              >
                <h2
                  id={section.id}
                  className="font-display text-2xl leading-[1.2] font-medium tracking-[-0.02em] text-raynx-black lg:text-[28px]"
                >
                  {section.title}
                </h2>
                {section.content}
              </section>
            ))}
            <div className="w-full pt-12">
              <div className="flex items-center gap-4 bg-[#f0f3ff] px-7 py-6">
                <Image src="/legal/mail.svg" alt="" width={24} height={24} />
                <p className="min-w-0 flex-1 text-base leading-[1.5]">{note}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  )
}

export function LegalEmail({ address }: { address: string }) {
  return (
    <a
      href={`mailto:${address}`}
      className="wrap-anywhere underline-offset-2 hover:text-raynx-blue hover:underline"
    >
      {address}
    </a>
  )
}
