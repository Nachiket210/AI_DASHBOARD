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
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { Slider } from "./ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./ui/select"
import {
  Brain,
  Eye,
  Users,
  Car,
  Shield,
  Settings,
  Zap,
  Activity,
  Clock,
  Target,
  CheckCircle,
  XCircle,
  Sunrise,
  Sunset,
  Calendar
} from "lucide-react"

const FeatureConfiguration = () => {
  const [features, setFeatures] = useState([
    {
      id: "person-detection",
      name: "Person Detection",
      description: "Detect and track people in video feeds with high accuracy",
      enabled: true,
      accuracy: 96.8,
      processingTime: 120,
      category: "detection",
      icon: <Users className="h-6 w-6" />,
      settings: {
        sensitivity: 75,
        threshold: 80,
        alertEnabled: true
      },
      timeSettings: {
        startTime: "08:00",
        endTime: "18:00",
        preset: "business-hours"
      }
    },
    {
      id: "vehicle-detection",
      name: "Vehicle Detection",
      description:
        "Identify and classify vehicles including cars, trucks, and motorcycles",
      enabled: true,
      accuracy: 94.2,
      processingTime: 95,
      category: "detection",
      icon: <Car className="h-6 w-6" />,
      settings: {
        sensitivity: 70,
        threshold: 85,
        alertEnabled: false
      },
      timeSettings: {
        startTime: "00:00",
        endTime: "23:59",
        preset: "full-day"
      }
    },
    {
      id: "intrusion-detection",
      name: "Intrusion Detection",
      description: "Detect unauthorized access and boundary violations",
      enabled: true,
      accuracy: 98.1,
      processingTime: 85,
      category: "security",
      icon: <Shield className="h-6 w-6" />,
      settings: {
        sensitivity: 90,
        threshold: 95,
        alertEnabled: true
      },
      timeSettings: {
        startTime: "22:00",
        endTime: "06:00",
        preset: "custom"
      }
    },
    {
      id: "behavioral-analysis",
      name: "Behavioral Analysis",
      description: "Analyze suspicious behavior patterns and anomalies",
      enabled: false,
      accuracy: 89.5,
      processingTime: 200,
      category: "analysis",
      icon: <Brain className="h-6 w-6" />,
      settings: {
        sensitivity: 60,
        threshold: 70,
        alertEnabled: true
      },
      timeSettings: {
        startTime: "09:00",
        endTime: "17:00",
        preset: "business-hours"
      }
    },
    {
      id: "facial-recognition",
      name: "Facial Recognition",
      description: "Identify known individuals and detect unknown faces",
      enabled: false,
      accuracy: 97.3,
      processingTime: 150,
      category: "security",
      icon: <Eye className="h-6 w-6" />,
      settings: {
        sensitivity: 80,
        threshold: 90,
        alertEnabled: true
      },
      timeSettings: {
        startTime: "07:00",
        endTime: "19:00",
        preset: "custom"
      }
    },
    {
      id: "crowd-monitoring",
      name: "Crowd Monitoring",
      description: "Monitor crowd density and detect overcrowding situations",
      enabled: true,
      accuracy: 91.7,
      processingTime: 110,
      category: "monitoring",
      icon: <Users className="h-6 w-6" />,
      settings: {
        sensitivity: 65,
        threshold: 75,
        alertEnabled: true
      },
      timeSettings: {
        startTime: "10:00",
        endTime: "20:00",
        preset: "custom"
      }
    }
  ])

  const [selectedFeature, setSelectedFeature] = useState(null)

  const timePresets = {
    "full-day": {
      startTime: "00:00",
      endTime: "23:59",
      label: "Full Day (24/7)"
    },
    morning: {
      startTime: "06:00",
      endTime: "12:00",
      label: "Morning (6AM - 12PM)"
    },
    evening: {
      startTime: "17:00",
      endTime: "22:00",
      label: "Evening (5PM - 10PM)"
    },
    "business-hours": {
      startTime: "08:00",
      endTime: "18:00",
      label: "Business Hours (8AM - 6PM)"
    }
  }

  const toggleFeature = featureId => {
    setFeatures(
      features.map(feature =>
        feature.id === featureId
          ? { ...feature, enabled: !feature.enabled }
          : feature
      )
    )
  }

  const updateFeatureSetting = (featureId, setting, value) => {
    setFeatures(
      features.map(feature =>
        feature.id === featureId
          ? {
              ...feature,
              settings: { ...feature.settings, [setting]: value }
            }
          : feature
      )
    )
  }

  const updateFeatureTimeSetting = (featureId, timeSetting, value) => {
    setFeatures(
      features.map(feature =>
        feature.id === featureId
          ? {
              ...feature,
              timeSettings: { ...feature.timeSettings, [timeSetting]: value }
            }
          : feature
      )
    )
  }

  const handlePresetChange = (featureId, preset) => {
    const presetData = timePresets[preset]
    if (presetData) {
      setFeatures(
        features.map(feature =>
          feature.id === featureId
            ? {
                ...feature,
                timeSettings: {
                  ...feature.timeSettings,
                  preset: preset,
                  startTime: presetData.startTime,
                  endTime: presetData.endTime
                }
              }
            : feature
        )
      )
    } else if (preset === "custom") {
      setFeatures(
        features.map(feature =>
          feature.id === featureId
            ? {
                ...feature,
                timeSettings: {
                  ...feature.timeSettings,
                  preset: "custom"
                }
              }
            : feature
        )
      )
    }
  }

  const getCategoryColor = category => {
    switch (category) {
      case "detection":
        return "bg-primary/10 text-primary border-primary/20"
      case "analysis":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "security":
        return "bg-accent/10 text-accent border-accent/20"
      case "monitoring":
        return "bg-success/10 text-success border-success/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  const getCategoryIcon = category => {
    switch (category) {
      case "detection":
        return <Target className="h-4 w-4" />
      case "analysis":
        return <Brain className="h-4 w-4" />
      case "security":
        return <Shield className="h-4 w-4" />
      case "monitoring":
        return <Activity className="h-4 w-4" />
      default:
        return <Settings className="h-4 w-4" />
    }
  }

  const formatTimeRange = (startTime, endTime, preset) => {
    if (preset === "full-day") return "24/7 Active"

    const start = new Date(`2000-01-01T${startTime}`)
    const end = new Date(`2000-01-01T${endTime}`)

    const formatTime = date => {
      return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
      })
    }

    return `${formatTime(start)} - ${formatTime(end)}`
  }

  const getPresetIcon = preset => {
    switch (preset) {
      case "full-day":
        return <Calendar className="h-4 w-4" />
      case "morning":
        return <Sunrise className="h-4 w-4" />
      case "evening":
        return <Sunset className="h-4 w-4" />
      case "business-hours":
        return <Clock className="h-4 w-4" />
      default:
        return <Settings className="h-4 w-4" />
    }
  }

  const enabledFeatures = features.filter(f => f.enabled).length
  const avgAccuracy =
    features.reduce((acc, f) => acc + f.accuracy, 0) / features.length
  const avgProcessingTime =
    features.reduce((acc, f) => acc + f.processingTime, 0) / features.length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AI Feature Configuration
          </h2>
          <p className="text-muted-foreground">
            Configure and manage AI-powered detection and analysis features with
            scheduling
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-primary/10 text-primary shadow-md">
            <Zap className="h-3 w-3 mr-1" />
            {enabledFeatures} Active
          </Badge>
        </div>
      </div>

      {/* Feature Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-primary hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Features</p>
                <p className="text-3xl font-bold text-primary">
                  {enabledFeatures}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  of {features.length} total
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-success hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Accuracy</p>
                <p className="text-3xl font-bold text-success">
                  {avgAccuracy.toFixed(1)}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  across all features
                </p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <Target className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary hover-lift">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Processing</p>
                <p className="text-3xl font-bold text-secondary">
                  {avgProcessingTime.toFixed(0)}ms
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  response time
                </p>
              </div>
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="features" className="space-y-4">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="features">All Features</TabsTrigger>
          <TabsTrigger value="detection">Detection</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {features.map(feature => (
              <Card
                key={feature.id}
                className="hover:shadow-lg transition-all duration-300 hover-lift"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2 rounded-lg transition-colors ${
                          feature.enabled
                            ? "bg-primary/10 text-primary"
                            : "bg-muted/50 text-muted-foreground"
                        }`}
                      >
                        {feature.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg">
                          {feature.name}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge
                            className={getCategoryColor(feature.category)}
                            variant="secondary"
                          >
                            {getCategoryIcon(feature.category)}
                            <span className="ml-1 capitalize">
                              {feature.category}
                            </span>
                          </Badge>
                          <Badge
                            variant={feature.enabled ? "default" : "secondary"}
                            className="shadow-sm"
                          >
                            {feature.enabled ? (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            ) : (
                              <XCircle className="h-3 w-3 mr-1" />
                            )}
                            {feature.enabled ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Switch
                      checked={feature.enabled}
                      onCheckedChange={() => toggleFeature(feature.id)}
                    />
                  </div>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    {/* Performance Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="text-lg font-semibold text-success">
                          {feature.accuracy}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Accuracy
                        </div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="text-lg font-semibold text-secondary">
                          {feature.processingTime}ms
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Processing
                        </div>
                      </div>
                    </div>

                    {/* Enhanced AI Time Range Configuration */}
                    <div className="space-y-3 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm font-medium flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>AI Schedule Configuration</span>
                        </Label>
                        {getPresetIcon(feature.timeSettings.preset)}
                      </div>

                      {/* Preset Selection */}
                      <div className="space-y-2">
                        <Label className="text-xs text-muted-foreground">
                          Time Preset
                        </Label>
                        <Select
                          value={feature.timeSettings.preset}
                          onValueChange={value =>
                            handlePresetChange(feature.id, value)
                          }
                        >
                          <SelectTrigger className="h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="full-day">
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-3 w-3" />
                                <span>Full Day (24/7)</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="business-hours">
                              <div className="flex items-center space-x-2">
                                <Clock className="h-3 w-3" />
                                <span>Business Hours (8AM - 6PM)</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="morning">
                              <div className="flex items-center space-x-2">
                                <Sunrise className="h-3 w-3" />
                                <span>Morning (6AM - 12PM)</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="evening">
                              <div className="flex items-center space-x-2">
                                <Sunset className="h-3 w-3" />
                                <span>Evening (5PM - 10PM)</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="custom">
                              <div className="flex items-center space-x-2">
                                <Settings className="h-3 w-3" />
                                <span>Custom Range</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Custom Time Range */}
                      {feature.timeSettings.preset === "custom" && (
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label className="text-xs text-muted-foreground">
                              Start Time (24hr)
                            </Label>
                            <Input
                              type="time"
                              value={feature.timeSettings.startTime}
                              onChange={e =>
                                updateFeatureTimeSetting(
                                  feature.id,
                                  "startTime",
                                  e.target.value
                                )
                              }
                              className="h-8 text-xs focus:ring-secondary focus:border-secondary"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs text-muted-foreground">
                              End Time (24hr)
                            </Label>
                            <Input
                              type="time"
                              value={feature.timeSettings.endTime}
                              onChange={e =>
                                updateFeatureTimeSetting(
                                  feature.id,
                                  "endTime",
                                  e.target.value
                                )
                              }
                              className="h-8 text-xs focus:ring-secondary focus:border-secondary"
                            />
                          </div>
                        </div>
                      )}

                      {/* Active Time Display */}
                      <div className="text-center">
                        <Badge
                          variant="outline"
                          className="text-xs bg-white/50"
                        >
                          <Clock className="h-3 w-3 mr-1 text-primary" />
                          {formatTimeRange(
                            feature.timeSettings.startTime,
                            feature.timeSettings.endTime,
                            feature.timeSettings.preset
                          )}
                        </Badge>
                      </div>
                    </div>

                    {/* Settings */}
                    {feature.enabled && (
                      <div className="space-y-3 pt-3 border-t">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm">Sensitivity</Label>
                            <span className="text-sm text-muted-foreground">
                              {feature.settings.sensitivity}%
                            </span>
                          </div>
                          <Slider
                            value={[feature.settings.sensitivity]}
                            onValueChange={value =>
                              updateFeatureSetting(
                                feature.id,
                                "sensitivity",
                                value[0]
                              )
                            }
                            max={100}
                            step={5}
                            className="w-full"
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm">Threshold</Label>
                            <span className="text-sm text-muted-foreground">
                              {feature.settings.threshold}%
                            </span>
                          </div>
                          <Slider
                            value={[feature.settings.threshold]}
                            onValueChange={value =>
                              updateFeatureSetting(
                                feature.id,
                                "threshold",
                                value[0]
                              )
                            }
                            max={100}
                            step={5}
                            className="w-full"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <Label className="text-sm">Alert Notifications</Label>
                          <Switch
                            checked={feature.settings.alertEnabled}
                            onCheckedChange={checked =>
                              updateFeatureSetting(
                                feature.id,
                                "alertEnabled",
                                checked
                              )
                            }
                          />
                        </div>
                      </div>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full hover-lift"
                      onClick={() => setSelectedFeature(feature)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Advanced Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Category-specific tabs */}
        {["detection", "security", "analysis", "monitoring"].map(category => (
          <TabsContent key={category} value={category} className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {features
                .filter(feature => feature.category === category)
                .map(feature => (
                  <Card
                    key={feature.id}
                    className="hover:shadow-lg transition-all duration-300 hover-lift"
                  >
                    {/* Same card content as above but filtered by category */}
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-lg transition-colors ${
                              feature.enabled
                                ? "bg-primary/10 text-primary"
                                : "bg-muted/50 text-muted-foreground"
                            }`}
                          >
                            {feature.icon}
                          </div>
                          <div>
                            <CardTitle className="text-lg">
                              {feature.name}
                            </CardTitle>
                            <Badge
                              variant={
                                feature.enabled ? "default" : "secondary"
                              }
                              className="mt-1"
                            >
                              {feature.enabled ? (
                                <CheckCircle className="h-3 w-3 mr-1" />
                              ) : (
                                <XCircle className="h-3 w-3 mr-1" />
                              )}
                              {feature.enabled ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                        </div>
                        <Switch
                          checked={feature.enabled}
                          onCheckedChange={() => toggleFeature(feature.id)}
                        />
                      </div>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 bg-muted/50 rounded-lg">
                            <div className="text-lg font-semibold text-success">
                              {feature.accuracy}%
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Accuracy
                            </div>
                          </div>
                          <div className="text-center p-3 bg-muted/50 rounded-lg">
                            <div className="text-lg font-semibold text-secondary">
                              {feature.processingTime}ms
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Processing
                            </div>
                          </div>
                        </div>

                        {/* Time Range Configuration (same as above) */}
                        <div className="space-y-3 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm font-medium flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-primary" />
                              <span>AI Schedule Configuration</span>
                            </Label>
                            {getPresetIcon(feature.timeSettings.preset)}
                          </div>

                          <div className="space-y-2">
                            <Label className="text-xs text-muted-foreground">
                              Time Preset
                            </Label>
                            <Select
                              value={feature.timeSettings.preset}
                              onValueChange={value =>
                                handlePresetChange(feature.id, value)
                              }
                            >
                              <SelectTrigger className="h-8 text-xs">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="full-day">
                                  Full Day (24/7)
                                </SelectItem>
                                <SelectItem value="business-hours">
                                  Business Hours (8AM - 6PM)
                                </SelectItem>
                                <SelectItem value="morning">
                                  Morning (6AM - 12PM)
                                </SelectItem>
                                <SelectItem value="evening">
                                  Evening (5PM - 10PM)
                                </SelectItem>
                                <SelectItem value="custom">
                                  Custom Range
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {feature.timeSettings.preset === "custom" && (
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <Label className="text-xs text-muted-foreground">
                                  Start Time
                                </Label>
                                <Input
                                  type="time"
                                  value={feature.timeSettings.startTime}
                                  onChange={e =>
                                    updateFeatureTimeSetting(
                                      feature.id,
                                      "startTime",
                                      e.target.value
                                    )
                                  }
                                  className="h-8 text-xs"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs text-muted-foreground">
                                  End Time
                                </Label>
                                <Input
                                  type="time"
                                  value={feature.timeSettings.endTime}
                                  onChange={e =>
                                    updateFeatureTimeSetting(
                                      feature.id,
                                      "endTime",
                                      e.target.value
                                    )
                                  }
                                  className="h-8 text-xs"
                                />
                              </div>
                            </div>
                          )}

                          <div className="text-center">
                            <Badge
                              variant="outline"
                              className="text-xs bg-white/50"
                            >
                              <Clock className="h-3 w-3 mr-1 text-primary" />
                              {formatTimeRange(
                                feature.timeSettings.startTime,
                                feature.timeSettings.endTime,
                                feature.timeSettings.preset
                              )}
                            </Badge>
                          </div>
                        </div>

                        {feature.enabled && (
                          <div className="space-y-3 pt-3 border-t">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <Label className="text-sm">Sensitivity</Label>
                                <span className="text-sm text-muted-foreground">
                                  {feature.settings.sensitivity}%
                                </span>
                              </div>
                              <Slider
                                value={[feature.settings.sensitivity]}
                                onValueChange={value =>
                                  updateFeatureSetting(
                                    feature.id,
                                    "sensitivity",
                                    value[0]
                                  )
                                }
                                max={100}
                                step={5}
                                className="w-full"
                              />
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <Label className="text-sm">Threshold</Label>
                                <span className="text-sm text-muted-foreground">
                                  {feature.settings.threshold}%
                                </span>
                              </div>
                              <Slider
                                value={[feature.settings.threshold]}
                                onValueChange={value =>
                                  updateFeatureSetting(
                                    feature.id,
                                    "threshold",
                                    value[0]
                                  )
                                }
                                max={100}
                                step={5}
                                className="w-full"
                              />
                            </div>

                            <div className="flex items-center justify-between">
                              <Label className="text-sm">
                                Alert Notifications
                              </Label>
                              <Switch
                                checked={feature.settings.alertEnabled}
                                onCheckedChange={checked =>
                                  updateFeatureSetting(
                                    feature.id,
                                    "alertEnabled",
                                    checked
                                  )
                                }
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Global Actions */}
      <Card className="hover-lift">
        <CardHeader>
          <CardTitle>Global Actions</CardTitle>
          <CardDescription>Manage all AI features collectively</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              className="h-16 bg-success/10 hover:bg-success/20 text-success border-success/20 hover-lift shadow-md"
              variant="outline"
              onClick={() =>
                setFeatures(features.map(f => ({ ...f, enabled: true })))
              }
            >
              <CheckCircle className="h-6 w-6 mr-2" />
              Enable All Features
            </Button>
            <Button
              className="h-16 bg-destructive/10 hover:bg-destructive/20 text-destructive border-destructive/20 hover-lift shadow-md"
              variant="outline"
              onClick={() =>
                setFeatures(features.map(f => ({ ...f, enabled: false })))
              }
            >
              <XCircle className="h-6 w-6 mr-2" />
              Disable All Features
            </Button>
            <Button
              className="h-16 bg-secondary/10 hover:bg-secondary/20 text-secondary border-secondary/20 hover-lift shadow-md"
              variant="outline"
            >
              <Settings className="h-6 w-6 mr-2" />
              Export Configuration
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default FeatureConfiguration
