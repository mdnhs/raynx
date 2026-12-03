import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"
import { StatCards } from "@/components/site/stat-cards"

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

      <StatCards stats={STATS} />
    </section>
  )
}
