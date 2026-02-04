import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeatureCard } from "@/components/feature-card"
import { 
  Car, 
  FileText, 
  AlertTriangle, 
  Calendar, 
  BarChart3 
} from "lucide-react"

const features = [
  {
    icon: Car,
    title: "Mobility & Transportation",
    description: "Real-time traffic updates, public transport schedules, parking availability, and smart routing.",
    href: "/mobility",
  },
  {
    icon: FileText,
    title: "Public Services",
    description: "Submit service requests, track progress, and access government services all in one place.",
    href: "/services",
  },
  {
    icon: AlertTriangle,
    title: "City Alerts",
    description: "Stay informed with real-time emergency notifications, weather alerts, and important city announcements.",
    href: "/alerts",
  },
  {
    icon: Calendar,
    title: "Events & Ticketing",
    description: "Discover local events, purchase tickets, and never miss what's happening in your city.",
    href: "/events",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Explore city data, statistics, and performance metrics for a transparent government.",
    href: "/analytics",
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Your City, At Your Fingertips
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Access all city services through one unified platform. From transportation to events, 
              we're making Prishtina smarter, one service at a time.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.href} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard number="250K+" label="Active Citizens" />
            <StatCard number="15K" label="Service Requests/Month" />
            <StatCard number="98%" label="Uptime" />
            <StatCard number="47" label="Integrated Services" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-foreground text-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="font-semibold mb-4">Smart City Prishtina</h3>
              <p className="text-sm text-background/60 leading-relaxed">
                Building a connected, efficient, and sustainable city for all citizens.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-sm">Services</h4>
              <ul className="space-y-2 text-sm text-background/60">
                <li>Mobility</li>
                <li>Public Services</li>
                <li>Events</li>
                <li>Analytics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-sm">Resources</h4>
              <ul className="space-y-2 text-sm text-background/60">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>API Access</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-sm">Contact</h4>
              <ul className="space-y-2 text-sm text-background/60">
                <li>support@prishtina.city</li>
                <li>+383 38 000 000</li>
                <li>City Hall, Prishtina</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-background/10 text-center text-sm text-background/40">
            <p>2026 Smart City Prishtina. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-primary mb-2">{number}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  )
}
