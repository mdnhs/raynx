import { Reveal } from "@/components/site/reveal-block"
import { Spotlight } from "@/components/site/spotlight"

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
          className="group relative isolate flex flex-col gap-6 border border-raynx-line bg-white p-6 transition-[translate,box-shadow,border-color] duration-500 ease-out hover:-translate-y-2 hover:border-raynx-blue/40 hover:shadow-[0_24px_48px_-24px_rgb(11_11_11/0.25)] motion-reduce:translate-none! motion-reduce:transition-none lg:flex-row lg:items-start lg:gap-12 lg:p-10"
        >
          <Spotlight />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-raynx-gradient transition-[scale] duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
          />
          <div className="flex shrink-0 items-center justify-between gap-4 lg:w-[200px] lg:flex-col lg:items-start">
            <p
              aria-hidden="true"
              className="font-display text-5xl leading-none font-medium tracking-[-0.04em] transition-colors duration-500 group-hover:text-raynx-blue lg:text-[64px]"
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
                  className="bg-[#f4f4f4] px-3 py-[7px] text-[13px] leading-[17px] font-medium transition-colors duration-500 group-hover:bg-[#f0f3ff] group-hover:text-raynx-blue"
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
