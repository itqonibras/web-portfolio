"use client"
import { Moon, Sun, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  darkMode: boolean
  setDarkMode: (value: boolean) => void
  scrollToSection: (sectionId: string) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (value: boolean) => void
}

export function Header({
  darkMode,
  setDarkMode,
  scrollToSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">itqonibras</div>
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection("home")} className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Home</button>
            <button onClick={() => scrollToSection("about")} className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">About</button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Projects</button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Contact</button>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="rounded-full">
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden rounded-full" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection("home")} className="text-left hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Home</button>
              <button onClick={() => scrollToSection("about")} className="text-left hover:text-gray-600 dark:hover:text-gray-300 transition-colors">About</button>
              <button onClick={() => scrollToSection("projects")} className="text-left hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Projects</button>
              <button onClick={() => scrollToSection("contact")} className="text-left hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Contact</button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}