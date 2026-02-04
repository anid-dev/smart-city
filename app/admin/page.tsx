"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { ProtectedRoute } from "@/components/protected-route"
import { 
  Users, 
  FileText, 
  AlertTriangle, 
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  MoreVertical,
  Search,
  Plus
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const stats = [
  { label: "Pending Verifications", value: 24, icon: Users, color: "text-warning" },
  { label: "Open Service Requests", value: 156, icon: FileText, color: "text-primary" },
  { label: "Active Alerts", value: 8, icon: AlertTriangle, color: "text-destructive" },
  { label: "Upcoming Events", value: 12, icon: Calendar, color: "text-success" },
]

const verificationQueue = [
  { id: 1, name: "Arta Gashi", email: "arta.gashi@email.com", date: "Jan 28, 2026", status: "pending" },
  { id: 2, name: "Blend Hoxha", email: "blend.h@email.com", date: "Jan 28, 2026", status: "pending" },
  { id: 3, name: "Drita Krasniqi", email: "drita.k@email.com", date: "Jan 27, 2026", status: "pending" },
  { id: 4, name: "Endrit Morina", email: "endrit.m@email.com", date: "Jan 27, 2026", status: "review" },
  { id: 5, name: "Fatmire Berisha", email: "fatmire.b@email.com", date: "Jan 26, 2026", status: "pending" },
]

const recentRequests = [
  { id: 1, title: "Pothole on Main Street", category: "Infrastructure", status: "open", priority: "high" },
  { id: 2, title: "Street light malfunction", category: "Lighting", status: "in-progress", priority: "medium" },
  { id: 3, title: "Illegal parking complaint", category: "Traffic", status: "open", priority: "low" },
  { id: 4, title: "Garbage collection delay", category: "Waste", status: "resolved", priority: "medium" },
]

const pendingEvents = [
  { id: 1, title: "Tech Conference 2026", organizer: "Innovation Hub", date: "Feb 28, 2026", status: "pending" },
  { id: 2, title: "Spring Food Festival", organizer: "Culinary Association", date: "Mar 15, 2026", status: "pending" },
  { id: 3, title: "Youth Basketball Tournament", organizer: "Sports Federation", date: "Mar 20, 2026", status: "review" },
]

export default function AdminDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-background">
        <DashboardSidebar variant="admin" />
        
        <main className={cn(
          "transition-all duration-300 pt-4 pb-12",
          sidebarCollapsed ? "ml-16" : "ml-64"
        )}>
          <div className="px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Overview of city management activities</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-card rounded-xl border border-border p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                    <div className={cn("w-12 h-12 rounded-lg bg-muted flex items-center justify-center", stat.color)}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* User Verification Queue */}
              <div className="bg-card rounded-xl border border-border">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-foreground">User Verification Queue</h2>
                    <p className="text-sm text-muted-foreground">Citizens awaiting identity verification</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
                <div className="divide-y divide-border">
                  {verificationQueue.map((user) => (
                    <div key={user.id} className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-xs font-medium",
                          user.status === "pending" ? "bg-warning/10 text-warning-foreground" : "bg-primary/10 text-primary"
                        )}>
                          {user.status === "pending" ? "Pending" : "In Review"}
                        </span>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Service Requests */}
              <div className="bg-card rounded-xl border border-border">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-foreground">Recent Service Requests</h2>
                    <p className="text-sm text-muted-foreground">Latest citizen submissions</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
                <div className="divide-y divide-border">
                  {recentRequests.map((request) => (
                    <div key={request.id} className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-foreground">{request.title}</p>
                          <p className="text-sm text-muted-foreground">{request.category}</p>
                        </div>
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-xs font-medium",
                          request.status === "open" ? "bg-warning/10 text-warning-foreground" :
                          request.status === "in-progress" ? "bg-primary/10 text-primary" :
                          "bg-success/10 text-success"
                        )}>
                          {request.status === "in-progress" ? "In Progress" : 
                           request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "px-1.5 py-0.5 rounded text-xs",
                          request.priority === "high" ? "bg-destructive/10 text-destructive" :
                          request.priority === "medium" ? "bg-warning/10 text-warning-foreground" :
                          "bg-muted text-muted-foreground"
                        )}>
                          {request.priority} priority
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Approvals */}
              <div className="bg-card rounded-xl border border-border lg:col-span-2">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-foreground">Event Approval Queue</h2>
                    <p className="text-sm text-muted-foreground">Events pending administrative approval</p>
                  </div>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Event
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Event</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Organizer</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                        <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingEvents.map((event) => (
                        <tr key={event.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="p-4 font-medium text-foreground">{event.title}</td>
                          <td className="p-4 text-muted-foreground">{event.organizer}</td>
                          <td className="p-4 text-muted-foreground">{event.date}</td>
                          <td className="p-4">
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-xs font-medium",
                              event.status === "pending" ? "bg-warning/10 text-warning-foreground" : "bg-primary/10 text-primary"
                            )}>
                              {event.status === "pending" ? "Pending" : "In Review"}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="sm" className="h-8 text-success hover:text-success">
                                <CheckCircle2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 text-destructive hover:text-destructive">
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
