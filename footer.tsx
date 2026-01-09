import { Heart } from "lucide-react"
import SocialDock from "./social-dock"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-8 sm:py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center gap-2">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-primary font-bold text-sm">K</span>
              </div>
              <span className="font-semibold text-foreground">
                Krish<span className="text-primary">Borekar</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1">
              © {currentYear} Made with <Heart size={12} className="text-red-500 fill-red-500" /> by Krish Borekar
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <SocialDock position="bottom" />
        </div>
      </div>
    </footer>
  )
}
