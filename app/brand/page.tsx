import type { Metadata } from "next"

import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Raynx Logo Guidelines",
  description:
    "Logo versions, colours, clear space, minimum sizes, favicon and typography for the Raynx brand.",
}

/* Figma "Raynx Logo Guidelines" (192:728). All art is exported from the file. */

type ArtProps = { name: string; w: number; h: number; className?: string }

function Art({ name, w, h, className }: ArtProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/guidelines/${name}.svg`}
      width={w}
      height={h}
      alt=""
      className={cn("h-auto max-w-full", className)}
    />
  )
}

function Section({
  title,
  className,
  children,
}: {
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-6 md:gap-10">
      <h2 className="font-display text-[30px] leading-[1.2] font-medium tracking-[-0.03em] md:text-[40px]">
        {title}
      </h2>
      <div className={className}>{children}</div>
    </section>
  )
}

const TILE = "flex items-center justify-center rounded-[20px] p-3"
const WHITE = "border border-[#e6e6e6] bg-white"
const DARK = "bg-raynx-black"
const CARD = "flex min-w-0 flex-col gap-3.5"
const LABEL = "text-[15px] leading-normal font-medium"
const NOTE = "text-[13px] leading-normal text-raynx-muted"

const FOUR_UP = "grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-6 lg:grid-cols-4"

const PRIMARY = [
  { label: "Primary — Black", art: "primary-black", tile: WHITE },
  { label: "Primary — White", art: "primary-white", tile: DARK },
]

const VERSIONS = [
  { label: "Horizontal", art: "horizontal", w: 249.273, h: 69.5406 },
  { label: "Stacked", art: "stacked", w: 175.607, h: 155.698 },
  // The wordmark sits lower than centre, as in the lockup it comes from.
  {
    label: "Wordmark",
    art: "wordmark",
    w: 208.533,
    h: 64.0419,
    className: "mt-[13.68px]",
  },
  { label: "Icon", art: "icon", w: 86.6311, h: 79.5098 },
]

const COLOUR_VERSIONS = [
  {
    label: "Black on white",
    note: "#0B0B0B on #FFFFFF",
    art: "color-black",
    tile: WHITE,
  },
  {
    label: "White on black",
    note: "#FFFFFF on #0B0B0B",
    art: "color-white",
    tile: DARK,
  },
  {
    label: "White on blue",
    note: "#FFFFFF on #2E5BFF",
    art: "color-white",
    tile: "bg-raynx-blue",
  },
  {
    label: "Blue on white",
    note: "#2E5BFF on #FFFFFF",
    art: "color-blue",
    tile: WHITE,
  },
]

const MIN_SIZES = [
  {
    label: "Horizontal — 96px wide",
    note: "Print: 25 mm",
    art: "min-horizontal",
    w: 96,
    h: 26.7815,
  },
  {
    label: "Stacked — 56px wide",
    note: "Print: 15 mm",
    art: "min-stacked",
    w: 56,
    h: 49.6514,
  },
  {
    label: "Icon — 16px",
    note: "Print: 5 mm",
    art: "min-icon",
    w: 16,
    h: 14.6848,
  },
]

const FAVICON_SIZES = [16, 32, 48, 64, 128]

const APP_ICONS = [
  { label: "Black", art: "fav-128", tile: WHITE },
  { label: "Blue", art: "fav-blue", tile: WHITE },
  { label: "White", art: "fav-white", tile: DARK },
]

const SWATCHES = [
  { name: "Ink", hex: "#0B0B0B", fill: "bg-[#0b0b0b]" },
  { name: "White", hex: "#FFFFFF", fill: "bg-white" },
  { name: "Raynx Blue", hex: "#2E5BFF", fill: "bg-raynx-blue" },
  { name: "Grey", hex: "#6B6B6B", fill: "bg-[#6b6b6b]" },
]

const TYPEFACES = [
  {
    name: "Bricolage Grotesque",
    note: "Logo: Bold 700, −4% · Headings: Medium 500, −3 to −4%",
    sample: "font-display font-bold",
  },
  {
    name: "DM Sans",
    note: "Regular 400 / Medium 500 · 13–20px",
    sample: "font-sans font-medium",
  },
]

// The stretched example is exported as the whole tile, the rest as bare art.
const DONTS = [
  {
    label: "Don’t stretch or squash",
    art: "dont-stretch",
    w: 294,
    h: 220,
    whole: true,
  },
  {
    label: "Don’t change the spacing",
    art: "dont-spacing",
    w: 247.947,
    h: 50.5594,
  },
  {
    label: "Don’t use off-brand colours",
    art: "dont-colour",
    w: 219.947,
    h: 61.3594,
  },
  {
    label: "Don’t add shadows or effects",
    art: "dont-effects",
    w: 231.947,
    h: 71.3594,
  },
]

/* Clear-space diagram, in percentages of its 692.537 × 269.637 frame. */
const ZONES = [
  "inset-x-0 top-0 h-[19.658%]",
  "inset-x-0 bottom-0 h-[19.658%]",
  "top-[19.66%] left-0 h-[60.684%] w-[7.654%]",
  "top-[19.66%] right-0 h-[60.684%] w-[7.654%]",
]

const X_MARKS = [
  "left-[3.1%] top-[45.74%]",
  "left-[95.45%] top-[45.74%]",
  "left-[49.28%] top-[5.56%]",
  "left-[49.28%] top-[85.9%]",
]

const COMPONENT_ROWS = [
  [
    ...["black", "white", "blue"].map((c) => ({
      art: `c-h-${c}`,
      w: 146.631,
      h: 40.906,
    })),
    ...["black", "white", "blue"].map((c) => ({
      art: `c-s-${c}`,
      w: 109.754,
      h: 97.311,
    })),
  ],
  [
    ...["black", "white", "blue"].map((c) => ({
      art: `c-w-${c}`,
      w: 109.754,
      h: 33.706,
    })),
    ...["black", "white", "blue"].map((c) => ({
      art: `c-i-${c}`,
      w: 28.877,
      h: 26.503,
    })),
  ],
]

export default function BrandPage() {
  return (
    <main className="mt-3 bg-[#f5f5f2] text-raynx-black lg:mx-5 lg:mt-5 lg:rounded-[28px]">
      <h1 className="sr-only">Raynx logo guidelines</h1>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16 px-5 py-14 md:gap-[120px] md:px-10 md:py-24 lg:px-[76px]">
        <Section title="Primary logo" className="grid gap-6 md:grid-cols-2">
          {PRIMARY.map(({ label, art, tile }) => (
            <figure key={label} className={CARD}>
              <div className={cn(TILE, tile, "aspect-[612/340] px-6")}>
                <Art
                  name={art}
                  w={439.894}
                  h={122.719}
                  className="max-w-[72%] md:max-w-full"
                />
              </div>
              <figcaption className={LABEL}>{label}</figcaption>
            </figure>
          ))}
        </Section>

        <Section title="Logo versions" className={FOUR_UP}>
          {VERSIONS.map(({ label, art, w, h, className }) => (
            <figure key={label} className={CARD}>
              <div className={cn(TILE, WHITE, "h-[180px] md:h-[280px]")}>
                <Art name={art} w={w} h={h} className={className} />
              </div>
              <figcaption className={LABEL}>{label}</figcaption>
            </figure>
          ))}
        </Section>

        <Section title="Colour versions" className={FOUR_UP}>
          {COLOUR_VERSIONS.map(({ label, note, art, tile }) => (
            <figure key={label} className={CARD}>
              <div className={cn(TILE, tile, "h-[160px] md:h-[240px]")}>
                <Art name={art} w={234.61} h={65.45} />
              </div>
              <figcaption className="flex flex-col gap-1">
                <span className={LABEL}>{label}</span>
                <span className={NOTE}>{note}</span>
              </figcaption>
            </figure>
          ))}
        </Section>

        <Section title="Clear space">
          <div className={cn(TILE, WHITE, "h-[220px] px-4 md:h-[520px]")}>
            <div
              role="img"
              aria-label="Keep a clear space of x on every side of the logo"
              className="relative aspect-[692.537/269.637] w-full max-w-[692.537px]"
            >
              {ZONES.map((zone) => (
                <span
                  key={zone}
                  className={cn("absolute bg-[#ff4566]/[0.14]", zone)}
                />
              ))}
              <span className="absolute inset-0 border-[1.5px] border-dashed border-[#ff4566]" />
              <Art
                name="clearspace"
                w={586.525}
                h={163.625}
                className="absolute top-[19.66%] left-[7.654%] w-[84.692%]"
              />
              {X_MARKS.map((at) => (
                <span
                  key={at}
                  aria-hidden
                  className={cn(
                    "absolute text-[11px] leading-normal font-medium text-[#ff4566] md:text-lg",
                    at
                  )}
                >
                  x
                </span>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Minimum size" className="grid gap-6 md:grid-cols-3">
          {MIN_SIZES.map(({ label, note, art, w, h }) => (
            <figure key={label} className={CARD}>
              <div className={cn(TILE, WHITE, "h-[220px]")}>
                <Art name={art} w={w} h={h} />
              </div>
              <figcaption className="flex flex-col gap-1">
                <span className={LABEL}>{label}</span>
                <span className={NOTE}>{note}</span>
              </figcaption>
            </figure>
          ))}
        </Section>

        <Section title="Favicon & app icon" className="flex flex-col gap-6">
          <ul
            className={cn(
              WHITE,
              "flex min-h-[300px] flex-wrap items-end justify-center gap-x-8 gap-y-6 rounded-[20px] px-4 pb-14 md:h-[300px] md:gap-x-16"
            )}
          >
            {FAVICON_SIZES.map((size) => (
              <li key={size} className="flex flex-col items-center gap-4">
                <Art name={`fav-${size}`} w={size} h={size} />
                <span className={NOTE}>{size}px</span>
              </li>
            ))}
          </ul>
          <div className={FOUR_UP}>
            {APP_ICONS.map(({ label, art, tile }) => (
              <figure key={label} className={CARD}>
                <div className={cn(TILE, tile, "h-[160px] md:h-[240px]")}>
                  <Art name={art} w={128} h={128} />
                </div>
                <figcaption className={LABEL}>{label}</figcaption>
              </figure>
            ))}
            <figure className={CARD}>
              <div
                className={cn(
                  TILE,
                  "h-[160px] overflow-hidden bg-[#f5f5f2] md:h-[240px]"
                )}
              >
                <div
                  aria-hidden
                  className="w-[219px] max-w-full rounded-xl bg-[#e4e4e7] px-2.5 pt-2.5 leading-normal"
                >
                  <div className="flex items-center gap-2 rounded-t-[10px] bg-white px-3 py-2.5 whitespace-nowrap">
                    <Art name="fav-16" w={16} h={16} className="shrink-0" />
                    <span className="truncate text-xs font-medium">
                      Raynx — Digital Agency
                    </span>
                    <span className="text-[11px] text-raynx-muted">✕</span>
                  </div>
                  <div className="bg-white p-2.5">
                    <p className="rounded-lg bg-[#f2f2f5] px-2.5 py-[7px] text-xs text-raynx-muted">
                      raynx.com
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className={LABEL}>In the browser</figcaption>
            </figure>
          </div>
        </Section>

        <Section title="Colour" className={FOUR_UP}>
          {SWATCHES.map(({ name, hex, fill }) => (
            <div
              key={name}
              className={cn(WHITE, "overflow-clip rounded-[20px]")}
            >
              <div className={cn("h-[120px] md:h-[180px]", fill)} />
              <dl className="flex flex-col gap-1 p-4 leading-normal md:p-5">
                <dt className="text-base font-medium">{name}</dt>
                <dd className="text-sm">{hex}</dd>
              </dl>
            </div>
          ))}
        </Section>

        <Section title="Typography" className="grid gap-6 md:grid-cols-2">
          {TYPEFACES.map(({ name, note, sample }) => (
            <div
              key={name}
              className={cn(
                WHITE,
                "flex flex-col gap-6 rounded-[20px] p-6 md:p-10"
              )}
            >
              <p
                aria-hidden
                className={cn(
                  "text-[120px] leading-[140px] tracking-[-0.04em]",
                  sample
                )}
              >
                Aa
              </p>
              <div className="flex flex-col gap-1.5 leading-normal">
                <p className="text-xl font-medium">{name}</p>
                <p className="text-sm text-raynx-muted">{note}</p>
              </div>
            </div>
          ))}
        </Section>

        <Section title="Don’ts" className={FOUR_UP}>
          {DONTS.map(({ label, art, w, h, whole }) => (
            <figure key={label} className={CARD}>
              <div
                className={cn(
                  "flex h-[160px] items-center justify-center md:h-[220px]",
                  !whole && cn(WHITE, "rounded-[20px] p-3")
                )}
              >
                <Art
                  name={art}
                  w={w}
                  h={h}
                  className={whole ? "max-h-full w-auto" : undefined}
                />
              </div>
              <figcaption className="flex gap-2">
                <span aria-hidden className={cn(LABEL, "text-[#ff4566]")}>
                  ✕
                </span>
                <span className={LABEL}>{label}</span>
              </figcaption>
            </figure>
          ))}
        </Section>

        <Section
          title="Logo & favicon components"
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col items-start gap-8 rounded-[20px] bg-[#ececea] p-6 md:p-12">
            {COMPONENT_ROWS.map((row, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center gap-x-12 gap-y-8"
              >
                {row.map(({ art, w, h }) => (
                  <Art key={art} name={art} w={w} h={h} />
                ))}
              </div>
            ))}
          </div>
          <div className="flex w-fit gap-8 rounded-[20px] bg-[#ececea] p-6 md:p-12">
            {["black", "blue", "white"].map((c) => (
              <Art key={c} name={`c-f-${c}`} w={64} h={64} />
            ))}
          </div>
        </Section>
      </div>
    </main>
  )
}
