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
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "./ui/dialog"
import {
  Play,
  Pause,
  Volume2,
  Maximize,
  Settings,
  Camera,
  Wifi,
  WifiOff,
  Circle,
  Monitor,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  History,
  CalendarDays
} from "lucide-react"
import { Input } from "./ui/input"
import { Label } from "./ui/label"

const LiveVideoFeeds = () => {
  const [selectedCamera, setSelectedCamera] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")

  const cameraFeeds = [
    {
      id: "1",
      name: "Main Entrance",
      location: "Front Gate",
      status: "online",
      resolution: "1080p",
      fps: 30,
      lastActivity: "2 min ago",
      alerts: 2,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: "2",
      name: "Parking Lot West",
      location: "West Side",
      status: "recording",
      resolution: "1080p",
      fps: 25,
      lastActivity: "1 min ago",
      alerts: 0,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: "3",
      name: "Reception Area",
      location: "Main Building",
      status: "online",
      resolution: "4K",
      fps: 30,
      lastActivity: "30 sec ago",
      alerts: 1,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: "4",
      name: "Warehouse Floor",
      location: "Storage Area",
      status: "offline",
      resolution: "1080p",
      fps: 0,
      lastActivity: "2 hours ago",
      alerts: 3,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: "5",
      name: "Server Room",
      location: "IT Department",
      status: "online",
      resolution: "720p",
      fps: 30,
      lastActivity: "5 min ago",
      alerts: 0,
      thumbnail: "/api/placeholder/400/300"
    },
    {
      id: "6",
      name: "Emergency Exit",
      location: "Back Door",
      status: "recording",
      resolution: "1080p",
      fps: 25,
      lastActivity: "1 hour ago",
      alerts: 1,
      thumbnail: "/api/placeholder/400/300"
    }
  ]

  const getStatusColor = status => {
    switch (status) {
      case "online":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "recording":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "offline":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  const getStatusIcon = status => {
    switch (status) {
      case "online":
        return <CheckCircle className="h-3 w-3" />
      case "recording":
        return <Circle className="h-3 w-3 fill-current" />
      case "offline":
        return <WifiOff className="h-3 w-3" />
      default:
        return <Camera className="h-3 w-3" />
    }
  }

  const handleSnapshot = cameraId => {
    // Simulate snapshot capture
    console.log(`Taking snapshot for camera ${cameraId}`)
    // In real implementation, this would capture and download the snapshot
  }

  const handlePlayback = cameraId => {
    // Simulate playback functionality
    console.log(
      `Opening playback for camera ${cameraId} at ${selectedDate} ${selectedTime}`
    )
    // In real implementation, this would open playback interface
  }

  const totalCameras = cameraFeeds.length
  const onlineCameras = cameraFeeds.filter(
    f => f.status === "online" || f.status === "recording"
  ).length
  const offlineCameras = cameraFeeds.filter(f => f.status === "offline").length
  const recordingCameras = cameraFeeds.filter(f => f.status === "recording")
    .length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold flex items-center space-x-2">
            <Camera className="h-6 w-6 text-red-500" />
            <span>Live Video Feeds</span>
          </h3>
          <p className="text-muted-foreground">
            Real-time camera feeds from all monitored locations
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-500">
              {onlineCameras} Online
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-red-500">
              {recordingCameras} Recording
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
            <span className="text-sm text-gray-500">
              {offlineCameras} Offline
            </span>
          </div>
        </div>
      </div>

      {/* Camera Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Cameras</p>
                <p className="text-2xl font-bold text-red-500">
                  {totalCameras}
                </p>
              </div>
              <Camera className="h-8 w-8 text-red-500/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Online</p>
                <p className="text-2xl font-bold text-green-500">
                  {onlineCameras}
                </p>
              </div>
              <Wifi className="h-8 w-8 text-green-500/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recording</p>
                <p className="text-2xl font-bold text-red-500">
                  {recordingCameras}
                </p>
              </div>
              <Circle className="h-8 w-8 text-red-500/30 fill-current" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-gray-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offline</p>
                <p className="text-2xl font-bold text-gray-500">
                  {offlineCameras}
                </p>
              </div>
              <WifiOff className="h-8 w-8 text-gray-500/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Date/Time Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CalendarDays className="h-5 w-5 text-purple-500" />
            <span>Playback Controls</span>
          </CardTitle>
          <CardDescription>
            Select date and time for camera playback
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="playback-date">Date</Label>
              <Input
                id="playback-date"
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="playback-time">Time</Label>
              <Input
                id="playback-time"
                type="time"
                value={selectedTime}
                onChange={e => setSelectedTime(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Camera Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cameraFeeds.map(camera => (
          <Card
            key={camera.id}
            className="group hover:shadow-lg transition-all duration-200 overflow-hidden"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Camera className="h-4 w-4 text-red-500" />
                  <CardTitle className="text-sm">{camera.name}</CardTitle>
                </div>
                <Badge
                  className={getStatusColor(camera.status)}
                  variant="secondary"
                >
                  {getStatusIcon(camera.status)}
                  <span className="ml-1 capitalize">{camera.status}</span>
                </Badge>
              </div>
              <CardDescription className="text-xs">
                {camera.location}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-0">
              {/* Video Feed Area */}
              <div className="relative aspect-video bg-slate-900 group-hover:bg-slate-800 transition-colors">
                {camera.status === "offline" ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-slate-400">
                      <WifiOff className="h-12 w-12 mx-auto mb-2" />
                      <p className="text-sm">Camera Offline</p>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Play className="h-12 w-12 mx-auto mb-2 opacity-70" />
                      <p className="text-sm opacity-70">Live Feed</p>
                    </div>
                  </div>
                )}

                {/* Overlay Controls */}
                <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {camera.status === "recording" && (
                      <div className="flex items-center space-x-1 bg-red-500 text-white px-2 py-1 rounded-full text-xs">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span>REC</span>
                      </div>
                    )}
                    {camera.status === "online" && (
                      <div className="flex items-center space-x-1 bg-green-500 text-white px-2 py-1 rounded-full text-xs">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span>LIVE</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 bg-black/50 hover:bg-black/70 text-white"
                    >
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 bg-black/50 hover:bg-black/70 text-white"
                        >
                          <Maximize className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>
                            {camera.name} - {camera.location}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center">
                          <div className="text-center text-white">
                            <Monitor className="h-16 w-16 mx-auto mb-4 opacity-70" />
                            <p className="text-lg opacity-70">
                              Full Screen View
                            </p>
                            <p className="text-sm opacity-50">
                              {camera.resolution} • {camera.fps} FPS
                            </p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                {/* Bottom Info Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <div className="flex items-center justify-between text-white text-xs">
                    <div className="flex items-center space-x-2">
                      <span>{camera.resolution}</span>
                      <span>•</span>
                      <span>{camera.fps} FPS</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{camera.lastActivity}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Camera Info and Controls */}
              <div className="p-4 border-t">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-sm font-semibold">
                        {camera.resolution}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Resolution
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold">{camera.fps}</div>
                      <div className="text-xs text-muted-foreground">FPS</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {camera.alerts > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        {camera.alerts}
                      </Badge>
                    )}
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Snapshot and Playback Buttons */}
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-purple-500/10 hover:bg-purple-500/20 text-purple-500 border-purple-500/20"
                    onClick={() => handleSnapshot(camera.id)}
                    disabled={camera.status === "offline"}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Snapshot
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 border-orange-500/20"
                    onClick={() => handlePlayback(camera.id)}
                    disabled={!selectedDate || !selectedTime}
                  >
                    <History className="h-4 w-4 mr-2" />
                    Playback
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Monitor className="h-5 w-5" />
            <span>Camera Control Panel</span>
          </CardTitle>
          <CardDescription>
            Manage camera settings and recording configurations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              className="h-16 bg-red-500/10 hover:bg-red-500/20 text-red-500 border-red-500/20"
              variant="outline"
            >
              <Play className="h-6 w-6 mr-2" />
              Start All Recording
            </Button>
            <Button
              className="h-16 bg-gray-500/10 hover:bg-gray-500/20 text-gray-500 border-gray-500/20"
              variant="outline"
            >
              <Pause className="h-6 w-6 mr-2" />
              Stop All Recording
            </Button>
            <Button
              className="h-16 bg-purple-500/10 hover:bg-purple-500/20 text-purple-500 border-purple-500/20"
              variant="outline"
            >
              <Settings className="h-6 w-6 mr-2" />
              Configure Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default LiveVideoFeeds
