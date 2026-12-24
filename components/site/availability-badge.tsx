import { SectionBadge } from "@/components/site/section-badge"

// The green "open for work" badge, which opens like the section badges.
export function AvailabilityBadge({ delay }: { delay?: number }) {
  return (
    <SectionBadge
      delay={delay}
      closedWidth={36}
      className="px-3.5 py-[9px] tracking-[0.04em]"
      dotClassName="size-2 bg-[#22c55e] bg-none"
    >
      Available for new projects
    </SectionBadge>
  )
}
