"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Mail, MapPin, Send } from "lucide-react"
import SocialDock from "./social-dock"

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      })

      const data = await response.json()

      if (response.ok) {
        setFormState({ name: "", email: "", subject: "", message: "" })
        alert("Message sent successfully!")
      } else {
        alert(data.error || "Failed to send message. Please try again.")
      }
    } catch (error) {
      console.error("Error sending message:", error)
      alert("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section ref={sectionRef} id="contact" className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Let&apos;s Work Together
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-sm sm:text-base">
            Have a project in mind or just want to chat? I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="space-y-4 sm:space-y-6">
              <div className="glass rounded-2xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:krixh77@gmail.com"
                    className="flex items-center gap-3 sm:gap-4 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors flex-shrink-0">
                      <Mail className="text-primary" size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm text-muted-foreground">Email</div>
                      <div className="text-foreground font-medium text-sm sm:text-base truncate">krixh77@gmail.com</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 sm:gap-4 text-muted-foreground">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-primary" size={18} />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm text-muted-foreground">Location</div>
                      <div className="text-foreground font-medium text-sm sm:text-base">India</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">Connect With Me</h3>
                <div className="flex justify-center">
                  <SocialDock position="bottom" />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-4 sm:p-6 lg:p-8">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex flex-col items-baseline">
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#EDDCD9] border-2 border-[#264143] rounded text-[#264143] placeholder:text-[#264143]/50 focus:outline-none focus:translate-y-1 focus:shadow-[1px_2px_0px_0px_#E99F4C] shadow-[3px_4px_0px_1px_#E99F4C] transition-all text-sm sm:text-base"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col items-baseline">
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#EDDCD9] border-2 border-[#264143] rounded text-[#264143] placeholder:text-[#264143]/50 focus:outline-none focus:translate-y-1 focus:shadow-[1px_2px_0px_0px_#E99F4C] shadow-[3px_4px_0px_1px_#E99F4C] transition-all text-sm sm:text-base"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="flex flex-col items-baseline">
                  <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#EDDCD9] border-2 border-[#264143] rounded text-[#264143] placeholder:text-[#264143]/50 focus:outline-none focus:translate-y-1 focus:shadow-[1px_2px_0px_0px_#E99F4C] shadow-[3px_4px_0px_1px_#E99F4C] transition-all text-sm sm:text-base"
                    placeholder="What's this about?"
                  />
                </div>
                <div className="flex flex-col items-baseline">
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#EDDCD9] border-2 border-[#264143] rounded text-[#264143] placeholder:text-[#264143]/50 focus:outline-none focus:translate-y-1 focus:shadow-[1px_2px_0px_0px_#E99F4C] shadow-[3px_3px_0px_0px_#E99F4C] transition-all resize-none text-sm sm:text-base"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 sm:py-4 bg-[#DE5499] text-white font-bold rounded-xl hover:opacity-90 focus:translate-y-1 focus:shadow-[1px_2px_0px_0px_#E99F4C] shadow-[3px_3px_0px_0px_#E99F4C] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group text-sm sm:text-base border-2 border-[#264143]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={18}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
