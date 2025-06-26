import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Figma } from "lucide-react"
import { Project } from "@/data/projects"

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <Dialog open={!!project} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{project?.title}</DialogTitle>
        </DialogHeader>
        {project && (
          <div className="space-y-6">
            {project.image && (
              <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full aspect-video object-cover rounded-2xl" />
            )}
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{project.fullDescription}</p>
            <div>
              <h4 className="font-semibold mb-2">Technologies Used:</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary" className="rounded-full">{tech}</Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.links.github && (
                <Button variant="outline" className="rounded-full bg-white text-gray-900 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700" asChild>
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </a>
                </Button>
              )}
              {project.links.live && (
                <Button variant="outline" className="rounded-full bg-white text-gray-900 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700" asChild>
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.links.figma && (
                <Button variant="outline" className="rounded-full bg-white text-gray-900 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700" asChild>
                  <a href={project.links.figma} target="_blank" rel="noopener noreferrer">
                    <Figma className="h-4 w-4 mr-2" />
                    Figma
                  </a>
                </Button>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}