"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { 
  FileText, 
  MapPin, 
  Upload, 
  Clock, 
  CheckCircle2,
  Circle,
  AlertCircle,
  Plus,
  X,
  ImageIcon
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const categories = [
  "Infrastructure",
  "Street Lighting",
  "Waste Management",
  "Water & Sewage",
  "Public Spaces",
  "Traffic Signs",
  "Other",
]

const requests = [
  {
    id: 1,
    title: "Pothole on Dardania Street",
    category: "Infrastructure",
    district: "Dardania",
    status: "in-progress",
    date: "Jan 26, 2026",
    description: "Large pothole near the main intersection causing traffic issues.",
    timeline: [
      { status: "submitted", label: "Submitted", date: "Jan 26, 2026", completed: true },
      { status: "reviewed", label: "Under Review", date: "Jan 27, 2026", completed: true },
      { status: "in-progress", label: "In Progress", date: "Jan 28, 2026", completed: true },
      { status: "resolved", label: "Resolved", date: null, completed: false },
    ],
  },
  {
    id: 2,
    title: "Street light not working",
    category: "Street Lighting",
    district: "Center",
    status: "resolved",
    date: "Jan 20, 2026",
    description: "Street light on Bill Clinton Boulevard has been out for a week.",
    timeline: [
      { status: "submitted", label: "Submitted", date: "Jan 20, 2026", completed: true },
      { status: "reviewed", label: "Under Review", date: "Jan 21, 2026", completed: true },
      { status: "in-progress", label: "In Progress", date: "Jan 22, 2026", completed: true },
      { status: "resolved", label: "Resolved", date: "Jan 23, 2026", completed: true },
    ],
  },
  {
    id: 3,
    title: "Missed garbage collection",
    category: "Waste Management",
    district: "Sunny Hill",
    status: "submitted",
    date: "Jan 28, 2026",
    description: "Garbage has not been collected for 3 days in the residential area.",
    timeline: [
      { status: "submitted", label: "Submitted", date: "Jan 28, 2026", completed: true },
      { status: "reviewed", label: "Under Review", date: null, completed: false },
      { status: "in-progress", label: "In Progress", date: null, completed: false },
      { status: "resolved", label: "Resolved", date: null, completed: false },
    ],
  },
  {
    id: 4,
    title: "Broken park bench",
    category: "Public Spaces",
    district: "Arberia",
    status: "reviewed",
    date: "Jan 25, 2026",
    description: "Wooden bench in the main park is broken and needs replacement.",
    timeline: [
      { status: "submitted", label: "Submitted", date: "Jan 25, 2026", completed: true },
      { status: "reviewed", label: "Under Review", date: "Jan 26, 2026", completed: true },
      { status: "in-progress", label: "In Progress", date: null, completed: false },
      { status: "resolved", label: "Resolved", date: null, completed: false },
    ],
  },
]

export default function ServicesPage() {
  const [showNewRequest, setShowNewRequest] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<typeof requests[0] | null>(null)
  const [filter, setFilter] = useState("all")

  const filteredRequests = filter === "all" 
    ? requests 
    : requests.filter(r => r.status === filter)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return <CheckCircle2 className="h-4 w-4 text-success" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-primary" />
      case "reviewed":
        return <AlertCircle className="h-4 w-4 text-warning" />
      default:
        return <Circle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      submitted: "bg-muted text-muted-foreground",
      reviewed: "bg-warning/10 text-warning-foreground",
      "in-progress": "bg-primary/10 text-primary",
      resolved: "bg-success/10 text-success",
    }
    const labels = {
      submitted: "Submitted",
      reviewed: "Under Review",
      "in-progress": "In Progress",
      resolved: "Resolved",
    }
    return (
      <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", styles[status as keyof typeof styles])}>
        {labels[status as keyof typeof labels]}
      </span>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
        
        <main className="pt-16">
          {/* Header */}
          <div className="bg-muted/50 border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">Public Service Requests</h1>
                  <p className="text-muted-foreground">Submit and track service requests for your city</p>
                </div>
                <Button onClick={() => setShowNewRequest(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Request
                </Button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="border-b border-border bg-card">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="flex gap-1 overflow-x-auto py-1">
                {["all", "submitted", "reviewed", "in-progress", "resolved"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap",
                      filter === status
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}
                  >
                    {status === "all" ? "All Requests" : 
                     status === "in-progress" ? "In Progress" :
                     status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Request List */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid gap-4 lg:grid-cols-2">
              {filteredRequests.map((request) => (
                <button
                  key={request.id}
                  onClick={() => setSelectedRequest(request)}
                  className="bg-card rounded-xl border border-border p-5 text-left hover:border-primary/30 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(request.status)}
                      <span className="text-sm text-muted-foreground">{request.category}</span>
                    </div>
                    {getStatusBadge(request.status)}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{request.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{request.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {request.district}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {request.date}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {filteredRequests.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-2">No requests found</h3>
                <p className="text-sm text-muted-foreground">Try changing your filter or submit a new request</p>
              </div>
            )}
          </div>
        </main>

        {/* New Request Modal */}
        {showNewRequest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
            <div className="bg-card rounded-xl border border-border w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
              <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-card">
                <h3 className="font-semibold text-foreground">Submit Service Request</h3>
                <button onClick={() => setShowNewRequest(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <select id="category" className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground">
                    {categories.map((cat) => (
                      <option key={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Brief description of the issue" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <textarea
                    id="description"
                    rows={4}
                    placeholder="Provide more details about the issue..."
                    className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground resize-none"
                  />
                </div>

                {/* Map Location */}
                <div className="space-y-2">
                  <Label>Location</Label>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border border-border">
                    <div className="text-center">
                      <MapPin className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Click to select location on map</p>
                    </div>
                  </div>
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <Label>Upload Images (optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Click or drag images here</p>
                    <p className="text-xs text-muted-foreground mt-1">Maximum 5 images, 5MB each</p>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-border flex gap-3 sticky bottom-0 bg-card">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowNewRequest(false)}>
                  Cancel
                </Button>
                <Button className="flex-1">
                  Submit Request
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Request Detail Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
            <div className="bg-card rounded-xl border border-border w-full max-w-lg shadow-xl">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Request Details</h3>
                <button onClick={() => setSelectedRequest(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{selectedRequest.category}</span>
                  {getStatusBadge(selectedRequest.status)}
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">{selectedRequest.title}</h4>
                  <p className="text-sm text-muted-foreground">{selectedRequest.description}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {selectedRequest.district}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {selectedRequest.date}
                  </span>
                </div>

                {/* Timeline */}
                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium text-foreground mb-4">Status Timeline</h4>
                  <div className="space-y-4">
                    {selectedRequest.timeline.map((step, index) => (
                      <div key={step.status} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className={cn(
                            "w-6 h-6 rounded-full flex items-center justify-center",
                            step.completed ? "bg-success" : "bg-muted"
                          )}>
                            {step.completed ? (
                              <CheckCircle2 className="h-4 w-4 text-success-foreground" />
                            ) : (
                              <Circle className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                          {index < selectedRequest.timeline.length - 1 && (
                            <div className={cn(
                              "w-0.5 h-8 mt-1",
                              step.completed ? "bg-success" : "bg-border"
                            )} />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <p className={cn(
                            "font-medium text-sm",
                            step.completed ? "text-foreground" : "text-muted-foreground"
                          )}>
                            {step.label}
                          </p>
                          {step.date && (
                            <p className="text-xs text-muted-foreground mt-0.5">{step.date}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-border">
                <Button variant="outline" className="w-full bg-transparent" onClick={() => setSelectedRequest(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
