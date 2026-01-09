"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Film, Gamepad2, Lightbulb, Sparkles, TrendingUp } from "lucide-react"
import { TiltCard } from "./tilt-card"
import "./about-card.css"

const highlights = [
  {
    icon: Code2,
    title: "Tech Explorer",
    description: "Passionate about learning how things work behind the scenes",
    hoverText: "Always curious!",
  },
  {
    icon: Film,
    title: "Cinephile",
    description: "Appreciating storytelling, design, and visual innovation",
    hoverText: "Film lover!",
  },
  {
    icon: Gamepad2,
    title: "Gaming Enthusiast",
    description: "Exploring interactive worlds and creative game design",
    hoverText: "Let's play!",
  },
  {
    icon: Sparkles,
    title: "Content Creator",
    description: "Turning ideas into engaging digital content",
    hoverText: "Creating magic!",
  },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mb-6">
            <Lightbulb size={16} />
            Get to Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight text-balance">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="about-card p-6 sm:p-8">
              {/* Folding corner */}
              <div className="fold" />

              {/* Floating points animation */}
              <div className="points-wrapper">
                <div className="point" />
                <div className="point" />
                <div className="point" />
                <div className="point" />
                <div className="point" />
                <div className="point" />
                <div className="point" />
                <div className="point" />
                <div className="point" />
                <div className="point" />
              </div>

              <div className="about-card-content">
                {/* Decorative accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-t-3xl" />

                {/* Profile badge */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <TrendingUp className="text-primary" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">11th Grade PCM Student</h3>
                    <p className="text-sm text-muted-foreground">Curious Mind, Creative Soul</p>
                  </div>
                </div>

                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I'm a passionate technology enthusiast who loves surfing the web, learning how things work behind
                    the scenes, and staying updated with modern tools and trends. My curiosity drives me to explore the
                    intersection of logic and creativity.
                  </p>
                  <p>
                    As a <span className="text-foreground font-medium">content creator and editor</span>, I enjoy
                    turning ideas into engaging digital content. I blend technical skills with creative vision to craft
                    compelling digital experiences.
                  </p>
                  <p>
                    Beyond tech, I'm a{" "}
                    <span className="text-foreground font-medium">cinephile and gaming enthusiast</span>, appreciating
                    storytelling, design, and innovation across all mediums. I believe in continuous learning and
                    evolving in the ever-changing tech world.
                  </p>
                </div>

                {/* Interests & Passions */}
                <div className="mt-6 pt-6 border-t border-border/50">
                  <p className="text-sm text-muted-foreground mb-3">Interests & Passions</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Web Development",
                      "Video Editing",
                      "Digital Content",
                      "Tech Trends",
                      "Gaming",
                      "Films",
                      "UI/UX",
                      "Creative Tools",
                    ].map((interest, index) => (
                      <span
                        key={interest}
                        className={`px-3 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20 
                          transition-all duration-500 hover:bg-primary/20 ${
                            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                          }`}
                        style={{ transitionDelay: `${400 + index * 50}ms` }}
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Status badge */}
            <div
              className={`mt-6 inline-flex items-center gap-3 px-5 py-3 glass rounded-full transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-sm text-foreground font-medium">Open to new opportunities & collaborations</span>
            </div>
          </div>

          {/* Highlight cards replaced with TiltCard component */}
          <div
            className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {highlights.map((item, index) => (
              <TiltCard
                key={item.title}
                className={index === 1 || index === 2 ? "lg:translate-y-8" : ""}
                hoverText={item.hoverText}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                  <item.icon className="text-primary" size={22} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </TiltCard>
            ))}

            {/* Quote card stays as regular glass card */}
            <div
              className={`col-span-2 p-6 glass rounded-2xl transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "700ms" }}
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl text-primary/50">"</span>
                <div>
                  <p className="text-foreground italic leading-relaxed">
                    A curious, growth-driven creator continuously learning and evolving in the tech world.
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">— My Philosophy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
