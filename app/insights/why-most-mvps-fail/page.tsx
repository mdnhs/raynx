import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { ARTICLES, ArticleCard } from "@/components/site/article-card"
import { ArticleSidebar } from "@/components/site/article-sidebar"
import { CtaBanner } from "@/components/site/cta-banner"
import { CtaButton } from "@/components/site/cta-button"
import { GridBackdrop } from "@/components/site/grid-backdrop"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { Parallax } from "@/components/site/parallax"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"

const TITLE = "Why most MVPs fail before launch."
const INTRO =
  "After shipping 60+ MVPs, we’ve seen the same five mistakes sink good ideas. Here’s the playbook we use to scope, design and launch in under 12 weeks."

export const metadata: Metadata = {
  title: "Why most MVPs fail before launch — Raynx",
  description: INTRO,
}

const SECTIONS = [
  { id: "why-mvps-stall", title: "The real reason MVPs stall" },
  { id: "five-mistakes", title: "Five mistakes we see every month" },
  { id: "four-week-scope", title: "How we scope an MVP in four weeks" },
  { id: "key-takeaway", title: "Key takeaway" },
  { id: "final-thoughts", title: "Final thoughts" },
]

const MISTAKES = [
  "Building for every user instead of one sharp persona.",
  "Designing every edge case before the happy path works.",
  "Choosing a tech stack for scale you don’t have yet.",
  "Skipping usability tests because “we’ll fix it after launch”.",
  "Launching without a single metric that defines success.",
]

const RELATED = [
  "How we validate an MVP idea in four weeks",
  "Building a design system your developers will love",
  "Next.js vs Webflow: choosing the right stack for your site",
].flatMap((title) => ARTICLES.filter((article) => article.title === title))

const TAG = "px-3 py-[7px] text-[13px] leading-[17px] font-medium"
const H2 =
  "font-display text-[28px] leading-[1.18] font-medium tracking-[-0.02em] lg:text-[34px]"
const PARAGRAPH = "text-lg leading-[1.7] text-raynx-muted"

// Figma "Blog Article — Desktop 1440", node 315:2659.
export default function ArticlePage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <header className="relative flex flex-col items-center gap-8 px-5 py-16 text-center [clip-path:inset(0_-20px)] lg:pt-24 lg:pb-20">
        <GridBackdrop className="h-full lg:-inset-x-5 lg:h-[660px]" />
        <Reveal margin="0px" className="relative">
          <Link
            href="/insights"
            className="relative text-sm leading-[18px] font-medium text-raynx-muted transition-colors hover:text-raynx-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"
          >
            <span aria-hidden="true">← </span>All articles
          </Link>
        </Reveal>
        <Reveal delay={0.1} margin="0px" className="relative">
          <p className="relative flex items-center gap-3">
            <span className={`${TAG} bg-[#f4f4f4]`}>Product</span>
            <span className="text-[13px] leading-[17px] font-medium text-raynx-muted">
              9 min read · Nov 12, 2026
            </span>
          </p>
        </Reveal>
        <RevealHeading
          as="h1"
          by="word"
          className="relative font-display text-[length:clamp(2.5rem,5.6vw,5rem)] leading-none font-medium tracking-[-0.04em]"
        >
          <RevealWords text="Why most MVPs fail" className="block" />
          <RevealWords text="before launch." gradient className="block" />
        </RevealHeading>
        <Reveal
          as="p"
          delay={0.5}
          margin="0px"
          className="relative max-w-[760px] text-lg leading-[1.5] tracking-[-0.005em] text-raynx-gray lg:text-xl"
        >
          {INTRO}
        </Reveal>
        <Reveal
          delay={0.6}
          margin="0px"
          className="relative flex items-center gap-3 text-left"
        >
          <Image src="/insights/avatar.png" alt="" width={44} height={44} />
          <div className="flex flex-col gap-0.5">
            <p className="text-[15px] leading-5 font-medium">Michael Hayes</p>
            <p className="text-[13px] leading-[17px] text-raynx-muted">
              Founder & CEO, Raynx
            </p>
          </div>
        </Reveal>
      </header>

      <Reveal delay={0.3} duration={1} margin="0px">
        <Parallax className="aspect-[4/3] w-full md:aspect-[2/1] xl:aspect-auto xl:h-[700px]">
          <Image
            src="/about/studio.jpg"
            alt="Two teammates sharing a high five over a laptop"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
      </Reveal>

      <div className="bg-white">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-12 px-5 py-16 lg:grid-cols-[300px_minmax(0,1fr)] lg:py-[120px] xl:gap-[100px]">
          <ArticleSidebar sections={SECTIONS} title={TITLE} />

          <Reveal
            as="article"
            stagger
            y={24}
            className="flex min-w-0 flex-col gap-7"
          >
            <p className="text-xl leading-[1.55] lg:text-[22px]">
              Most MVPs don’t fail because the idea is bad. They fail because
              the team tries to build version three before version one has met a
              single real user.
            </p>
            <h2 id="why-mvps-stall" className={H2}>
              The real reason MVPs stall
            </h2>
            <p className={PARAGRAPH}>
              An MVP is a question, not a product. Its only job is to tell you
              whether people want what you’re building — as cheaply and quickly
              as possible. When founders lose sight of that question, scope
              creeps, timelines double and the launch keeps moving.
            </p>
            <p className={PARAGRAPH}>
              In our experience, the projects that ship on time all share one
              thing: a ruthless definition of what “done” means before anyone
              opens Figma.
            </p>
            <blockquote className="border-l-[3px] border-raynx-blue py-2 pl-7 font-display text-2xl leading-[1.3] font-medium tracking-[-0.01em] lg:text-[28px]">
              “If you’re not a little embarrassed by your first release, you
              probably launched too late.”
            </blockquote>
            <h2 id="five-mistakes" className={H2}>
              Five mistakes we see every month
            </h2>
            <ol className="flex flex-col gap-4 text-lg leading-[1.7]">
              {MISTAKES.map((mistake, index) => (
                <li key={mistake} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display font-medium text-raynx-blue tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ol>
            <figure className="flex flex-col gap-7">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/hero/cycling.png"
                  alt="Screens from a cycling fitness app"
                  fill
                  sizes="(min-width: 1024px) 800px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-sm leading-[1.5] text-raynx-faint">
                The fitness MVP we shipped in 9 weeks — one core flow, tested
                with 20 users before launch.
              </figcaption>
            </figure>
            <h2 id="four-week-scope" className={H2}>
              How we scope an MVP in four weeks
            </h2>
            <p className={PARAGRAPH}>
              Week one is discovery: interviews, a competitor teardown and a
              single-sentence problem statement. Week two turns that into user
              flows and a prioritised feature list, where everything below the
              line waits for v2.
            </p>
            <p className={PARAGRAPH}>
              Weeks three and four are design and testing. By the end, you have
              a clickable prototype that five to ten real users have tried, and
              a build plan your developers can estimate with confidence.
            </p>
            <aside
              aria-labelledby="key-takeaway"
              className="flex flex-col gap-3 bg-[#f0f3ff] p-7"
            >
              <div className="flex items-center gap-2.5">
                <Image src="/insights/zap.svg" alt="" width={24} height={24} />
                <h2
                  id="key-takeaway"
                  className="font-display text-xl leading-6 font-medium"
                >
                  Key takeaway
                </h2>
              </div>
              <p className="text-[17px] leading-[1.6]">
                Define one user, one problem and one metric. If a feature
                doesn’t move that metric, it doesn’t go in the MVP.
              </p>
            </aside>
            <h2 id="final-thoughts" className={H2}>
              Final thoughts
            </h2>
            <p className={PARAGRAPH}>
              Shipping small isn’t about doing less work — it’s about learning
              faster than everyone else. Launch the smallest thing that answers
              your biggest question, then let real users tell you what to build
              next.
            </p>
            <ul className="flex flex-wrap gap-2 pt-3">
              {["MVP", "Product strategy", "Startups"].map((tag) => (
                <li key={tag} className={`${TAG} bg-[#f4f4f4]`}>
                  {tag}
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-6 border border-raynx-line p-6 sm:flex-row lg:p-8">
              <Image src="/insights/avatar.png" alt="" width={72} height={72} />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <p className="font-display text-[22px] leading-[1.27] font-medium tracking-[-0.01em]">
                  Written by Michael Hayes
                </p>
                <p className="text-[15px] leading-[1.5] text-raynx-muted">
                  Founder & CEO at Raynx. Has helped launch 60+ products for
                  startups across fintech, health and SaaS.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <section aria-labelledby="related-title">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:gap-16 lg:py-[120px]">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <SectionTitle
              id="related-title"
              badge="Keep reading"
              title="Related"
              accent="articles."
            />
            <Reveal>
              <CtaButton href="/insights" variant="secondary">
                All articles
              </CtaButton>
            </Reveal>
          </div>
          <Reveal
            as="ul"
            stagger
            className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {RELATED.map((article) => (
              <ArticleCard key={article.title} article={article} />
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
