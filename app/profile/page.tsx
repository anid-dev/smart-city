"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/contexts/auth-context"
import { 
  User, 
  BadgeCheck, 
  MapPin, 
  Calendar, 
  Ticket, 
  FileText, 
  Settings,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "overview", label: "Overview", icon: User },
  { id: "tickets", label: "Tickets", icon: Ticket },
  { id: "requests", label: "Service Requests", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
]

const ticketHistory = [
  { id: 1, type: "Bus", route: "Line 4 - Center to Airport", date: "Jan 28, 2026", status: "used" },
  { id: 2, type: "Parking", location: "Zone A - City Center", date: "Jan 27, 2026", status: "expired" },
  { id: 3, type: "Event", name: "Jazz Festival 2026", date: "Jan 25, 2026", status: "used" },
  { id: 4, type: "Bus", route: "Line 2 - North Station", date: "Jan 24, 2026", status: "used" },
]

const serviceRequests = [
  { id: 1, category: "Infrastructure", title: "Pothole on Dardania Street", date: "Jan 26, 2026", status: "in-progress" },
  { id: 2, category: "Lighting", title: "Street light not working", date: "Jan 20, 2026", status: "resolved" },
  { id: 3, category: "Waste", title: "Missed garbage collection", date: "Jan 15, 2026", status: "resolved" },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview")
  const { user } = useAuth()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
        
        <main className="pt-16">
          {/* Profile Header */}
          <div className="bg-muted/50 border-b border-border">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {/* Profile Photo */}
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-12 w-12 text-primary" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-success flex items-center justify-center">
                    <BadgeCheck className="h-4 w-4 text-success-foreground" />
                  </div>
                </div>

                {/* Profile Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl font-bold text-foreground">{user?.name || "Citizen"}</h1>
                    {user?.verified && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
                        <BadgeCheck className="h-3 w-3 mr-1" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-3">{user?.email || ""}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      Dardania District
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Member since Jan 2024
                    </span>
                  </div>
                </div>

                {/* Edit Button */}
                <Button variant="outline">
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border bg-card">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="flex gap-1 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                      activeTab === tab.id
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="grid gap-6 md:grid-cols-2">
                {/* Quick Stats */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Quick Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">24</div>
                      <div className="text-sm text-muted-foreground">Tickets Used</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">8</div>
                      <div className="text-sm text-muted-foreground">Service Requests</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">5</div>
                      <div className="text-sm text-muted-foreground">Events Attended</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">12</div>
                      <div className="text-sm text-muted-foreground">Months Active</div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {ticketHistory.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div>
                          <p className="font-medium text-foreground text-sm">{item.type} Ticket</p>
                          <p className="text-xs text-muted-foreground">{item.date}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tickets Tab */}
            {activeTab === "tickets" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Ticket History</h3>
                  <Button variant="outline" size="sm">
                    Download All
                  </Button>
                </div>
                <div className="bg-card rounded-xl border border-border divide-y divide-border">
                  {ticketHistory.map((ticket) => (
                    <div key={ticket.id} className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Ticket className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{ticket.type === "Event" ? ticket.name : ticket.route || ticket.location}</p>
                          <p className="text-sm text-muted-foreground">{ticket.type} - {ticket.date}</p>
                        </div>
                      </div>
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        ticket.status === "used" ? "bg-muted text-muted-foreground" :
                        ticket.status === "expired" ? "bg-destructive/10 text-destructive" :
                        "bg-success/10 text-success"
                      )}>
                        {ticket.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Service Requests Tab */}
            {activeTab === "requests" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Service Request History</h3>
                  <Button size="sm">
                    New Request
                  </Button>
                </div>
                <div className="bg-card rounded-xl border border-border divide-y divide-border">
                  {serviceRequests.map((request) => (
                    <div key={request.id} className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-foreground">{request.title}</p>
                          <p className="text-sm text-muted-foreground">{request.category} - {request.date}</p>
                        </div>
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          request.status === "resolved" ? "bg-success/10 text-success" :
                          request.status === "in-progress" ? "bg-warning/10 text-warning-foreground" :
                          "bg-muted text-muted-foreground"
                        )}>
                          {request.status === "in-progress" ? "In Progress" : "Resolved"}
                        </span>
                      </div>
                      {request.status === "in-progress" && (
                        <div className="mt-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                            <span>Progress</span>
                            <span className="ml-auto">60%</span>
                          </div>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <div className="h-full w-3/5 bg-primary rounded-full" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <div className="bg-card rounded-xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Account Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div>
                        <p className="font-medium text-foreground">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates about your requests</p>
                      </div>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div>
                        <p className="font-medium text-foreground">Privacy Settings</p>
                        <p className="text-sm text-muted-foreground">Manage your data preferences</p>
                      </div>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-medium text-foreground">Change Password</p>
                        <p className="text-sm text-muted-foreground">Update your account password</p>
                      </div>
                      <Button variant="outline" size="sm">Update</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
