"use client"

import { useInView } from "motion/react"
import { useRef } from "react"

import { StatValue } from "@/components/site/stat-value"
import { cn } from "@/lib/utils"

// The row of headline figures on a case study (Figma node 315:2465). The first
// carries the brand gradient.
export function CaseResults({
  results,
}: {
  results: { value: string; label: string }[]
}) {
  const ref = useRef<HTMLDListElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })

  return (
    <dl ref={ref} className="grid grid-cols-2 bg-white lg:grid-cols-4">
      {results.map((result, index) => (
        <div
          key={result.label}
          className={cn(
            "flex min-w-0 flex-col-reverse justify-end gap-2.5 border-raynx-line px-5 py-8 lg:px-10 lg:py-12",
            index % 2 === 1 && "border-l",
            index === 2 && "lg:border-l"
          )}
        >
          <dt className="text-[15px] leading-[1.5] text-raynx-muted">
            {result.label}
          </dt>
          <dd
            className={cn(
              "font-display text-[40px] leading-none font-medium tracking-[-0.03em] whitespace-nowrap lg:text-[56px]",
              // The gradient is clipped to the text of the figure itself, which
              // moves on its own layer while it counts.
              index === 0 &&
                "[&>span:last-child]:bg-raynx-gradient [&>span:last-child]:bg-clip-text [&>span:last-child]:text-transparent"
            )}
          >
            <StatValue value={result.value} play={inView} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
