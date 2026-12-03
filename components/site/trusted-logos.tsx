import Image from "next/image"

import { Reveal } from "@/components/site/reveal-block"
import { SectionBadge } from "@/components/site/section-badge"

const LOGOS = [
  { name: "NovoTech", file: "novotech", width: 113.75 },
  { name: "Skyline", file: "skyline", width: 92.083 },
  { name: "FutureWave", file: "futurewave", width: 129.458 },
  { name: "BlueBird", file: "bluebird", width: 100.208 },
  { name: "ProdigyWorks", file: "prodigyworks", width: 152.208 },
  { name: "Quantum Leap", file: "quantum-leap", width: 159.792 },
  { name: "NextGen", file: "nextgen", width: 107.25 },
  { name: "NextLoom", file: "nextloom", width: 115.917 },
  { name: "NewLeaf", file: "newleaf", width: 113.75 },
  { name: "Skyward", file: "skyward", width: 104.542 },
  { name: "MindScope", file: "mindscope", width: 125.125 },
  { name: "Horizon", file: "horizon", width: 95.333 },
]

// Figma "Trust & Impact", node 224:713.
export function TrustedLogos() {
  return (
    <section
      aria-label="Trusted by 120+ teams"
      className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-4 px-5"
    >
      <SectionBadge>Trusted by 120+ teams</SectionBadge>
      <Reveal
        as="ul"
        stagger
        className="grid w-full grid-cols-2 border-t border-l border-raynx-line sm:grid-cols-3 lg:grid-cols-6"
      >
        {LOGOS.map((logo) => (
          <li
            key={logo.file}
            className="group flex h-24 min-w-0 items-center justify-center border-r border-b border-raynx-line bg-white px-1"
          >
            <span className="relative flex min-w-0">
              <Image
                src={`/logos/${logo.file}.svg`}
                alt={logo.name}
                // Rounded for the attribute; `w-auto` renders the exact SVG width.
                width={Math.round(logo.width)}
                height={26}
                className="h-auto w-auto max-w-full transition-opacity duration-300 group-hover:opacity-0"
              />
              {/* Hover state from Figma node 222:2016. */}
              <Image
                src={`/logos/color/${logo.file}.svg`}
                alt=""
                width={Math.round(logo.width)}
                height={26}
                className="absolute inset-0 size-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </span>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
