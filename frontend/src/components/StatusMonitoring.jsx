import React, { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "./ui/card"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import {
  Activity,
  Server,
  Wifi,
  HardDrive,
  Cpu,
  MemoryStick,
  CheckCircle,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Clock,
  Monitor,
  Network
} from "lucide-react"

const StatusMonitoring = () => {
  const [systemStatuses, setSystemStatuses] = useState([
    {
      id: "main-server",
      name: "Main Server",
      status: "healthy",
      uptime: "15d 8h 23m",
      lastCheck: "30 seconds ago",
      metrics: {
        cpu: 45,
        memory: 68,
        storage: 72,
        network: 12
      },
      alerts: 0
    },
    {
      id: "database",
      name: "Database Server",
      status: "healthy",
      uptime: "15d 8h 23m",
      lastCheck: "30 seconds ago",
      metrics: {
        cpu: 23,
        memory: 54,
        storage: 89,
        network: 8
      },
      alerts: 1
    },
    {
      id: "ai-processor",
      name: "AI Processing Unit",
      status: "warning",
      uptime: "12d 4h 12m",
      lastCheck: "1 minute ago",
      metrics: {
        cpu: 89,
        memory: 92,
        storage: 45,
        network: 25
      },
      alerts: 2
    },
    {
      id: "backup-server",
      name: "Backup Server",
      status: "critical",
      uptime: "2h 15m",
      lastCheck: "5 minutes ago",
      metrics: {
        cpu: 15,
        memory: 34,
        storage: 95,
        network: 5
      },
      alerts: 3
    }
  ])

  const [services, setServices] = useState([
    {
      id: "web-api",
      name: "Web API",
      status: "running",
      port: 8080,
      uptime: "15d 8h 23m",
      requests: 45234,
      errors: 12
    },
    {
      id: "auth-service",
      name: "Authentication Service",
      status: "running",
      port: 8081,
      uptime: "15d 8h 23m",
      requests: 23456,
      errors: 3
    },
    {
      id: "ai-engine",
      name: "AI Detection Engine",
      status: "running",
      port: 8082,
      uptime: "12d 4h 12m",
      requests: 89765,
      errors: 45
    },
    {
      id: "file-storage",
      name: "File Storage Service",
      status: "error",
      port: 8083,
      uptime: "0h 0m",
      requests: 0,
      errors: 156
    },
    {
      id: "notification",
      name: "Notification Service",
      status: "running",
      port: 8084,
      uptime: "15d 8h 23m",
      requests: 12345,
      errors: 8
    }
  ])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStatuses(prevStatuses =>
        prevStatuses.map(status => ({
          ...status,
          metrics: {
            ...status.metrics,
            cpu: Math.max(
              0,
              Math.min(100, status.metrics.cpu + (Math.random() - 0.5) * 10)
            ),
            memory: Math.max(
              0,
              Math.min(100, status.metrics.memory + (Math.random() - 0.5) * 5)
            ),
            network: Math.max(
              0,
              Math.min(100, status.metrics.network + (Math.random() - 0.5) * 15)
            )
          }
        }))
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = status => {
    switch (status) {
      case "healthy":
      case "running":
        return "bg-success/10 text-success border-success/20"
      case "warning":
        return "bg-warning/10 text-warning border-warning/20"
      case "critical":
      case "error":
      case "stopped":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  const getStatusIcon = status => {
    switch (status) {
      case "healthy":
      case "running":
        return <CheckCircle className="h-4 w-4" />
      case "warning":
        return <AlertTriangle className="h-4 w-4" />
      case "critical":
      case "error":
      case "stopped":
        return <XCircle className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getMetricColor = value => {
    if (value >= 90) return "text-destructive"
    if (value >= 70) return "text-warning"
    return "text-success"
  }

  const getMetricBgColor = value => {
    if (value >= 90) return "bg-destructive"
    if (value >= 70) return "bg-warning"
    return "bg-success"
  }

  const healthyServers = systemStatuses.filter(s => s.status === "healthy")
    .length
  const warningServers = systemStatuses.filter(s => s.status === "warning")
    .length
  const criticalServers = systemStatuses.filter(s => s.status === "critical")
    .length
  const runningServices = services.filter(s => s.status === "running").length
  const errorServices = services.filter(s => s.status === "error").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            System Status Monitoring
          </h2>
          <p className="text-muted-foreground">
            Real-time monitoring of all system components and services
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-success/10 text-success">
            <Activity className="h-3 w-3 mr-1" />
            All Systems Operational
          </Badge>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-l-4 border-l-success">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Healthy</p>
                <p className="text-2xl font-bold text-success">
                  {healthyServers}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-success/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Warning</p>
                <p className="text-2xl font-bold text-warning">
                  {warningServers}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-warning/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-destructive">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical</p>
                <p className="text-2xl font-bold text-destructive">
                  {criticalServers}
                </p>
              </div>
              <XCircle className="h-8 w-8 text-destructive/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Services Up</p>
                <p className="text-2xl font-bold text-primary">
                  {runningServices}
                </p>
              </div>
              <Server className="h-8 w-8 text-primary/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Services Down</p>
                <p className="text-2xl font-bold text-secondary">
                  {errorServices}
                </p>
              </div>
              <XCircle className="h-8 w-8 text-secondary/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="servers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="servers">Servers</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="network">Network</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="servers" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {systemStatuses.map(system => (
              <Card
                key={system.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Server className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{system.name}</CardTitle>
                        <Badge
                          className={getStatusColor(system.status)}
                          variant="secondary"
                        >
                          {getStatusIcon(system.status)}
                          <span className="ml-1 capitalize">
                            {system.status}
                          </span>
                        </Badge>
                      </div>
                    </div>
                    {system.alerts > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {system.alerts} alerts
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>Uptime: {system.uptime}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <span>Last check: {system.lastCheck}</span>
                      </div>
                    </div>

                    {/* Resource Usage */}
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Cpu className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">CPU</span>
                          </div>
                          <span
                            className={`text-sm font-medium ${getMetricColor(
                              system.metrics.cpu
                            )}`}
                          >
                            {system.metrics.cpu.toFixed(1)}%
                          </span>
                        </div>
                        <Progress value={system.metrics.cpu} className="h-2" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <MemoryStick className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">Memory</span>
                          </div>
                          <span
                            className={`text-sm font-medium ${getMetricColor(
                              system.metrics.memory
                            )}`}
                          >
                            {system.metrics.memory.toFixed(1)}%
                          </span>
                        </div>
                        <Progress
                          value={system.metrics.memory}
                          className="h-2"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <HardDrive className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">Storage</span>
                          </div>
                          <span
                            className={`text-sm font-medium ${getMetricColor(
                              system.metrics.storage
                            )}`}
                          >
                            {system.metrics.storage.toFixed(1)}%
                          </span>
                        </div>
                        <Progress
                          value={system.metrics.storage}
                          className="h-2"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Network className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">Network</span>
                          </div>
                          <span
                            className={`text-sm font-medium ${getMetricColor(
                              system.metrics.network
                            )}`}
                          >
                            {system.metrics.network.toFixed(1)}%
                          </span>
                        </div>
                        <Progress
                          value={system.metrics.network}
                          className="h-2"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {services.map(service => (
              <Card
                key={service.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-secondary/10 rounded-lg">
                        <Monitor className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">
                          {service.name}
                        </CardTitle>
                        <Badge
                          className={getStatusColor(service.status)}
                          variant="secondary"
                        >
                          {getStatusIcon(service.status)}
                          <span className="ml-1 capitalize">
                            {service.status}
                          </span>
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">
                        Port {service.port}
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>Uptime: {service.uptime}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <span>
                          Requests: {service.requests.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-2 border-t">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-primary">
                          {service.requests.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Total Requests
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-destructive">
                          {service.errors}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Errors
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
              <CardTitle>Network Status</CardTitle>
              <CardDescription>
                Network connectivity and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-success/10 rounded-lg">
                  <Wifi className="h-8 w-8 text-success mx-auto mb-2" />
                  <div className="text-lg font-semibold text-success">
                    Connected
                  </div>
                  <div className="text-sm text-muted-foreground">
                    All networks operational
                  </div>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-lg font-semibold text-primary">
                    45.6 Mbps
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Average bandwidth
                  </div>
                </div>
                <div className="text-center p-4 bg-secondary/10 rounded-lg">
                  <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
                  <div className="text-lg font-semibold text-secondary">
                    12ms
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Average latency
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Performance</CardTitle>
              <CardDescription>
                Overall system performance metrics and trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-success/10 rounded-lg">
                  <div className="text-2xl font-bold text-success">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">2.3s</div>
                  <div className="text-sm text-muted-foreground">
                    Response Time
                  </div>
                </div>
                <div className="text-center p-4 bg-secondary/10 rounded-lg">
                  <div className="text-2xl font-bold text-secondary">1.2K</div>
                  <div className="text-sm text-muted-foreground">
                    Requests/min
                  </div>
                </div>
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-accent">0.1%</div>
                  <div className="text-sm text-muted-foreground">
                    Error Rate
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default StatusMonitoring
