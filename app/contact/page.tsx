"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

export default function ContactPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const sendToWhatsApp = (message: string) => {
    const whatsappNumber = "+201029699335"
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate required fields
      if (!formData.firstName || !formData.email || !formData.message) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields.",
          variant: "destructive",
        })
        return
      }

      // Format message for WhatsApp
      const whatsappMessage = `
🔔 *New Contact Form Submission - Kabbary Store*

👤 *Customer Details:*
• Name: ${formData.firstName} ${formData.lastName}
• Email: ${formData.email}
• Phone: ${formData.phone || "Not provided"}

📋 *Subject:* ${formData.subject || "General Inquiry"}

💬 *Message:*
${formData.message}

---
Sent from Kabbary Contact Form
      `.trim()

      // Send to WhatsApp
      sendToWhatsApp(whatsappMessage)

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })

      toast({
        title: "Message Sent!",
        description: "Your message has been sent via WhatsApp. We'll get back to you soon!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleWhatsAppClick = () => {
    const message = "Hello! I'm interested in your watches and would like to know more about your collection."
    sendToWhatsApp(message)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-6">Contact Kabbary</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get in touch with our watch specialists for personalized recommendations, service inquiries, or any
              questions about our timepieces.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-card-foreground">Send us a Message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Doe" value={formData.lastName} onChange={handleInputChange} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+20 123 456 7890"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        placeholder="Watch inquiry"
                        value={formData.subject}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your watch preferences or any questions you have..."
                        className="min-h-[120px]"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-4">Get in Touch</h3>
                    <div className="space-y-3 text-muted-foreground">
                      <p>📞 +201029699335</p>
                      <p>✉️ info@kabbary.com</p>
                      <p>🌐 Online Store - Worldwide Shipping</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-4">Response Times</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>WhatsApp</span>
                        <span>Instant - 2 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Email</span>
                        <span>2 - 24 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Contact Form</span>
                        <span>Same day</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-4">Our Services</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Premium Watch Sales</li>
                      <li>• Expert Consultation</li>
                      <li>• Worldwide Shipping</li>
                      <li>• Customer Support</li>
                      <li>• Product Recommendations</li>
                      <li>• Order Tracking</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Contact */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Prefer WhatsApp?</h2>
          <p className="text-muted-foreground mb-6">Get instant responses from our watch specialists via WhatsApp</p>
          <Button onClick={handleWhatsAppClick} className="bg-black hover:bg-gray-800 text-white">
            💬 Chat on WhatsApp
          </Button>
        </div>
      </section>
    </div>
  )
}
