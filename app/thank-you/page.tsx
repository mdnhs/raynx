import type { Metadata } from "next"
import Image from "next/image"

import {
  ARTICLES,
  ArticleCard,
  MVP_ARTICLE,
} from "@/components/site/article-card"
import { CtaButton } from "@/components/site/cta-button"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"

export const metadata: Metadata = {
  title: "Thank you — Raynx",
  // Only meant to be reached after sending a message.
  robots: { index: false },
}

/* Figma "Thank You — Desktop 1440", node 316:4015. */

const STEPS = [
  {
    title: "We review your brief",
    text: "We read every detail and look at your product, market and goals.",
  },
  {
    title: "Intro call",
    text: "A 30-minute call to clarify scope, timeline and budget together.",
  },
  {
    title: "Proposal & quote",
    text: "A fixed-price proposal with milestones lands in your inbox.",
  },
]

const READING = [
  MVP_ARTICLE,
  ...[
    "How we validate an MVP idea in four weeks",
    "Building a design system your developers will love",
  ].flatMap((title) => ARTICLES.filter((article) => article.title === title)),
]

export default function ThankYouPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        icon={
          <span className="flex size-20 items-center justify-center bg-raynx-blue">
            <Image src="/thank-you/tick.svg" alt="" width={40} height={40} />
          </span>
        }
        badge="Message sent"
        title="Thanks — we’ve got"
        accent="your message."
        text="Michael or someone from the team will reply within 24 hours. Here’s what happens next."
        className="lg:py-[140px]"
        textClassName="max-w-[640px]"
        titleClassName="text-[length:clamp(2.5rem,5.6vw,5rem)] leading-none"
      >
        <div className="flex w-full flex-col items-center gap-10">
          <Reveal
            as="ol"
            stagger
            className="grid w-full max-w-[1040px] grid-cols-1 gap-px border border-raynx-line bg-raynx-line text-left md:grid-cols-3"
          >
            {STEPS.map(({ title, text }, index) => (
              <li
                key={title}
                className="flex flex-col gap-2.5 bg-white px-7 py-8"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-sm leading-[17px] font-medium text-raynx-blue"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-[22px] leading-[1.27] font-medium tracking-[-0.01em]">
                  {title}
                </h2>
                <p className="text-[15px] leading-[1.5] text-raynx-muted">
                  {text}
                </p>
              </li>
            ))}
          </Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            <CtaButton href="/">Back to home</CtaButton>
            <CtaButton href="/work" variant="secondary">
              Browse our work
            </CtaButton>
          </div>
        </div>
      </PageHero>

      <section
        aria-labelledby="reading-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 lg:gap-14">
          <SectionTitle
            id="reading-title"
            badge="While you wait"
            title="A little"
            accent="reading."
          />
          <Reveal
            as="ul"
            stagger
            className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {READING.map((article) => (
              <ArticleCard key={article.title} article={article} />
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  )
}
