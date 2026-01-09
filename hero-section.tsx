"use client"

import { ClassyHero } from "./ui/classy-hero"

export function HeroSection() {
  return (
    <ClassyHero
      showNavbar={false}
      title="Hi, I'm Krish"
      rotatingWords={["Developer", "Designer", "Creator", "Innovator"]}
      subtitle="I build exceptional digital experiences with modern technologies. Passionate about creating beautiful, functional, and user-friendly applications."
      primaryButtonText="View My Work"
      secondaryButtonText="Get in Touch"
      primaryButtonHref="#projects"
      secondaryButtonHref="#contact"
    />
  )
}
