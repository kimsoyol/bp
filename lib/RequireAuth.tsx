"use client"

import { useEffect } from "react"
import { useAuth } from "./authProvider"
import { useRouter, usePathname } from "next/navigation"


export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      try {
        // Save the current pathname for redirect after login
        sessionStorage.setItem("postLoginRedirect", pathname || "/")
      } catch (error) {
        console.error('Error saving redirect path:', error)
      }
      router.push('/sign-in')
    }
  }, [isLoggedIn, isLoading, router, pathname])

  // Show nothing while loading or not logged in
  if (isLoading || !isLoggedIn) return null
  
  return <>{children}</>
}
