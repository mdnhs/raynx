import Image from "next/image"

// Figma "Feature Card", node 300:653: icon, title and description.
export function FeatureCard({
  icon,
  title,
  text,
}: {
  /** Path of a 24px icon. */
  icon: string
  title: string
  text: React.ReactNode
}) {
  return (
    <li className="flex flex-col items-start gap-10 border border-raynx-line bg-white p-6 xl:p-8">
      <span className="flex size-14 items-center justify-center bg-[#f0f3ff]">
        <Image src={icon} alt="" width={24} height={24} />
      </span>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-2xl leading-[1.2] font-medium tracking-[-0.02em]">
          {title}
        </h3>
        <p className="text-base leading-[1.5] text-raynx-muted">{text}</p>
      </div>
    </li>
  )
}
