import { fetchSingleProject } from "@/lib/actions"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, Info } from "lucide-react"
import { FaGithub } from "react-icons/fa"

export default async function SingleProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const singleProject = await fetchSingleProject({ id })

  if (!singleProject) {
    notFound()
  }

  // Enhanced gradient colors for stack badges
  const gradientColors = [
    "bg-gradient-to-r from-pink-400 to-rose-400 text-white",
    "bg-gradient-to-r from-blue-400 to-cyan-400 text-white",
    "bg-gradient-to-r from-green-400 to-emerald-400 text-white",
    "bg-gradient-to-r from-yellow-400 to-orange-400 text-white",
    "bg-gradient-to-r from-purple-400 to-violet-400 text-white",
    "bg-gradient-to-r from-orange-400 to-red-400 text-white",
    "bg-gradient-to-r from-teal-400 to-blue-400 text-white",
  ]

  return (
    <div className="">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column - Title, Stack, Image, Buttons */}
          <div className="lg:col-span-7 space-y-6">
            {/* Title Section */}
            <div className="space-y-8">
              <h1 className="text-4xl py-4 md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight">
                {singleProject.title}
              </h1>

              {/* Tech Stack */}
              {singleProject.stack && singleProject.stack.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {singleProject.stack.map((tech: string, i: number) => {
                    const colorClass = gradientColors[i % gradientColors.length]
                    return (
                      <span
                        key={i}
                        className={`px-4 py-2 text-sm font-semibold rounded-full shadow-lg ${colorClass} 
                          transition-all duration-300 ease-out hover:scale-110 hover:shadow-xl hover:-translate-y-1`}
                      >
                        {tech}
                      </span>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Project Image */}
            <Card className="overflow-hidden shadow-2xl rounded-3xl border-0 bg-white/80 backdrop-blur-sm">
              <div className="relative aspect-video group">
                <Image
                  src={
                    singleProject.imageUrl ?? "/placeholder.svg?height=400&width=700&query=modern project screenshot"
                  }
                  fill
                  alt={singleProject.title}
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {singleProject.deployedLink && (
                <Button
                  asChild
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl h-12"
                >
                  <a
                    href={singleProject.deployedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Live Demo
                  </a>
                </Button>
              )}
              {singleProject.sourceCodeLink && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="flex-1 border-2 bg-white border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all duration-300 rounded-xl h-12 font-semibold"
                >
                  <a
                    href={singleProject.sourceCodeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3"
                  >
                    <FaGithub className="w-5 h-5" />
                    Source Code
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Right Column - About the Project */}
          <div className="lg:col-span-5 space-y-6">
            {/* Main Description Card */}
            <Card className="rounded-2xl shadow-xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-slate-800">About This Project</h2>
                </div>
                <div className="space-y-4">
                  <p className="text-slate-700 leading-relaxed text-lg font-medium">{singleProject.longDesc}</p>
                  {singleProject.longDescExtra && (
                    <p className="text-slate-600 leading-relaxed">{singleProject.longDescExtra}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Essential Info Card */}
            {singleProject.essentialInfo && (
              <Card className="rounded-2xl shadow-lg border-0 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 flex items-center justify-center flex-shrink-0">
                      <Info className="w-5 h-5 text-white" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-amber-800 dark:text-amber-200">Important Note</h3>
                      <p className="text-amber-700 dark:text-amber-300 leading-relaxed">
                        {singleProject.essentialInfo}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}