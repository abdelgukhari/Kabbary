import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-6">About Kabbary</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your new destination for premium timepieces, where passion meets quality and every watch tells a story.
            </p>
            <div className="w-full h-64 relative rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('/luxury-watch-store-interior.png')`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-6">
                  Kabbary was born from a deep passion for exceptional timepieces and a vision to make luxury watches
                  accessible to everyone. As a new online watch boutique, we're dedicated to bringing you carefully
                  selected timepieces that combine style, quality, and affordability.
                </p>
                <p className="text-muted-foreground mb-6">
                  We believe that a watch is more than just a tool to tell time—it's a statement of style, a mark of
                  achievement, and a companion for life's most important moments. Our mission is to help you find the
                  perfect timepiece that reflects your personality and fits your lifestyle.
                </p>
                <div className="flex gap-4">
                  <Badge variant="secondary" className="text-sm">
                    New & Fresh
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Online Boutique
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Quality Focused
                  </Badge>
                </div>
              </div>
              <div className="w-full h-80 relative rounded-lg overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/watchmaker-crafting-timepiece.png')`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground text-2xl">✓</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">Authenticity</h3>
                  <p className="text-muted-foreground">
                    Every timepiece in our collection is carefully sourced and verified for authenticity. We're
                    committed to bringing you only genuine, high-quality watches.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground text-2xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">Passion</h3>
                  <p className="text-muted-foreground">
                    As watch enthusiasts ourselves, we understand what makes a timepiece special. Our passion drives us
                    to curate only the finest watches for our customers.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground text-2xl">🤝</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">Service</h3>
                  <p className="text-muted-foreground">
                    We're committed to providing exceptional customer service from browsing to delivery. Your
                    satisfaction is our top priority as we build lasting relationships with our customers.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Choose Kabbary?</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Curated Selection</h3>
                  <p className="text-muted-foreground">
                    We carefully select every watch in our collection, focusing on quality, style, and value to ensure
                    you get the best timepiece for your investment.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Cash on Delivery</h3>
                  <p className="text-muted-foreground">
                    Shop with confidence using our secure cash on delivery option. Pay only when your watch arrives at
                    your doorstep.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Dedicated Support</h3>
                  <p className="text-muted-foreground">
                    Our team is here to help you find the perfect watch and answer any questions you may have. We're
                    building our expertise to serve you better every day.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Instant Notifications</h3>
                  <p className="text-muted-foreground">
                    Stay updated with WhatsApp notifications for order confirmations, shipping updates, and delivery
                    status.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Find Your Perfect Timepiece?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our collection or get in touch with our watch specialists for personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="bg-primary hover:bg-primary/90">Browse Collection</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
