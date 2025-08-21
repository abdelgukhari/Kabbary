"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase/client"

interface Customer {
  id: string
  email: string
  full_name?: string
  phone?: string
  address?: string
}

interface CustomerAuthContextType {
  user: User | null
  customer: Customer | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
  updateProfile: (data: Partial<Customer>) => Promise<{ error: any }>
}

const CustomerAuthContext = createContext<CustomerAuthContextType | undefined>(undefined)

export function CustomerAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      setUser(session?.user ?? null)

      if (session?.user) {
        await fetchCustomerProfile(session.user.id)
      }

      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null)

      if (session?.user) {
        await fetchCustomerProfile(session.user.id)
      } else {
        setCustomer(null)
      }

      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchCustomerProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase.from("customers").select("*").eq("id", userId).single()

      if (error && error.code !== "PGRST116") {
        console.error("Error fetching customer profile:", error)
        return
      }

      setCustomer(data)
    } catch (error) {
      console.error("Error fetching customer profile:", error)
    }
  }

  const signIn = async (email: string, password: string) => {
    console.log("[v0] Starting sign-in process")

    try {
      const signInPromise = supabase.auth.signInWithPassword({
        email,
        password,
      })

      // Add 30-second timeout to prevent hanging
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("Sign-in request timed out")), 30000)
      })

      const { error } = (await Promise.race([signInPromise, timeoutPromise])) as any

      console.log("[v0] Sign-in completed", { hasError: !!error, errorMessage: error?.message })

      return { error }
    } catch (error: any) {
      console.error("[v0] Sign-in error:", error)
      return { error: error || new Error("Unknown sign-in error") }
    }
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    const getRedirectUrl = () => {
      if (typeof window !== "undefined") {
        return `${window.location.origin}/auth/callback`
      }
      return process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || "/auth/callback"
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
        emailRedirectTo: getRedirectUrl(),
      },
    })
    return { error }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  const updateProfile = async (data: Partial<Customer>) => {
    if (!user) return { error: new Error("No user logged in") }

    const { error } = await supabase.from("customers").update(data).eq("id", user.id)

    if (!error) {
      setCustomer((prev) => (prev ? { ...prev, ...data } : null))
    }

    return { error }
  }

  const value = {
    user,
    customer,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
  }

  return <CustomerAuthContext.Provider value={value}>{children}</CustomerAuthContext.Provider>
}

export function useCustomerAuth() {
  const context = useContext(CustomerAuthContext)
  if (context === undefined) {
    throw new Error("useCustomerAuth must be used within a CustomerAuthProvider")
  }
  return context
}
