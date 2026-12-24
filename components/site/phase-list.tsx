import { Reveal } from "@/components/site/reveal-block"

// Figma "Phase Card", node 300:775: number, what happens and what comes out.
export function PhaseList({
  phases,
}: {
  phases: {
    title: string
    duration: string
    text: string
    deliverables: string[]
  }[]
}) {
  return (
    <Reveal as="ol" stagger className="flex flex-col gap-5">
      {phases.map(({ title, duration, text, deliverables }, i) => (
        <li
          key={title}
          className="flex flex-col gap-6 border border-raynx-line bg-white p-6 lg:flex-row lg:items-start lg:gap-12 lg:p-10"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 lg:w-[200px] lg:flex-col lg:items-start">
            <p
              aria-hidden="true"
              className="font-display text-5xl leading-none font-medium tracking-[-0.04em] lg:text-[64px]"
            >
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="border border-raynx-line px-3 py-[7px] text-[13px] leading-[17px] font-medium">
              {duration}
            </p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <h3 className="font-display text-2xl leading-[1.2] font-medium tracking-[-0.02em] lg:text-[30px]">
              {title}
            </h3>
            <p className="text-base leading-[1.5] text-raynx-muted">{text}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-4 lg:w-[360px]">
            <p className="text-xs leading-4 font-medium tracking-[0.04em] text-raynx-faint uppercase">
              Deliverables
            </p>
            <ul className="flex flex-wrap gap-2">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="bg-[#f4f4f4] px-3 py-[7px] text-[13px] leading-[17px] font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </Reveal>
  )
}
