import React, { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "./ui/dialog"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Lightbulb,
  Target,
  Shield,
  BarChart3,
  Eye
} from "lucide-react"

export default function GuidedTour({
  isOpen,
  onClose,
  onComplete,
  currentTab
}) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const tourSteps = [
    {
      id: "welcome",
      title: "Welcome to CMS Surveillance Dashboard",
      description:
        "Let's take a quick tour to help you get started with our AI-powered surveillance system.",
      icon: <Shield className="h-6 w-6" />,
      content: (
        <div className="space-y-4">
          <div className="gradient-primary p-6 rounded-lg text-white">
            <div className="flex items-center space-x-3 mb-3">
              <Shield className="h-8 w-8" />
              <h3 className="text-xl font-semibold">CMS Surveillance System</h3>
            </div>
            <p className="text-blue-100">
              Your complete AI-powered surveillance management solution with
              real-time monitoring, intelligent detection, and comprehensive
              analytics.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 p-3 bg-success/10 rounded-lg">
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-sm">Multi-site monitoring</span>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-primary/10 rounded-lg">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span className="text-sm">AI-powered detection</span>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-secondary/10 rounded-lg">
              <CheckCircle className="h-5 w-5 text-secondary" />
              <span className="text-sm">Real-time alerts</span>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-accent/10 rounded-lg">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-sm">Advanced analytics</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "dashboard",
      title: "Dashboard Overview",
      description:
        "Your central command center for monitoring all surveillance activities.",
      icon: <BarChart3 className="h-6 w-6" />,
      target: "dashboard",
      content: (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Dashboard Features:</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-primary" />
                <span>Real-time system statistics</span>
              </li>
              <li className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-secondary" />
                <span>Live video feeds from all cameras</span>
              </li>
              <li className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4 text-accent" />
                <span>Analytics and performance metrics</span>
              </li>
            </ul>
          </div>
          <div className="bg-warning/10 p-3 rounded-lg">
            <div className="flex items-center space-x-2">
              <Lightbulb className="h-4 w-4 text-warning" />
              <span className="text-sm font-medium">Pro Tip:</span>
            </div>
            <p className="text-sm mt-1">
              Use the dashboard to get a quick overview of your entire
              surveillance network at a glance.
            </p>
          </div>
        </div>
      )
    },
    // Additional tour steps would follow the same pattern...
    {
      id: "completion",
      title: "You're All Set!",
      description:
        "Congratulations! You're now ready to use the CMS Surveillance Dashboard.",
      icon: <CheckCircle className="h-6 w-6" />,
      content: (
        <div className="space-y-4">
          <div className="gradient-primary p-6 rounded-lg text-white text-center">
            <CheckCircle className="h-12 w-12 mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Tour Complete!</h3>
            <p className="text-blue-100">
              You now have the knowledge to effectively use all dashboard
              features.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Quick Access Tips:</h4>
            <ul className="text-sm space-y-1">
              <li>• Use the sidebar to navigate between sections</li>
              <li>• Look for the "?" icon for additional help</li>
              <li>• Check the status panel for system health</li>
              <li>• Enable dark mode using the theme toggle</li>
            </ul>
          </div>
        </div>
      )
    }
  ]

  const nextStep = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setIsCompleted(true)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    onComplete()
    onClose()
  }

  const progress = ((currentStep + 1) / tourSteps.length) * 100

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                {tourSteps[currentStep].icon}
              </div>
              <div>
                <DialogTitle>{tourSteps[currentStep].title}</DialogTitle>
                <DialogDescription>
                  {tourSteps[currentStep].description}
                </DialogDescription>
              </div>
            </div>
            <Badge variant="secondary">
              {currentStep + 1} of {tourSteps.length}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Tour Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Content */}
          <div className="min-h-[300px]">{tourSteps[currentStep].content}</div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <div className="flex space-x-2">
              <Button variant="ghost" onClick={onClose}>
                Skip Tour
              </Button>
              {currentStep === tourSteps.length - 1 ? (
                <Button
                  onClick={handleComplete}
                  className="bg-success hover:bg-success/90"
                >
                  Complete Tour
                  <CheckCircle className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={nextStep}>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
