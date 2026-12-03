import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/site/reveal-block"
import { CtaButton } from "@/components/site/cta-button"
import { RevealHeading, RevealWords } from "@/components/site/reveal"
import { SectionBadge } from "@/components/site/section-badge"

const PROJECTS = [
  {
    name: "SaaS dashboard",
    tags: ["UI UX design", "Development"],
    image: "/hero/tower.png",
    alt: "Landing page for Aerion",
  },
  {
    name: "Fintech mobile app",
    tags: ["Branding", "UI UX design"],
    image: "/hero/orders.png",
    alt: "Order management dashboard",
  },
  {
    name: "E-commerce website",
    tags: ["UI UX design", "Development"],
    image: "/hero/wallet.png",
    alt: "Crypto wallet mobile app",
  },
  {
    name: "Healthcare platform",
    tags: ["UI UX design", "Development"],
    image: "/hero/cycling.png",
    alt: "Cycling tracker mobile app",
  },
  {
    name: "Travel booking app",
    tags: ["UI UX design", "MVP"],
    image: "/hero/agency.png",
    alt: "Dark agency website",
  },
  {
    name: "Agency website",
    tags: ["Development", "UI UX design"],
    image: "/hero/crypto.png",
    alt: "Crypto trading tablet app",
  },
]

// Figma "Project Card", node 224:965.
function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <Link
      href="/work"
      className="flex flex-col gap-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"
    >
      <div className="relative aspect-[588/440]">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(min-width: 1240px) 588px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-3 self-stretch">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-raynx-line bg-white px-3 py-[7px] text-[13px] leading-[17px] font-medium"
              >
                {tag}
              </li>
            ))}
          </ul>
          <h3 className="font-display text-2xl leading-[1.27] font-medium tracking-[-0.02em] xl:text-[30px] xl:leading-9">
            {project.name}
          </h3>
        </div>
        <span className="flex size-13 shrink-0 items-center justify-center bg-white inset-ring inset-ring-raynx-line sm:size-16">
          <Image
            src="/icons/arrow-up-right-blue.svg"
            alt=""
            width={18}
            height={18}
            className="-rotate-45"
          />
        </span>
      </div>
    </Link>
  )
}

// Figma "Featured Projects", node 224:957.
export function FeaturedProjects() {
  return (
    <section
      aria-labelledby="projects-title"
      className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:gap-16 lg:py-[120px]"
    >
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="flex flex-col items-start gap-4">
          <SectionBadge>Featured projects</SectionBadge>
          <RevealHeading
            id="projects-title"
            className="max-w-[820px] font-display text-[length:clamp(2rem,3.9vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] xl:leading-[60px]"
          >
            <RevealWords text="Some of our favorite" className="block" />
            <RevealWords
              text="recent builds."
              gradient
              className="block w-fit"
            />
          </RevealHeading>
        </div>
        <Reveal className="flex">
          <CtaButton href="/work" variant="secondary">
            View all projects
          </CtaButton>
        </Reveal>
      </div>

      <Reveal
        as="ul"
        stagger
        className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-y-14"
      >
        {PROJECTS.map((project) => (
          <li key={project.name} className="min-w-0">
            <ProjectCard project={project} />
          </li>
        ))}
      </Reveal>
    </section>
  )
}
