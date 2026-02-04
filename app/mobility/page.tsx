"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { 
  Car, 
  Bus, 
  MapPin, 
  Clock, 
  CreditCard, 
  QrCode,
  ParkingCircle,
  AlertCircle,
  ChevronRight,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "traffic", label: "Traffic", icon: Car },
  { id: "transport", label: "Transport", icon: Bus },
]

const trafficLegend = [
  { color: "bg-success", label: "Light Traffic" },
  { color: "bg-warning", label: "Moderate Traffic" },
  { color: "bg-destructive", label: "Heavy Traffic" },
]

const parkingZones = [
  { id: 1, name: "Zone A - City Center", available: 45, total: 120, price: "0.50" },
  { id: 2, name: "Zone B - Stadium Area", available: 89, total: 200, price: "0.30" },
  { id: 3, name: "Zone C - University", available: 12, total: 80, price: "0.20" },
  { id: 4, name: "Zone D - Industrial", available: 156, total: 300, price: "0.15" },
]

const parkingHistory = [
  { id: 1, zone: "Zone A", duration: "2 hours", date: "Jan 28, 2026", cost: "1.00" },
  { id: 2, zone: "Zone B", duration: "1 hour", date: "Jan 26, 2026", cost: "0.30" },
  { id: 3, zone: "Zone A", duration: "3 hours", date: "Jan 24, 2026", cost: "1.50" },
]

const busRoutes = [
  { id: 1, name: "Line 1", route: "North Station - South Station", frequency: "10 min", status: "on-time" },
  { id: 2, name: "Line 2", route: "Airport - City Center", frequency: "15 min", status: "delayed" },
  { id: 3, name: "Line 4", route: "University - Industrial Zone", frequency: "20 min", status: "on-time" },
  { id: 4, name: "Line 7", route: "Dardania - Sunny Hill", frequency: "12 min", status: "on-time" },
]

const liveBusStatus = [
  { id: 1, line: "Line 1", busNumber: "PR-1245", nextStop: "Mother Teresa Square", eta: "2 min", passengers: 34 },
  { id: 2, line: "Line 2", busNumber: "PR-0892", nextStop: "Airport Terminal", eta: "8 min", passengers: 12 },
  { id: 3, line: "Line 4", busNumber: "PR-2341", nextStop: "University Main", eta: "5 min", passengers: 28 },
]

export default function MobilityPage() {
  const [activeTab, setActiveTab] = useState("traffic")
  const [showParkingModal, setShowParkingModal] = useState(false)
  const [showBusTicketModal, setShowBusTicketModal] = useState(false)
  const [selectedZone, setSelectedZone] = useState<typeof parkingZones[0] | null>(null)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
        
        <main className="pt-16">
          {/* Header */}
          <div className="bg-muted/50 border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <h1 className="text-2xl font-bold text-foreground mb-2">Mobility & Transportation</h1>
              <p className="text-muted-foreground">Real-time traffic, parking, and public transport information</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border bg-card">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="flex gap-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors",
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

          {/* Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Traffic Tab */}
            {activeTab === "traffic" && (
              <div className="grid gap-6 lg:grid-cols-3">
                {/* Map Container */}
                <div className="lg:col-span-2">
                  <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <div className="p-4 border-b border-border">
                      <h2 className="font-semibold text-foreground">Live Traffic Map</h2>
                    </div>
                    <div className="aspect-[16/10] bg-muted flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground">Interactive map placeholder</p>
                        <p className="text-sm text-muted-foreground">Real-time traffic data visualization</p>
                      </div>
                    </div>
                    {/* Traffic Legend */}
                    <div className="p-4 border-t border-border">
                      <div className="flex flex-wrap items-center gap-4">
                        {trafficLegend.map((item) => (
                          <div key={item.label} className="flex items-center gap-2">
                            <div className={cn("w-3 h-3 rounded-full", item.color)} />
                            <span className="text-sm text-muted-foreground">{item.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Parking Panel */}
                <div className="space-y-6">
                  <div className="bg-card rounded-xl border border-border">
                    <div className="p-4 border-b border-border">
                      <h2 className="font-semibold text-foreground">Parking Zones</h2>
                    </div>
                    <div className="divide-y divide-border">
                      {parkingZones.map((zone) => (
                        <div key={zone.id} className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-medium text-foreground text-sm">{zone.name}</p>
                              <p className="text-xs text-muted-foreground">{zone.price} EUR/hour</p>
                            </div>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedZone(zone)
                                setShowParkingModal(true)
                              }}
                            >
                              Buy
                            </Button>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className={cn(
                                  "h-full rounded-full transition-all",
                                  zone.available / zone.total > 0.5 ? "bg-success" :
                                  zone.available / zone.total > 0.2 ? "bg-warning" : "bg-destructive"
                                )}
                                style={{ width: `${(zone.available / zone.total) * 100}%` }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {zone.available}/{zone.total}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Parking History */}
                  <div className="bg-card rounded-xl border border-border">
                    <div className="p-4 border-b border-border">
                      <h2 className="font-semibold text-foreground">Recent Parking</h2>
                    </div>
                    <div className="divide-y divide-border">
                      {parkingHistory.map((item) => (
                        <div key={item.id} className="p-4 flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground text-sm">{item.zone}</p>
                            <p className="text-xs text-muted-foreground">{item.duration} - {item.date}</p>
                          </div>
                          <span className="text-sm font-medium text-foreground">{item.cost} EUR</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Transport Tab */}
            {activeTab === "transport" && (
              <div className="grid gap-6 lg:grid-cols-3">
                {/* Bus Map */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <div className="p-4 border-b border-border flex items-center justify-between">
                      <h2 className="font-semibold text-foreground">Bus Stations Map</h2>
                      <Button size="sm" onClick={() => setShowBusTicketModal(true)}>
                        Buy Ticket
                      </Button>
                    </div>
                    <div className="aspect-[16/10] bg-muted flex items-center justify-center">
                      <div className="text-center">
                        <Bus className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground">Bus stations map placeholder</p>
                        <p className="text-sm text-muted-foreground">Live bus locations and routes</p>
                      </div>
                    </div>
                  </div>

                  {/* Live Bus Status */}
                  <div className="bg-card rounded-xl border border-border">
                    <div className="p-4 border-b border-border">
                      <h2 className="font-semibold text-foreground">Live Bus Status</h2>
                    </div>
                    <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
                      {liveBusStatus.map((bus) => (
                        <div key={bus.id} className="p-4 rounded-lg border border-border bg-muted/30">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-semibold text-primary">{bus.line}</span>
                            <span className="text-xs text-muted-foreground">{bus.busNumber}</span>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Next Stop</span>
                              <span className="font-medium text-foreground">{bus.nextStop}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">ETA</span>
                              <span className="font-medium text-success">{bus.eta}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Passengers</span>
                              <span className="font-medium text-foreground">{bus.passengers}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bus Routes */}
                <div className="bg-card rounded-xl border border-border">
                  <div className="p-4 border-b border-border">
                    <h2 className="font-semibold text-foreground">Bus Routes</h2>
                  </div>
                  <div className="divide-y divide-border">
                    {busRoutes.map((route) => (
                      <div key={route.id} className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-primary">{route.name}</span>
                            <span className={cn(
                              "px-1.5 py-0.5 rounded text-xs font-medium",
                              route.status === "on-time" 
                                ? "bg-success/10 text-success" 
                                : "bg-warning/10 text-warning-foreground"
                            )}>
                              {route.status === "on-time" ? "On Time" : "Delayed"}
                            </span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{route.route}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          Every {route.frequency}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Parking Ticket Modal */}
        {showParkingModal && selectedZone && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
            <div className="bg-card rounded-xl border border-border w-full max-w-md shadow-xl">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Purchase Parking Ticket</h3>
                <button onClick={() => setShowParkingModal(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4 space-y-4">
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="font-medium text-foreground">{selectedZone.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedZone.price} EUR/hour</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plate">License Plate</Label>
                  <Input id="plate" placeholder="XX-XXX-XX" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (hours)</Label>
                  <Input id="duration" type="number" defaultValue={1} min={1} max={8} />
                </div>
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total</span>
                    <span className="font-semibold text-foreground">{selectedZone.price} EUR</span>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-border flex gap-3">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowParkingModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay Now
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Bus Ticket Modal */}
        {showBusTicketModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
            <div className="bg-card rounded-xl border border-border w-full max-w-md shadow-xl">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Purchase Bus Ticket</h3>
                <button onClick={() => setShowBusTicketModal(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ticketType">Ticket Type</Label>
                  <select id="ticketType" className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground">
                    <option>Single Ride - 0.40 EUR</option>
                    <option>Day Pass - 2.00 EUR</option>
                    <option>Week Pass - 8.00 EUR</option>
                    <option>Month Pass - 25.00 EUR</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input id="quantity" type="number" defaultValue={1} min={1} max={10} />
                </div>
                
                {/* QR Ticket Preview */}
                <div className="p-6 rounded-lg bg-muted/50 text-center">
                  <QrCode className="h-24 w-24 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm text-muted-foreground">QR ticket will appear here after purchase</p>
                </div>
              </div>
              <div className="p-4 border-t border-border flex gap-3">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowBusTicketModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Purchase
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
