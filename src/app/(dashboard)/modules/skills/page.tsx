"use client"

import React, { useState } from "react"
import { 
  Stethoscope, 
  Info, 
  CheckCircle, 
  ChevronRight, 
  Bed, 
  User, 
  Layers, 
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Brain
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const skills = [
  {
    id: "bed-making",
    title: "Bed Making (Occupied/Unoccupied)",
    icon: Bed,
    description: "Maintaining a clean, comfortable, and safe environment for patients.",
    science: [
      { point: "Prevents Infection", text: "Clean linens reduce moisture and microbial growth." },
      { point: "Promotes Circulation", text: "Removing wrinkles prevents localized pressure and friction." },
      { point: "Patient Comfort", text: "Psychological well-being is enhanced in a neat environment." }
    ],
    steps: [
      { step: "Assemble equipment", details: "Linens, pillowcases, laundry bag." },
      { step: "Perform hand hygiene", details: "Essential to prevent cross-contamination." },
      { step: "Place bottom sheet", details: "Ensure tight mitred corners to prevent wrinkles." },
      { step: "Apply draw sheet", details: "Useful for patient repositioning." },
      { step: "Final check", details: "Ensure bedside rails are up and call bell is within reach." }
    ]
  },
  {
    id: "hygiene",
    title: "Patient Hygiene & Skin Care",
    icon: User,
    description: "Assisting patients with bathing and grooming to maintain health.",
    science: [
      { point: "Skin Integrity", text: "Removes dead skin cells and encourages new cell growth." },
      { point: "Improved Circulation", text: "Wiping motions stimulate blood flow towards the heart." },
      { point: "Infection Control", text: "Reduces transient bacteria presence on skin." }
    ],
    steps: [
      { step: "Explain procedure", details: "Ensures cooperation and reduces anxiety." },
      { step: "Provide privacy", details: "Maintains patient dignity (close curtains/doors)." },
      { step: "Maintain warmth", details: "Expose only the body part being washed." },
      { step: "Work systematically", details: "Clean to dirty, top to bottom (face first)." }
    ]
  }
]

export default function NursingSkillsPage() {
  const [activeSkill, setActiveSkill] = useState(skills[0])
  const [showScience, setShowScience] = useState(false)

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-apple-gray">
          <span className="text-sm">Modules</span>
          <ChevronRight size={14} />
          <span className="text-sm font-medium text-foreground">Basic Nursing Skills</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Clinical Skills Mastery</h1>
        <p className="text-lg text-muted-foreground">Bridging procedural steps with nursing science.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-3">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-4">Categories</p>
          {skills.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveSkill(s)
                setShowScience(false)
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-sm font-medium",
                activeSkill.id === s.id 
                    ? "bg-apple-blue text-white shadow-apple" 
                    : "bg-secondary/50 text-foreground hover:bg-secondary"
              )}
            >
              <s.icon size={18} />
              {s.title.split(" (")[0]}
            </button>
          ))}
        </div>

        <div className="md:col-span-3 space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <Card className="apple-card border-none overflow-hidden pb-4">
                <CardHeader className="bg-secondary/30 p-8 border-b border-border">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-apple-blue/10 text-apple-blue rounded-2xl">
                                <activeSkill.icon size={24} />
                            </div>
                            <CardTitle className="text-2xl">{activeSkill.title}</CardTitle>
                        </div>
                      <CardDescription className="text-base text-muted-foreground">
                        {activeSkill.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold">Procedure Steps</h3>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setShowScience(!showScience)}
                      className={cn(
                        "rounded-full flex gap-2 transition-all",
                        showScience ? "bg-apple-indigo text-white border-transparent" : "text-apple-indigo"
                      )}
                    >
                      <Brain size={16} />
                      {showScience ? "Hide Nursing Science" : "Show Why We Do This"}
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {activeSkill.steps.map((step, idx) => (
                      <div key={idx} className="flex gap-4 group">
                        <div className="flex flex-col items-center">
                          <div className={cn(
                            "w-8 h-8 rounded-full border-2 border-apple-blue/20 flex items-center justify-center text-xs font-bold text-apple-blue group-hover:bg-apple-blue group-hover:text-white transition-colors",
                            idx === activeSkill.steps.length - 1 ? "" : "after:content-[''] after:w-[2px] after:h-full after:bg-apple-blue/10 after:mt-4 grow"
                          )}>
                            {idx + 1}
                          </div>
                        </div>
                        <div className="pb-8 space-y-1">
                          <p className="font-bold text-lg">{step.step}</p>
                          <p className="text-sm text-muted-foreground">{step.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <AnimatePresence>
                {showScience && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {activeSkill.science.map((s, i) => (
                                <Card key={i} className="apple-card border-none bg-apple-indigo/5 p-6 space-y-4">
                                    <div className="w-10 h-10 bg-apple-indigo/10 text-apple-indigo rounded-xl flex items-center justify-center">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-apple-indigo">{s.point}</h4>
                                        <p className="text-sm text-muted-foreground">{s.text}</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </motion.div>
                )}
              </AnimatePresence>

              <Card className="apple-card border-none bg-apple-blue text-white p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/10 rounded-2xl">
                            <Stethoscope size={24} />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase opacity-80 tracking-widest">Clinical Tip</p>
                            <p className="font-medium text-lg leading-tight">Always maintain ergonomic posture to avoid lower back strain.</p>
                        </div>
                    </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
