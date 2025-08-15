"use client"

import { useEffect, useRef } from "react"

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      if (sectionRef.current && imageRef.current && textRef.current) {
        // Animate profile image
        gsap.fromTo(
          imageRef.current,
          {
            opacity: 0,
            scale: 0.5,
            rotation: -10,
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        )

        // Animate text content
        gsap.fromTo(
          textRef.current.children,
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )

        // Floating particles animation
        const particles = sectionRef.current.querySelectorAll(".particle")
        particles.forEach((particle, index) => {
          gsap.to(particle, {
            y: "random(-20, 20)",
            x: "random(-15, 15)",
            duration: "random(2, 4)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.2,
          })
        })
      }
    }

    initAnimations()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-background to-background/90 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 bg-gradient-to-r from-purple-400 via-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground font-montserrat max-w-2xl mx-auto">
            Crafting visual stories that captivate and inspire
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-neon-purple/30 shadow-2xl">
                <img
                  src="/professional-video-editor.png"
                  alt="Sanyam Jain - Video Editor"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating particles around image */}
              <div className="particle absolute -top-4 -left-4 w-3 h-3 bg-neon-purple rounded-full opacity-60"></div>
              <div className="particle absolute top-10 -right-6 w-2 h-2 bg-neon-cyan rounded-full opacity-80"></div>
              <div className="particle absolute -bottom-2 left-8 w-4 h-4 bg-neon-gold rounded-full opacity-50"></div>
              <div className="particle absolute bottom-16 -right-2 w-2 h-2 bg-neon-purple rounded-full opacity-70"></div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-purple/20 via-neon-cyan/20 to-neon-gold/20 blur-xl -z-10"></div>
            </div>
          </div>

          {/* About Text */}
          <div ref={textRef} className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold font-poppins text-neon-cyan mb-4">
                Creative Vision Meets Technical Excellence
              </h3>
              <p className="text-lg text-muted-foreground font-montserrat leading-relaxed">
                I'm Sanyam Jain, a passionate video editor and motion graphics artist with over 5 years of experience in
                transforming raw footage into compelling visual narratives. My journey began with a simple fascination
                for storytelling through moving images.
              </p>
            </div>

            <div>
              <p className="text-lg text-muted-foreground font-montserrat leading-relaxed">
                Specializing in cinematic editing, color grading, and motion graphics, I've had the privilege of working
                with diverse clients across industries - from luxury brands like Oram Jewellers to hospitality venues
                like Karbanda Restaurant, each project pushing the boundaries of creative expression.
              </p>
            </div>

            <div>
              <p className="text-lg text-muted-foreground font-montserrat leading-relaxed">
                My approach combines technical precision with artistic intuition, ensuring every frame serves the story.
                Whether it's a wedding film that captures intimate moments or a commercial that drives brand engagement,
                I believe in the power of visual storytelling to connect, inspire, and move audiences.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="glass-card px-4 py-2 rounded-full">
                <span className="text-neon-purple font-semibold">5+ Years Experience</span>
              </div>
              <div className="glass-card px-4 py-2 rounded-full">
                <span className="text-neon-cyan font-semibold">50+ Projects</span>
              </div>
              <div className="glass-card px-4 py-2 rounded-full">
                <span className="text-neon-gold font-semibold">Award Winner</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-neon-purple/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-neon-cyan/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-neon-gold/5 rounded-full blur-2xl"></div>
    </section>
  )
}
