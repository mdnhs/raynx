import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { CONTACT_EMAIL, SOCIALS } from "@/lib/contact"

const GROUPS = [
  {
    heading: "Design",
    links: [
      { label: "UI/UX design", href: "/services/ui-ux-design" },
      { label: "Mobile app design", href: "/services/mobile-app-design" },
      { label: "SaaS design", href: "/services/saas-design" },
      { label: "Graphic design", href: "/services/graphic-design" },
    ],
  },
  {
    heading: "Development",
    links: [
      { label: "Website development", href: "/services/website-development" },
      { label: "MVP development", href: "/services/mvp-development" },
      { label: "WordPress", href: "/services/wordpress" },
      { label: "Webflow", href: "/services/webflow" },
    ],
  },
  {
    heading: "Links",
    links: [
      { label: "About", href: "/about" },
      { label: "Case studies", href: "/work" },
      { label: "Blog", href: "/insights" },
      { label: "Career", href: "/careers" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refund Policy", href: "/refunds" },
    ],
  },
]

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"

// Figma "Footer", node 224:1110.
export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-12 px-5 pt-16 pb-10 lg:pt-20">
        <Reveal
          stagger
          margin="0px"
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-[minmax(0,1fr)_repeat(4,auto)] lg:gap-x-8 xl:grid-cols-[minmax(0,1fr)_repeat(4,180px)] xl:gap-x-12"
        >
          <div className="col-span-full flex flex-col items-start gap-5 lg:col-span-1">
            <Link href="/" className={FOCUS}>
              <Image
                src="/brand/raynx-lockup-black.svg"
                alt="Raynx home"
                width={147}
                height={41}
                className="h-[40.9px] w-auto"
              />
            </Link>
            <p className="max-w-[300px] text-[15px] leading-[23px] text-raynx-muted xl:w-[300px]">
              Digital design agency building websites, apps and MVPs for brands
              around the world.
            </p>
          </div>
          {GROUPS.map((group) => (
            <nav
              key={group.heading}
              aria-label={group.heading}
              className="flex flex-col gap-3.5"
            >
              <h2 className="text-[15px] leading-5 font-medium">
                {group.heading}
              </h2>
              <ul className="flex flex-col gap-3.5">
                {group.links.map((link) => (
                  <li key={link.label} className="flex">
                    <Link
                      href={link.href}
                      className={`text-sm leading-[18px] text-raynx-muted transition-colors hover:text-raynx-black motion-reduce:transition-none ${FOCUS}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </Reveal>

        <div className="flex flex-wrap items-end justify-between gap-8 border-y border-raynx-line py-12">
          <div className="flex flex-col gap-3">
            <p className="text-[15px] leading-5 text-raynx-muted">Let’s talk</p>
            <Reveal
              className="flex flex-col items-start"
              y="35%"
              duration={1.2}
              margin="0px"
            >
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`font-display text-[length:min(5.5rem,11vw)] leading-[1.2045] font-medium tracking-[-0.04em] ${FOCUS}`}
              >
                {CONTACT_EMAIL}
              </a>
            </Reveal>
          </div>
          <CtaButton href={`mailto:${CONTACT_EMAIL}`}>Say hello</CtaButton>
        </div>

        <Reveal
          y={16}
          delay={0.15}
          margin="0px"
          className="flex flex-wrap items-center justify-between gap-6"
        >
          <p className="text-[13px] leading-[17px] text-raynx-muted">
            © 2026 Raynx Digital Solutions Ltd. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-6">
            {SOCIALS.map((social) => {
              const content = (
                <>
                  <Image src={social.icon} alt="" width={20} height={20} />
                  {social.name}
                </>
              )
              const className =
                "flex items-center gap-2 text-sm leading-[18px] font-medium"
              return (
                <li key={social.name}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`${className} ${FOCUS}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <span className={className}>{content}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </footer>
  )
}
