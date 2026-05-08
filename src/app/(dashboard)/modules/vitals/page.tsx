"use client"

import React, { useState } from "react"
import { 
  Activity, 
  Thermometer, 
  Wind, 
  Waves, 
  AlertCircle, 
  CheckCircle2,
  Info,
  ChevronLeft,
  ChevronRight,
  RefreshCcw,
  Zap
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const vitalsConfig = [
  { 
    id: "pulse", 
    name: "Pulse", 
    unit: "bpm", 
    min: 40, 
    max: 160, 
    normalMin: 60, 
    normalMax: 100, 
    icon: Activity,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    description: "The number of heartbeats per minute."
  },
  { 
    id: "bp_sys", 
    name: "Systolic BP", 
    unit: "mmHg", 
    min: 80, 
    max: 200, 
    normalMin: 90, 
    normalMax: 120, 
    icon: Zap,
    color: "text-apple-blue",
    bgColor: "bg-apple-blue/10",
    description: "Pressure in arteries during heartbeat."
  },
  { 
    id: "temp", 
    name: "Temperature", 
    unit: "°C", 
    min: 34, 
    max: 42, 
    normalMin: 36.1, 
    normalMax: 37.2, 
    icon: Thermometer,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    description: "Body's internal heat level."
  },
  { 
    id: "o2", 
    name: "O2 Saturation", 
    unit: "%", 
    min: 70, 
    max: 100, 
    normalMin: 95, 
    normalMax: 100, 
    icon: Waves,
    color: "text-apple-indigo",
    bgColor: "bg-apple-indigo/10",
    description: "Oxygen levels in the blood."
  }
]

export default function VitalSignsPage() {
  const [values, setValues] = useState<Record<string, number>>({
    pulse: 75,
    bp_sys: 120,
    temp: 36.6,
    o2: 98
  })

  const [activeTab, setActiveTab] = useState("simulator")

  const handleSliderChange = (id: string, val: number) => {
    setValues(prev => ({ ...prev, [id]: val }))
  }

  const getStatus = (id: string, val: number) => {
    const config = vitalsConfig.find(c => c.id === id)
    if (!config) return "normal"
    if (val < config.normalMin) return "low"
    if (val > config.normalMax) return "high"
    return "normal"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "low": return "text-apple-blue"
      case "high": return "text-destructive"
      default: return "text-apple-green"
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-apple-gray">
          <span className="text-sm">Modules</span>
          <ChevronRight size={14} />
          <span className="text-sm font-medium text-foreground">Vital Signs</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Vital Signs Interactive</h1>
        <p className="text-lg text-muted-foreground">Understand the physiology and science behind life parameters.</p>
      </div>

      <div className="flex gap-1 p-1 bg-secondary rounded-2xl w-fit">
        <button 
          onClick={() => setActiveTab("simulator")}
          className={cn(
            "px-6 py-2.5 rounded-xl text-sm font-medium transition-all",
            activeTab === "simulator" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          Simulator
        </button>
        <button 
          onClick={() => setActiveTab("science")}
          className={cn(
            "px-6 py-2.5 rounded-xl text-sm font-medium transition-all",
            activeTab === "science" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          Clinical Science
        </button>
        <button 
          onClick={() => setActiveTab("quiz")}
          className={cn(
            "px-6 py-2.5 rounded-xl text-sm font-medium transition-all",
            activeTab === "quiz" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          Interactive Quiz
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "simulator" && (
          <motion.div 
            key="simulator"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <div className="space-y-6">
              {vitalsConfig.map((v) => {
                const status = getStatus(v.id, values[v.id])
                return (
                  <Card key={v.id} className="apple-card overflow-hidden border-none">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className={cn("p-2 rounded-xl", v.bgColor, v.color)}>
                            <v.icon size={20} />
                          </div>
                          <CardTitle className="text-lg">{v.name}</CardTitle>
                        </div>
                        <div className={cn("text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-lg", 
                          status === "normal" ? "bg-apple-green/10 text-apple-green" : 
                          status === "low" ? "bg-apple-blue/10 text-apple-blue" : "bg-destructive/10 text-destructive")}>
                          {status}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-bold tracking-tight">{values[v.id]}</span>
                          <span className="text-muted-foreground font-medium">{v.unit}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">Normal: {v.normalMin} - {v.normalMax} {v.unit}</span>
                      </div>
                      <div className="relative group">
                          <input 
                            type="range" 
                            min={v.min} 
                            max={v.max} 
                            step={v.id === "temp" ? 0.1 : 1}
                            value={values[v.id]}
                            onChange={(e) => handleSliderChange(v.id, parseFloat(e.target.value))}
                            className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-apple-blue"
                          />
                        </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="space-y-8">
              <Card className="apple-card border-none bg-apple-blue p-8 text-white">
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Activity size={32} />
                    <h3 className="text-2xl font-bold">Nursing Significance</h3>
                  </div>
                  <p className="text-white/80 leading-relaxed">
                    Based on these readings, your patient shows {getStatus("pulse", values.pulse) === "high" ? "tachycardia" : getStatus("pulse", values.pulse) === "low" ? "bradycardia" : "a healthy heart rate"}. 
                    Significant changes in pulse often precede other physical symptoms of distress.
                  </p>
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
                    <h4 className="font-bold flex items-center gap-2 mb-2">
                      <AlertCircle size={18} />
                      Clinical Insight: Pulse Deficit
                    </h4>
                    <p className="text-sm text-white/70">
                      The difference between the apical and radial pulse rates. If significant, it may indicate that the heart is not pumping effectively.
                    </p>
                  </div>
                  <Button className="w-full bg-white text-apple-blue hover:bg-white/90 rounded-2xl font-bold">
                    Review Procedure Guidelines
                  </Button>
                </div>
              </Card>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">Recommended Resources</h3>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { title: "Manual BP Technique", time: "4m" },
                    { title: "Interpreting O2 Sat values", time: "6m" },
                  ].map((res, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-card border border-border rounded-2xl hover:bg-secondary/30 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
                          <CheckCircle2 size={20} className="text-apple-blue" />
                        </div>
                        <span className="font-medium">{res.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{res.time} video</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
