"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { AuthModal } from "@/components/auth-modal"

export function HeroSection() {
  const { isAuthenticated } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* YouTube Video Background */}
        <div className="absolute inset-0 z-0">
          <iframe
            className="w-full h-full scale-150 pointer-events-none"
            src="https://www.youtube.com/embed/LlEmXz87FwU?autoplay=1&mute=1&loop=1&playlist=LlEmXz87FwU&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1"
            title="Prishtina City Background"
            allow="autoplay; encrypted-media"
            allowFullScreen
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%) scale(1.5)",
              minWidth: "100%",
              minHeight: "100%",
              width: "auto",
              height: "auto",
            }}
          />
          {/* Dark Overlay for readability */}
          <div className="absolute inset-0 bg-foreground/60 leading-10 font-extrabold" />
        </div>

        {/* Hyjnesha Statue Image - Centered with transparent background */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/v0_image-2-removebg-preview-mCHpOwoZkufsxeDcftns90yczMst8R.png"
            alt="Hyjnesha statue - ancient Neolithic figurine from Kosovo"
            className="w-[120px] md:w-[300px] lg:w-[350px] h-auto object-contain opacity-90"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 text-center px-4 lg:px-8 max-w-4xl mx-auto my-0 sm:px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-background text-balance leading-10 tracking-tight mb-64 mt-24">
            Smart City Prishtina
          </h1>
          <p className="text-lg sm:text-xl text-background/80 mb-10 max-w-2xl mx-auto text-pretty">
            One platform. One city. One future.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/mobility">
              <Button size="lg" className="min-w-[180px] hover:bg-primary/90 text-primary-foreground bg-[rgba(89,187,240,1)]">
                Explore City
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            {isAuthenticated ? (
              <Link href="/profile">
                <Button size="lg" variant="outline" className="min-w-[180px] bg-background/10 border-background/30 text-background hover:bg-background/20 hover:text-background">
                  View Profile
                </Button>
              </Link>
            ) : (
              <Button 
                size="lg" 
                variant="outline" 
                className="min-w-[180px] bg-background/10 border-background/30 text-background hover:bg-background/20 hover:text-background"
                onClick={() => setShowAuthModal(true)}
              >
                Sign In / Verify Identity
              </Button>
            )}
          </div>
        </div>

      </section>

      {/* Auth Modal */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
