"use client"

import { Accordion } from "@base-ui/react/accordion"
import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"

// Figma only writes out the first answer. The others are drafts based on copy
// found elsewhere in the design and need the client's approval.
const FAQS = [
  {
    question: "How long does a typical project take?",
    answer:
      "Most websites take 3–6 weeks and most apps or MVPs 8–16 weeks. You get a clear timeline with milestones before we start.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope. Tell us what you need and your budget range, and we’ll come back with a quote.",
  },
  {
    question: "Do you only design, or also develop?",
    answer:
      "Both. We offer UI/UX design and development, along with SEO and growth marketing, under one roof.",
  },
  {
    question: "What do you need from us to get started?",
    answer:
      "A short brief is enough: your business, your goals and your audience. We work out the rest together on a video call.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer: "Yes. We help startups and growing brands launch faster.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. After launch we monitor performance and iterate so the product keeps improving.",
  },
]

// Figma "FAQ", node 224:1095.
export function Faq({
  askHref = "#contact",
}: {
  /** Where "Ask a question" goes; pages without a form point elsewhere. */
  askHref?: string
}) {
  return (
    <section aria-labelledby="faq-title" className="bg-white">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 py-16 lg:grid-cols-[minmax(0,420fr)_minmax(0,684fr)] lg:gap-16 lg:py-[120px] xl:gap-24">
        <div className="flex flex-col items-start gap-6">
          <div className="flex flex-col items-start gap-4">
            <SectionBadge>FAQ</SectionBadge>
            <RevealHeading
              id="faq-title"
              className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
            >
              <RevealWords text="Questions," className="block" />
              <RevealWords text="answered." gradient className="block w-fit" />
            </RevealHeading>
          </div>
          <Reveal
            as="p"
            delay={0.15}
            className="text-[17px] leading-[26px] text-raynx-muted"
          >
            Everything founders usually ask before we start. Can’t find your
            answer? Talk to us directly.
          </Reveal>
          <Reveal className="pt-3" delay={0.25}>
            <CtaButton href={askHref}>Ask a question</CtaButton>
          </Reveal>
        </div>

        <Accordion.Root
          defaultValue={[FAQS[0].question]}
          className="self-start border-b border-raynx-line"
        >
          {FAQS.map((faq, index) => (
            <Reveal
              key={faq.question}
              y={40}
              duration={0.9}
              delay={index * 0.08}
            >
              <Accordion.Item
                value={faq.question}
                className="border-t border-raynx-line"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center gap-6 py-7 text-left transition-[padding] duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-raynx-blue data-panel-open:pb-4 motion-reduce:transition-none">
                    <span className="flex-1 font-display text-lg leading-[27px] font-medium tracking-[-0.01em] transition-[color,translate] duration-300 group-hover:translate-x-2 group-hover:text-raynx-blue motion-reduce:translate-none! sm:text-[22px]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center bg-[#f4f4f4] transition-[background-color,rotate] duration-500 ease-out group-hover:rotate-90 group-hover:bg-raynx-blue group-data-panel-open:rotate-180 group-data-panel-open:bg-raynx-black group-hover:group-data-panel-open:bg-raynx-blue motion-reduce:rotate-none! motion-reduce:transition-none"
                    >
                      <Image
                        src="/faq/plus.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="group-hover:brightness-0 group-hover:invert group-data-panel-open:hidden"
                      />
                      <Image
                        src="/faq/minus.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="hidden group-data-panel-open:block"
                      />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel
                  keepMounted
                  className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none [&[hidden]]:hidden"
                >
                  <p className="max-w-[620px] pb-7 text-base leading-[26px] text-raynx-muted">
                    {faq.answer}
                  </p>
                </Accordion.Panel>
              </Accordion.Item>
            </Reveal>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
