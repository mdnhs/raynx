import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import {
  CAPTION,
  Glide,
  Lean,
  FOCUS,
  LABEL,
  MenuPanel,
  Rise,
} from "@/components/site/menu-panel"
import { cn } from "@/lib/utils"

// Only UI/UX has its own page so far; the rest go to the services overview.
const COLUMNS = [
  {
    title: "Design",
    items: [
      {
        title: "UI/UX design",
        text: "Research-led product design",
        icon: "pen",
        href: "/services/ui-ux-design",
      },
      {
        title: "Mobile app design",
        text: "iOS & Android interfaces",
        icon: "mobile",
        href: "/services",
      },
      {
        title: "SaaS design",
        text: "Dashboards & web apps",
        icon: "layout",
        href: "/services",
      },
      {
        title: "Graphic design",
        text: "Brand, decks & launch assets",
        icon: "image",
        href: "/services",
      },
    ],
  },
  {
    title: "Development",
    items: [
      {
        title: "Website development",
        text: "Fast, SEO-ready marketing sites",
        icon: "globe",
        href: "/services",
      },
      {
        title: "MVP development",
        text: "From idea to launch in 12 weeks",
        icon: "rocket",
        href: "/services",
      },
      {
        title: "WordPress",
        text: "Custom themes & CMS setup",
        icon: "code",
        href: "/services",
      },
      {
        title: "Webflow",
        text: "No-code sites your team can edit",
        icon: "layers",
        href: "/services",
      },
    ],
  },
]

// Figma "Mega Menu / Services", node 320:4237.
export function ServicesMenu({ onNavigate }: { onNavigate: () => void }) {
  // The row under the pointer or holding focus.
  const [hot, setHot] = useState<string | null>(null)

  return (
    <MenuPanel
      footer={
        <p className="flex items-center gap-2 text-sm leading-[21px] text-raynx-muted">
          Not sure what you need?
          <Link
            href="/contact"
            onClick={onNavigate}
            className={cn(LABEL, "group text-raynx-blue", FOCUS)}
          >
            Book a free 30-min call
            <Lean />
          </Link>
        </p>
      }
      action={{ href: "/services", label: "View all services" }}
      onNavigate={onNavigate}
    >
      <div
        className="flex divide-x divide-raynx-line"
        onPointerLeave={() => setHot(null)}
      >
        {COLUMNS.map((column, c) => (
          <div
            key={column.title}
            className="flex min-w-0 flex-1 flex-col gap-1 px-4 py-7"
          >
            <Rise step={c * 2}>
              <p className={cn(CAPTION, "px-4 pb-3")}>{column.title}</p>
            </Rise>
            <ul className="flex flex-col gap-1">
              {column.items.map((item, i) => (
                <Rise as="li" key={item.title} step={c * 2 + i + 1}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    onPointerEnter={() => setHot(item.title)}
                    onFocus={() => setHot(item.title)}
                    onBlur={() => setHot(null)}
                    className={cn(
                      "group relative isolate flex items-center gap-4 px-4 py-3.5",
                      FOCUS
                    )}
                  >
                    {hot === item.title && <Glide id="services-glide" />}
                    <span className="flex size-10 shrink-0 items-center justify-center bg-[#f0f3ff] transition-[background-color,scale,rotate] duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-raynx-blue group-focus-visible:scale-110 group-focus-visible:bg-raynx-blue motion-reduce:transform-none! motion-reduce:transition-none">
                      {/* A mask, so one file serves the blue and white states. */}
                      <span
                        aria-hidden
                        className="size-5 bg-raynx-blue mask-contain transition-colors group-hover:bg-white group-focus-visible:bg-white"
                        style={{ maskImage: `url(/menu/${item.icon}.svg)` }}
                      />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none">
                      <span className="text-base leading-[25px] font-medium transition-colors group-hover:text-raynx-blue group-focus-visible:text-raynx-blue">
                        {item.title}
                      </span>
                      <span className="text-sm leading-[21px] text-raynx-muted">
                        {item.text}
                      </span>
                    </span>
                    <Image
                      src="/menu/arrow.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="-translate-x-3 opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    />
                  </Link>
                </Rise>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex w-[280px] shrink-0 flex-col items-start gap-4 px-8 py-7 xl:w-[400px]">
          <Rise step={3}>
            <p className={CAPTION}>Featured case</p>
          </Rise>
          <Rise step={4} className="w-full">
            <Link
              href="/work/aerion"
              onClick={onNavigate}
              tabIndex={-1}
              aria-hidden="true"
              className="group relative block h-[190px] w-full overflow-hidden"
            >
              <Image
                src="/hero/tower.png"
                alt="Landing page for Aerion"
                fill
                sizes="336px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
            </Link>
          </Rise>
          <Rise step={5} className="flex flex-col items-start gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="font-display text-xl leading-7 font-medium tracking-[-0.2px]">
                Aerion: growth that feels natural
              </p>
              <p className="text-sm leading-[21px] text-raynx-muted">
                +52% activation in 8 weeks
              </p>
            </div>
            <Link
              href="/work/aerion"
              onClick={onNavigate}
              className={cn(LABEL, "group text-raynx-blue", FOCUS)}
            >
              Read case study
              <Lean />
            </Link>
          </Rise>
        </div>
      </div>
    </MenuPanel>
  )
}
