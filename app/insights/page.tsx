import type { Metadata } from "next"
import Image from "next/image"

import { ArticleGrid } from "@/components/site/article-grid"
import { CtaButton } from "@/components/site/cta-button"
import { Newsletter } from "@/components/site/newsletter"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal-block"

export const metadata: Metadata = {
  title: "Insights — Raynx",
  description:
    "Practical ideas on product design, development and growth, written by the people doing the work every day.",
}

const TAG = "px-3 py-[7px] text-[13px] leading-[17px] font-medium"

// Figma "Insights — Desktop 1440", node 305:1963.
export default function InsightsPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        badge="Insights"
        title="Notes from"
        accent="the studio."
        text="Practical ideas on product design, development and growth — written by the people doing the work every day."
      />

      <section
        aria-labelledby="featured-title"
        className="bg-white p-5 lg:p-10"
      >
        <Reveal className="grid items-center gap-8 lg:grid-cols-[720fr_536fr] lg:gap-10 xl:gap-16">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src="/hero/tower.png"
              alt=""
              fill
              loading="eager"
              sizes="(min-width: 1024px) 720px, 100vw"
              className="object-cover"
            />
          </div>
          <article className="flex min-w-0 flex-col items-start gap-5 xl:gap-7">
            <p className="flex flex-wrap items-center gap-3">
              <span className={`${TAG} bg-[#f4f4f4]`}>Featured</span>
              <span className={`${TAG} border border-raynx-line`}>Product</span>
              <span className="text-[13px] leading-[17px] font-medium text-raynx-muted">
                9 min read
              </span>
            </p>
            <h2
              id="featured-title"
              className="font-display text-[28px] leading-[1.1] font-medium tracking-[-0.03em] xl:text-[40px]"
            >
              Why most MVPs fail before launch — and how to make yours the
              exception
            </h2>
            <p className="text-[17px] leading-[1.5] text-raynx-muted">
              After shipping 60+ MVPs, we’ve seen the same five mistakes sink
              good ideas. Here’s the playbook we use to scope, design and launch
              in under 12 weeks.
            </p>
            <div className="flex items-center gap-3">
              <Image src="/insights/avatar.png" alt="" width={44} height={44} />
              <div className="flex flex-col gap-0.5">
                <p className="text-[15px] leading-5 font-medium">
                  Michael Hayes
                </p>
                <p className="text-[13px] leading-[17px] text-raynx-muted">
                  Founder & CEO · Nov 12, 2026
                </p>
              </div>
            </div>
            <div className="pt-2">
              <CtaButton href="/insights/why-most-mvps-fail">
                Read article
              </CtaButton>
            </div>
          </article>
        </Reveal>
      </section>

      <ArticleGrid />
      <Newsletter />
    </main>
  )
}
