import React, { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "./ui/dialog"
import {
  MapPin,
  Navigation,
  Maximize2,
  Search,
  Building,
  Zap,
  AlertCircle,
  CheckCircle
} from "lucide-react"
import { Input } from "./ui/input"

export default function SiteLocationPanel({
  projectId,
  onSiteSelect,
  selectedSiteId
}) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Mock data - would be fetched based on projectId
  const siteLocations = [
    {
      id: "1",
      name: "Main Entrance",
      ipAddress: "10.203.1.4",
      coordinates: { lat: 40.7589, lng: -73.9851 },
      status: "active",
      department: "Security",
      lastSeen: "2 min ago",
      detectionCount: 156,
      alertCount: 2
    },
    {
      id: "2",
      name: "Parking Lot West",
      ipAddress: "10.203.1.5",
      coordinates: { lat: 40.758, lng: -73.9845 },
      status: "active",
      department: "Security",
      lastSeen: "1 min ago",
      detectionCount: 89,
      alertCount: 0
    },
    {
      id: "3",
      name: "Reception Area",
      ipAddress: "10.203.1.6",
      coordinates: { lat: 40.7595, lng: -73.984 },
      status: "active",
      department: "Front Desk",
      lastSeen: "30 sec ago",
      detectionCount: 234,
      alertCount: 1
    },
    {
      id: "4",
      name: "Warehouse Floor",
      ipAddress: "10.203.1.7",
      coordinates: { lat: 40.7575, lng: -73.986 },
      status: "maintenance",
      department: "Operations",
      lastSeen: "2 hours ago",
      detectionCount: 45,
      alertCount: 3
    },
    {
      id: "5",
      name: "Server Room",
      ipAddress: "10.203.1.8",
      coordinates: { lat: 40.759, lng: -73.9835 },
      status: "active",
      department: "IT",
      lastSeen: "5 min ago",
      detectionCount: 12,
      alertCount: 0
    },
    {
      id: "6",
      name: "Emergency Exit",
      ipAddress: "10.203.1.9",
      coordinates: { lat: 40.7585, lng: -73.9855 },
      status: "inactive",
      department: "Security",
      lastSeen: "1 hour ago",
      detectionCount: 8,
      alertCount: 1
    }
  ]

  const filteredSites = siteLocations.filter(site => {
    const matchesSearch =
      site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      site.department?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      selectedStatus === "all" || site.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = status => {
    switch (status) {
      case "active":
        return "bg-success text-success-foreground"
      case "inactive":
        return "bg-destructive text-destructive-foreground"
      case "maintenance":
        return "bg-warning text-warning-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusIcon = status => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-3 w-3" />
      case "inactive":
        return <AlertCircle className="h-3 w-3" />
      case "maintenance":
        return <Zap className="h-3 w-3" />
      default:
        return <Building className="h-3 w-3" />
    }
  }

  const MapView = () => (
    <div className="relative w-full h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
        {/* Grid pattern for map-like appearance */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(148 163 184) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(148 163 184) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px"
          }}
        ></div>

        {/* Site markers */}
        {filteredSites.map((site, index) => (
          <div
            key={site.id}
            className={`absolute transition-all duration-200 cursor-pointer hover:scale-110 ${
              selectedSiteId === site.id ? "scale-125 z-10" : ""
            }`}
            style={{
              left: `${20 + ((index * 15) % 60)}%`,
              top: `${25 + ((index * 12) % 50)}%`
            }}
            onClick={() => onSiteSelect?.(site.id)}
          >
            <div
              className={`relative ${
                selectedSiteId === site.id ? "animate-pulse" : ""
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                  site.status === "active"
                    ? "bg-success"
                    : site.status === "maintenance"
                    ? "bg-warning"
                    : "bg-destructive"
                }`}
              >
                <MapPin className="h-3 w-3 text-white" />
              </div>
              {/* Site label */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <div className="glass-effect px-2 py-1 rounded-md text-xs font-medium">
                  {site.name}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="absolute bottom-2 left-2 glass-effect p-2 rounded-lg">
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span>Active</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-warning rounded-full"></div>
            <span>Maintenance</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-destructive rounded-full"></div>
            <span>Offline</span>
          </div>
        </div>
      </div>
    </div>
  )

  const stats = {
    total: siteLocations.length,
    active: siteLocations.filter(s => s.status === "active").length,
    maintenance: siteLocations.filter(s => s.status === "maintenance").length,
    inactive: siteLocations.filter(s => s.status === "inactive").length
  }

  
}
