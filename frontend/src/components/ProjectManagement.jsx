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
import { Textarea } from "./ui/textarea"
import {
  Edit,
  Trash2,
  Building,
  MapPin,
  Users,
  Activity,
  Settings,
  Eye,
  Camera,
  Folder,
  FolderPlus
} from "lucide-react"

export default function ProjectManagement({
  projects,
  onProjectUpdate,
  onProjectSelect,
  currentUser
}) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    department: "",
    manager: "",
    type: "corporate",
    budget: ""
  })

  const projectTypes = [
    { value: "corporate", label: "Corporate Office", icon: Building },
    { value: "manufacturing", label: "Manufacturing", icon: Settings },
    { value: "retail", label: "Retail Store", icon: Eye },
    { value: "warehouse", label: "Warehouse", icon: Folder },
    { value: "other", label: "Other", icon: Building }
  ]

  const getTypeIcon = type => {
    const typeConfig = projectTypes.find(t => t.value === type)
    const IconComponent = typeConfig?.icon || Building
    return <IconComponent className="h-4 w-4" />
  }

  const getStatusColor = status => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/20"
      case "inactive":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "maintenance":
        return "bg-warning/10 text-warning border-warning/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  const handleAddProject = () => {
    const newProject = {
      id: Date.now().toString(),
      ...formData,
      status: "active",
      sites: 0,
      cameras: 0,
      lastUpdated: "Just now",
      createdDate: new Date().toLocaleDateString(),
      budget: formData.budget ? parseFloat(formData.budget) : undefined
    }
    onProjectUpdate([...projects, newProject])
    resetForm()
    setIsAddDialogOpen(false)
  }

  const handleEditProject = project => {
    setEditingProject(project)
    setFormData({
      name: project.name,
      description: project.description,
      location: project.location,
      department: project.department,
      manager: project.manager,
      type: project.type,
      budget: project.budget?.toString() || ""
    })
  }

  const handleUpdateProject = () => {
    if (editingProject) {
      const updatedProjects = projects.map(project =>
        project.id === editingProject.id
          ? {
              ...project,
              ...formData,
              budget: formData.budget ? parseFloat(formData.budget) : undefined,
              lastUpdated: "Just now"
            }
          : project
      )
      onProjectUpdate(updatedProjects)
      setEditingProject(null)
      resetForm()
    }
  }

  const handleDeleteProject = projectId => {
    const updatedProjects = projects.filter(project => project.id !== projectId)
    onProjectUpdate(updatedProjects)
  }

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      location: "",
      department: "",
      manager: "",
      type: "corporate",
      budget: ""
    })
  }

  const totalStats = {
    totalProjects: projects.length,
    activeProjects: projects.filter(p => p.status === "active").length,
    totalSites: projects.reduce((sum, p) => sum + p.sites, 0),
    totalCameras: projects.reduce((sum, p) => sum + p.cameras, 0)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Project Management
          </h2>
          <p className="text-muted-foreground">
            Manage all your surveillance projects from one central location
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary text-white">
              <FolderPlus className="h-4 w-4 mr-2" />
              New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Surveillance Project</DialogTitle>
              <DialogDescription>
                Configure a new surveillance project for monitoring and
                management.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Project Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Downtown Office Complex"
                    value={formData.name}
                    onChange={e =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Project Type *</Label>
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
                      {projectTypes.map(type => (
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

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the surveillance project..."
                  value={formData.description}
                  onChange={e =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., New York, NY"
                    value={formData.location}
                    onChange={e =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Input
                    id="department"
                    placeholder="e.g., Security, Operations"
                    value={formData.department}
                    onChange={e =>
                      setFormData({ ...formData, department: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="manager">Project Manager</Label>
                  <Input
                    id="manager"
                    placeholder="e.g., John Smith"
                    value={formData.manager}
                    onChange={e =>
                      setFormData({ ...formData, manager: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget (Optional)</Label>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="e.g., 50000"
                    value={formData.budget}
                    onChange={e =>
                      setFormData({ ...formData, budget: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button onClick={handleAddProject} className="w-full">
                Create Project
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Projects</p>
                <p className="text-2xl font-bold text-primary">
                  {totalStats.totalProjects}
                </p>
              </div>
              <Folder className="h-8 w-8 text-primary/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Projects</p>
                <p className="text-2xl font-bold text-success">
                  {totalStats.activeProjects}
                </p>
              </div>
              <Activity className="h-8 w-8 text-success/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-secondary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sites</p>
                <p className="text-2xl font-bold text-secondary">
                  {totalStats.totalSites}
                </p>
              </div>
              <Building className="h-8 w-8 text-secondary/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-accent">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Cameras</p>
                <p className="text-2xl font-bold text-accent">
                  {totalStats.totalCameras}
                </p>
              </div>
              <Camera className="h-8 w-8 text-accent/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map(project => (
          <Card
            key={project.id}
            className="group hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {getTypeIcon(project.type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {project.name}
                    </CardTitle>
                    <Badge className={getStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                </div>
              </div>
              <CardDescription className="line-clamp-2">
                {project.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  {project.location}
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  {project.department} • {project.manager}
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Activity className="h-4 w-4 mr-2" />
                  Created: {project.createdDate}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-2 border-y">
                <div className="text-center">
                  <div className="text-lg font-semibold text-primary">
                    {project.sites}
                  </div>
                  <div className="text-xs text-muted-foreground">Sites</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-secondary">
                    {project.cameras}
                  </div>
                  <div className="text-xs text-muted-foreground">Cameras</div>
                </div>
              </div>

              {project.budget && (
                <div className="text-sm text-muted-foreground">
                  Budget:{" "}
                  <span className="font-medium text-foreground">
                    ${project.budget.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  Updated: {project.lastUpdated}
                </div>
                <div className="flex space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onProjectSelect(project.id)}
                    className="h-8 px-2"
                  >
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Dialog
                    open={editingProject?.id === project.id}
                    onOpenChange={open => {
                      if (!open) {
                        setEditingProject(null)
                        resetForm()
                      }
                    }}
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditProject(project)}
                        className="h-8 px-2"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Edit Project</DialogTitle>
                        <DialogDescription>
                          Update project configuration and settings.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Project Name</Label>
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
                            <Label>Project Type</Label>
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
                                {projectTypes.map(type => (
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

                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            value={formData.description}
                            onChange={e =>
                              setFormData({
                                ...formData,
                                description: e.target.value
                              })
                            }
                            rows={3}
                          />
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
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Project Manager</Label>
                            <Input
                              value={formData.manager}
                              onChange={e =>
                                setFormData({
                                  ...formData,
                                  manager: e.target.value
                                })
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Budget</Label>
                            <Input
                              type="number"
                              value={formData.budget}
                              onChange={e =>
                                setFormData({
                                  ...formData,
                                  budget: e.target.value
                                })
                              }
                            />
                          </div>
                        </div>

                        <Button
                          onClick={handleUpdateProject}
                          className="w-full"
                        >
                          Update Project
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteProject(project.id)}
                    className="h-8 px-2 hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <Card className="p-8 text-center">
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <FolderPlus className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No Projects Yet</h3>
              <p className="text-muted-foreground">
                Create your first surveillance project to get started.
              </p>
            </div>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              className="gradient-primary text-white"
            >
              <FolderPlus className="h-4 w-4 mr-2" />
              Create First Project
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
