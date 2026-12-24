import Image from "next/image"
import Link from "next/link"

export const ARTICLES = [
  {
    title: "Designing onboarding that actually activates users",
    category: "Design",
    minutes: 7,
    date: "Nov 8, 2026",
    image: "/hero/cycling.png",
  },
  {
    title: "Next.js vs Webflow: choosing the right stack for your site",
    category: "Development",
    minutes: 6,
    date: "Nov 3, 2026",
    image: "/hero/supplements.png",
  },
  {
    title: "12 landing page tweaks that lifted conversion by 38%",
    category: "Growth",
    minutes: 5,
    date: "Oct 28, 2026",
    image: "/hero/architecture.png",
  },
  {
    title: "How we validate an MVP idea in four weeks",
    category: "Product",
    minutes: 8,
    date: "Oct 21, 2026",
    image: "/work/smart-device.png",
  },
  {
    title: "Building a design system your developers will love",
    category: "Design",
    minutes: 6,
    date: "Oct 14, 2026",
    image: "/hero/orders.png",
  },
  {
    title: "Inside Raynx: how a remote studio ships every Friday",
    category: "Studio",
    minutes: 4,
    date: "Oct 7, 2026",
    image: "/about/studio.jpg",
  },
  {
    title: "Dark mode done right: lessons from fintech apps",
    category: "Design",
    minutes: 5,
    date: "Sep 30, 2026",
    image: "/hero/wallet.png",
  },
  {
    title: "Shipping a cross-platform app with Flutter in 10 weeks",
    category: "Development",
    minutes: 9,
    date: "Sep 23, 2026",
    image: "/hero/crypto.png",
  },
  {
    title: "The SEO checklist we run before every website launch",
    category: "Growth",
    minutes: 6,
    date: "Sep 16, 2026",
    image: "/hero/agency.png",
  },
]

// The one article with a page of its own; Insights shows it as the feature.
export const MVP_ARTICLE = {
  title: "Why most MVPs fail before launch",
  category: "Product",
  minutes: 9,
  date: "Nov 12, 2026",
  image: "/hero/tower.png",
  href: "/insights/why-most-mvps-fail",
}

// Figma "Blog Card", node 300:667.
export function ArticleCard({
  article,
}: {
  /** Without its own page, a card leads to the listing. */
  article: (typeof ARTICLES)[number] & { href?: string }
}) {
  return (
    <li className="min-w-0">
      <Link
        href={article.href ?? "/insights"}
        className="group flex flex-col items-start gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raynx-blue"
      >
        <div className="relative aspect-[384/260] w-full overflow-clip">
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none! motion-reduce:transition-none"
          />
        </div>
        <p className="flex items-center gap-3 text-[13px] leading-[17px] font-medium">
          <span className="border border-raynx-line px-3 py-[7px]">
            {article.category}
          </span>
          <span className="text-raynx-muted">{article.minutes} min read</span>
        </p>
        <h3 className="font-display text-2xl leading-[1.25] font-medium tracking-[-0.02em] transition-colors group-hover:text-raynx-blue">
          {article.title}
        </h3>
        <p className="text-sm leading-[1.5] text-raynx-faint">{article.date}</p>
      </Link>
    </li>
  )
}
