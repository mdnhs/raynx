import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import {
  CAPTION,
  FOCUS,
  Glide,
  MenuPanel,
  Rise,
} from "@/components/site/menu-panel"
import { countProjects, FILTERS } from "@/lib/projects"
import { cn } from "@/lib/utils"

// Each entry opens the Work page on that filter. The counts are of the projects
// listed there, so a link never promises more than the page shows.
const link = (title: string, filter: string) => {
  const match = FILTERS.find((item) => item.label === filter)
  return {
    title,
    count: match ? countProjects(match.tag) : 0,
    href: match
      ? `/work?filter=${encodeURIComponent(filter)}#projects`
      : "/work#projects",
  }
}

const COLUMNS = [
  {
    title: "By industry",
    items: [
      "All work",
      "SaaS",
      "FinTech",
      "EdTech",
      "HealthTech",
      "E-commerce",
    ].map((name) => link(name, name)),
  },
  {
    title: "By type",
    items: [
      link("Websites", "Websites"),
      link("Mobile apps", "Mobile apps"),
      link("SaaS products", "SaaS"),
      // No project carries this yet.
      link("Brand identity", "Brand identity"),
    ],
  },
]

const FEATURED = [
  {
    title: "Aerion: growth that feels natural",
    text: "+52% activation",
    href: "/work/aerion",
    image: "/hero/tower.png",
    alt: "Landing page for Aerion",
  },
  {
    title: "Fintech mobile app",
    text: "4.8★ App Store rating",
    image: "/hero/wallet.png",
    alt: "Crypto wallet mobile app",
  },
]

// Figma "Mega Menu / Work", node 320:4373.
export function WorkMenu({ onNavigate }: { onNavigate: () => void }) {
  // The row under the pointer or holding focus.
  const [hot, setHot] = useState<string | null>(null)

  return (
    <MenuPanel
      footer={
        <p className="text-sm leading-[21px] text-raynx-muted">
          150+ products shipped in 18 countries.
        </p>
      }
      action={{ href: "/work", label: "View all work" }}
      onNavigate={onNavigate}
    >
      <div
        className="flex divide-x divide-raynx-line"
        onPointerLeave={() => setHot(null)}
      >
        {COLUMNS.map((column, c) => (
          <div
            key={column.title}
            className="flex w-[220px] shrink-0 flex-col gap-1 px-4 py-7 xl:w-[300px]"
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
                      "group relative isolate flex items-center justify-between px-4 py-3",
                      FOCUS
                    )}
                  >
                    {hot === item.title && <Glide id="work-glide" />}
                    <span className="text-base leading-[25px] font-medium transition-[color,translate] duration-300 group-hover:translate-x-1 group-hover:text-raynx-blue group-focus-visible:translate-x-1 group-focus-visible:text-raynx-blue motion-reduce:transition-none">
                      {item.title}
                    </span>
                    <span className="min-w-6 px-1.5 text-center text-sm leading-[21px] text-raynx-faint transition-colors duration-300 group-hover:bg-raynx-blue group-hover:text-white group-focus-visible:bg-raynx-blue group-focus-visible:text-white">
                      {item.count}
                    </span>
                  </Link>
                </Rise>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex min-w-0 flex-1 flex-col gap-4 px-8 py-7">
          <Rise step={3}>
            <p className={CAPTION}>Featured work</p>
          </Rise>
          <div className="flex items-start gap-6">
            {FEATURED.map((item, i) => (
              <Rise key={item.title} step={4 + i} className="min-w-0 flex-1">
                <Link
                  href={item.href ?? "/work"}
                  onClick={onNavigate}
                  className={cn("group flex flex-col gap-3", FOCUS)}
                >
                  <span className="relative block h-[180px] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="316px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="text-base leading-[25px] font-medium transition-colors group-hover:text-raynx-blue">
                    {item.title}
                  </span>
                  <span className="text-sm leading-[21px] text-raynx-muted">
                    {item.text}
                  </span>
                </Link>
              </Rise>
            ))}
          </div>
        </div>
      </div>
    </MenuPanel>
  )
}
