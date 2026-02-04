"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Users,
  Car,
  Zap,
  Bus,
  Filter,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const kpiData = [
  { 
    title: "Active Citizens", 
    value: "248,592", 
    change: "+12.5%", 
    trend: "up",
    icon: Users,
  },
  { 
    title: "Daily Traffic Flow", 
    value: "156,420", 
    change: "-3.2%", 
    trend: "down",
    icon: Car,
  },
  { 
    title: "Energy Consumption", 
    value: "2.4 GWh", 
    change: "-8.1%", 
    trend: "down",
    icon: Zap,
  },
  { 
    title: "Public Transport Users", 
    value: "45,230", 
    change: "+5.7%", 
    trend: "up",
    icon: Bus,
  },
]

const districtData = [
  { district: "Center", population: "42,500", traffic: "High", energy: "1.2 GWh", transport: "12,500" },
  { district: "Dardania", population: "38,200", traffic: "Medium", energy: "0.8 GWh", transport: "8,200" },
  { district: "Sunny Hill", population: "28,400", traffic: "Low", energy: "0.5 GWh", transport: "5,400" },
  { district: "Arberia", population: "24,100", traffic: "Medium", energy: "0.4 GWh", transport: "4,100" },
  { district: "Ulpiana", population: "31,600", traffic: "Medium", energy: "0.6 GWh", transport: "6,600" },
  { district: "Industrial Zone", population: "8,200", traffic: "High", energy: "2.1 GWh", transport: "2,200" },
]

const timeFilters = ["Today", "This Week", "This Month", "This Year"]
const districtFilters = ["All Districts", "Center", "Dardania", "Sunny Hill", "Arberia", "Ulpiana"]

export default function AnalyticsPage() {
  const [timeFilter, setTimeFilter] = useState("This Month")
  const [districtFilter, setDistrictFilter] = useState("All Districts")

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
                  <h1 className="text-2xl font-bold text-foreground mb-2">City Analytics</h1>
                  <p className="text-muted-foreground">Real-time data and insights for Prishtina</p>
                </div>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="border-b border-border bg-card">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Filters:</span>
                </div>
                <div className="flex gap-2">
                  {timeFilters.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setTimeFilter(filter)}
                      className={cn(
                        "px-3 py-1.5 text-sm font-medium rounded-lg transition-colors",
                        timeFilter === filter
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      )}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
                <select
                  value={districtFilter}
                  onChange={(e) => setDistrictFilter(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-input bg-background text-sm text-foreground"
                >
                  {districtFilters.map((district) => (
                    <option key={district}>{district}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
              {kpiData.map((kpi) => (
                <div key={kpi.title} className="bg-card rounded-xl border border-border p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <kpi.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className={cn(
                      "flex items-center gap-1 text-sm font-medium",
                      kpi.trend === "up" ? "text-success" : "text-destructive"
                    )}>
                      {kpi.trend === "up" ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      {kpi.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-foreground mb-1">{kpi.value}</p>
                  <p className="text-sm text-muted-foreground">{kpi.title}</p>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid gap-6 lg:grid-cols-2 mb-8">
              {/* Traffic Chart Placeholder */}
              <div className="bg-card rounded-xl border border-border">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Traffic Flow Trends</h3>
                  <p className="text-sm text-muted-foreground">Daily vehicle count over time</p>
                </div>
                <div className="p-6">
                  <div className="aspect-[16/9] bg-muted/50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Traffic chart placeholder</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Energy Chart Placeholder */}
              <div className="bg-card rounded-xl border border-border">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Energy Consumption</h3>
                  <p className="text-sm text-muted-foreground">Daily consumption by sector</p>
                </div>
                <div className="p-6">
                  <div className="aspect-[16/9] bg-muted/50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Zap className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Energy chart placeholder</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Transport Chart */}
            <div className="bg-card rounded-xl border border-border mb-8">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">Public Transport Usage</h3>
                <p className="text-sm text-muted-foreground">Passenger count by bus line</p>
              </div>
              <div className="p-6">
                <div className="aspect-[21/9] bg-muted/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Bus className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Transport usage chart placeholder</p>
                  </div>
                </div>
              </div>
            </div>

            {/* District Comparison Table */}
            <div className="bg-card rounded-xl border border-border">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">District Comparison</h3>
                <p className="text-sm text-muted-foreground">Key metrics by district</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">District</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Population</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Traffic Level</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Energy Usage</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Transport Users</th>
                    </tr>
                  </thead>
                  <tbody>
                    {districtData.map((row) => (
                      <tr key={row.district} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="p-4 font-medium text-foreground">{row.district}</td>
                        <td className="p-4 text-muted-foreground">{row.population}</td>
                        <td className="p-4">
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-xs font-medium",
                            row.traffic === "High" ? "bg-destructive/10 text-destructive" :
                            row.traffic === "Medium" ? "bg-warning/10 text-warning-foreground" :
                            "bg-success/10 text-success"
                          )}>
                            {row.traffic}
                          </span>
                        </td>
                        <td className="p-4 text-muted-foreground">{row.energy}</td>
                        <td className="p-4 text-muted-foreground">{row.transport}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
