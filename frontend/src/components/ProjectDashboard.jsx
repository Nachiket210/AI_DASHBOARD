import React, { useState, useEffect } from "react"
import { Button } from "./ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "./ui/card"
import { Badge } from "./ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import {
  MapPin,
  Building,
  Factory,
  Store,
  Warehouse,
  Users,
  Camera,
  TrendingUp,
  Settings,
  LogOut,
  Sun,
  Moon,
  FolderOpen,
  Activity,
  BarChart3,
  Shield
} from "lucide-react"
import ProjectManagement from "./ProjectManagement"

export default function ProjectDashboard({ user, onProjectSelect, onLogout }) {
  const [activeTab, setActiveTab] = useState("overview")
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("darkMode") === "true" ||
        document.documentElement.classList.contains("dark")
      )
    }
    return false
  })

  const [projects, setProjects] = useState([
    {
      id: "corp-hq",
      name: "Corporate Headquarters",
      description:
        "Main office building surveillance system with comprehensive coverage",
      location: "New York, NY",
      department: "Security",
      status: "active",
      sites: 24,
      cameras: 156,
      lastUpdated: "2 minutes ago",
      createdDate: "2024-01-15",
      manager: "Sarah Johnson",
      budget: 250000,
      type: "corporate"
    },
    {
      id: "mfg-plant-a",
      name: "Manufacturing Plant A",
      description:
        "Production facility monitoring with AI-powered safety detection",
      location: "Detroit, MI",
      department: "Operations",
      status: "active",
      sites: 18,
      cameras: 89,
      lastUpdated: "5 minutes ago",
      createdDate: "2024-02-10",
      manager: "Mike Rodriguez",
      budget: 180000,
      type: "manufacturing"
    },
    {
      id: "retail-network",
      name: "Retail Store Network",
      description:
        "Multi-location retail surveillance with loss prevention focus",
      location: "Various",
      department: "Loss Prevention",
      status: "active",
      sites: 42,
      cameras: 234,
      lastUpdated: "1 minute ago",
      createdDate: "2024-01-20",
      manager: "Emily Chen",
      budget: 320000,
      type: "retail"
    },
    {
      id: "distribution",
      name: "Distribution Center",
      description: "Warehouse and logistics monitoring system",
      location: "Chicago, IL",
      department: "Logistics",
      status: "maintenance",
      sites: 12,
      cameras: 67,
      lastUpdated: "15 minutes ago",
      createdDate: "2024-03-05",
      manager: "David Kim",
      budget: 150000,
      type: "warehouse"
    }
  ])

  useEffect(() => {
    // Apply saved dark mode preference on component mount
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)

    if (newDarkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("darkMode", "true")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("darkMode", "false")
    }
  }

  const getStatusColor = status => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/20"
      case "maintenance":
        return "bg-warning/10 text-warning border-warning/20"
      case "inactive":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  const getProjectIcon = type => {
    switch (type) {
      case "corporate":
        return <Building className="h-6 w-6" />
      case "manufacturing":
        return <Factory className="h-6 w-6" />
      case "retail":
        return <Store className="h-6 w-6" />
      case "warehouse":
        return <Warehouse className="h-6 w-6" />
      default:
        return <Building className="h-6 w-6" />
    }
  }

  const totalStats = {
    projects: projects.length,
    totalSites: projects.reduce((sum, p) => sum + p.sites, 0),
    totalCameras: projects.reduce((sum, p) => sum + p.cameras, 0),
    activeProjects: projects.filter(p => p.status === "active").length,
    totalBudget: projects.reduce((sum, p) => sum + (p.budget || 0), 0)
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      {/* Header */}
      <header className="border-b bg-card transition-colors duration-200">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <div className="gradient-primary p-2 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                CMS Surveillance Dashboard System
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage all your surveillance projects
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
              {isDarkMode ? (
                <Sun className="h-4 w-4 text-yellow-500" />
              ) : (
                <Moon className="h-4 w-4 text-blue-500" />
              )}
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-semibold">
                  {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                </span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{user.name || "User"}</div>
                <div className="text-xs text-muted-foreground">
                  {user.email}
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger
              value="overview"
              className="flex items-center space-x-2"
            >
              <BarChart3 className="h-4 w-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger
              value="projects"
              className="flex items-center space-x-2"
            >
              <FolderOpen className="h-4 w-4" />
              <span>Browse Projects</span>
            </TabsTrigger>
            <TabsTrigger
              value="management"
              className="flex items-center space-x-2"
            >
              <Settings className="h-4 w-4" />
              <span>Manage Projects</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Welcome Section */}
            <Card className="gradient-primary text-white overflow-hidden relative">
              <div className="absolute inset-0 bg-black/10"></div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      Welcome back, {user.name || "User"}!
                    </h2>
                    <p className="text-blue-100 mb-4">
                      You have {totalStats.activeProjects} active surveillance
                      projects with {totalStats.totalSites} sites being
                      monitored.
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-blue-100">
                          All Systems Online
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-400" />
                        <span className="text-sm text-blue-100">
                          Performance: Excellent
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                    <Shield className="h-12 w-12 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Total Projects
                      </p>
                      <p className="text-3xl font-bold text-primary">
                        {totalStats.projects}
                      </p>
                    </div>
                    <Building className="h-8 w-8 text-primary/30" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-success">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Active Projects
                      </p>
                      <p className="text-3xl font-bold text-success">
                        {totalStats.activeProjects}
                      </p>
                    </div>
                    <Activity className="h-8 w-8 text-success/30" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-secondary">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Total Sites
                      </p>
                      <p className="text-3xl font-bold text-secondary">
                        {totalStats.totalSites}
                      </p>
                    </div>
                    <MapPin className="h-8 w-8 text-secondary/30" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Active Cameras
                      </p>
                      <p className="text-3xl font-bold text-accent">
                        {totalStats.totalCameras}
                      </p>
                    </div>
                    <Camera className="h-8 w-8 text-accent/30" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-warning">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Total Budget
                      </p>
                      <p className="text-2xl font-bold text-warning">
                        ${(totalStats.totalBudget / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-warning/30" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Projects */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Projects</CardTitle>
                    <CardDescription>
                      Your most recently updated surveillance projects
                    </CardDescription>
                  </div>
                  <Button
                    onClick={() => setActiveTab("projects")}
                    variant="outline"
                  >
                    View All Projects
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projects.slice(0, 3).map(project => (
                    <Card
                      key={project.id}
                      className="hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => onProjectSelect(project.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              {getProjectIcon(project.type)}
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm">
                                {project.name}
                              </h4>
                              <Badge
                                className={getStatusColor(project.status)}
                                variant="secondary"
                              >
                                {project.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2 text-xs text-muted-foreground">
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {project.location}
                          </div>
                          <div className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {project.department}
                          </div>
                          <div className="flex justify-between pt-2 border-t">
                            <span>{project.sites} sites</span>
                            <span>{project.cameras} cameras</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Browse Projects
                </h2>
                <p className="text-muted-foreground">
                  Select a project to access its surveillance dashboard
                </p>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <Card
                  key={project.id}
                  className="hover:shadow-lg transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
                  onClick={() => onProjectSelect(project.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                          {getProjectIcon(project.type)}
                        </div>
                        <div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {project.name}
                          </CardTitle>
                          <Badge
                            className={getStatusColor(project.status)}
                            variant="secondary"
                          >
                            {project.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="line-clamp-2">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-2" />
                        {project.location}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="h-4 w-4 mr-2" />
                        {project.department} • {project.manager}
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>
                          <span className="font-semibold text-primary">
                            {project.sites}
                          </span>{" "}
                          Sites
                        </span>
                        <span>
                          <span className="font-semibold text-secondary">
                            {project.cameras}
                          </span>{" "}
                          Cameras
                        </span>
                      </div>
                      {project.budget && (
                        <div className="text-sm text-muted-foreground">
                          Budget:{" "}
                          <span className="font-semibold text-warning">
                            ${project.budget.toLocaleString()}
                          </span>
                        </div>
                      )}
                      <div className="text-xs text-muted-foreground pt-2 border-t">
                        Last updated: {project.lastUpdated}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="management">
            <ProjectManagement
              projects={projects}
              onProjectUpdate={setProjects}
              onProjectSelect={onProjectSelect}
              currentUser={user}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
