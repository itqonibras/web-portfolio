import { StaggeredAnimation } from "@/components/StaggeredAnimation"
import { AnimatedSection } from "@/components/AnimatedSection"
import { projects } from "@/data/projects"
import { ProjectCard } from "./ProjectCard"
import { Project } from "@/data/projects"

interface ProjectsSectionProps {
  onProjectClick: (project: Project) => void
}

export function ProjectsSection({ onProjectClick }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 px-4 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection animation="slideDown">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">My Projects</h2>
        </AnimatedSection>
        <StaggeredAnimation staggerDelay={0.2} animation="slideUp" className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => onProjectClick(project)} />
          ))}
        </StaggeredAnimation>
      </div>
    </section>
  )
}