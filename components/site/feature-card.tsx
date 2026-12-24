import Image from "next/image"

import { Spotlight } from "@/components/site/spotlight"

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
    <li className="group relative isolate flex flex-col items-start gap-10 border border-raynx-line bg-white p-6 transition-[translate,box-shadow,border-color] duration-500 ease-out hover:-translate-y-2 hover:border-raynx-blue/40 hover:shadow-[0_24px_48px_-24px_rgb(11_11_11/0.25)] motion-reduce:translate-none! motion-reduce:transition-none xl:p-8">
      <Spotlight />
      <span className="flex size-14 items-center justify-center bg-[#f0f3ff] transition-[background-color,rotate,scale] duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-raynx-blue motion-reduce:transform-none! motion-reduce:transition-none">
        <Image
          src={icon}
          alt=""
          width={24}
          height={24}
          className="transition-[filter] duration-500 group-hover:brightness-0 group-hover:invert"
        />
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
