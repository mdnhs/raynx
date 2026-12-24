import { Reveal } from "@/components/site/reveal-block"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

// Figma "Section Title", node 319:3955: badge, two-line heading whose second
// line carries the brand gradient, and optional subtext.
export function SectionTitle({
  id,
  badge,
  title,
  accent,
  centered = false,
  className,
  children,
}: {
  id: string
  badge: string
  title: string
  accent: string
  centered?: boolean
  className?: string
  /** Subtext. */
  children?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "items-start",
        className
      )}
    >
      <SectionBadge>{badge}</SectionBadge>
      <RevealHeading
        id={id}
        className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
      >
        <RevealWords text={title} className="block" />
        <RevealWords
          text={accent}
          gradient
          className={cn("block w-fit", centered && "mx-auto")}
        />
      </RevealHeading>
      {children && (
        <Reveal
          as="p"
          delay={0.15}
          className="text-[17px] leading-[26px] text-raynx-muted"
        >
          {children}
        </Reveal>
      )}
    </div>
  )
}
