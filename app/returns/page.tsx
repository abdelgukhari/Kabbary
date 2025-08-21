import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-6">Returns & Exchanges</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your satisfaction is our priority. Learn about our return policy and how to exchange your timepiece.
            </p>
          </div>
        </div>
      </section>

      {/* Returns Policy */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Return Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  We want you to be completely satisfied with your purchase. If you're not happy with your timepiece,
                  you can return it within our return window.
                </p>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-foreground font-medium">✓ 7-day return window</p>
                  <p className="text-sm text-foreground font-medium">✓ Original condition required</p>
                  <p className="text-sm text-foreground font-medium">✓ All original packaging included</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Return Process</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground text-sm font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Contact Us</h3>
                      <p className="text-muted-foreground">
                        WhatsApp us at +201029699335 or email info@kabbary.com to initiate a return.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Package Your Item</h3>
                      <p className="text-muted-foreground">
                        Carefully package the watch in its original box with all accessories and documentation.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground text-sm font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Schedule Pickup</h3>
                      <p className="text-muted-foreground">
                        We'll arrange a free pickup from your location at your convenience.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground text-sm font-bold">4</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Refund Processing</h3>
                      <p className="text-muted-foreground">
                        Once we receive and inspect the item, we'll process your refund within 3-5 business days.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Exchange Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Want to exchange for a different model or size? We offer hassle-free exchanges within 7 days of
                  delivery.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Exchange for different model or size</li>
                  <li>• Price difference applies if applicable</li>
                  <li>• Same condition requirements as returns</li>
                  <li>• Free pickup and delivery for exchanges</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Important Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm text-foreground font-medium">Condition Requirements</p>
                    <p className="text-sm text-muted-foreground">
                      Items must be in original condition with no signs of wear, damage, or alteration.
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm text-foreground font-medium">Original Packaging</p>
                    <p className="text-sm text-muted-foreground">
                      All original packaging, accessories, and documentation must be included.
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm text-foreground font-medium">Custom Orders</p>
                    <p className="text-sm text-muted-foreground">
                      Custom engraved or personalized items cannot be returned unless defective.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <p className="text-muted-foreground mb-4">Have questions about returns or exchanges?</p>
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90">Contact Our Support Team</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
