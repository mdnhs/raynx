import { Reveal } from "@/components/site/reveal-block"
import { GridBackdrop } from "@/components/site/grid-backdrop"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

// The centred page header of Figma's inner pages (nodes 301:689, 302:924).
export function PageHero({
  badge,
  title,
  accent,
  text,
  className,
  icon,
  titleClassName,
  textClassName,
  status,
  children,
}: {
  badge: string
  title: string
  /** Second line of the title, in the brand gradient. */
  accent: string
  text: string
  /** Overrides for the section, such as its spacing. */
  className?: string
  /** A mark above the badge. */
  icon?: React.ReactNode
  titleClassName?: string
  textClassName?: string
  /** A badge under the text, which brings its own entrance. */
  status?: React.ReactNode
  /** The call-to-action buttons, if the page has any. */
  children?: React.ReactNode
}) {
  return (
    <section
      aria-labelledby="page-title"
      // Clips the grid at the hero's foot, so it never paints over what follows,
      // while still letting it reach the page edges.
      className={cn(
        "relative flex flex-col items-center gap-10 px-5 py-16 text-center [clip-path:inset(0_-20px)] lg:py-[120px]",
        className
      )}
    >
      <GridBackdrop className="h-full lg:-inset-x-5 lg:h-[660px]" />
      {icon && (
        <Reveal margin="0px" className="relative">
          {icon}
        </Reveal>
      )}
      <div className="relative flex flex-col items-center gap-5">
        <SectionBadge>{badge}</SectionBadge>
        <RevealHeading
          as="h1"
          by="word"
          id="page-title"
          className={cn(
            "font-display text-[length:clamp(2.5rem,6.2vw,5.5rem)] leading-none font-medium tracking-[-0.04em]",
            titleClassName
          )}
        >
          <RevealWords text={title} className="block" />
          <RevealWords text={accent} gradient className="block" />
        </RevealHeading>
        <Reveal
          as="p"
          delay={0.5}
          margin="0px"
          className={cn(
            "max-w-[720px] text-lg leading-[1.5] tracking-[-0.005em] text-raynx-gray lg:text-xl",
            textClassName
          )}
        >
          {text}
        </Reveal>
      </div>
      {status && <div className="relative">{status}</div>}
      {children && (
        <Reveal
          delay={0.6}
          margin="0px"
          className="relative flex w-full flex-wrap justify-center gap-3"
        >
          {children}
        </Reveal>
      )}
    </section>
  )
}
