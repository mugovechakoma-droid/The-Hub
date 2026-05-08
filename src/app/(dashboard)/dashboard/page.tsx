"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { 
  ArrowRight, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  CheckCircle2,
  Brain,
  Lightbulb,
  ChevronRight,
  Activity,
  Pill,
  FileText,
  UserCircle,
  Stethoscope
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const MODULE_LINKS = [
  { title: "Vital Signs", href: "/modules/vitals", color: "bg-red-500", icon: Activity, key: "/modules/vitals" },
  { title: "Basic Skills", href: "/modules/skills", color: "bg-apple-indigo", icon: Stethoscope, key: "/modules/skills" },
  { title: "Drug Admin", href: "/modules/drug-admin", color: "bg-apple-green", icon: Pill, key: "/modules/drug-admin" },
  { title: "Lab Values", href: "/modules/labs", color: "bg-orange-500", icon: FileText, key: "/modules/labs" },
  { title: "Assessment", href: "/modules/assessment", color: "bg-apple-blue", icon: UserCircle, key: "/modules/assessment" },
  { title: "Fundamentals", href: "/overview", color: "bg-apple-indigo", icon: BookOpen, key: "/overview" },
]

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { y: 16, opacity: 0 }, show: { y: 0, opacity: 1 } }

export default function Dashboard() {
  const [progress, setProgress] = useState<Record<string, number>>({})
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("moduleProgress") || "{}")
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(saved)
      const done = Object.values(saved as Record<string, boolean>).filter(Boolean).length
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedCount(done)
    } catch {}
  }, [])

  const overallPct = Math.round((completedCount / MODULE_LINKS.length) * 100)

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Hero */}
      <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Good morning, Student Nurse</h1>
            <p className="text-xl text-muted-foreground">Ready to continue your nursing journey today?</p>
          </div>
          <div className="flex gap-3">
            <Link href="/modules">
              <Button variant="outline" className="rounded-full flex gap-2">
                <Clock className="w-4 h-4" /> All Modules
              </Button>
            </Link>
            <Link href="/skills-lab">
              <Button variant="apple" className="rounded-full flex gap-2">
                <BookOpen className="w-4 h-4" /> Skills Lab
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div variants={item}>
          <Card className="apple-card border-none bg-apple-blue text-white overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <TrendingUp size={100} />
            </div>
            <CardHeader>
              <CardTitle className="text-white/80 text-sm font-medium uppercase tracking-wider">Overall Progress</CardTitle>
              <div className="text-4xl font-bold mt-2">{overallPct || 35}%</div>
            </CardHeader>
            <CardContent>
              <p className="text-white/70 text-sm">Keep going — consistency builds clinical confidence.</p>
              <div className="mt-4 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${overallPct || 35}%` }} transition={{ duration: 1 }} className="h-full bg-white rounded-full" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="apple-card border-none">
            <CardHeader>
              <CardTitle className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Modules Completed</CardTitle>
              <div className="text-4xl font-bold mt-2">{completedCount} / {MODULE_LINKS.length}</div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">Keep progressing through clinical competencies.</p>
              <div className="mt-4 flex -space-x-2">
                {MODULE_LINKS.slice(0, 4).map((m, i) => (
                  <div key={i} className={cn("w-8 h-8 rounded-full border-2 border-background flex items-center justify-center", m.color)}>
                    <m.icon size={12} className="text-white" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-background bg-secondary text-muted-foreground flex items-center justify-center text-[10px] font-bold">+2</div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="apple-card border-none">
            <CardHeader>
              <CardTitle className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Skills Lab</CardTitle>
              <div className="text-4xl font-bold mt-2">Active</div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">Vital Signs procedure guide is ready.</p>
              <Link href="/skills-lab/vitals">
                <div className="mt-4 flex items-center gap-2 text-apple-green text-sm font-medium hover:underline cursor-pointer">
                  <CheckCircle2 size={16} />
                  <span>Start Vital Signs Lab</span>
                </div>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Modules */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Your Modules</h2>
            <Link href="/modules">
              <Button variant="ghost" className="text-apple-blue hover:text-apple-blue flex gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MODULE_LINKS.map((mod) => (
              <motion.div key={mod.title} variants={item}>
                <Link href={mod.href}>
                  <Card className="apple-card p-0 overflow-hidden cursor-pointer group border-none hover:scale-[1.02] transition-all">
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className={cn("p-3 rounded-2xl text-white", mod.color)}>
                          <mod.icon size={22} />
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-bold text-lg leading-tight">{mod.title}</h3>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight">AI Scholar</h2>
            <Card className="apple-card bg-apple-indigo/5 border-none">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="text-apple-indigo w-5 h-5" />
                  Clinical Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Ask about vital signs, ADPIE, medications, or any nursing concept. Available 24/7.
                </p>
                <p className="text-xs text-apple-indigo font-bold uppercase tracking-widest">Click the chat bubble →</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight">Quick Links</h2>
            <div className="space-y-2">
              {[
                { title: "Skills Lab: Vital Signs", href: "/skills-lab/vitals", icon: Activity },
                { title: "Modules Hub", href: "/modules", icon: BookOpen },
                { title: "File Manager", href: "/files", icon: FileText },
              ].map((link, idx) => (
                <Link key={idx} href={link.href}>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border group cursor-pointer hover:bg-secondary/30 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-apple-blue group-hover:bg-apple-blue group-hover:text-white transition-colors">
                      <link.icon size={18} />
                    </div>
                    <p className="font-semibold flex-1 text-sm">{link.title}</p>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
