import { AnimatedSection } from "@/components/AnimatedSection"
import { StaggeredAnimation } from "@/components/StaggeredAnimation"
import { Mail, Phone, MapPin } from "lucide-react"
import { ContactForm } from "./ContactForm"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <AnimatedSection animation="slideDown">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Get In Touch</h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedSection animation="slideRight" delay={0.2}>
            <div>
              <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                I'm always interested in new opportunities and collaborations. Whether you have a project in mind or
                just want to chat about technology, feel free to reach out!
              </p>
              <StaggeredAnimation staggerDelay={0.1} animation="slideLeft" className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  <span>nibras.ihsani@email.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  <span>+62 123 456 7890</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  <span>Indonesia</span>
                </div>
              </StaggeredAnimation>
            </div>
          </AnimatedSection>
          <AnimatedSection animation="slideLeft" delay={0.4}>
            <ContactForm />
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}