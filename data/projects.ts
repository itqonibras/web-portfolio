export interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  image?: string
  links: {
    github?: string
    live?: string
    figma?: string
  }
  fullDescription: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with modern UI/UX",
    technologies: ["React", "Django", "PostgreSQL"],
    image: "/placeholder.svg?height=200&width=300",
    links: {
      github: "https://github.com",
      live: "https://example.com",
    },
    fullDescription:
      "A comprehensive e-commerce platform built with React frontend and Django backend. Features include user authentication, product catalog, shopping cart, payment integration, and admin dashboard.",
  },
  {
    id: 2,
    title: "Mobile Task Manager",
    description: "Cross-platform mobile app for task management",
    technologies: ["Flutter", "Firebase"],
    image: "/placeholder.svg?height=200&width=300",
    links: {
      github: "https://github.com",
      figma: "https://figma.com",
    },
    fullDescription:
      "A beautiful and intuitive task management app built with Flutter. Features real-time synchronization, offline support, and collaborative task sharing.",
  },
  {
    id: 3,
    title: "API Gateway Service",
    description: "Microservices API gateway with authentication",
    technologies: ["Spring", "Java", "MySQL"],
    links: {
      github: "https://github.com",
    },
    fullDescription:
      "A robust API gateway service built with Spring Boot. Handles authentication, rate limiting, request routing, and service discovery for microservices architecture.",
  },
  {
    id: 4,
    title: "Design System",
    description: "Comprehensive UI/UX design system",
    technologies: ["Figma", "React"],
    image: "/placeholder.svg?height=200&width=300",
    links: {
      figma: "https://figma.com",
      github: "https://github.com",
    },
    fullDescription:
      "A complete design system with reusable components, design tokens, and comprehensive documentation. Includes both Figma components and React implementation.",
  },
]