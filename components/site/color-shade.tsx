import Image from "next/image"

// Figma "Hero Color Shade", node 375:5591. Each glow is placed on the 1440×1000
// frame by its "Drift=1" centre and travels to its "Drift=2" one and back.
const GLOWS = [
  { cx: 200, cy: 150, width: 1200, height: 1060, dx: 120, dy: 100 },
  { cx: 730, cy: 20, width: 1140, height: 1000, dx: 180, dy: 60 },
  { cx: 1280, cy: 200, width: 1200, height: 1080, dx: -140, dy: -80 },
  { cx: 930, cy: 490, width: 1060, height: 820, dx: -240, dy: 40 },
]

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`

export function ColorShade({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="relative left-1/2 aspect-[1440/1000] w-[max(100%,900px)] -translate-x-1/2 overflow-clip">
        {GLOWS.map((glow, i) => (
          <Image
            key={i}
            src={`/hero/glow-${i + 1}.svg`}
            alt=""
            width={glow.width}
            height={glow.height}
            loading="eager"
            className="absolute max-w-none animate-drift motion-reduce:animate-none"
            style={
              {
                left: percent(glow.cx - glow.width / 2, 1440),
                top: percent(glow.cy - glow.height / 2, 1000),
                width: percent(glow.width, 1440),
                height: percent(glow.height, 1000),
                "--drift-x": percent(glow.dx, glow.width),
                "--drift-y": percent(glow.dy, glow.height),
              } as React.CSSProperties
            }
          />
        ))}
        <div className="absolute inset-x-0 top-[58%] bottom-0 bg-linear-to-b from-raynx-canvas/0 to-raynx-canvas" />
      </div>
    </div>
  )
}
