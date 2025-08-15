"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, X } from "lucide-react"

interface VideoItem {
  id: string
  title: string
  category: string
  thumbnail: string
  videoUrl: string
  featured?: boolean
}

const videoData: VideoItem[] = [
  // Talking Head Videos
  {
    id: "1",
    title: "Corporate Interview",
    category: "Talking Head Videos",
    thumbnail: "/professional-interview-setup.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "2",
    title: "Product Testimonial",
    category: "Talking Head Videos",
    thumbnail: "/customer-testimonial-video.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "3",
    title: "Expert Commentary",
    category: "Talking Head Videos",
    thumbnail: "/expert-speaking.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "4",
    title: "Brand Story",
    category: "Talking Head Videos",
    thumbnail: "/brand-storytelling-video.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "5",
    title: "Educational Content",
    category: "Talking Head Videos",
    thumbnail: "/educational-video-presenter.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "6",
    title: "CEO Message",
    category: "Talking Head Videos",
    thumbnail: "/ceo-corporate-message.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "7",
    title: "Training Video",
    category: "Talking Head Videos",
    thumbnail: "/professional-training-video.png",
    videoUrl: "/placeholder.mp4",
  },

  // Motion Graphics
  {
    id: "8",
    title: "Animated Explainer",
    category: "Fully Motion Graphics",
    thumbnail: "/abstract-motion-graphics.png",
    videoUrl: "/placeholder.mp4",
  },

  // Momo Monopoly Teaser
  {
    id: "9",
    title: "Momo Monopoly Main Teaser",
    category: "Momo Monopoly Teaser",
    thumbnail: "/food-game-teaser.png",
    videoUrl: "/placeholder.mp4",
    featured: true,
  },
  {
    id: "10",
    title: "Character Introduction",
    category: "Momo Monopoly Teaser",
    thumbnail: "/fantasy-warrior-reveal.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "11",
    title: "Gameplay Preview",
    category: "Momo Monopoly Teaser",
    thumbnail: "/mobile-game-preview.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "12",
    title: "Launch Countdown",
    category: "Momo Monopoly Teaser",
    thumbnail: "/placeholder-1vlox.png",
    videoUrl: "/placeholder.mp4",
  },
  {
    id: "13",
    title: "Behind the Scenes",
    category: "Momo Monopoly Teaser",
    thumbnail: "/game-development-behind-scenes.png",
    videoUrl: "/placeholder.mp4",
  },
]

export default function WorkShowcase() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>("All")

  const categories = ["All", ...Array.from(new Set(videoData.map((item) => item.category)))]

  const filteredVideos =
    activeCategory === "All" ? videoData : videoData.filter((item) => item.category === activeCategory)

  return (
    <section id="work-showcase" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-neon-purple">Featured</span> <span className="text-white">Work</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore my portfolio of video editing and motion graphics projects
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-neon-purple text-white neon-glow-purple"
                  : "border-neon-purple/30 text-neon-purple hover:border-neon-purple hover:bg-neon-purple/10"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <Card
              key={video.id}
              className={`glass-card group cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105 ${
                video.featured ? "ring-2 ring-neon-gold" : ""
              }`}
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Play className="w-12 h-12 text-neon-cyan" />
                </div>
                {video.featured && (
                  <div className="absolute top-4 right-4 bg-neon-gold text-black px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{video.title}</h3>
                <p className="text-neon-cyan text-sm">{video.category}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl aspect-video">
              <Button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-12 right-0 bg-transparent hover:bg-white/10 text-white p-2"
              >
                <X className="w-6 h-6" />
              </Button>
              <video className="w-full h-full rounded-lg" controls autoPlay src={selectedVideo.videoUrl}>
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
