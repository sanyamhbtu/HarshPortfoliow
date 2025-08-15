"use client"

import { useEffect, useRef } from "react"

const skills = [
  { name: "Video Editing", level: 95 },
  { name: "Motion Graphics", level: 90 },
  { name: "Color Grading", level: 85 },
  { name: "Storytelling", level: 92 },
  { name: "Cinematic Cuts", level: 88 },
  { name: "Audio Syncing", level: 80 },
  { name: "VFX", level: 75 },
  { name: "Transitions", level: 90 },
]

const software = [
  { name: "Adobe Premiere Pro", icon: "🎬" },
  { name: "After Effects", icon: "✨" },
  { name: "Photoshop", icon: "🎨" },
  { name: "DaVinci Resolve", icon: "🎯" },
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const progressRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      // Animate section entrance
      if (sectionRef.current) {
        gsap.fromTo(
          sectionRef.current.querySelectorAll(".skill-item"),
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        )

        // Animate progress bars
        progressRefs.current.forEach((progressBar, index) => {
          if (progressBar) {
            const skill = skills[index]
            gsap.fromTo(
              progressBar,
              {
                width: "0%",
              },
              {
                width: `${skill.level}%`,
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: progressBar,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              },
            )
          }
        })

        // Animate software icons
        gsap.fromTo(
          sectionRef.current.querySelectorAll(".software-item"),
          {
            opacity: 0,
            scale: 0.5,
            rotation: -180,
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: sectionRef.current.querySelector(".software-grid"),
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }

    initAnimations()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-background/80 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 bg-gradient-to-r from-purple-400 via-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground font-montserrat max-w-2xl mx-auto">
            Mastering the art of visual storytelling through technical excellence and creative vision
          </p>
        </div>

        {/* Skills Progress Bars */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold font-poppins mb-8 text-center text-neon-purple">Technical Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={skill.name} className="skill-item">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-lg font-semibold font-montserrat text-foreground">{skill.name}</span>
                  <span className="text-sm text-neon-cyan font-medium">{skill.level}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    ref={(el) => (progressRefs.current[index] = el)}
                    className="h-full bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-gold rounded-full relative"
                    style={{ width: "0%" }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 via-neon-cyan/20 to-neon-gold/20 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Software Proficiency */}
        <div>
          <h3 className="text-2xl font-bold font-poppins mb-8 text-center text-neon-gold">Software Mastery</h3>
          <div className="software-grid grid grid-cols-2 md:grid-cols-4 gap-8">
            {software.map((app) => (
              <div key={app.name} className="software-item group cursor-pointer">
                <div className="glass-card p-8 rounded-2xl text-center hover:border-neon-purple/50 transition-all duration-300 group-hover:scale-105">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {app.icon}
                  </div>
                  <h4 className="text-lg font-semibold font-montserrat text-foreground group-hover:text-neon-purple transition-colors duration-300">
                    {app.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-neon-purple/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-neon-cyan/5 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
