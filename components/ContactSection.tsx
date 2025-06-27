import { AnimatedSection } from "@/components/AnimatedSection"
import { StaggeredAnimation } from "@/components/StaggeredAnimation"
import { Mail, Github } from "lucide-react"
import { ContactForm } from "./ContactForm"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <AnimatedSection animation="slideDown">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Get In Touch</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 text-center mb-16 leading-relaxed">
                Let's connect and discuss opportunities, collaborations, or just have a chat about technology!
              </p>
            </AnimatedSection>

            {/* Connect With Me Section */}
            <AnimatedSection animation="scaleUp" delay={0.3}>
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-center mb-8">Connect With Me</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
                  {/* Email */}
                  <a
                    href="mailto:itqonnibras@gmail.com"
                    className="group flex flex-col items-center p-6 rounded-2xl bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 hover:scale-105"
                  >
                    <div className="w-16 h-16 bg-gray-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      Email
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 text-center">itqonnibras@gmail.com</p>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com/in/itqonibras"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center p-6 rounded-2xl bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 hover:scale-105"
                  >
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      LinkedIn
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 text-center">Nibras Itqon Ihsani</p>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/itqonibras"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center p-6 rounded-2xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-105"
                  >
                    <div className="w-16 h-16 bg-gray-900 dark:bg-gray-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Github className="w-8 h-8 text-white dark:text-gray-900" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">
                      GitHub
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 text-center">@itqonibras</p>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
  )
}