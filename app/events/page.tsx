"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users,
  Filter,
  Search,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const categories = ["All", "Music", "Sports", "Culture", "Community", "Education"]

const events = [
  {
    id: 1,
    title: "Jazz Festival 2026",
    category: "Music",
    date: "Feb 15, 2026",
    time: "19:00",
    location: "Prishtina Main Square",
    price: "15.00",
    attendees: 1250,
    image: null,
    featured: true,
  },
  {
    id: 2,
    title: "City Marathon",
    category: "Sports",
    date: "Feb 20, 2026",
    time: "08:00",
    location: "Germia Park",
    price: "10.00",
    attendees: 3500,
    image: null,
    featured: true,
  },
  {
    id: 3,
    title: "Tech Startup Summit",
    category: "Education",
    date: "Feb 22, 2026",
    time: "09:00",
    location: "Innovation Center",
    price: "25.00",
    attendees: 450,
    image: null,
    featured: false,
  },
  {
    id: 4,
    title: "Kosovo Film Festival",
    category: "Culture",
    date: "Mar 1, 2026",
    time: "18:00",
    location: "National Theater",
    price: "8.00",
    attendees: 800,
    image: null,
    featured: true,
  },
  {
    id: 5,
    title: "Community Clean-up Day",
    category: "Community",
    date: "Mar 5, 2026",
    time: "10:00",
    location: "Various Locations",
    price: "Free",
    attendees: 200,
    image: null,
    featured: false,
  },
  {
    id: 6,
    title: "Classical Orchestra Night",
    category: "Music",
    date: "Mar 10, 2026",
    time: "20:00",
    location: "Palace of Youth",
    price: "20.00",
    attendees: 600,
    image: null,
    featured: false,
  },
]

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredEvents = events.filter((event) => event.featured)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        {/* Header */}
        <div className="bg-muted/50 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <h1 className="text-2xl font-bold text-foreground mb-2">Events & Ticketing</h1>
            <p className="text-muted-foreground">Discover and attend events happening in Prishtina</p>
          </div>
        </div>

        {/* Featured Events */}
        <section className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="font-semibold text-foreground mb-4">Featured Events</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="group block"
                >
                  <div className="bg-muted/50 rounded-xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-sm transition-all">
                    {/* Image Placeholder */}
                    <div className="aspect-[16/9] bg-primary/5 flex items-center justify-center">
                      <Calendar className="h-12 w-12 text-primary/30" />
                    </div>
                    <div className="p-4">
                      <span className="text-xs font-medium text-primary">{event.category}</span>
                      <h3 className="font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {event.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <div className="border-b border-border bg-card sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors",
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              {filteredEvents.length} events found
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.id}`}
                className="group block"
              >
                <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-sm transition-all h-full">
                  {/* Image Placeholder */}
                  <div className="aspect-[16/9] bg-muted flex items-center justify-center">
                    <Calendar className="h-10 w-10 text-muted-foreground/50" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-primary">{event.category}</span>
                      <span className="text-sm font-semibold text-foreground">
                        {event.price === "Free" ? "Free" : `${event.price} EUR`}
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date} at {event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{event.attendees.toLocaleString()} attending</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-2">No events found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
