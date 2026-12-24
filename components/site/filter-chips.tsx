"use client"

import { Reveal } from "@/components/site/reveal-block"
import { cn } from "@/lib/utils"

// Figma "Chip", nodes 189:883 and 189:886: one of them is always selected.
export function FilterChips({
  label,
  options,
  value,
  onChange,
}: {
  /** Accessible name of the group. */
  label: string
  options: string[]
  value: string
  onChange: (option: string) => void
}) {
  return (
    <Reveal
      stagger
      y={12}
      role="group"
      aria-label={label}
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className={cn(
            "cursor-pointer px-3.5 py-[9px] text-[13px] leading-[17px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue",
            option === value
              ? "bg-raynx-blue text-white"
              : "bg-[#f4f4f4] text-raynx-black hover:bg-raynx-line"
          )}
        >
          {option}
        </button>
      ))}
    </Reveal>
  )
}
