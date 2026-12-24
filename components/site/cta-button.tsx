"use client"

import { MotionConfig, motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

type CtaVariant = "primary" | "secondary"

// React's own drag and animation handlers clash with Motion's.
type MotionClash = "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"

const MotionLink = motion.create(Link)

// Hover and keyboard focus, as on iboxlab.com: a second colour wipes in from the
// left while the arrow box nudges right.
const HOVER = {
  initial: "rest",
  animate: "rest",
  whileHover: "hover",
  whileFocus: "hover",
} as const

const EXPO_OUT = [0.16, 1, 0.3, 1] as const

const LABEL = {
  primary: undefined,
  secondary: { rest: { color: "#0b0b0b" }, hover: { color: "#ffffff" } },
}
const WIPE = {
  rest: { clipPath: "inset(0% 100% 0% 0%)" },
  hover: { clipPath: "inset(0% 0% 0% 0%)" },
}
const NUDGE = { rest: { x: 0 }, hover: { x: 4 } }
const PLATE = {
  primary: NUDGE,
  secondary: {
    rest: { x: 0, backgroundColor: "#0b0b0b" },
    hover: { x: 4, backgroundColor: "#ffffff" },
  },
}
// The arrow leaves along its own heading and a twin follows it in.
const RELAY = {
  upRight: {
    out: { rest: { x: 0, y: 0 }, hover: { x: 28, y: -28 } },
    in: { rest: { x: -28, y: 28 }, hover: { x: 0, y: 0 } },
  },
  right: {
    out: { rest: { x: 0 }, hover: { x: 24 } },
    in: { rest: { x: -24 }, hover: { x: 0 } },
  },
}
const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const

function ctaClass(variant: CtaVariant, className?: string) {
  return cn(
    "relative isolate flex items-center gap-4 py-2 pr-2 pl-6 text-[15px] leading-[normal] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue",
    variant === "secondary"
      ? "bg-white text-raynx-black inset-ring inset-ring-raynx-line"
      : "bg-raynx-blue text-white",
    className
  )
}

function CtaMotion({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()
  return (
    <MotionConfig
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.5, ease: EXPO_OUT }
      }
    >
      {children}
    </MotionConfig>
  )
}

function ArrowRelay({
  heading,
  src,
  arrowClassName,
  incomingClassName,
}: {
  heading: keyof typeof RELAY
  src: string
  arrowClassName?: string
  incomingClassName?: string
}) {
  const reduceMotion = useReducedMotion()
  const arrow = (className?: string) => (
    <Image
      src={src}
      alt=""
      width={18}
      height={18}
      className={cn(arrowClassName, className)}
    />
  )
  return (
    <>
      <motion.span
        variants={RELAY[heading].out}
        transition={
          reduceMotion ? undefined : { duration: 0.3, ease: "easeIn" }
        }
        className="flex"
      >
        {arrow()}
      </motion.span>
      <motion.span
        variants={RELAY[heading].in}
        transition={reduceMotion ? undefined : { ...SPRING, delay: 0.12 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {arrow(incomingClassName)}
      </motion.span>
    </>
  )
}

function CtaDecor({ variant }: { variant: CtaVariant }) {
  const secondary = variant === "secondary"
  return (
    <>
      <motion.span
        aria-hidden="true"
        variants={WIPE}
        className={cn(
          "absolute inset-0 -z-10",
          secondary ? "bg-raynx-blue" : "bg-raynx-black"
        )}
      />
      <motion.span
        variants={PLATE[variant]}
        className={cn(
          "relative flex size-9 items-center justify-center overflow-clip",
          secondary ? "bg-raynx-black" : "bg-white"
        )}
      >
        <ArrowRelay
          heading="upRight"
          src={
            secondary
              ? "/icons/arrow-up-right-white.svg"
              : "/icons/arrow-up-right.svg"
          }
          arrowClassName="-rotate-45"
          incomingClassName="brightness-0"
        />
      </motion.span>
    </>
  )
}

// Label plus boxed up-right arrow (Figma "CTA Button", node 224:669).
export function CtaButton({
  className,
  children,
  variant = "primary",
  ...props
}: Omit<React.ComponentProps<typeof Link>, MotionClash> & {
  variant?: CtaVariant
  children: React.ReactNode
}) {
  return (
    <CtaMotion>
      <MotionLink
        {...HOVER}
        variants={LABEL[variant]}
        data-magnetic
        className={ctaClass(variant, className)}
        {...props}
      >
        {children}
        <CtaDecor variant={variant} />
      </MotionLink>
    </CtaMotion>
  )
}

// The same button, submitting a form.
export function CtaSubmit({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, MotionClash>) {
  return (
    <CtaMotion>
      <motion.button
        {...HOVER}
        type="submit"
        data-magnetic
        className={ctaClass("primary", cn("cursor-pointer", className))}
        {...props}
      >
        {children}
        <CtaDecor variant="primary" />
      </motion.button>
    </CtaMotion>
  )
}

// Label plus bare right arrow (Figma "Button", node 189:689).
export function ArrowButton({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Link>, MotionClash> & {
  children: React.ReactNode
}) {
  return (
    <CtaMotion>
      <MotionLink
        {...HOVER}
        className={cn(
          "relative isolate flex items-center gap-3 bg-raynx-blue py-4 pr-5 pl-6 text-[15px] leading-5 font-medium whitespace-nowrap text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raynx-blue",
          className
        )}
        {...props}
      >
        {children}
        <motion.span
          aria-hidden="true"
          variants={WIPE}
          className="absolute inset-0 -z-10 bg-raynx-black"
        />
        <motion.span
          variants={NUDGE}
          className="relative flex size-[18px] overflow-clip"
        >
          <ArrowRelay heading="right" src="/icons/arrow-right-white.svg" />
        </motion.span>
      </MotionLink>
    </CtaMotion>
  )
}
