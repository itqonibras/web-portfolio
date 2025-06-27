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
    id: 0,
    title: "Wheelink",
    description: "Mobile navigation app design for people with disabilities",
    technologies: ["Figma"],
    image: "/cover-wheelink.svg?height=200&width=300",
    links: {
      figma: "https://www.figma.com/design/v9GWlRyAUAUTjrt6iunTvC/Wheelink?node-id=417-926&t=x84VqYkuIA9Vr4D4-1"
    },
    fullDescription:
      "Wheelink is a Figma-based mobile app design focused on accessible navigation for people with disabilities. Developed for an Interaction Design course, it emphasizes a minimalistic and inclusive user interface with bright, soft color palettes and intuitive layouts. The design prioritizes ease of use for individuals with motor, visual, and cognitive limitations, highlighting usability and accessibility principles."
  },
  {
    id: 1,
    title: "PriVPN",
    description: "Mobile VPN and antivirus app design with subscription model",
    technologies: ["Figma"],
    image: "/cover-privpn.svg?height=200&width=300",
    links: {
      figma: "https://www.figma.com/design/N4CvuN6GlwO5fnGREd0H8b/PriVPN-Prototype?node-id=1607-1750&t=PaoWeg4Xbn5cJ8o6-1",
    },
    fullDescription:
      "PriVPN is a minimalist mobile app UI design that combines VPN and antivirus features into a single subscription-based platform. Created as part of a Business Management course project, the design showcases a clean and professional interface with seamless onboarding, secure browsing toggles, real-time threat alerts, and account management tools—tailored for privacy-conscious users.",
  },
  {
    id: 2,
    title: "Todoo",
    description: "Mobile to-do list app with local storage",
    technologies: ["Flutter", "Sqflite", "Figma"],
    image: "/cover-todoo.svg?height=200&width=300",
    links: {
      github: "https://github.com/itqonibras/todoo",
    },
    fullDescription:
      "Todoo is a mobile to-do list app developed using Flutter and Sqflite. Created as part of the RISTEK UI recruitment process, it allows users to manage tasks offline and follows clean architecture principles for maintainable code structure.",
  },
  {
    id: 3,
    title: "Optima Antibiotik",
    description: "Medical recommendation app for antibiotic selection",
    technologies: ["Flutter", "Firebase"],
    image: "/cover-optima.svg?height=200&width=300",
    links: {
      live: "https://play.google.com/store/apps/details?id=com.medtech.optima&pcampaignid=web_share",
    },
    fullDescription:
      "Optima Antibiotik is a medical mobile app developed for IMERI FKUI to assist healthcare professionals in selecting antibiotics based on patient data. It includes features for inputting lab results and clinical progress, and is deployed on the Google Play Store for public access.",
  },
  {
    id: 4,
    title: "Dewanspace",
    description: "Project and freelancer management web platform",
    technologies: ["Spring Boot", "React", "PostgreSQL"],
    image: "/cover-dewanspace.svg?height=200&width=300",
    links: {
    },
    fullDescription:
      "Dewanspace is a project and freelancer management web application built for PT Dewanstudio Media Digital. As lead programmer, I developed backend services using Spring Boot and frontend features with React, including freelancer assignment, authentication, and CI/CD deployment.",
  },
  {
    id: 5,
    title: "eLibrary",
    description: "Cross-platform digital library application",
    technologies: ["Django", "Flutter"],
    image: "/cover-elibrary.svg?height=200&width=300",
    links: {
      github: "https://github.com/PBP-A14/elibrary",
      live: "https://github.com/PBP-A14/Project-UTS",
    },
    fullDescription:
      "eLibrary is a cross-platform library management system built using Django for the backend and Flutter for the mobile frontend. The project integrates a book dataset from Kaggle, served via REST API and displayed in a responsive UI. It demonstrates full-stack integration and multi-platform deployment.",
  },
  {
    id: 6,
    title: "ApapMedika",
    description: "Hospital administration system using microservices",
    technologies: ["Spring Boot", "Flutter", "Docker"],
    image: "/cover-apapmedika.svg?height=200&width=300",
    links: {},
    fullDescription:
      "ApapMedika is a hospital administration system developed with Spring Boot and Flutter. It applies clean architecture and Git Flow in a microservices setup. The project includes a pharmacy service with secure endpoints and a Flutter app for appointment scheduling, reflecting real-world medical operations.",
  },
  {
    id: 7,
    title: "Pacilflix",
    description: "Web-based streaming simulation platform",
    technologies: ["Django", "SQL"],
    image: "/cover-pacilflix.svg?height=200&width=300",
    links: {
      github: "https://github.com/Basdat-F8/pacilflix",
    },
    fullDescription:
      "Pacilflix is a streaming service simulation built with Django, designed for practicing relational database design and complex SQL queries. It features a homepage with popular content and detailed pages for each movie or series, ensuring smooth integration between backend queries and the frontend display.",
  },
];