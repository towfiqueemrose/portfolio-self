"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

interface Project {
  id: string
  title: string
  shortDesc: string
  imageUrl?: string | null
  stack: string[]
}

interface ProjectListProps {
  projects: Project[]
}

function ImageWithLoading({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="relative w-full h-full overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="relative">
            <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-10 h-10 border-4 border-transparent border-r-white/30 rounded-full animate-spin" />
          </div>
        </div>
      )}

      <Image
        src={src ?? "/project.jpg"}
        alt={alt}
        width={1200}
        height={800}
        priority
        className={`block w-full h-full object-cover transition-all duration-700 ${
          isLoading ? "opacity-0 scale-95" : "opacity-100 scale-100"
        } ${className ?? ""}`}
        onLoad={() => setIsLoading(false)} // <-- updated (use onLoad)
      />
    </div>
  )
}

export default function ProjectList({ projects }: ProjectListProps) {
  // লাইট কালার সেট (pastel shades)
  const pastelColors = [
    "bg-pink-100 text-pink-800",
    "bg-blue-100 text-blue-800",
    "bg-green-100 text-green-800",
    "bg-yellow-100 text-yellow-800",
    "bg-purple-100 text-purple-800",
    "bg-orange-100 text-orange-800",
    "bg-teal-100 text-teal-800",
  ]

  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <article
              key={project.id}
              style={{ animationDelay: `${index * 80}ms` }}
              className="group relative rounded-3xl p-[1px] transform transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl border border-gray-300/30"
            >
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-transparent to-transparent">
                <div className="rounded-3xl overflow-hidden bg-white/6 dark:bg-black/40 backdrop-blur-lg border border-white/10 shadow-lg">
                  
                  {/* Top: image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Link href={`/projects/${project.id}`} className="block h-full">
                      <ImageWithLoading
                        src={project.imageUrl ?? "/project.jpg"}
                        alt={project.title}
                        className="group-hover:scale-105 transition-transform duration-700"
                      />
                      {/* dark overlay */}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-60 group-hover:opacity-70 transition-opacity duration-500" />
                    </Link>

                    {/* Tech Stack badges on top-left */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
                      {project.stack.map((tech, i) => {
                        const colorClass = pastelColors[i % pastelColors.length]
                        return (
                          <span
                            key={i}
                            className={`px-3 py-1 text-xs md:text-sm rounded-full font-medium shadow-sm ${colorClass}
                              transition-all duration-300 ease-out
                              hover:scale-105 hover:shadow-md hover:brightness-110
                            `}
                          >
                            {tech}
                          </span>
                        )
                      })}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7 md:p-8 space-y-5">
                    <Link href={`/projects/${project.id}`}>
                      <h3 className="text-xl md:text-2xl font-semibold text-white drop-shadow-md group-hover/title:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="text-sm md:text-base text-gray-200/90 leading-relaxed drop-shadow-sm line-clamp-3">
                      {project.shortDesc}
                    </p>
                  </div>
                </div>

                {/* subtle glow */}
                <span className="pointer-events-none block -mt-4 -mr-4 relative">
                  <span className="absolute right-6 bottom-6 w-28 h-10 rounded-xl bg-gradient-to-r from-primary/30 to-accent/20 blur-2xl opacity-60" />
                </span>
              </div>
            </article>
          ))}

          {/* যদি project list empty থাকে */}
          {projects.length === 0 && (
            <div className="col-span-1 md:col-span-2 xl:col-span-3 text-center py-32">
              <div className="w-48 h-48 mx-auto mb-8 rounded-full flex items-center justify-center bg-white/6 backdrop-blur-md border border-white/10 shadow-lg">
                <svg className="w-20 h-20 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>

              <h3 className="text-3xl font-bold text-white mb-4">Can&apos;t connect to the database</h3>
              <p className="text-2xl font-bold text-white mb-4 max-w-xl mx-auto">
                Please, try again leter.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
