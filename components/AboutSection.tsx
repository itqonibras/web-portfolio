import { AnimatedSection } from "@/components/AnimatedSection"
import { StaggeredAnimation } from "@/components/StaggeredAnimation"
import { technologies } from "@/data/technologies"

import { FaReact, FaGit, FaNodeJs, FaDocker, FaJava, FaPython } from "react-icons/fa";
import { DiDjango } from "react-icons/di";
import {
  SiFigma,
  SiFlutter,
  SiSpringboot,
  SiNextdotjs,
  SiThymeleaf,
  SiTailwindcss,
  SiPostgresql,
  SiDart,
  SiJavascript,
  SiTypescript,
  SiFirebase,
} from "react-icons/si";

export const iconMap: Record<string, React.ReactElement> = {
  SiFigma: <SiFigma />,
  SiFlutter: <SiFlutter />,
  FaReact: <FaReact />,
  SiSpringboot: <SiSpringboot />,
  DiDjango: <DiDjango />,
  FaGit: <FaGit />,
  SiNextdotjs: <SiNextdotjs />,
  FaNodeJs: <FaNodeJs />,
  SiThymeleaf: <SiThymeleaf />,
  FaDocker: <FaDocker />,
  SiTailwindcss: <SiTailwindcss />,
  SiPostgresql: <SiPostgresql />,
  FaJava: <FaJava />,
  FaPython: <FaPython />,
  SiDart: <SiDart />,
  SiJavascript: <SiJavascript />,
  SiTypescript: <SiTypescript />,
  SiFirebase: <SiFirebase />
};

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection animation="slideDown">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">About Me</h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <AnimatedSection animation="slideRight" className="order-2 md:order-1">
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Hello! I'm Nibras</h3>
              <p>
                I'm an Information Systems student at Universitas Indonesia with a passion for building meaningful digital products through full-stack development and UI/UX design.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                I believe great products combine clean code with thoughtful design, delivering not just functionality, but a lasting experience.
              </p>
              <p>
                I’ve built apps using Flutter, Spring, and Django, and contributed to projects at Ristek Fasilkom UI, learning how to blend creativity and engineering in every solution.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                For me, creating digital products is about more than solving problems, it's about crafting experiences that resonate.
              </p>
              <div className="space-y-2">
                <p><strong>Education:</strong> Information Systems Student</p>
                <p><strong>Focus:</strong> Full Stack Development & UI/UX Design</p>
                <p><strong>Location:</strong> Indonesia</p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection animation="slideLeft" delay={0.2} className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800">
                <img src="/my-photo.png" alt="Nibras Itqon Ihsani" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gray-900 dark:bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">👋</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
        <AnimatedSection animation="scaleUp" delay={0.3}>
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8">Technologies I Work With</h3>
            <StaggeredAnimation staggerDelay={0.05} animation="scaleUp" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {technologies.map((tech, index) => (
                <div key={index} className="group flex flex-col items-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {iconMap[tech.iconKey]}
                  </div>
                  <span className="text-sm font-medium text-center">{tech.name}</span>
                </div>
              ))}
            </StaggeredAnimation>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}