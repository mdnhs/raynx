import { Reveal } from "@/components/site/reveal-block"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { cn } from "@/lib/utils"

const STATS = [
  { value: "96%", label: "Satisfaction", caption: "client satisfaction" },
  {
    value: "$40M+",
    label: "Funding",
    caption: "raised by clients after launch",
  },
  {
    value: "150+",
    label: "Shipped",
    caption: "products shipped in 18 countries",
    featured: true,
  },
  { value: "5M+", label: "Reach", caption: "monthly users on our products" },
]

// Figma "Impact Stats — V2 (4-column)", node 224:880.
export function ImpactStats() {
  return (
    <section
      aria-labelledby="impact-title"
      className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-8 px-5 py-16 lg:gap-12 lg:py-[120px]"
    >
      <div className="flex max-w-[820px] flex-col items-center gap-4 text-center">
        <SectionBadge>Our impact</SectionBadge>
        <RevealHeading
          id="impact-title"
          className="font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance xl:leading-[60px]"
        >
          <RevealWords text="Design that moves" />{" "}
          <RevealWords text="the numbers." gradient />
        </RevealHeading>
      </div>

      <Reveal
        as="ul"
        stagger
        className="grid w-full grid-cols-1 border-t border-l border-raynx-line sm:grid-cols-2 lg:grid-cols-4"
      >
        {STATS.map((stat, index) => (
          <li
            key={stat.label}
            className={cn(
              "flex h-64 min-w-0 flex-col justify-between border-r border-b border-raynx-line p-6 lg:h-[360px] xl:p-8",
              stat.featured ? "bg-raynx-black text-white" : "bg-white"
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between text-raynx-muted",
                stat.featured && "text-raynx-muted-dark"
              )}
            >
              <span aria-hidden="true" className="text-[13px] font-medium">
                /{String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "border px-2.5 py-[5px] text-xs leading-4 font-medium",
                  stat.featured
                    ? "border-raynx-line-dark text-white"
                    : "border-raynx-line text-raynx-black"
                )}
              >
                {stat.label}
              </span>
            </div>
            <div className="flex flex-col gap-3.5">
              <p className="font-display text-[56px] leading-none font-medium tracking-[-0.04em] whitespace-nowrap xl:text-[72px]">
                {stat.value}
              </p>
              <p
                className={cn(
                  // Two lines are reserved where captions wrap, so values align.
                  "text-[15px] leading-[1.4] lg:min-h-[42px] xl:min-h-0",
                  stat.featured ? "text-raynx-muted-dark" : "text-raynx-muted"
                )}
              >
                {stat.caption}
              </p>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
