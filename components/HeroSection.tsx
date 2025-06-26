import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/AnimatedSection"

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void
}

export function HeroSection({ scrollToSection }: HeroSectionProps) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        <AnimatedSection animation="fadeIn" duration={0.8}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
            Nibras Itqon Ihsani
          </h1>
        </AnimatedSection>
        <AnimatedSection animation="slideUp" delay={0.3} duration={0.8}>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            An Information Systems student passionate about Full Stack Development and UI/UX
          </p>
        </AnimatedSection>
        <AnimatedSection animation="slideUp" delay={0.6} duration={0.8}>
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => scrollToSection("about")} className="rounded-full px-8 py-3 bg-gray-900 hover:bg-gray-800 dark:bg-gray-100 dark:hover:bg-gray-200 dark:text-gray-900">About Me</Button>
            <Button onClick={() => scrollToSection("projects")} variant="outline" className="rounded-full px-8 py-3 bg-white text-gray-900 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700">View Projects</Button>
            <Button onClick={() => scrollToSection("contact")} variant="outline" className="rounded-full px-8 py-3 bg-white text-gray-900 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700">Contact Me</Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}