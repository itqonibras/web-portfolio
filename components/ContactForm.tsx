"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({})

  const validateForm = () => {
    const errors: { [key: string]: string } = {}
    if (!formData.name.trim()) errors.name = "Name is required"
    if (!formData.email.trim()) errors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Email is invalid"
    if (!formData.message.trim()) errors.message = "Message is required"
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      // Simulate Email.js functionality
      console.log("Form submitted:", formData)
      alert("Message sent successfully!")
      setFormData({ name: "", email: "", message: "" })
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (formErrors[field]) setFormErrors((prev) => ({ ...prev, [field]: "" }))
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Input placeholder="Your Name" value={formData.name} onChange={e => handleInputChange("name", e.target.value)} className={`rounded-2xl ${formErrors.name ? "border-red-500" : ""}`} />
          {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
        </div>
        <div>
          <Input type="email" placeholder="Your Email" value={formData.email} onChange={e => handleInputChange("email", e.target.value)} className={`rounded-2xl ${formErrors.email ? "border-red-500" : ""}`} />
          {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
        </div>
        <div>
          <Textarea placeholder="Your Message" rows={5} value={formData.message} onChange={e => handleInputChange("message", e.target.value)} className={`rounded-2xl resize-none ${formErrors.message ? "border-red-500" : ""}`} />
          {formErrors.message && <p className="text-red-500 text-sm mt-1">{formErrors.message}</p>}
        </div>
        <Button type="submit" className="w-full rounded-2xl py-3 bg-gray-900 hover:bg-gray-800 dark:bg-gray-100 dark:hover:bg-gray-200 dark:text-gray-900">
          Send Message
        </Button>
      </form>
    </div>
  )
}