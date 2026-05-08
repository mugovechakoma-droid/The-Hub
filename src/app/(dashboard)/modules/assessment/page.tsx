"use client"

import React, { useState } from "react"
import { 
  UserCircle, 
  Stethoscope, 
  CheckCircle2, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp,
  Eye,
  Hand,
  Search,
  Check
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const assessmentSteps = [
  {
    id: "general",
    title: "General Survey",
    description: "Overall appearance, mental status, and comfort.",
    tags: ["Inspect"],
    checks: [
        "Patient appears stated age",
        "Level of consciousness: Alert & Oriented",
        "Facial symmetry",
        "Personal hygiene and grooming"
    ]
  },
  {
    id: "neurological",
    title: "Neurological",
    description: "Pupil response, motor function, and sensation.",
    tags: ["Inspect", "Palpate"],
    checks: [
        "PERRLA (Pupils Equal, Round, Reactive to Light)",
        "Grip strength (Equal bilaterally)",
        "Sensation in extremities",
        "Speech clarity"
    ]
  },
  {
      id: "cardiovascular",
      title: "Cardiovascular",
      description: "Heart sounds, pulses, and circulation.",
      tags: ["Auscultate", "Palpate"],
      checks: [
          "Apical pulse (rate and rhythm)",
          "Peripheral pulses (Radial, Pedal)",
          "Capillary refill (< 2 seconds)",
          "Edema check (Lower extremities)"
      ]
  }
]

export default function AssessmentPage() {
    const [expanded, setExpanded] = useState<string | null>("general")
    const [completedChecks, setCompletedChecks] = useState<Set<string>>(new Set())

    const toggleCheck = (check: string) => {
        const next = new Set(completedChecks)
        if (next.has(check)) next.delete(check)
        else next.add(check)
        setCompletedChecks(next)
    }

    return (
        <div className="max-w-5xl mx-auto space-y-10 pb-20">
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-apple-gray">
                    <span className="text-sm">Modules</span>
                    <ChevronRight size={14} />
                    <span className="text-sm font-medium text-foreground">Assessment</span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight">Head-to-Toe Assessment</h1>
                <p className="text-lg text-muted-foreground">Comprehensive physical examination checklist for student nurses.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    {assessmentSteps.map((step) => (
                        <Card key={step.id} className={cn(
                            "apple-card border-none transition-all duration-500",
                            expanded === step.id ? "ring-2 ring-apple-blue shadow-apple-lg" : "hover:bg-secondary/20"
                        )}>
                            <button 
                                onClick={() => setExpanded(expanded === step.id ? null : step.id)}
                                className="w-full text-left p-6"
                            >
                                <div className="flex justify-between items-center">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-xl font-bold">{step.title}</h3>
                                            <div className="flex gap-1">
                                                {step.tags.map(t => (
                                                    <span key={t} className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-secondary text-muted-foreground border border-border">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{step.description}</p>
                                    </div>
                                    <div className="p-2 rounded-full bg-secondary hover:bg-apple-gray-5 transition-colors">
                                        {expanded === step.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </div>
                                </div>
                            </button>

                            <AnimatePresence>
                                {expanded === step.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <CardContent className="p-8 pt-0 space-y-4">
                                            <div className="h-[1px] bg-border mb-6" />
                                            {step.checks.map((check) => (
                                                <div 
                                                    key={check} 
                                                    onClick={() => toggleCheck(check)}
                                                    className="flex items-center gap-4 group cursor-pointer"
                                                >
                                                    <div className={cn(
                                                        "w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center",
                                                        completedChecks.has(check) ? "bg-apple-blue border-apple-blue" : "border-border group-hover:border-apple-blue/50"
                                                    )}>
                                                        {completedChecks.has(check) && <Check size={14} className="text-white" />}
                                                    </div>
                                                    <span className={cn(
                                                        "text-base transition-all",
                                                        completedChecks.has(check) ? "text-muted-foreground line-through decoration-apple-blue/30" : "text-foreground font-medium"
                                                    )}>
                                                        {check}
                                                    </span>
                                                </div>
                                            ))}
                                            <div className="pt-8 flex justify-end">
                                                <Button variant="ghost" className="text-apple-blue font-bold flex gap-2">
                                                    Add Assessment Note
                                                    <ChevronRight size={16} />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Card>
                    ))}
                </div>

                <div className="space-y-8">
                    <Card className="apple-card border-none bg-secondary/30 p-8 text-center space-y-6">
                        <div className="relative mx-auto w-40 h-80 bg-white/50 rounded-3xl flex items-center justify-center overflow-hidden border border-border shadow-inner">
                            <UserCircle size={200} className="text-apple-blue/20 absolute -bottom-10" />
                            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-4 h-4 bg-apple-blue rounded-full shadow-lg ring-4 ring-apple-blue/20" />
                            <div className="absolute top-32 left-1/2 -translate-x-1/2 w-4 h-4 bg-destructive rounded-full shadow-lg ring-4 ring-destructive/20 animate-pulse" />
                            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-4 h-4 bg-apple-green rounded-full shadow-lg ring-4 ring-apple-green/20" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-lg font-bold">Body Points Map</h3>
                            <p className="text-xs text-muted-foreground">Tap on points in the diagram to jump to the corresponding assessment group.</p>
                        </div>
                    </Card>

                    <Card className="apple-card border-none bg-apple-blue text-white p-8">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xl font-bold">Daily Evaluation</h3>
                            <p className="text-sm text-white/80">You&apos;ve completed 8 checks in your General Survey module today.</p>
                            <div className="flex items-end gap-2">
                                <span className="text-4xl font-black">65%</span>
                                <span className="text-xs font-bold uppercase opacity-60 mb-2">Completion</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
