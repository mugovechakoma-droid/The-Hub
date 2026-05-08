"use client"

import React from "react"
import Link from "next/link"
import { 
  Activity, 
  Heart,
  BedDouble,
  User,
  Stethoscope,
  ArrowRight, 
  CheckCircle2,
  Lock
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const skills = [
  {
    id: "vitals",
    title: "Vital Signs Assessment",
    description: "Master the systematic measurement of pulse, blood pressure, respiration, temperature, and SpO₂.",
    icon: Activity,
    time: "20 min",
    level: "Beginner",
    href: "/skills-lab/vitals",
    color: "bg-red-500",
    available: true
  },
  {
    id: "pulse",
    title: "Pulse Measurement",
    description: "Deep-dive into radial pulse assessment — technique, rationale, rhythm interpretation, and clinical significance.",
    icon: Heart,
    time: "15 min",
    level: "Beginner",
    href: "/skills-lab/pulse",
    color: "bg-apple-blue",
    available: true
  },
  {
    id: "bed-making",
    title: "Surgical Bed Making",
    description: "Aseptic techniques for preparing surgical, unoccupied, and occupied beds with clinical rationale.",
    icon: BedDouble,
    time: "30 min",
    level: "Intermediate",
    href: "#",
    color: "bg-apple-indigo",
    available: false
  },
  {
    id: "hygiene",
    title: "Patient Hygiene & Grooming",
    description: "Bed baths, oral care, hair care, and skin integrity maintenance with infection-prevention principles.",
    icon: User,
    time: "45 min",
    level: "Beginner",
    href: "#",
    color: "bg-apple-green",
    available: false
  },
]

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { y: 16, opacity: 0 }, show: { y: 0, opacity: 1 } }

export default function SkillsLabPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Skills Lab</h1>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
          Practical, evidence-based clinical procedures. Each skill combines step-by-step guidance, video demonstration, and nursing science rationale.
        </p>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2 text-apple-green font-semibold">
            <div className="w-2 h-2 rounded-full bg-apple-green" />
            {skills.filter(s => s.available).length} Available
          </div>
          <div className="flex items-center gap-2 text-muted-foreground font-semibold">
            <Lock size={14} />
            {skills.filter(s => !s.available).length} Coming Soon
          </div>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {skills.map((skill) => (
          <motion.div key={skill.id} variants={item}>
            <Link href={skill.href} className={cn(!skill.available && "pointer-events-none")}>
              <Card className={cn(
                "apple-card border-none h-full transition-all cursor-pointer group overflow-hidden",
                skill.available ? "hover:scale-[1.02]" : "opacity-60"
              )}>
                <CardHeader className="p-8 pb-4">
                  <div className="flex justify-between items-start">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-apple transition-transform group-hover:scale-110", skill.color)}>
                      <skill.icon size={28} />
                    </div>
                    {!skill.available && (
                      <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground bg-secondary px-2.5 py-1.5 rounded-lg">
                        <Lock size={10} /> Coming Soon
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-2xl leading-tight">{skill.title}</CardTitle>
                    <div className="flex gap-2 pt-1">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg bg-secondary text-muted-foreground">{skill.level}</span>
                      <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg bg-secondary text-muted-foreground">{skill.time}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  <p className="text-muted-foreground text-sm leading-relaxed">{skill.description}</p>
                  {skill.available ? (
                    <div className={cn(
                      "flex items-center gap-2 font-bold text-sm transition-colors",
                      skill.color.replace("bg-", "text-")
                    )}>
                      Start Skill <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 font-bold text-sm text-muted-foreground">
                      <Lock size={14} /> Not yet available
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
