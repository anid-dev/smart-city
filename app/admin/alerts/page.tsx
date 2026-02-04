"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { ProtectedRoute } from "@/components/protected-route"
import { 
  AlertTriangle, 
  Plus,
  X,
  Siren,
  AlertCircle,
  Info,
  MapPin
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const existingAlerts = [
  { id: 1, title: "Emergency Road Closure", priority: "emergency", district: "Center", status: "active" },
  { id: 2, title: "Air Quality Warning", priority: "high", district: "Industrial Zone", status: "active" },
  { id: 3, title: "Planned Power Outage", priority: "medium", district: "Dardania", status: "active" },
  { id: 4, title: "Public Event Advisory", priority: "low", district: "City Center", status: "active" },
]

const districts = ["All Districts", "Center", "Dardania", "Sunny Hill", "Arberia", "Ulpiana", "Industrial Zone"]
const priorities = ["emergency", "high", "medium", "low"]
const categories = ["Infrastructure", "Health", "Utilities", "Traffic", "Weather", "Security", "Other"]

export default function AdminAlertsPage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAlert, setNewAlert] = useState({
    title: "",
    description: "",
    priority: "medium",
    district: "All Districts",
    category: "Infrastructure",
  })

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case "emergency":
        return { icon: Siren, bg: "bg-destructive/10", text: "text-destructive", label: "Emergency" }
      case "high":
        return { icon: AlertTriangle, bg: "bg-warning/10", text: "text-warning-foreground", label: "High" }
      case "medium":
        return { icon: AlertCircle, bg: "bg-primary/10", text: "text-primary", label: "Medium" }
      default:
        return { icon: Info, bg: "bg-muted", text: "text-muted-foreground", label: "Low" }
    }
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-background">
        <DashboardSidebar variant="admin" />
        
        <main className="ml-64 transition-all duration-300 pt-4 pb-12">
          <div className="px-6 lg:px-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Alert Management</h1>
                <p className="text-muted-foreground">Create and manage city-wide alerts</p>
              </div>
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Alert
              </Button>
            </div>

            {/* Active Alerts */}
            <div className="bg-card rounded-xl border border-border">
              <div className="p-4 border-b border-border">
                <h2 className="font-semibold text-foreground">Active Alerts</h2>
              </div>
              <div className="divide-y divide-border">
                {existingAlerts.map((alert) => {
                  const config = getPriorityConfig(alert.priority)
                  const Icon = config.icon
                  return (
                    <div key={alert.id} className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", config.bg)}>
                          <Icon className={cn("h-5 w-5", config.text)} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{alert.title}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {alert.district}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", config.bg, config.text)}>
                          {config.label}
                        </span>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" className="text-destructive hover:text-destructive bg-transparent">
                          Resolve
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </main>

        {/* Create Alert Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
            <div className="bg-card rounded-xl border border-border w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
              <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-card">
                <h3 className="font-semibold text-foreground">Create New Alert</h3>
                <button onClick={() => setShowCreateModal(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Alert Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter alert title"
                    value={newAlert.title}
                    onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <textarea
                    id="description"
                    rows={4}
                    placeholder="Describe the alert situation..."
                    className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground resize-none"
                    value={newAlert.description}
                    onChange={(e) => setNewAlert({ ...newAlert, description: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <select
                      id="priority"
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                      value={newAlert.priority}
                      onChange={(e) => setNewAlert({ ...newAlert, priority: e.target.value })}
                    >
                      {priorities.map((p) => (
                        <option key={p} value={p}>
                          {p.charAt(0).toUpperCase() + p.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                      value={newAlert.category}
                      onChange={(e) => setNewAlert({ ...newAlert, category: e.target.value })}
                    >
                      {categories.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="district">District</Label>
                  <select
                    id="district"
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                    value={newAlert.district}
                    onChange={(e) => setNewAlert({ ...newAlert, district: e.target.value })}
                  >
                    {districts.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>

                {newAlert.priority === "emergency" && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-sm text-destructive font-medium">
                      Emergency alerts will trigger immediate notifications to all affected citizens.
                    </p>
                  </div>
                )}
              </div>
              <div className="p-4 border-t border-border flex gap-3 sticky bottom-0 bg-card">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1">
                  Publish Alert
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
