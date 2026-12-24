import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { RowGlide } from "@/components/site/row-glide"
import { cn } from "@/lib/utils"

const CRITERIA = [
  "Speed",
  "Flexibility",
  "Quality",
  "Scalability",
  "Affordability",
]

const ROWS = [
  {
    name: "Raynx",
    text: "Expert-driven and committed to quality. Get real results and full support without hiring in-house.",
    icon: "raynx",
    has: [true, true, true, true, true],
  },
  {
    name: "In-house team",
    text: "Full control, but slow to hire, expensive to keep, and hard to scale up or down.",
    icon: "in-house",
    has: [false, false, true, false, false],
  },
  {
    name: "Freelancers",
    text: "Affordable for small tasks, but inconsistent quality and limited availability.",
    icon: "freelancers",
    has: [true, true, false, false, true],
  },
  {
    name: "Other agencies",
    text: "Polished output, but long timelines, rigid contracts and premium pricing.",
    icon: "agencies",
    has: [false, false, true, true, false],
  },
]

const COLUMNS = "lg:grid-cols-[minmax(0,1fr)_repeat(5,120px)]"

// Figma "Comparison Table", node 302:1282. Below `lg` each row stacks, with the
// criteria named under its marks.
export function ComparisonTable() {
  return (
    <div
      role="table"
      aria-label="Raynx compared with the alternatives"
      className="flex w-full flex-col gap-2"
    >
      <div
        role="row"
        className={cn(
          "hidden px-[25px] text-sm leading-[18px] text-raynx-muted lg:grid",
          COLUMNS
        )}
      >
        <span role="columnheader">Platform</span>
        {CRITERIA.map((name) => (
          <span key={name} role="columnheader" className="text-center">
            {name}
          </span>
        ))}
      </div>
      <div className="relative">
        <Reveal stagger className="flex flex-col gap-2">
          {ROWS.map((row, r) => {
            const brand = r === 0
            return (
              <div
                key={row.name}
                role="row"
                data-row
                className={cn(
                  "group grid grid-cols-5 items-center gap-y-5 border p-4 md:p-6 lg:gap-y-0 lg:py-[22px]",
                  COLUMNS,
                  brand
                    ? "border-raynx-blue bg-[#f0f3ff]"
                    : "border-[#eaeaea] bg-[#f7f7f7]"
                )}
              >
                <div
                  role="rowheader"
                  className="col-span-5 flex items-center gap-4 lg:col-span-1"
                >
                  {brand ? (
                    <Image
                      src="/services/raynx.svg"
                      alt=""
                      width={64}
                      height={64}
                      className="size-12 shrink-0 md:size-16"
                    />
                  ) : (
                    <span className="flex size-12 shrink-0 items-center justify-center bg-[#e4e4e4] md:size-16">
                      <Image
                        src={`/services/${row.icon}.svg`}
                        alt=""
                        width={32}
                        height={32}
                      />
                    </span>
                  )}
                  <div className="flex max-w-[420px] min-w-0 flex-col gap-1">
                    <p
                      className={cn(
                        "font-display text-xl leading-6 font-medium",
                        !brand && "text-[#3a3a3a]"
                      )}
                    >
                      {row.name}
                    </p>
                    <p className="text-[13px] leading-[1.5] text-raynx-muted">
                      {row.text}
                    </p>
                  </div>
                </div>
                {row.has.map((yes, c) => (
                  <div
                    key={CRITERIA[c]}
                    role="cell"
                    className="flex min-w-0 flex-col items-center gap-2"
                  >
                    <span
                      style={{ transitionDelay: `${c * 40}ms` }}
                      className={cn(
                        "flex size-9 items-center justify-center transition-[translate] duration-300 ease-out group-hover:-translate-y-1 motion-reduce:translate-none!",
                        !yes
                          ? "bg-[#e6e6e6]"
                          : brand
                            ? "bg-raynx-blue"
                            : "bg-raynx-black"
                      )}
                    >
                      <Image
                        src={`/services/${yes ? "check" : "cross"}.svg`}
                        alt={yes ? "Yes" : "No"}
                        width={18}
                        height={18}
                      />
                    </span>
                    <span className="text-[10px] leading-tight text-raynx-muted lg:sr-only">
                      {CRITERIA[c]}
                    </span>
                  </div>
                ))}
              </div>
            )
          })}
        </Reveal>
        <RowGlide className="border-2 border-raynx-blue shadow-[0_18px_40px_-20px_rgb(46_91_255/0.5)]" />
      </div>
    </div>
  )
}
