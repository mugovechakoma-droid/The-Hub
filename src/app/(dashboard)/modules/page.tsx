"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  Search, 
  Filter, 
  BookOpen, 
  Activity, 
  ClipboardList, 
  Pill, 
  FileText, 
  UserCircle, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  Star, 
  ArrowUpRight,
  Bell,
  SearchIcon,
  LayoutGrid
 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Progress } from "@/components/ui/Progress"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const modules = [
  {
    id: "fundamentals",
    title: "Fundamentals of Nursing",
    description: "Nursing process (ADPIE), ethics, patient rights, and professional standards.",
    icon: BookOpen,
    progress: 85,
    category: "Fundamentals",
    color: "bg-apple-blue",
    href: "/overview"
  },
  {
    id: "vitals",
    title: "Vital Signs",
    description: "Measure and interpret pulse, BP, temp, and respiration with normal ranges.",
    icon: Activity,
    progress: 45,
    category: "Assessments",
    color: "bg-red-500",
    href: "/modules/vitals",
    hint: "Normal BP: 120/80 mmHg"
  },
  {
    id: "skills",
    title: "Basic Nursing Skills",
    description: "Master bed making, hygiene, and positioning with clinical rationales.",
    icon: ClipboardList,
    progress: 20,
    category: "Skills",
    color: "bg-apple-indigo",
    href: "/modules/skills"
  },
  {
    id: "drug-admin",
    title: "Drug Administration",
    description: "Learn safe medication practices, dosage calculations, and the 6 rights.",
    icon: Pill,
    progress: 0,
    category: "Pharmacology",
    color: "bg-apple-green",
    href: "/modules/drug-admin"
  },
  {
    id: "labs",
    title: "Lab Values",
    description: "Quick-reference cards for electrolytes, CBC, and renal function tests.",
    icon: FileText,
    progress: 10,
    category: "Assessments",
    color: "bg-orange-500",
    href: "/modules/labs"
  },
  {
    id: "assessment",
    title: "Head-to-Toe Assessment",
    description: "Complete systematic physical examination guide for critical care.",
    icon: UserCircle,
    progress: 5,
    category: "Assessments",
    color: "bg-apple-gray",
    href: "/modules/assessment"
  }
]

const categories = ["All", "Fundamentals", "Skills", "Pharmacology", "Assessments"]

export default function ModulesPage() {
    const [search, setSearch] = useState("")
    const [activeCategory, setActiveCategory] = useState("All")

    const filteredModules = modules.filter(m => {
        const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase()) || 
                             m.description.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = activeCategory === "All" || m.category === activeCategory
        return matchesSearch && matchesCategory
    })

    return (
        <div className="max-w-7xl mx-auto space-y-10 pb-20">
            {/* Dashboard Header */}
            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight">Welcome back, Student Nurse</h1>
                    <p className="text-lg text-muted-foreground">Continue your clinical learning journey where you left off.</p>
                </div>
                
                <Card className="apple-card border-none bg-apple-blue/5 dark:bg-apple-blue/10 p-6 flex items-center gap-8 min-w-[320px]">
                    <div className="space-y-4 flex-1">
                        <div className="flex justify-between items-end">
                            <span className="text-3xl font-bold">35%</span>
                            <span className="text-xs font-bold text-apple-blue uppercase tracking-widest">Overall Completion</span>
                        </div>
                        <div className="h-2 w-full bg-apple-blue/10 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: "35%" }}
                                className="h-full bg-apple-blue" 
                            />
                        </div>
                        <div className="flex justify-between text-xs font-medium text-muted-foreground">
                            <span>2 Modules Completed</span>
                            <span>4 In Progress</span>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Search + Filter */}
            <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-apple-blue transition-colors" />
                    <input 
                        type="text" 
                        placeholder="Search modules, topics, or skills..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-card border-none rounded-2xl py-4 pl-12 pr-6 shadow-apple focus:ring-2 focus:ring-apple-blue outline-none transition-all"
                    />
                </div>
                <div className="flex gap-2 bg-secondary/50 p-1.5 rounded-2xl overflow-x-auto max-w-full">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap",
                                activeCategory === cat 
                                    ? "bg-white dark:bg-apple-gray-2/20 text-apple-blue shadow-apple" 
                                    : "text-muted-foreground hover:bg-white/50 dark:hover:bg-white/5"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                {/* Modules Grid */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <AnimatePresence mode="popLayout">
                            {filteredModules.map((mod) => (
                                <motion.div
                                    key={mod.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Link href={mod.href}>
                                        <Card className="apple-card border-none h-full hover:scale-[1.02] transition-all cursor-pointer group relative overflow-hidden">
                                            <CardHeader className="p-8 pb-4">
                                                <div className={cn("w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-white shadow-apple relative z-10", mod.color)}>
                                                    <mod.icon size={28} />
                                                </div>
                                                <div className="space-y-1 relative z-10">
                                                    <CardTitle className="text-2xl">{mod.title}</CardTitle>
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block">
                                                        {mod.category}
                                                    </span>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="p-8 pt-0 space-y-6 relative z-10">
                                                <p className="text-muted-foreground leading-relaxed">
                                                    {mod.description}
                                                    {mod.hint && <span className="block mt-2 text-xs font-bold text-apple-blue">{mod.hint}</span>}
                                                </p>
                                                
                                                {mod.progress > 0 ? (
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between text-xs font-bold">
                                                            <span>Progress</span>
                                                            <span className="text-apple-blue">{mod.progress}%</span>
                                                        </div>
                                                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                                            <div className="h-full bg-apple-blue" style={{ width: `${mod.progress}%` }} />
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="h-1.5 w-full bg-secondary rounded-full" />
                                                )}

                                                <Button variant="apple" className="w-full rounded-2xl group-hover:bg-apple-blue-elevated transition-colors">
                                                    {mod.progress > 0 ? "Continue" : "Start Module"}
                                                </Button>
                                            </CardContent>
                                            
                                            {/* Decorative background glow */}
                                            <div className={cn("absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-10 transition-opacity group-hover:opacity-20", mod.color)} />
                                        </Card>
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Recommended Section */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold px-2">Recommended for You</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: "Review Lab Values", cat: "Assessments", icon: FileText, href: "/modules/labs" },
                                { title: "Dosage Practice", cat: "Pharmacology", icon: Pill, href: "/modules/drug-admin" },
                                { title: "Skills Lab: Vitals", cat: "Clinical Skills", icon: Star, href: "/skills-lab/vitals" }
                            ].map((rec, i) => (
                                <Link key={i} href={rec.href}>
                                    <Card className="apple-card border-none bg-secondary/30 p-6 flex flex-col gap-4 hover:bg-secondary/50 hover:scale-[1.02] cursor-pointer transition-all">
                                        <div className="p-2 bg-white dark:bg-apple-gray-2/20 backdrop-blur-xl rounded-xl w-fit">
                                            <rec.icon size={20} className="text-apple-blue" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">{rec.title}</h4>
                                            <p className="text-xs text-muted-foreground">{rec.cat}</p>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Panel */}
                <div className="space-y-8">
                    {/* Quick Access */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-black uppercase text-muted-foreground tracking-[0.2em] px-4">Quick Access</h3>
                        <div className="space-y-2">
                            {[
                                { title: "Skills Lab: Vitals", sub: "Recently Viewed", icon: Clock, href: "/skills-lab/vitals" },
                                { title: "File Manager", sub: "Uploads & Downloads", icon: FileText, href: "/files" },
                                { title: "Modules Hub", sub: "All Learning Areas", icon: LayoutGrid, href: "/modules" },
                                { title: "Assessment Quiz", sub: "Head-to-Toe", icon: Star, href: "/modules/assessment" }
                            ].map((item, i) => (
                                <Link key={i} href={item.href}>
                                    <div className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-card hover:shadow-apple transition-all group text-left cursor-pointer">
                                        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-apple-blue/10 group-hover:text-apple-blue transition-colors">
                                            <item.icon size={18} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold leading-tight">{item.title}</p>
                                            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-0.5">{item.sub}</p>
                                        </div>
                                        <ChevronRight className="ml-auto w-4 h-4 text-muted-foreground/30" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Overall Progress Circle (Mini) */}
                    <Card className="apple-card border-none bg-apple-indigo text-white p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <TrendingUp size={120} />
                        </div>
                        <div className="space-y-6 relative z-10">
                            <h4 className="font-bold text-lg">Goal Tracking</h4>
                            <p className="text-sm text-white/70">
                                You are 35% through your nursing fundamentals. Stay consistent!
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="h-16 w-16 rounded-full border-4 border-white/20 flex items-center justify-center relative">
                                    <span className="text-sm font-black">35%</span>
                                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                                        <circle 
                                            cx="32" cy="32" r="28" 
                                            fill="none" stroke="currentColor" 
                                            strokeWidth="4" 
                                            strokeDasharray="175.9" 
                                            strokeDashoffset={175.9 * (1 - 0.35)}
                                            className="text-white"
                                        />
                                    </svg>
                                </div>
                                <div className="space-y-1">
                                    <p className="font-bold">Next Milestone</p>
                                    <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Fundamentals Level 1</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function TrendingUp(props: React.SVGProps<SVGSVGElement> & { size?: number | string }) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    )
}
