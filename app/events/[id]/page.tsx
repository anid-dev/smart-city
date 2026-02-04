"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users,
  ArrowLeft,
  Share2,
  Heart,
  CreditCard,
  QrCode,
  X,
  Minus,
  Plus
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Mock event data - in real app would fetch based on id
const event = {
  id: 1,
  title: "Jazz Festival 2026",
  category: "Music",
  date: "Feb 15, 2026",
  time: "19:00 - 23:00",
  location: "Prishtina Main Square",
  address: "Mother Teresa Boulevard, Prishtina Center",
  price: "15.00",
  attendees: 1250,
  capacity: 2000,
  description: `Experience the best of jazz music at the annual Prishtina Jazz Festival. This year's edition features world-renowned artists and local talents performing across multiple stages.

Join us for an unforgettable evening of smooth jazz, fusion, and contemporary sounds. Food vendors and refreshment stands will be available throughout the venue.

This is a family-friendly event with designated areas for all ages. VIP tickets include premium seating and exclusive backstage access.`,
  organizer: "Prishtina Cultural Center",
  ticketTypes: [
    { id: 1, name: "General Admission", price: 15.00, available: true },
    { id: 2, name: "VIP Access", price: 45.00, available: true },
    { id: 3, name: "Student (with ID)", price: 10.00, available: true },
  ],
}

export default function EventDetailPage() {
  const [showTicketModal, setShowTicketModal] = useState(false)
  const [showQRModal, setShowQRModal] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(event.ticketTypes[0])
  const [quantity, setQuantity] = useState(1)
  const [liked, setLiked] = useState(false)

  const handlePurchase = () => {
    setShowTicketModal(false)
    setShowQRModal(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Image */}
        <div className="relative h-64 md:h-80 bg-primary/10">
          <div className="absolute inset-0 flex items-center justify-center">
            <Calendar className="h-20 w-20 text-primary/20" />
          </div>
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-12">
          {/* Back Link */}
          <Link 
            href="/events" 
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Events
          </Link>

          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            {/* Event Header */}
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block px-2 py-1 rounded bg-primary/10 text-primary text-xs font-medium mb-3">
                    {event.category}
                  </span>
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
                    {event.title}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={() => setLiked(!liked)}>
                    <Heart className={cn("h-4 w-4", liked && "fill-destructive text-destructive")} />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Event Meta */}
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{event.date}</p>
                    <p className="text-xs text-muted-foreground">Date</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{event.time}</p>
                    <p className="text-xs text-muted-foreground">Time</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{event.location}</p>
                    <p className="text-xs text-muted-foreground">Venue</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{event.attendees.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Attending</p>
                  </div>
                </div>
              </div>

              {/* Capacity Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Capacity</span>
                  <span className="text-foreground font-medium">
                    {event.attendees} / {event.capacity}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${(event.attendees / event.capacity) * 100}%` }}
                  />
                </div>
              </div>

              {/* Description */}
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <h3 className="text-foreground font-semibold mb-3">About This Event</h3>
                {event.description.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="mb-3 leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Location Map Placeholder */}
            <div className="border-t border-border p-6 md:p-8">
              <h3 className="font-semibold text-foreground mb-4">Location</h3>
              <div className="aspect-[16/9] bg-muted rounded-lg flex items-center justify-center mb-3">
                <MapPin className="h-10 w-10 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">{event.address}</p>
            </div>

            {/* Ticket Purchase */}
            <div className="border-t border-border p-6 md:p-8 bg-muted/30">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Starting from</p>
                  <p className="text-2xl font-bold text-foreground">{event.price} EUR</p>
                </div>
                <Button size="lg" onClick={() => setShowTicketModal(true)}>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Get Tickets
                </Button>
              </div>
            </div>
          </div>

          {/* Organizer Info */}
          <div className="mt-6 bg-card rounded-xl border border-border p-6">
            <h3 className="font-semibold text-foreground mb-2">Organized by</h3>
            <p className="text-muted-foreground">{event.organizer}</p>
          </div>
        </div>
      </main>

      {/* Ticket Purchase Modal */}
      {showTicketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
          <div className="bg-card rounded-xl border border-border w-full max-w-md shadow-xl">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Select Tickets</h3>
              <button onClick={() => setShowTicketModal(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              {/* Ticket Types */}
              <div className="space-y-2">
                {event.ticketTypes.map((ticket) => (
                  <button
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className={cn(
                      "w-full p-4 rounded-lg border text-left transition-colors",
                      selectedTicket.id === ticket.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    )}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">{ticket.name}</span>
                      <span className="font-semibold text-foreground">{ticket.price.toFixed(2)} EUR</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 bg-transparent"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 bg-transparent"
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Total */}
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-xl font-bold text-foreground">
                    {(selectedTicket.price * quantity).toFixed(2)} EUR
                  </span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border flex gap-3">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowTicketModal(false)}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handlePurchase}>
                Purchase
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* QR Ticket Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50">
          <div className="bg-card rounded-xl border border-border w-full max-w-sm shadow-xl">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Your Ticket</h3>
              <button onClick={() => setShowQRModal(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 text-center">
              <div className="w-48 h-48 mx-auto bg-muted rounded-lg flex items-center justify-center mb-4">
                <QrCode className="h-32 w-32 text-foreground" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">{event.title}</h4>
              <p className="text-sm text-muted-foreground mb-4">{selectedTicket.name} x {quantity}</p>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>{event.date} at {event.time}</p>
                <p>{event.location}</p>
              </div>
            </div>
            <div className="p-4 border-t border-border">
              <Button className="w-full" onClick={() => setShowQRModal(false)}>
                Done
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
