import React from "react"
import { AnimatedSection } from "./AnimatedSection"

interface StaggeredAnimationProps {
  children: React.ReactNode[]
  staggerDelay?: number
  animation?: "fadeIn" | "slideUp" | "slideLeft" | "slideRight" | "scaleUp" | "slideDown"
  className?: string
}

export function StaggeredAnimation({
  children,
  staggerDelay = 0.1,
  animation = "slideUp",
  className = "",
}: StaggeredAnimationProps) {
  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => (
        <AnimatedSection key={index} animation={animation} delay={index * staggerDelay} duration={0.6}>
          {child}
        </AnimatedSection>
      ))}
    </div>
  )
}
