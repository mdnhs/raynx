export type Project = {
  name: string
  tags: string[]
  image: string
  alt: string
  /** Its case study, if one is written. */
  href?: string
}

export const PROJECTS: Project[] = [
  {
    name: "Fitness tracking app",
    tags: ["HealthTech", "Mobile app"],
    image: "/hero/cycling.png",
    alt: "Cycling tracker mobile app",
  },
  {
    name: "Smart device companion",
    tags: ["IoT", "Mobile app"],
    image: "/work/smart-device.png",
    alt: "Hand holding a smart device beside its app",
  },
  {
    name: "Crypto portfolio tracker",
    tags: ["FinTech", "Tablet app"],
    image: "/hero/crypto.png",
    alt: "Crypto trading tablet app",
  },
  {
    name: "Climate investing platform",
    tags: ["FinTech", "Website"],
    image: "/hero/tower.png",
    alt: "Landing page for Aerion",
    href: "/work/aerion",
  },
  {
    name: "Digital agency website",
    tags: ["Agency", "Website"],
    image: "/hero/agency.png",
    alt: "Dark agency website",
  },
  {
    name: "Fintech mobile app",
    tags: ["FinTech", "Mobile app"],
    image: "/hero/wallet.png",
    alt: "Crypto wallet mobile app",
  },
  {
    name: "Order management SaaS",
    tags: ["SaaS", "Web app"],
    image: "/hero/orders.png",
    alt: "Order management dashboard",
  },
  {
    name: "Real estate marketplace",
    tags: ["PropTech", "Website"],
    image: "/hero/architecture.png",
    alt: "Architecture studio website",
  },
]

// Each filter shows the projects carrying its tag.
export const FILTERS = [
  { label: "All work", tag: "" },
  { label: "SaaS", tag: "SaaS" },
  { label: "FinTech", tag: "FinTech" },
  { label: "EdTech", tag: "EdTech" },
  { label: "HealthTech", tag: "HealthTech" },
  { label: "E-commerce", tag: "E-commerce" },
  { label: "Mobile apps", tag: "Mobile app" },
  { label: "Websites", tag: "Website" },
]

export const countProjects = (tag: string) =>
  PROJECTS.filter((project) => !tag || project.tags.includes(tag)).length

// What a case study's picture is called while pages change.
export const coverName = (href: string) => `cover${href.replaceAll("/", "-")}`
