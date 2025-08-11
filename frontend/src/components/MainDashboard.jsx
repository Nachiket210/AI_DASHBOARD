// Updated MainDashboard without right sidebar (SiteLocationPanel)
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
import {
  ArrowLeft,
  Settings,
  LogOut,
  LayoutDashboard,
  Building,
  ToggleLeft,
  Activity,
  AlertTriangle,
  Key,
  Eye,
  Users,
  Shield,
  Bell,
  Sun,
  Moon,
  HelpCircle,
  BarChart3,
  TrendingUp,
  Zap
} from "lucide-react"
import SiteManagement from "./SiteManagement"
import FeatureConfiguration from "./FeatureConfiguration"
import StatusMonitoring from "./StatusMonitoring"
import LiveVideoFeeds from "./LiveVideoFeeds"
import AnalyticsDashboard from "./AnalyticsDashboard"
import GuidedTour from "./GuidedTour"

export default function MainDashboard({
  user,
  selectedProject,
  onBackToProjects,
  onLogout
}) {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("darkMode") === "true" ||
        document.documentElement.classList.contains("dark")
      )
    }
    return false
  })
  const [showTour, setShowTour] = useState(false)
  const [isFirstTime, setIsFirstTime] = useState(true)

  const projectNames = {
    "corp-hq": "Corporate Headquarters",
    "mfg-plant-a": "Manufacturing Plant A",
    "retail-network": "Retail Store Network",
    distribution: "Distribution Center"
  }

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    }
    const hasSeenTour = localStorage.getItem("hasSeenTour")
    if (!hasSeenTour) {
      setShowTour(true)
    }
  }, [isDarkMode])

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

  const handleTourComplete = () => {
    localStorage.setItem("hasSeenTour", "true")
    setIsFirstTime(false)
  }

  const dashboardStats = {
    totalSites: 6,
    activeSites: 5,
    todayDetections: 1247,
    activeAlerts: 3,
    systemUptime: "99.8%",
    criticalAlerts: 2,
    avgResponseTime: "2.3s"
  }

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "site-management", label: "Site Management", icon: Building },
    { id: "features", label: "AI Features", icon: ToggleLeft },
    { id: "status", label: "System Status", icon: Activity },
    { id: "alerts", label: "Alerts & Logs", icon: AlertTriangle },
    { id: "api", label: "API Access", icon: Key }
  ]

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-200">
      <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col transition-colors duration-200">
        <div className="p-4 border-b border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            className="mb-3 w-full justify-start hover:bg-sidebar-accent text-sidebar-foreground"
            onClick={onBackToProjects}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
          <div className="gradient-primary p-3 rounded-lg text-white">
            <h2 className="font-semibold text-sm mb-1">CMS Surveillance System</h2>
            <h1 className="font-bold text-lg">
              {projectNames[selectedProject || "corp-hq"]}
            </h1>
          </div>
        </div>
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {sidebarItems.map(item => {
              const Icon = item.icon
              return (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "default" : "ghost"}
                  className={`w-full justify-start transition-colors ${
                    activeTab === item.id
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "hover:bg-sidebar-accent text-sidebar-foreground"
                  }`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              )
            })}
          </div>
        </nav>
        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => setShowTour(true)}
          >
            <HelpCircle className="h-4 w-4 mr-2" />
            Help & Tour
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 transition-colors duration-200">
          <div className="flex items-center space-x-4">
            <div className="gradient-primary p-2 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Inference Configuration Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                AI-powered surveillance management system
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isFirstTime && (
              <Badge className="bg-primary/10 text-primary animate-pulse-soft">
                <Zap className="h-3 w-3 mr-1" />
                New User
              </Badge>
            )}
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
                  {user.name?.charAt(0) || "U"}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">{user.email}</span>
            </div>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="h-full space-y-6">
            {activeTab === "dashboard" && (
              <>
                <Card className="gradient-primary text-white overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-bold mb-2">
                          Welcome to CMS Surveillance Dashboard
                        </h2>
                        <p className="text-blue-100 mb-4">
                          Monitor all your sites with intelligent AI-powered detection features
                        </p>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm text-blue-100">System Online</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <TrendingUp className="h-4 w-4 text-green-400" />
                            <span className="text-sm text-blue-100">Performance: Excellent</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                        <Eye className="h-12 w-12 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <LiveVideoFeeds />
              </>
            )}
            {activeTab === "analytics" && <AnalyticsDashboard />}
            {activeTab === "site-management" && <SiteManagement />}
            {activeTab === "features" && <FeatureConfiguration />}
            {activeTab === "status" && <StatusMonitoring />}
          </div>
        </main>
      </div>

      <GuidedTour
        isOpen={showTour}
        onClose={() => setShowTour(false)}
        onComplete={handleTourComplete}
        currentTab={activeTab}
      />
    </div>
  )
}
