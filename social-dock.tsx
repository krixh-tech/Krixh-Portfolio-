"use client"

import type React from "react"
import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import Link from "next/link"
import { FaGithub, FaTwitter, FaInstagram, FaDiscord, FaYoutube, FaLinkedin, FaEnvelope } from "react-icons/fa"

interface DockItem {
  link: string
  target: string
  Icon: React.ReactNode
  defaultBgColor: string
  hoverBgColor: string
  tooltip: string
}

interface AnimatedDockProps {
  className?: string
  position?: "left" | "right" | "top" | "bottom"
}

function DockItemComponent({
  item,
  mouseX,
  mouseY,
  position,
}: {
  item: DockItem
  mouseX: ReturnType<typeof useMotionValue<number>>
  mouseY: ReturnType<typeof useMotionValue<number>>
  position: "left" | "right" | "top" | "bottom"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const distanceX = useMotionValue(Number.POSITIVE_INFINITY)
  const distanceY = useMotionValue(Number.POSITIVE_INFINITY)

  const distance = position === "top" || position === "bottom" ? distanceX : distanceY

  const scaleSync = useSpring(distance, {
    mass: 0.1,
    stiffness: 200,
    damping: 15,
  })

  const scale = useSpring(scaleSync, {
    mass: 0.1,
    stiffness: 200,
    damping: 15,
  })

  const tooltipVariants = {
    top: { opacity: 1, y: 0 },
    bottom: { opacity: 1, y: 0 },
    left: { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
  }

  const tooltipInitial = {
    top: { opacity: 0, y: -10 },
    bottom: { opacity: 0, y: 10 },
    left: { opacity: 0, x: -10 },
    right: { opacity: 0, x: 10 },
  }

  const tooltipPositionClasses = {
    top: "top-full mt-2 left-1/2 transform -translate-x-1/2 border border-zinc-700 rounded-lg text-xs",
    bottom: "bottom-full mb-2 left-1/2 transform -translate-x-1/2 border border-zinc-700 rounded-lg text-xs",
    left: "left-full ml-2 top-1/2 transform -translate-y-1/2 border border-zinc-700 rounded-lg text-xs",
    right: "right-full mr-2 top-1/2 transform -translate-y-1/2 border border-zinc-700 rounded-lg text-xs",
  }

  return (
    <div className="relative group" ref={ref}>
      {item.tooltip && (
        <motion.div
          initial={tooltipInitial[position]}
          animate={hovered ? tooltipVariants[position] : tooltipInitial[position]}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`absolute whitespace-nowrap bg-zinc-800 text-white text-xs px-2 py-1 rounded transition-opacity duration-300 z-50 ${tooltipPositionClasses[position]}`}
          style={{ visibility: hovered ? "visible" : "hidden" }}
        >
          {item.tooltip}
        </motion.div>
      )}
      <motion.div
        style={{ scale }}
        className={`aspect-square h-10 w-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
          hovered ? item.hoverBgColor : item.defaultBgColor
        }`}
        onMouseEnter={() => {
          setHovered(true)
          if (position === "top" || position === "bottom") {
            distanceX.set(mouseX.get())
          } else {
            distanceY.set(mouseY.get())
          }
        }}
        onMouseLeave={() => setHovered(false)}
      >
        <Link href={item.link} target={item.target} className="flex items-center justify-center w-10 h-10">
          {item.Icon}
        </Link>
      </motion.div>
    </div>
  )
}

export default function SocialDock({ className = "", position = "bottom" }: AnimatedDockProps) {
  const items: DockItem[] = [
    {
      link: "mailto:krixh77@gmail.com",
      target: "_self",
      Icon: <FaEnvelope size={22} className="text-white group-hover:text-white" />,
      defaultBgColor: "bg-zinc-700",
      hoverBgColor: "bg-gradient-to-br from-red-500 to-orange-500",
      tooltip: "Email",
    },
    {
      link: "https://instagram.com/krishborekar",
      target: "_blank",
      Icon: <FaInstagram size={22} className="text-white group-hover:text-white" />,
      defaultBgColor: "bg-zinc-700",
      hoverBgColor: "bg-gradient-to-br from-purple-600 via-pink-500 to-yellow-400",
      tooltip: "Instagram",
    },
    {
      link: "https://github.com",
      target: "_blank",
      Icon: <FaGithub size={22} className="text-white group-hover:text-gray-100" />,
      defaultBgColor: "bg-zinc-700",
      hoverBgColor: "bg-gradient-to-br from-zinc-600 to-zinc-800",
      tooltip: "GitHub",
    },
    {
      link: "https://x.com",
      target: "_blank",
      Icon: <FaTwitter size={22} className="text-white group-hover:text-white" />,
      defaultBgColor: "bg-zinc-700",
      hoverBgColor: "bg-gradient-to-br from-sky-500 to-blue-600",
      tooltip: "Twitter",
    },
    {
      link: "https://linkedin.com",
      target: "_blank",
      Icon: <FaLinkedin size={22} className="text-white group-hover:text-white" />,
      defaultBgColor: "bg-zinc-700",
      hoverBgColor: "bg-gradient-to-br from-blue-600 to-blue-800",
      tooltip: "LinkedIn",
    },
    {
      link: "https://discord.com",
      target: "_blank",
      Icon: <FaDiscord size={22} className="text-white group-hover:text-white" />,
      defaultBgColor: "bg-zinc-700",
      hoverBgColor: "bg-gradient-to-br from-indigo-500 to-blue-600",
      tooltip: "Discord",
    },
    {
      link: "https://youtube.com",
      target: "_blank",
      Icon: <FaYoutube size={22} className="text-white group-hover:text-white" />,
      defaultBgColor: "bg-zinc-700",
      hoverBgColor: "bg-gradient-to-br from-red-500 to-red-700",
      tooltip: "YouTube",
    },
  ]

  const mouseX = useMotionValue(Number.POSITIVE_INFINITY)
  const mouseY = useMotionValue(Number.POSITIVE_INFINITY)

  const dockLayout = position === "top" || position === "bottom" ? "flex-row" : "flex-col"

  return (
    <div
      onMouseMove={(e) => {
        mouseX.set(e.pageX)
        mouseY.set(e.pageY)
      }}
      onMouseLeave={() => {
        mouseX.set(Number.POSITIVE_INFINITY)
        mouseY.set(Number.POSITIVE_INFINITY)
      }}
      className={`flex ${dockLayout} items-center gap-0.5 sm:gap-1 md:gap-2 rounded-xl bg-zinc-800/70 border border-white/5 backdrop-blur-sm p-1.5 ${className}`}
    >
      {items.map((item, index) => (
        <DockItemComponent key={index} item={item} mouseX={mouseX} mouseY={mouseY} position={position} />
      ))}
    </div>
  )
}
