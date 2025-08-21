"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { LayoutDashboard, ShoppingBag, Package, Users, Settings, Home, LogOut, Menu } from "lucide-react"
import { useAdminAuth } from "@/contexts/admin-auth-context"

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Settings", href: "/admin/settings", icon: Settings },
]

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const { logout, adminEmail } = useAdminAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/admin/login")
    onNavigate?.()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 lg:p-6">
        <Link href="/" className="flex items-center space-x-2" onClick={onNavigate}>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">K</span>
          </div>
          <span className="font-bold text-lg lg:text-xl text-card-foreground">Kabbary Admin</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 lg:px-4 space-y-1 lg:space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href} onClick={onNavigate}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start text-sm lg:text-base ${
                  isActive ? "bg-primary text-primary-foreground" : "text-card-foreground hover:bg-muted"
                }`}
              >
                <item.icon className="w-4 h-4 mr-2 lg:mr-3" />
                {item.name}
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="p-3 lg:p-4 space-y-2 border-t border-border">
        {adminEmail && (
          <div className="px-2 lg:px-3 py-2 text-xs text-muted-foreground">
            <div className="truncate">Signed in as:</div>
            <div className="truncate font-medium">{adminEmail}</div>
          </div>
        )}

        <Button
          variant="outline"
          className="w-full text-xs lg:text-sm bg-transparent text-destructive hover:bg-destructive hover:text-destructive-foreground"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>

        <Link href="/" onClick={onNavigate}>
          <Button variant="outline" className="w-full text-xs lg:text-sm bg-transparent">
            <Home className="w-4 h-4 mr-2" />
            Back to Store
          </Button>
        </Link>
      </div>
    </div>
  )
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-card border-r border-border">
          <SidebarContent />
        </div>

        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="p-0 w-64 bg-card">
            <SidebarContent onNavigate={() => setSidebarOpen(false)} />
          </SheetContent>
        </Sheet>

        <div className="flex-1 lg:ml-64">
          <div className="lg:hidden bg-card border-b border-border px-4 py-3 flex items-center justify-between">
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
            </Sheet>
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">K</span>
              </div>
              <span className="font-bold text-lg text-card-foreground">Kabbary Admin</span>
            </Link>
            <div className="w-8" /> {/* Spacer for centering */}
          </div>

          <div className="flex-1 overflow-auto">{children}</div>
        </div>
      </div>
    </div>
  )
}
