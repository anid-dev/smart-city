"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  MapPin, 
  Clock,
  Bell,
  Siren
} from "lucide-react"
import { cn } from "@/lib/utils"

const alerts = [
  {
    id: 1,
    title: "Emergency Road Closure",
    description: "Due to a water main break, Bill Clinton Boulevard is closed between intersections 5 and 8. Emergency repairs are underway.",
    priority: "emergency",
    district: "Center",
    timestamp: "10 minutes ago",
    status: "active",
    category: "Infrastructure",
  },
  {
    id: 2,
    title: "Air Quality Warning",
    description: "Air quality index has reached unhealthy levels in the industrial zone. Citizens with respiratory conditions should limit outdoor activities.",
    priority: "high",
    district: "Industrial Zone",
    timestamp: "2 hours ago",
    status: "active",
    category: "Health",
  },
  {
    id: 3,
    title: "Planned Power Outage",
    description: "Scheduled maintenance will cause power outage in Dardania district on January 30th from 09:00 to 14:00.",
    priority: "medium",
    district: "Dardania",
    timestamp: "5 hours ago",
    status: "active",
    category: "Utilities",
  },
  {
    id: 4,
    title: "Public Event Traffic Advisory",
    description: "Due to the Jazz Festival, expect increased traffic and limited parking in the city center this weekend.",
    priority: "low",
    district: "City Center",
    timestamp: "1 day ago",
    status: "active",
    category: "Traffic",
  },
  {
    id: 5,
    title: "Water Supply Restored",
    description: "Water supply has been fully restored in Arberia district following successful repairs.",
    priority: "low",
    district: "Arberia",
    timestamp: "2 days ago",
    status: "resolved",
    category: "Utilities",
  },
  {
    id: 6,
    title: "Storm Warning Lifted",
    description: "The severe weather warning for Prishtina has been lifted. Normal city operations have resumed.",
    priority: "medium",
    district: "All Districts",
    timestamp: "3 days ago",
    status: "resolved",
    category: "Weather",
  },
]

export default function AlertsPage() {
  const [activeTab, setActiveTab] = useState<"active" | "resolved">("active")
  const [selectedPriority, setSelectedPriority] = useState<string | null>(null)

  const filteredAlerts = alerts.filter(alert => {
    const matchesTab = alert.status === activeTab
    const matchesPriority = !selectedPriority || alert.priority === selectedPriority
    return matchesTab && matchesPriority
  })

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case "emergency":
        return {
          icon: Siren,
          bg: "bg-destructive",
          text: "text-destructive",
          bgLight: "bg-destructive/10",
          border: "border-destructive/30",
          label: "Emergency",
        }
      case "high":
        return {
          icon: AlertTriangle,
          bg: "bg-warning",
          text: "text-warning-foreground",
          bgLight: "bg-warning/10",
          border: "border-warning/30",
          label: "High Priority",
        }
      case "medium":
        return {
          icon: AlertCircle,
          bg: "bg-primary",
          text: "text-primary",
          bgLight: "bg-primary/10",
          border: "border-primary/30",
          label: "Medium",
        }
      default:
        return {
          icon: Info,
          bg: "bg-muted",
          text: "text-muted-foreground",
          bgLight: "bg-muted",
          border: "border-border",
          label: "Low",
        }
    }
  }

  const activeCount = alerts.filter(a => a.status === "active").length
  const resolvedCount = alerts.filter(a => a.status === "resolved").length
  const emergencyCount = alerts.filter(a => a.priority === "emergency" && a.status === "active").length

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        {/* Emergency Banner */}
        {emergencyCount > 0 && (
          <div className="bg-destructive text-destructive-foreground">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
              <div className="flex items-center gap-3">
                <Siren className="h-5 w-5 animate-pulse" />
                <span className="font-medium">
                  {emergencyCount} active emergency {emergencyCount === 1 ? "alert" : "alerts"} - Check below for details
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-muted/50 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">City Alerts</h1>
                <p className="text-muted-foreground">Stay informed about important city notifications</p>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{activeCount} active alerts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex gap-4">
              <button
                onClick={() => setActiveTab("active")}
                className={cn(
                  "px-1 py-3 text-sm font-medium border-b-2 transition-colors",
                  activeTab === "active"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Active ({activeCount})
              </button>
              <button
                onClick={() => setActiveTab("resolved")}
                className={cn(
                  "px-1 py-3 text-sm font-medium border-b-2 transition-colors",
                  activeTab === "resolved"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                Resolved ({resolvedCount})
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Priority Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setSelectedPriority(null)}
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-full transition-colors",
                !selectedPriority
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              All
            </button>
            {["emergency", "high", "medium", "low"].map((priority) => {
              const config = getPriorityConfig(priority)
              return (
                <button
                  key={priority}
                  onClick={() => setSelectedPriority(priority)}
                  className={cn(
                    "px-3 py-1.5 text-sm font-medium rounded-full transition-colors",
                    selectedPriority === priority
                      ? cn(config.bg, "text-background")
                      : cn(config.bgLight, config.text, "hover:opacity-80")
                  )}
                >
                  {config.label}
                </button>
              )
            })}
          </div>

          {/* Alerts List */}
          <div className="space-y-4">
            {filteredAlerts.map((alert) => {
              const config = getPriorityConfig(alert.priority)
              const Icon = config.icon
              
              return (
                <div
                  key={alert.id}
                  className={cn(
                    "bg-card rounded-xl border p-5 transition-all",
                    alert.priority === "emergency" ? cn(config.border, "border-2") : "border-border"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                      config.bgLight
                    )}>
                      <Icon className={cn("h-5 w-5", config.text)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">{alert.title}</h3>
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-xs font-medium",
                            config.bgLight,
                            config.text
                          )}>
                            {config.label}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{alert.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{alert.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {alert.district}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-muted">{alert.category}</span>
                        {alert.status === "resolved" && (
                          <span className="px-2 py-0.5 rounded bg-success/10 text-success">Resolved</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {filteredAlerts.length === 0 && (
              <div className="text-center py-12">
                <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-2">No alerts found</h3>
                <p className="text-sm text-muted-foreground">
                  {activeTab === "active" 
                    ? "There are no active alerts matching your filters" 
                    : "No resolved alerts to display"}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
