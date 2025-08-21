"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AdminAuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  adminEmail: string | null
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined)

const ADMIN_CREDENTIALS = {
  email: "abdelkab22@gmail.com",
  password: "VLDV5agnmk",
}

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [adminEmail, setAdminEmail] = useState<string | null>(null)

  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const adminSession = localStorage.getItem("kabbary-admin-session")
        if (adminSession) {
          const session = JSON.parse(adminSession)
          const now = new Date().getTime()

          // Check if session is still valid (24 hours)
          if (session.expires > now) {
            setIsAuthenticated(true)
            setAdminEmail(session.email)
          } else {
            // Session expired, clear it
            localStorage.removeItem("kabbary-admin-session")
          }
        }
      } catch (error) {
        console.error("Error checking admin auth status:", error)
        localStorage.removeItem("kabbary-admin-session")
      } finally {
        setIsLoading(false)
      }
    }

    checkAuthStatus()
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Check against hardcoded credentials
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        // Create session that expires in 24 hours
        const session = {
          email: email,
          expires: new Date().getTime() + 24 * 60 * 60 * 1000,
        }

        localStorage.setItem("kabbary-admin-session", JSON.stringify(session))
        setIsAuthenticated(true)
        setAdminEmail(email)
        return true
      } else {
        return false
      }
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem("kabbary-admin-session")
    setIsAuthenticated(false)
    setAdminEmail(null)
  }

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        login,
        logout,
        adminEmail,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  )
}

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext)
  if (context === undefined) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider")
  }
  return context
}
