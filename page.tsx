import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url("/images/from-20klickpin-20cf-20retrowave-20pixel-20-20tumblr-20-20wallpapers-20bonitos-20ilustra-c3-a7-c3-a3o-20de-20paisagem-20arte-208-20bits-20-281-29.gif")`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Dark overlay for text visibility across all sections */}
      <div className="fixed inset-0 z-0 bg-black/70" />

      {/* Navigation - Tubelight navbar is fixed/floating */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <div id="resume">
          <SkillsSection />
        </div>
        <ContactSection />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  )
}
