"use client"

import Image from "next/image"
import { useState } from "react"

import { Reveal } from "@/components/site/reveal-block"
import { CtaSubmit } from "@/components/site/cta-button"
import { SectionTitle } from "@/components/site/section-title"
import { CONTACT_EMAIL } from "@/lib/contact"

// Figma "Newsletter", node 305:2174.
export function Newsletter() {
  const [sent, setSent] = useState(false)

  // As with the contact form, there is no backend yet, so the request is handed
  // to the visitor's own email app.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get("email"))
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Newsletter subscription"
    )}&body=${encodeURIComponent(`Please subscribe ${email} to the newsletter.`)}`
    setSent(true)
  }

  return (
    <section aria-labelledby="newsletter-title" className="bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:flex-row lg:items-end lg:gap-24 lg:py-[120px]">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <SectionTitle
            id="newsletter-title"
            badge="Newsletter"
            title="Get the good stuff"
            accent="in your inbox."
          />
          <Reveal
            as="p"
            delay={0.15}
            className="max-w-[520px] text-[17px] leading-[1.5] text-raynx-muted"
          >
            One email a month with our best articles, teardowns of products we
            admire and early access to templates. No spam, ever.
          </Reveal>
        </div>

        <Reveal delay={0.2} className="w-full lg:w-[520px] lg:shrink-0">
          <form
            onSubmit={onSubmit}
            aria-labelledby="newsletter-title"
            className="flex w-full flex-col items-start gap-4 lg:w-[520px] lg:shrink-0"
          >
            <div className="flex w-full flex-col items-start gap-3 sm:flex-row sm:items-end">
              <label className="flex w-full min-w-0 flex-1 flex-col gap-2 text-[13px] leading-[17px] font-medium">
                Email address
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="h-[52px] w-full bg-[#f4f4f4] px-4 text-[15px] font-normal placeholder:text-raynx-faint focus-visible:outline-2 focus-visible:outline-raynx-blue"
                />
              </label>
              <CtaSubmit>Subscribe</CtaSubmit>
            </div>
            <p className="flex items-center gap-2 text-sm leading-[18px] text-raynx-muted">
              <Image src="/insights/check.svg" alt="" width={16} height={16} />
              Join 4,200+ founders and product people. Unsubscribe anytime.
            </p>
            {sent && (
              <p role="status" className="text-sm text-raynx-muted">
                Your email app should open with the request ready to send. If it
                doesn&apos;t, write to us at {CONTACT_EMAIL}.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
