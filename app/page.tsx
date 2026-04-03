"use client"

import { ProfileMatcherApp } from "@/components/profile-matcher-app"
import { AuthScreen } from "@/components/auth-screen"
import { AdminDashboard } from "@/components/admin-dashboard"
import { useAuth } from "@/contexts/auth-context"

export default function Home() {
  const { user, isLoading, isAdmin } = useAuth()

  // Show loading spinner while checking auth state
  if (isLoading) {
    return (
      <div className="flex flex-col min-h-dvh h-dvh bg-background max-w-md mx-auto items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    )
  }

  // Show auth screen if not logged in
  if (!user) {
    return <AuthScreen />
  }

  // Show admin dashboard if user is admin
  if (isAdmin) {
    return <AdminDashboard />
  }

  // Show main app if logged in
  return <ProfileMatcherApp />
}
