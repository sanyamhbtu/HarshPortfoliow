"use client"

import { useEffect, useRef } from "react"
import HeroSection from "@/components/hero-section"
import WorkShowcase from "@/components/work-showcase"
import ClientSections from "@/components/client-sections"
import SkillsSection from "@/components/skills-section"
import AboutSection from "@/components/about-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize GSAP and ScrollTrigger when component mounts
    const initAnimations = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      // Refresh ScrollTrigger after all components are loaded
      ScrollTrigger.refresh()
    }

    initAnimations()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-background">
      <HeroSection />
      <WorkShowcase />
      <ClientSections />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
