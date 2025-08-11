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
import { Input } from "./ui/input"
import { Progress } from "./ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./ui/select"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from "./ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Shield,
  AlertTriangle,
  Eye,
  Activity,
  Clock,
  Target,
  BarChart3,
  Download,
  Search,
  MapPin,
  Check,
  ChevronDown,
  Server
} from "lucide-react"

const AnalyticsDashboard = () => {
  const [dateRange, setDateRange] = useState("7days")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [selectedState, setSelectedState] = useState("")
  const [selectedCity, setSelectedCity] = useState("")
  const [selectedSite, setSelectedSite] = useState("")
  const [openStateSelect, setOpenStateSelect] = useState(false)
  const [openCitySelect, setOpenCitySelect] = useState(false)
  const [openSiteSelect, setOpenSiteSelect] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Location data with NVR information
  const locationData = {
    Maharashtra: {
      Mumbai: [
        {
          name: "HDFC Bank Bandra West",
          nvr: { usage: 75, total: 50, used: 37.5, status: "healthy" }
        },
        {
          name: "ICICI Bank Andheri East",
          nvr: { usage: 82, total: 40, used: 32.8, status: "warning" }
        },
        {
          name: "SBI Fort Branch",
          nvr: { usage: 65, total: 60, used: 39, status: "healthy" }
        },
        {
          name: "Axis Bank Mumbra",
          nvr: { usage: 90, total: 35, used: 31.5, status: "critical" }
        }
      ],
      Pune: [
        {
          name: "Bank of Baroda Shivajinagar",
          nvr: { usage: 70, total: 45, used: 31.5, status: "healthy" }
        },
        {
          name: "HDFC Bank Deccan",
          nvr: { usage: 85, total: 50, used: 42.5, status: "warning" }
        }
      ]
    },
    Karnataka: {
      Bengaluru: [
        {
          name: "HDFC Bank Brigade Road",
          nvr: { usage: 65, total: 50, used: 32.5, status: "healthy" }
        },
        {
          name: "ICICI Bank South End Circle",
          nvr: { usage: 84, total: 30, used: 25.2, status: "warning" }
        },
        {
          name: "SBI Koramangala Branch",
          nvr: { usage: 94, total: 40, used: 37.6, status: "critical" }
        }
      ],
      Mysuru: [
        {
          name: "Canara Bank KR Circle",
          nvr: { usage: 62, total: 25, used: 15.5, status: "healthy" }
        }
      ]
    },
    "Tamil Nadu": {
      Chennai: [
        {
          name: "HDFC Bank T Nagar",
          nvr: { usage: 78, total: 45, used: 35.1, status: "warning" }
        },
        {
          name: "ICICI Bank Anna Nagar",
          nvr: { usage: 55, total: 40, used: 22, status: "healthy" }
        }
      ]
    }
  }

  // Get filtered locations based on search
  const getFilteredLocations = () => {
    if (!searchTerm) return []

    const filtered = []
    Object.entries(locationData).forEach(([state, cities]) => {
      Object.entries(cities).forEach(([city, sites]) => {
        sites.forEach(site => {
          if (
            site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            state.toLowerCase().includes(searchTerm.toLowerCase())
          ) {
            filtered.push({
              ...site,
              state,
              city,
              fullPath: `${state} > ${city} > ${site.name}`
            })
          }
        })
      })
    })
    return filtered
  }

  // Get selected site's NVR data
  const getSelectedNVRData = () => {
    if (!selectedState || !selectedCity || !selectedSite) return null

    const cities = locationData[selectedState]
    if (!cities) return null

    const sites = cities[selectedCity]
    if (!sites) return null

    return sites.find(site => site.name === selectedSite)
  }

  const handleStateChange = state => {
    setSelectedState(state)
    setSelectedCity("")
    setSelectedSite("")
    setOpenStateSelect(false)
  }

  const handleCityChange = city => {
    setSelectedCity(city)
    setSelectedSite("")
    setOpenCitySelect(false)
  }

  const handleSiteChange = site => {
    setSelectedSite(site)
    setOpenSiteSelect(false)
  }

  const handleSearchSelect = location => {
    setSelectedState(location.state)
    setSelectedCity(location.city)
    setSelectedSite(location.name)
    setSearchTerm("")
  }

  const selectedNVRData = getSelectedNVRData()

  // Analytics data
  const detectionData = [
    { name: "Mon", persons: 245, vehicles: 89, intrusions: 5 },
    { name: "Tue", persons: 320, vehicles: 112, intrusions: 3 },
    { name: "Wed", persons: 280, vehicles: 95, intrusions: 8 },
    { name: "Thu", persons: 390, vehicles: 134, intrusions: 2 },
    { name: "Fri", persons: 456, vehicles: 156, intrusions: 6 },
    { name: "Sat", persons: 234, vehicles: 78, intrusions: 1 },
    { name: "Sun", persons: 198, vehicles: 65, intrusions: 4 }
  ]

  const alertsData = [
    { name: "Critical", value: 12, color: "#e74c3c" },
    { name: "High", value: 28, color: "#f39c12" },
    { name: "Medium", value: 45, color: "#1ABC9C" },
    { name: "Low", value: 67, color: "#3498DB" }
  ]

  const performanceData = [
    { time: "00:00", accuracy: 94, responseTime: 120 },
    { time: "04:00", accuracy: 96, responseTime: 110 },
    { time: "08:00", accuracy: 98, responseTime: 95 },
    { time: "12:00", accuracy: 97, responseTime: 105 },
    { time: "16:00", accuracy: 95, responseTime: 115 },
    { time: "20:00", accuracy: 93, responseTime: 125 }
  ]

  const cameraStatusData = [
    { status: "Active", count: 156, color: "#27ae60" },
    { status: "Maintenance", count: 8, color: "#f39c12" },
    { status: "Offline", count: 3, color: "#e74c3c" }
  ]

  const getStatusColor = status => {
    switch (status) {
      case "healthy":
        return "text-success"
      case "warning":
        return "text-warning"
      case "critical":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getStatusBadgeColor = status => {
    switch (status) {
      case "healthy":
        return "bg-success/10 text-success border-success/20"
      case "warning":
        return "bg-warning/10 text-warning border-warning/20"
      case "critical":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Analytics Dashboard
          </h2>
          <p className="text-muted-foreground">
            Comprehensive insights and performance metrics for your surveillance
            system
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="hover-lift">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24hours">Last 24 Hours</SelectItem>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Location & NVR Selection Panel - NEW */}
      <Card className="border-l-4 border-l-accent hover-lift shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-accent" />
            <span>Location & NVR Selection</span>
          </CardTitle>
          <CardDescription>
            Select a location to view site-specific analytics and NVR storage
            data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Location Selection */}
            <div className="space-y-4">
              <h4 className="font-semibold text-primary">Location Selection</h4>

              {/* Search Box */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search locations (e.g., 'mum' for Mumbai matches)"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10 focus:ring-secondary focus:border-secondary"
                />
                {searchTerm && getFilteredLocations().length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-card border rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
                    {getFilteredLocations().map((location, index) => (
                      <button
                        key={index}
                        className="w-full text-left px-4 py-2 hover:bg-muted/50 border-b last:border-b-0 transition-colors"
                        onClick={() => handleSearchSelect(location)}
                      >
                        <div className="text-sm font-medium">
                          {location.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {location.state} → {location.city}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Dropdown Selection */}
              <div className="grid grid-cols-3 gap-2">
                {/* State Selector */}
                <Popover
                  open={openStateSelect}
                  onOpenChange={setOpenStateSelect}
                >
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={openStateSelect}
                      className="justify-between hover:bg-secondary/10 hover:border-secondary transition-all hover-lift text-xs"
                    >
                      <span
                        className={
                          selectedState
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }
                      >
                        {selectedState || "State"}
                      </span>
                      <ChevronDown className="ml-2 h-3 w-3 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-32 p-0">
                    <Command>
                      <CommandInput placeholder="Search state..." />
                      <CommandList>
                        <CommandEmpty>No state found.</CommandEmpty>
                        <CommandGroup>
                          {Object.keys(locationData).map(state => (
                            <CommandItem
                              key={state}
                              value={state}
                              onSelect={() => handleStateChange(state)}
                              className="hover:bg-secondary/10"
                            >
                              <Check
                                className={`mr-2 h-4 w-4 text-secondary ${
                                  selectedState === state
                                    ? "opacity-100"
                                    : "opacity-0"
                                }`}
                              />
                              {state}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>

                {/* City Selector */}
                {selectedState && (
                  <Popover
                    open={openCitySelect}
                    onOpenChange={setOpenCitySelect}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={openCitySelect}
                        className="justify-between hover:bg-secondary/10 hover:border-secondary transition-all hover-lift text-xs"
                      >
                        <span
                          className={
                            selectedCity
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {selectedCity || "City"}
                        </span>
                        <ChevronDown className="ml-2 h-3 w-3 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-32 p-0">
                      <Command>
                        <CommandInput placeholder="Search city..." />
                        <CommandList>
                          <CommandEmpty>No city found.</CommandEmpty>
                          <CommandGroup>
                            {Object.keys(locationData[selectedState] || {}).map(
                              city => (
                                <CommandItem
                                  key={city}
                                  value={city}
                                  onSelect={() => handleCityChange(city)}
                                  className="hover:bg-secondary/10"
                                >
                                  <Check
                                    className={`mr-2 h-4 w-4 text-secondary ${
                                      selectedCity === city
                                        ? "opacity-100"
                                        : "opacity-0"
                                    }`}
                                  />
                                  {city}
                                </CommandItem>
                              )
                            )}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                )}

                {/* Site Selector */}
                {selectedCity && (
                  <Popover
                    open={openSiteSelect}
                    onOpenChange={setOpenSiteSelect}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={openSiteSelect}
                        className="justify-between hover:bg-secondary/10 hover:border-secondary transition-all hover-lift text-xs"
                      >
                        <span
                          className={
                            selectedSite
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {selectedSite
                            ? selectedSite
                                .split(" ")
                                .slice(-2)
                                .join(" ")
                            : "Site"}
                        </span>
                        <ChevronDown className="ml-2 h-3 w-3 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64 p-0">
                      <Command>
                        <CommandInput placeholder="Search site..." />
                        <CommandList>
                          <CommandEmpty>No site found.</CommandEmpty>
                          <CommandGroup>
                            {(
                              locationData[selectedState]?.[selectedCity] || []
                            ).map(site => (
                              <CommandItem
                                key={site.name}
                                value={site.name}
                                onSelect={() => handleSiteChange(site.name)}
                                className="hover:bg-secondary/10"
                              >
                                <Check
                                  className={`mr-2 h-4 w-4 text-secondary ${
                                    selectedSite === site.name
                                      ? "opacity-100"
                                      : "opacity-0"
                                  }`}
                                />
                                {site.name}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                )}
              </div>
            </div>

            {/* NVR Storage Display */}
            {selectedNVRData && (
              <div className="space-y-4">
                <h4 className="font-semibold text-primary">
                  NVR Storage Status
                </h4>
                <div className="p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Server className="h-4 w-4 text-accent" />
                      <span className="font-medium">{selectedSite}</span>
                    </div>
                    <Badge
                      className={getStatusBadgeColor(
                        selectedNVRData.nvr.status
                      )}
                    >
                      {selectedNVRData.nvr.status}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Storage Usage</span>
                        <span
                          className={`font-medium ${getStatusColor(
                            selectedNVRData.nvr.status
                          )}`}
                        >
                          {selectedNVRData.nvr.usage}%
                        </span>
                      </div>
                      <Progress
                        value={selectedNVRData.nvr.usage}
                        className="h-2"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="text-xs">
                        <div className="font-semibold text-primary">
                          {selectedNVRData.nvr.total}TB
                        </div>
                        <div className="text-muted-foreground">Total</div>
                      </div>
                      <div className="text-xs">
                        <div className="font-semibold text-secondary">
                          {selectedNVRData.nvr.used}TB
                        </div>
                        <div className="text-muted-foreground">Used</div>
                      </div>
                      <div className="text-xs">
                        <div
                          className={`font-semibold ${getStatusColor(
                            selectedNVRData.nvr.status
                          )}`}
                        >
                          {(
                            selectedNVRData.nvr.total - selectedNVRData.nvr.used
                          ).toFixed(1)}
                          TB
                        </div>
                        <div className="text-muted-foreground">Free</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Detections
                </p>
                <p className="text-3xl font-bold text-primary">2,847</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-success mr-1" />
                  <span className="text-sm text-success">+12.5%</span>
                </div>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Eye className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Cameras</p>
                <p className="text-3xl font-bold text-secondary">156</p>
                <div className="flex items-center mt-1">
                  <Activity className="h-4 w-4 text-success mr-1" />
                  <span className="text-sm text-success">98.2% uptime</span>
                </div>
              </div>
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Users className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Accuracy</p>
                <p className="text-3xl font-bold text-accent">96.8%</p>
                <div className="flex items-center mt-1">
                  <Target className="h-4 w-4 text-success mr-1" />
                  <span className="text-sm text-success">+2.1%</span>
                </div>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <Target className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-warning hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Response Time</p>
                <p className="text-3xl font-bold text-warning">108ms</p>
                <div className="flex items-center mt-1">
                  <TrendingDown className="h-4 w-4 text-success mr-1" />
                  <span className="text-sm text-success">-8.3%</span>
                </div>
              </div>
              <div className="p-3 bg-warning/10 rounded-lg">
                <Clock className="h-6 w-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detection Trends */}
        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              <span>Detection Trends</span>
            </CardTitle>
            <CardDescription>
              Weekly detection activity across all sites
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={detectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ecf0f1" />
                <XAxis dataKey="name" stroke="#7f8c8d" />
                <YAxis stroke="#7f8c8d" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #bdc3c7",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}
                />
                <Bar
                  dataKey="persons"
                  fill="#2C3E50"
                  name="Persons"
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  dataKey="vehicles"
                  fill="#3498DB"
                  name="Vehicles"
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  dataKey="intrusions"
                  fill="#1ABC9C"
                  name="Intrusions"
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Alert Distribution */}
        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>Alert Distribution</span>
            </CardTitle>
            <CardDescription>
              Breakdown of alerts by severity level
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={alertsData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={60}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {alertsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #bdc3c7",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {alertsData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-accent" />
              <span>Performance Metrics</span>
            </CardTitle>
            <CardDescription>
              AI accuracy and response time over 24 hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ecf0f1" />
                <XAxis dataKey="time" stroke="#7f8c8d" />
                <YAxis stroke="#7f8c8d" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #bdc3c7",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#1ABC9C"
                  strokeWidth={3}
                  dot={{ fill: "#1ABC9C", strokeWidth: 2, r: 4 }}
                  name="Accuracy (%)"
                />
                <Line
                  type="monotone"
                  dataKey="responseTime"
                  stroke="#3498DB"
                  strokeWidth={3}
                  dot={{ fill: "#3498DB", strokeWidth: 2, r: 4 }}
                  name="Response Time (ms)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Camera Status */}
        <Card className="hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-secondary" />
              <span>Camera Status Overview</span>
            </CardTitle>
            <CardDescription>
              Current operational status of all cameras
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cameraStatusData.map((status, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: status.color }}
                    />
                    <span className="font-medium">{status.status}</span>
                  </div>
                  <div className="text-right">
                    <div
                      className="text-2xl font-bold"
                      style={{ color: status.color }}
                    >
                      {status.count}
                    </div>
                    <div className="text-xs text-muted-foreground">cameras</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-gradient-to-r from-success/10 to-accent/10 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">94.6%</div>
                <div className="text-sm text-muted-foreground">
                  Overall System Health
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Tables */}
      <Tabs defaultValue="detections" className="space-y-4">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="detections">Recent Detections</TabsTrigger>
          <TabsTrigger value="alerts">Alert History</TabsTrigger>
          <TabsTrigger value="performance">Site Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="detections">
          <Card className="hover-lift">
            <CardHeader>
              <CardTitle>Recent Detections</CardTitle>
              <CardDescription>
                Latest AI detection events across all monitored sites
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    time: "14:32",
                    type: "Person",
                    location: "Main Entrance",
                    confidence: 98.5,
                    status: "verified"
                  },
                  {
                    time: "14:28",
                    type: "Vehicle",
                    location: "Parking Zone A",
                    confidence: 94.2,
                    status: "verified"
                  },
                  {
                    time: "14:25",
                    type: "Intrusion",
                    location: "Restricted Area",
                    confidence: 97.8,
                    status: "alert"
                  },
                  {
                    time: "14:21",
                    type: "Person",
                    location: "Lobby",
                    confidence: 89.3,
                    status: "verified"
                  },
                  {
                    time: "14:18",
                    type: "Vehicle",
                    location: "Loading Dock",
                    confidence: 96.1,
                    status: "verified"
                  }
                ].map((detection, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-sm font-mono text-muted-foreground">
                        {detection.time}
                      </div>
                      <Badge
                        className={
                          detection.type === "Person"
                            ? "bg-primary/10 text-primary"
                            : detection.type === "Vehicle"
                            ? "bg-secondary/10 text-secondary"
                            : "bg-accent/10 text-accent"
                        }
                      >
                        {detection.type}
                      </Badge>
                      <span className="text-sm">{detection.location}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-muted-foreground">
                        {detection.confidence}%
                      </span>
                      <Badge
                        className={
                          detection.status === "alert"
                            ? "bg-warning/10 text-warning"
                            : "bg-success/10 text-success"
                        }
                      >
                        {detection.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts">
          <Card className="hover-lift">
            <CardHeader>
              <CardTitle>Alert History</CardTitle>
              <CardDescription>
                Recent security alerts and system notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    time: "14:25",
                    severity: "high",
                    message: "Unauthorized access detected in restricted area",
                    location: "Zone 3-B",
                    status: "investigating"
                  },
                  {
                    time: "13:45",
                    severity: "medium",
                    message: "Camera offline - maintenance required",
                    location: "Parking Lot",
                    status: "resolved"
                  },
                  {
                    time: "12:30",
                    severity: "low",
                    message: "Motion detected after hours",
                    location: "Office Floor 2",
                    status: "verified"
                  },
                  {
                    time: "11:15",
                    severity: "critical",
                    message: "Multiple intrusion attempts detected",
                    location: "Perimeter Fence",
                    status: "escalated"
                  }
                ].map((alert, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-4 border rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm font-mono text-muted-foreground">
                          {alert.time}
                        </span>
                        <Badge
                          className={
                            alert.severity === "critical"
                              ? "bg-destructive/10 text-destructive"
                              : alert.severity === "high"
                              ? "bg-warning/10 text-warning"
                              : alert.severity === "medium"
                              ? "bg-secondary/10 text-secondary"
                              : "bg-muted/10 text-muted-foreground"
                          }
                        >
                          {alert.severity}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {alert.location}
                        </span>
                      </div>
                      <p className="text-sm">{alert.message}</p>
                    </div>
                    <Badge
                      className={
                        alert.status === "escalated"
                          ? "bg-destructive/10 text-destructive"
                          : alert.status === "investigating"
                          ? "bg-warning/10 text-warning"
                          : alert.status === "resolved"
                          ? "bg-success/10 text-success"
                          : "bg-accent/10 text-accent"
                      }
                    >
                      {alert.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card className="hover-lift">
            <CardHeader>
              <CardTitle>Site Performance Summary</CardTitle>
              <CardDescription>
                Performance metrics for individual surveillance sites
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    site: "Main Building",
                    cameras: 24,
                    uptime: 99.2,
                    detections: 456,
                    accuracy: 97.8,
                    alerts: 3
                  },
                  {
                    site: "Parking Areas",
                    cameras: 18,
                    uptime: 98.5,
                    detections: 234,
                    accuracy: 95.6,
                    alerts: 1
                  },
                  {
                    site: "Perimeter",
                    cameras: 12,
                    uptime: 97.8,
                    detections: 89,
                    accuracy: 98.9,
                    alerts: 5
                  },
                  {
                    site: "Loading Docks",
                    cameras: 8,
                    uptime: 99.7,
                    detections: 67,
                    accuracy: 94.3,
                    alerts: 0
                  }
                ].map((site, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-6 gap-4 p-4 border rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div>
                      <div className="font-medium">{site.site}</div>
                      <div className="text-xs text-muted-foreground">
                        {site.cameras} cameras
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-success">
                        {site.uptime}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Uptime
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-primary">
                        {site.detections}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Detections
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-accent">
                        {site.accuracy}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Accuracy
                      </div>
                    </div>
                    <div className="text-center">
                      <div
                        className={`text-lg font-semibold ${
                          site.alerts > 3
                            ? "text-destructive"
                            : site.alerts > 0
                            ? "text-warning"
                            : "text-success"
                        }`}
                      >
                        {site.alerts}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Alerts
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Progress value={site.uptime} className="flex-1" />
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

export default AnalyticsDashboard
