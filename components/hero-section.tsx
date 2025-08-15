"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import("gsap")

      if (heroRef.current) {
        const tl = gsap.timeline()

        tl.from(".hero-title", {
          y: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.5,
        })
          .from(
            ".hero-subtitle",
            {
              y: 50,
              opacity: 0,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.8",
          )
          .from(
            ".hero-cta",
            {
              y: 30,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.6",
          )

        setIsLoaded(true)
      }
    }

    initAnimations()
  }, [])

  const scrollToWork = () => {
    const workSection = document.getElementById("work-showcase")
    workSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
        poster="/cinematic-video-editing-workspace.png"
      >
        <source src="/placeholder.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-10" />

      {/* Particle Animation Layer */}
      <div className="absolute inset-0 z-20">
        <canvas id="particles-canvas" className="w-full h-full opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-30 text-center px-4 max-w-4xl mx-auto">
        <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="text-neon-purple">Sanyam Jain</span>
          <br />
          <span className="text-white">Creative Video Editor</span>
          <br />
          <span className="text-neon-cyan">& Motion Graphics Artist</span>
        </h1>

        <p className="hero-subtitle text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Crafting cinematic stories through innovative video editing and stunning motion graphics
        </p>

        <Button
          onClick={scrollToWork}
          className="hero-cta bg-neon-purple hover:bg-neon-purple/80 text-white px-8 py-3 text-lg font-semibold rounded-full neon-glow-purple transition-all duration-300 hover:scale-105"
        >
          View My Work
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
        <ChevronDown className="w-8 h-8 text-neon-cyan" />
      </div>
    </section>
  )
}
