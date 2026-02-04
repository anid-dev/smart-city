"use client"

import React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { AuthModal } from "@/components/auth-modal"

interface ProtectedRouteProps {
  children: React.ReactNode
  requireAdmin?: boolean
}

export function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      setShowAuthModal(true)
    } else if (requireAdmin && !isAdmin) {
      // If admin required but user is not admin, still show modal
      setShowAuthModal(true)
    }
  }, [isAuthenticated, isAdmin, requireAdmin])

  // If authenticated and (not requiring admin OR is admin), show children
  if (isAuthenticated && (!requireAdmin || isAdmin)) {
    return <>{children}</>
  }

  // Show auth modal
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-muted/50">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {requireAdmin ? "Admin Access Required" : "Authentication Required"}
          </h2>
          <p className="text-muted-foreground mb-4">
            {requireAdmin 
              ? "Please sign in with an admin account to access this page."
              : "Please sign in or create an account to continue."
            }
          </p>
        </div>
      </div>
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  )
}
