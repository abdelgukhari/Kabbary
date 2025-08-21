import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-6">Shipping Information</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Learn about our shipping policies, delivery times, and what to expect when you order from Kabbary.
            </p>
          </div>
        </div>
      </section>

      {/* Shipping Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Free Shipping</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  We offer free shipping on all orders. Your luxury timepiece will be carefully packaged and delivered
                  to your doorstep at no additional cost.
                </p>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-foreground font-medium">✓ Free shipping on all orders</p>
                  <p className="text-sm text-foreground font-medium">✓ Fully insured delivery</p>
                  <p className="text-sm text-foreground font-medium">✓ Cash on delivery available</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Delivery Times</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Order Processing</span>
                    <span className="text-muted-foreground">1-2 business days</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Standard Delivery</span>
                    <span className="text-muted-foreground">3-5 business days</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-foreground">Total Delivery Time</span>
                    <span className="text-foreground font-medium">4-7 business days</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Cash on Delivery</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Pay for your watch when it arrives at your doorstep. Our cash on delivery service ensures you can
                  inspect your timepiece before making payment.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Inspect your watch before payment</li>
                  <li>• Pay in cash to our delivery partner</li>
                  <li>• No additional fees for cash on delivery</li>
                  <li>• Secure and convenient payment method</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Order Tracking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Stay updated on your order status with our WhatsApp notifications and tracking system.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-primary">1.</span>
                    <span className="text-foreground">Order confirmation via WhatsApp</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-primary">2.</span>
                    <span className="text-foreground">Processing notification</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-primary">3.</span>
                    <span className="text-foreground">Shipping confirmation with tracking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-primary">4.</span>
                    <span className="text-foreground">Delivery notification</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
