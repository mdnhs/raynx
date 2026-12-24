"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Suspense } from "react"

import { FilterChips } from "@/components/site/filter-chips"
import { ProjectCard } from "@/components/site/featured-projects"
import { Reveal } from "@/components/site/reveal-block"
import { FILTERS, PROJECTS } from "@/lib/projects"

// Figma "Projects", node 303:1462.
export function ProjectGrid() {
  // Prerendered with every project; the filter in the URL applies on the client.
  return (
    <Suspense fallback={<Grid selected={null} />}>
      <GridFromUrl />
    </Suspense>
  )
}

// The filter lives in the URL, so that the Work menu can link to one.
function GridFromUrl() {
  return <Grid selected={useSearchParams().get("filter")} />
}

function Grid({ selected }: { selected: string | null }) {
  const router = useRouter()
  const filter = FILTERS.find((item) => item.label === selected) ?? FILTERS[0]
  const matches = PROJECTS.filter(
    (project) => !filter.tag || project.tags.includes(filter.tag)
  )

  return (
    <section id="projects" aria-label="Projects" className="bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-5 py-16 lg:gap-14 lg:py-[120px]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <FilterChips
            label="Filter projects"
            options={FILTERS.map((item) => item.label)}
            value={filter.label}
            onChange={(label) =>
              router.replace(`/work?filter=${encodeURIComponent(label)}`, {
                scroll: false,
              })
            }
          />
          <Reveal delay={0.2} className="shrink-0">
            <p
              aria-live="polite"
              className="text-sm leading-[18px] font-medium text-raynx-muted"
            >
              {matches.length} {matches.length === 1 ? "project" : "projects"}
            </p>
          </Reveal>
        </div>

        {matches.length ? (
          // Remounts with the filter, so the new set of cards reveals too.
          <Reveal
            key={filter.label}
            as="ul"
            stagger
            className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-y-14"
          >
            {matches.map((project) => (
              <li key={project.name} className="min-w-0">
                <ProjectCard project={project} />
              </li>
            ))}
          </Reveal>
        ) : (
          <p className="py-16 text-center text-raynx-muted">
            No {filter.label} projects to show yet.
          </p>
        )}
      </div>
    </section>
  )
}
