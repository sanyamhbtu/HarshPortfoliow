"use client"

import { useEffect, useRef } from "react"

const clientData = [
  {
    name: "Oram Jewellers",
    description: "Luxury jewelry brand showcasing elegant pieces with cinematic storytelling",
    videos: [
      { id: "oram-1", title: "Oram Collection Showcase", thumbnail: "/placeholder-ddxej.png" },
      { id: "oram-2", title: "Oram Brand Story", thumbnail: "/jewelry-brand-story.png" },
    ],
  },
  {
    name: "KQ Salon",
    description: "Premium salon experience with modern styling and beauty transformations",
    videos: [{ id: "kq-1", title: "KQ Salon Experience", thumbnail: "/modern-salon-interior.png" }],
  },
  {
    name: "Wedding Farm",
    description: "Romantic wedding venue capturing magical moments and celebrations",
    videos: [
      { id: "wedding-1", title: "Wedding Farm Ceremony", thumbnail: "/outdoor-wedding-ceremony.png" },
      { id: "wedding-2", title: "Reception Highlights", thumbnail: "/wedding-reception.png" },
    ],
  },
  {
    name: "Karbanda Restaurant",
    description: "Fine dining experience with culinary artistry and ambiance",
    videos: [{ id: "karbanda-1", title: "Culinary Journey", thumbnail: "/fine-dining-interior.png" }],
  },
  {
    name: "Property Showcase",
    description: "Luxury real estate presentations highlighting architectural excellence",
    videos: [
      { id: "property-1", title: "Luxury Villa Tour", thumbnail: "/luxury-villa-exterior.png" },
      { id: "property-2", title: "Modern Apartment", thumbnail: "/modern-apartment.png" },
      { id: "property-3", title: "Commercial Space", thumbnail: "/commercial-office-space.png" },
      { id: "property-4", title: "Penthouse View", thumbnail: "/penthouse-city-view.png" },
      { id: "property-5", title: "Garden Estate", thumbnail: "/grand-estate-gardens.png" },
    ],
  },
  {
    name: "Khanna Sunglass",
    description: "Fashion eyewear brand with style and sophistication",
    videos: [
      { id: "khanna-1", title: "Sunglass Collection", thumbnail: "/designer-sunglasses-display.png" },
      { id: "khanna-2", title: "Fashion Shoot", thumbnail: "/fashion-sunglasses-photoshoot.png" },
      { id: "khanna-3", title: "Brand Campaign", thumbnail: "/sunglasses-campaign.png" },
    ],
  },
]

export default function ClientSections() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      // Animate each client section
      sectionRefs.current.forEach((section, index) => {
        if (section) {
          gsap.fromTo(
            section,
            {
              opacity: 0,
              y: 100,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
              },
            },
          )

          // Animate video grid items
          const videoItems = section.querySelectorAll(".video-item")
          gsap.fromTo(
            videoItems,
            {
              opacity: 0,
              scale: 0.8,
            },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
            },
          )
        }
      })
    }

    initAnimations()
  }, [])

  const handleVideoClick = (videoId: string) => {
    console.log("Playing video:", videoId)
    // TODO: Implement modal video player
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-background/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 bg-gradient-to-r from-purple-400 via-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Client Showcase
          </h2>
          <p className="text-xl text-muted-foreground font-montserrat max-w-2xl mx-auto">
            Bringing brands to life through cinematic storytelling and creative visual narratives
          </p>
        </div>

        <div className="space-y-32">
          {clientData.map((client, index) => (
            <section key={client.name} ref={(el) => (sectionRefs.current[index] = el)} className="relative">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold font-poppins mb-4 text-neon-purple">{client.name}</h3>
                <p className="text-lg text-muted-foreground font-montserrat max-w-3xl mx-auto">{client.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {client.videos.map((video) => (
                  <div
                    key={video.id}
                    className="video-item group cursor-pointer"
                    onClick={() => handleVideoClick(video.id)}
                  >
                    <div className="relative overflow-hidden rounded-xl bg-card border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 group-hover:scale-105">
                      <div className="aspect-video relative">
                        <img
                          src={video.thumbnail || "/placeholder.svg"}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-16 h-16 bg-neon-purple/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-neon-purple/50">
                            <svg className="w-8 h-8 text-neon-purple ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="text-xl font-semibold font-poppins text-foreground group-hover:text-neon-cyan transition-colors duration-300">
                          {video.title}
                        </h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-10 -left-10 w-20 h-20 bg-neon-purple/10 rounded-full blur-xl" />
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-neon-cyan/10 rounded-full blur-xl" />
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
