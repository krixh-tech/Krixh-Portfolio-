"use client"

import { useState, useEffect } from "react"
import { motion } from "motion/react"
import { Home, User, FolderKanban, FileText } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

const tabs = [
  { name: "Home", url: "#home", icon: <Home size={18} /> },
  { name: "About", url: "#about", icon: <User size={18} /> },
  { name: "Projects", url: "#projects", icon: <FolderKanban size={18} /> },
  { name: "Resume", url: "#resume", icon: <FileText size={18} /> },
]

export function Navbar() {
  const [activeTab, setActiveTab] = useState("Home")
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = tabs.map((tab) => tab.url.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i])
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveTab(tabs[i].name)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleClick = (tabName: string, url: string) => {
    setActiveTab(tabName)
    const target = document.querySelector(url)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="py-4 sm:py-6 flex justify-center">
        <nav className="flex items-center gap-2 sm:gap-3 bg-white/5 border border-gray-500/20 backdrop-blur-lg py-1 px-1 rounded-full shadow-lg shadow-black/20 overflow-hidden">
          {tabs.map((tab) => (
            <Link
              key={tab.name}
              href={tab.url}
              onClick={(e) => {
                e.preventDefault()
                handleClick(tab.name, tab.url)
              }}
              className="relative cursor-pointer text-sm text-white px-4 sm:px-6 py-2 rounded-full transition-colors duration-200"
              style={{
                backdropFilter: "blur(10px)",
                backgroundColor: activeTab === tab.name ? "rgba(255, 255, 255, 0.2)" : "transparent",
              }}
            >
              <span className="hidden md:inline">{tab.name}</span>
              <span className="md:hidden">{tab.icon}</span>
              {activeTab === tab.name && (
                <motion.div
                  layoutId="lamp"
                  className="absolute left-1/2 transform -translate-x-1/2 -top-2 w-8 h-1 bg-white rounded-t-full"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  {/* Lamp glow elements */}
                  <motion.div className="absolute w-10 h-12 bg-white rounded-full blur-xl shadow-lg opacity-20 -top-3 -left-1" />
                  <motion.div className="absolute w-12 h-12 bg-white rounded-full blur-xl shadow-lg opacity-30 -top-3 -left-2" />
                  <motion.div className="absolute w-8 h-8 bg-white rounded-full blur-lg shadow-lg opacity-20 -top-2" />
                  <motion.div className="absolute w-6 h-6 bg-white rounded-full blur-md shadow-lg opacity-20 -top-1 left-1" />
                </motion.div>
              )}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
