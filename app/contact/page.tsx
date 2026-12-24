import type { Metadata } from "next"

import { AvailabilityBadge } from "@/components/site/availability-badge"
import { ContactCards } from "@/components/site/contact"
import { Faq } from "@/components/site/faq"
import { FeatureCard } from "@/components/site/feature-card"
import { PageHero } from "@/components/site/page-hero"
import { Reveal } from "@/components/site/reveal-block"
import { SectionTitle } from "@/components/site/section-title"
import { CONTACT_EMAIL } from "@/lib/contact"

export const metadata: Metadata = {
  title: "Contact — Raynx",
  description:
    "Tell us about your project and we’ll get back within 24 hours with next steps, a rough timeline and a budget range.",
}

const INNER = "mx-auto w-full max-w-[1240px] px-5"

const OPTIONS = [
  {
    icon: "mail",
    title: "Email us",
    text: (
      <>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="hover:text-raynx-blue hover:underline"
        >
          {CONTACT_EMAIL}
        </a>{" "}
        — we reply to every message within 24 hours on weekdays.
      </>
    ),
  },
  {
    icon: "calendar",
    title: "Book a call",
    text: "Grab a 30-minute intro call with a founder at a time that suits your time zone.",
  },
  {
    icon: "pin",
    title: "Visit the studio",
    text: "Remote-first, with studios in Dhaka, London and Lisbon. Coffee is on us.",
  },
]

// Figma "Contact — Desktop 1440", node 307:2159.
export default function ContactPage() {
  return (
    <main className="mt-3 flex flex-col gap-3 lg:mt-5 lg:gap-5 lg:px-5">
      <PageHero
        badge="Contact"
        title="Let’s build"
        accent="something great."
        text="Tell us a little about your project and we’ll get back within 24 hours with next steps, a rough timeline and a budget range."
        className="gap-8 pb-10 lg:pb-20"
        status={<AvailabilityBadge delay={0.6} />}
      />

      <section
        id="contact"
        aria-labelledby="form-title"
        className={`${INNER} pb-16 lg:pb-[120px]`}
      >
        <h2 id="form-title" className="sr-only">
          Get in touch
        </h2>
        <ContactCards />
      </section>

      <section
        aria-labelledby="options-title"
        className="bg-white py-16 lg:py-[120px]"
      >
        <div className={`${INNER} flex flex-col items-center gap-10 lg:gap-16`}>
          <SectionTitle
            id="options-title"
            badge="Other ways"
            title="Prefer another"
            accent="way to talk?"
            centered
          />
          <Reveal as="ul" stagger className="grid w-full gap-6 md:grid-cols-3">
            {OPTIONS.map(({ icon, title, text }) => (
              <FeatureCard
                key={icon}
                icon={`/contact/${icon}.svg`}
                title={title}
                text={text}
              />
            ))}
          </Reveal>
        </div>
      </section>

      <Faq />
    </main>
  )
}
