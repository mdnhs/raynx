import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { ContactForm } from "@/components/site/contact-form"
import { CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/contact"

const rowClass =
  "flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-[#333] py-4 text-sm leading-[18px]"

// Figma "Contact", node 224:1035.
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:gap-16 lg:py-[120px]"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <div className="flex flex-col items-start gap-4">
          <SectionBadge>Contact</SectionBadge>
          <RevealHeading
            id="contact-title"
            className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
          >
            <RevealWords text="Let’s start" />{" "}
            <RevealWords
              text="your project."
              gradient
              className="inline-block"
            />
          </RevealHeading>
        </div>
        <p className="flex items-center gap-2 border border-raynx-line bg-white px-3.5 py-[9px] text-xs leading-4 font-medium tracking-[0.48px] uppercase">
          <span aria-hidden="true" className="size-2 shrink-0 bg-[#22c55e]" />
          Available for new projects
        </p>
      </div>

      <Reveal
        stagger
        className="grid gap-6 lg:grid-cols-[minmax(0,420fr)_minmax(0,756fr)]"
      >
        <div className="flex flex-col justify-between gap-12 bg-raynx-black px-5 py-8 text-white sm:p-10">
          <div className="flex flex-col items-start gap-7">
            <p className="flex items-center gap-2 text-[13px] leading-[17px] font-medium text-raynx-muted-dark">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-[#22c55e]"
              />
              Online now · replies in about an hour
            </p>
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-[2rem] leading-[1.05] font-medium tracking-[-0.03em] sm:text-[40px]">
                Prefer to just talk?
              </h3>
              <p className="text-base leading-[25px] text-raynx-muted-dark">
                Some things are easier to explain over chat than a form. Message
                us on WhatsApp and we’ll sort out the details there.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Image
                src="/contact/founder.png"
                alt=""
                width={56}
                height={56}
                className="size-14 bg-[#eaf0ff] object-cover"
              />
              <div className="flex flex-col gap-[3px]">
                <p className="text-[15px] leading-5 font-medium">
                  Michael Hayes
                </p>
                <p className="text-[13px] leading-[17px] text-raynx-muted-dark">
                  Founder &amp; CEO
                </p>
              </div>
            </div>
            <CtaButton href={WHATSAPP_URL} variant="secondary">
              Chat on WhatsApp
            </CtaButton>
          </div>
          <dl>
            <div className={rowClass}>
              <dt className="text-raynx-muted-dark">Email</dt>
              <dd className="font-medium">
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div className={rowClass}>
              <dt className="text-raynx-muted-dark">Response time</dt>
              <dd className="font-medium">Within 1 business day</dd>
            </div>
          </dl>
        </div>

        <ContactForm />
      </Reveal>
    </section>
  )
}
