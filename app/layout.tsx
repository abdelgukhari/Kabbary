import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import { CartProvider } from "@/contexts/cart-context"
import { AdminAuthProvider } from "@/contexts/admin-auth-context"
import { CustomerAuthProvider } from "@/contexts/customer-auth-context"
import { WishlistProvider } from "@/contexts/wishlist-context"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Kabbary - Premium Watch Collection",
  description:
    "Discover our curated collection of premium watches at Kabbary. Quality timepieces and exceptional craftsmanship.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${dmSans.style.fontFamily};
  --font-sans: ${dmSans.variable};
}
        `}</style>
      </head>
      <body className="font-sans antialiased">
        <AdminAuthProvider>
          <CustomerAuthProvider>
            <WishlistProvider>
              <CartProvider>
                {children}
                <Toaster />
              </CartProvider>
            </WishlistProvider>
          </CustomerAuthProvider>
        </AdminAuthProvider>
      </body>
    </html>
  )
}
