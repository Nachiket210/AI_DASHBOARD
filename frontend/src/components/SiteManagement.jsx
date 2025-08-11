import React, { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "./ui/dialog"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import {
  Plus,
  Edit,
  Trash2,
  Building,
  MapPin,
  Eye,
  WifiOff,
  Activity,
  CheckCircle,
  Clock,
  Network,
  Monitor,
  Shield,
  Zap
} from "lucide-react"

const SiteManagement = () => {
  const [sites, setSites] = useState([
    {
      id: "1",
      name: "Main Entrance",
      location: "Front Gate",
      ipAddress: "10.203.1.4",
      status: "online",
      cameras: 3,
      lastSeen: "2 min ago",
      department: "Security",
      detectionCount: 156,
      alertCount: 2,
      type: "entrance"
    },
    {
      id: "2",
      name: "Parking Lot West",
      location: "West Side",
      ipAddress: "10.203.1.5",
      status: "online",
      cameras: 2,
      lastSeen: "1 min ago",
      department: "Security",
      detectionCount: 89,
      alertCount: 0,
      type: "parking"
    },
    {
      id: "3",
      name: "Reception Area",
      location: "Main Building",
      ipAddress: "10.203.1.6",
      status: "online",
      cameras: 2,
      lastSeen: "30 sec ago",
      department: "Front Desk",
      detectionCount: 234,
      alertCount: 1,
      type: "office"
    },
    {
      id: "4",
      name: "Warehouse Floor",
      location: "Storage Area",
      ipAddress: "10.203.1.7",
      status: "maintenance",
      cameras: 4,
      lastSeen: "2 hours ago",
      department: "Operations",
      detectionCount: 45,
      alertCount: 3,
      type: "warehouse"
    },
    {
      id: "5",
      name: "Server Room",
      location: "IT Department",
      ipAddress: "10.203.1.8",
      status: "online",
      cameras: 1,
      lastSeen: "5 min ago",
      department: "IT",
      detectionCount: 12,
      alertCount: 0,
      type: "server"
    },
    {
      id: "6",
      name: "Emergency Exit",
      location: "Back Door",
      ipAddress: "10.203.1.9",
      status: "offline",
      cameras: 1,
      lastSeen: "1 hour ago",
      department: "Security",
      detectionCount: 8,
      alertCount: 1,
      type: "entrance"
    }
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSite, setEditingSite] = useState(null)
  const [selectedSite, setSelectedSite] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    ipAddress: "",
    department: "",
    type: "entrance"
  })

  const siteTypes = [
    { value: "entrance", label: "Entrance/Exit", icon: Building },
    { value: "parking", label: "Parking Area", icon: MapPin },
    { value: "office", label: "Office Space", icon: Building },
    { value: "warehouse", label: "Warehouse", icon: Building },
    { value: "server", label: "Server Room", icon: Monitor },
    { value: "other", label: "Other", icon: Building }
  ]

  const getStatusColor = status => {
    switch (status) {
      case "online":
        return "bg-success/10 text-success border-success/20"
      case "offline":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "maintenance":
        return "bg-warning/10 text-warning border-warning/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  const getStatusIcon = status => {
    switch (status) {
      case "online":
        return <CheckCircle className="h-3 w-3" />
      case "offline":
        return <WifiOff className="h-3 w-3" />
      case "maintenance":
        return <Zap className="h-3 w-3" />
      default:
        return <Building className="h-3 w-3" />
    }
  }

  const getTypeIcon = type => {
    const typeConfig = siteTypes.find(t => t.value === type)
    const IconComponent = typeConfig?.icon || Building
    return <IconComponent className="h-4 w-4" />
  }

  const handleAddSite = () => {
    const newSite = {
      id: Date.now().toString(),
      ...formData,
      status: "online",
      cameras: 1,
      lastSeen: "Just now",
      detectionCount: 0,
      alertCount: 0
    }
    setSites([...sites, newSite])
    resetForm()
    setIsAddDialogOpen(false)
  }

  const handleEditSite = site => {
    setEditingSite(site)
    setFormData({
      name: site.name,
      location: site.location,
      ipAddress: site.ipAddress,
      department: site.department,
      type: site.type
    })
  }

  const handleUpdateSite = () => {
    if (editingSite) {
      const updatedSites = sites.map(site =>
        site.id === editingSite.id
          ? { ...site, ...formData, lastSeen: "Just now" }
          : site
      )
      setSites(updatedSites)
      setEditingSite(null)
      resetForm()
    }
  }

  const handleDeleteSite = siteId => {
    setSites(sites.filter(site => site.id !== siteId))
  }

  const resetForm = () => {
    setFormData({
      name: "",
      location: "",
      ipAddress: "",
      department: "",
      type: "entrance"
    })
  }

  const totalSites = sites.length
  const onlineSites = sites.filter(s => s.status === "online").length
  const offlineSites = sites.filter(s => s.status === "offline").length
  const maintenanceSites = sites.filter(s => s.status === "maintenance").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Site Management
          </h2>
          <p className="text-muted-foreground">
            Configure and monitor all surveillance sites
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add New Site
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Surveillance Site</DialogTitle>
              <DialogDescription>
                Configure a new surveillance site for monitoring.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Site Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Main Entrance"
                    value={formData.name}
                    onChange={e =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Site Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={value =>
                      setFormData({ ...formData, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {siteTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center space-x-2">
                            <type.icon className="h-4 w-4" />
                            <span>{type.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Front Gate"
                    value={formData.location}
                    onChange={e =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ipAddress">IP Address *</Label>
                  <Input
                    id="ipAddress"
                    placeholder="e.g., 10.203.1.10"
                    value={formData.ipAddress}
                    onChange={e =>
                      setFormData({ ...formData, ipAddress: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department *</Label>
                <Input
                  id="department"
                  placeholder="e.g., Security"
                  value={formData.department}
                  onChange={e =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  required
                />
              </div>

              <Button onClick={handleAddSite} className="w-full">
                Add Site
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Site Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sites</p>
                <p className="text-2xl font-bold text-primary">{totalSites}</p>
              </div>
              <Building className="h-8 w-8 text-primary/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Online</p>
                <p className="text-2xl font-bold text-success">{onlineSites}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-warning">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Maintenance</p>
                <p className="text-2xl font-bold text-warning">
                  {maintenanceSites}
                </p>
              </div>
              <Zap className="h-8 w-8 text-warning/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-destructive">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offline</p>
                <p className="text-2xl font-bold text-destructive">
                  {offlineSites}
                </p>
              </div>
              <WifiOff className="h-8 w-8 text-destructive/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sites" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sites">All Sites</TabsTrigger>
          <TabsTrigger value="network">Network Config</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
        </TabsList>

        <TabsContent value="sites" className="space-y-4">
          {/* Sites Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {sites.map(site => (
              <Card key={site.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {getTypeIcon(site.type)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{site.name}</CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge
                            className={getStatusColor(site.status)}
                            variant="secondary"
                          >
                            {getStatusIcon(site.status)}
                            <span className="ml-1 capitalize">
                              {site.status}
                            </span>
                          </Badge>
                          {site.alertCount > 0 && (
                            <Badge variant="destructive" className="text-xs">
                              {site.alertCount} alerts
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedSite(site)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Dialog
                        open={editingSite?.id === site.id}
                        onOpenChange={open => {
                          if (!open) {
                            setEditingSite(null)
                            resetForm()
                          }
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditSite(site)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Edit Site</DialogTitle>
                            <DialogDescription>
                              Update site configuration and settings.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>Site Name</Label>
                                <Input
                                  value={formData.name}
                                  onChange={e =>
                                    setFormData({
                                      ...formData,
                                      name: e.target.value
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Site Type</Label>
                                <Select
                                  value={formData.type}
                                  onValueChange={value =>
                                    setFormData({ ...formData, type: value })
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {siteTypes.map(type => (
                                      <SelectItem
                                        key={type.value}
                                        value={type.value}
                                      >
                                        <div className="flex items-center space-x-2">
                                          <type.icon className="h-4 w-4" />
                                          <span>{type.label}</span>
                                        </div>
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>Location</Label>
                                <Input
                                  value={formData.location}
                                  onChange={e =>
                                    setFormData({
                                      ...formData,
                                      location: e.target.value
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>IP Address</Label>
                                <Input
                                  value={formData.ipAddress}
                                  onChange={e =>
                                    setFormData({
                                      ...formData,
                                      ipAddress: e.target.value
                                    })
                                  }
                                />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label>Department</Label>
                              <Input
                                value={formData.department}
                                onChange={e =>
                                  setFormData({
                                    ...formData,
                                    department: e.target.value
                                  })
                                }
                              />
                            </div>

                            <Button
                              onClick={handleUpdateSite}
                              className="w-full"
                            >
                              Update Site
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteSite(site.id)}
                        className="hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{site.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Network className="h-4 w-4 text-muted-foreground" />
                        <span>{site.ipAddress}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <span>{site.department}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{site.lastSeen}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 py-2 border-t">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-primary">
                          {site.cameras}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Cameras
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-secondary">
                          {site.detectionCount}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Detections
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-accent">
                          {site.alertCount}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Alerts
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="network" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Network Configuration</CardTitle>
              <CardDescription>
                Configure network settings for all surveillance sites
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Network Subnet</Label>
                    <Input value="10.203.1.0/24" />
                  </div>
                  <div className="space-y-2">
                    <Label>Gateway</Label>
                    <Input value="10.203.1.1" />
                  </div>
                  <div className="space-y-2">
                    <Label>DNS Primary</Label>
                    <Input value="8.8.8.8" />
                  </div>
                  <div className="space-y-2">
                    <Label>DNS Secondary</Label>
                    <Input value="8.8.4.4" />
                  </div>
                </div>
                <Button>Update Network Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Site Monitoring</CardTitle>
              <CardDescription>
                Real-time monitoring and health checks for all sites
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sites.map(site => (
                  <div
                    key={site.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          site.status === "online"
                            ? "bg-success animate-pulse"
                            : site.status === "maintenance"
                            ? "bg-warning"
                            : "bg-destructive"
                        }`}
                      ></div>
                      <div>
                        <h4 className="font-medium">{site.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {site.ipAddress}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm font-medium">
                          {site.status === "online"
                            ? "Online"
                            : site.status === "maintenance"
                            ? "Maintenance"
                            : "Offline"}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {site.lastSeen}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Activity className="h-4 w-4 mr-2" />
                        Monitor
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default SiteManagement
