"use client"

import React from "react"
import Link from "next/link"
import { 
  Menu, 
  X, 
  ArrowRight, 
  Activity, 
  BookOpen, 
  ClipboardList, 
  FileText, 
  Pill, 
  UserCircle,
  ShieldCheck,
  Brain,
  Zap,
  TrendingUp,
  LayoutDashboard,
  Stethoscope
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
}

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-[#fbfbfd]">
            {/* Header */}
            <header className="sticky top-0 z-50 glass border-b border-border/50 py-4 px-6 md:px-10 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-2xl font-bold tracking-tight text-apple-blue">
                        NurseCore
                    </Link>
                    <nav className="hidden md:flex items-center gap-6">
                        {["Home", "Modules", "Skills Lab", "Resources", "Uploads", "About"].map(link => (
                            <Link key={link} href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                                {link}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex items-center gap-3">
                    <Link href="/dashboard">
                        <Button variant="apple" className="rounded-full shadow-apple px-6">
                            Start Learning
                        </Button>
                    </Link>
                    <button className="md:hidden p-2">
                        <Menu size={24} />
                    </button>
                </div>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative py-24 md:py-40 overflow-hidden px-6">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-apple-blue/5 via-transparent to-transparent pointer-events-none" />
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-4xl mx-auto text-center space-y-8"
                    >
                        <h1 className="text-5xl md:text-7xl font-heavy tracking-tight leading-[1.1]">
                            Learn Nursing <br />
                            <span className="text-apple-blue">the Smart Way</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-apple-gray max-w-2xl mx-auto leading-relaxed">
                            Interactive, practical, and designed for student nurses at Gokwe North School of Nursing.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                            <Link href="/dashboard">
                                <Button size="pill" variant="apple" className="text-lg h-14 group">
                                    Start Learning 
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Button size="pill" variant="outline" className="text-lg h-14 px-10">
                                Explore Modules
                            </Button>
                        </div>
                    </motion.div>
                </section>

                {/* Features Section */}
                <section className="py-24 px-6 md:px-10 bg-white">
                    <div className="max-w-7xl mx-auto space-y-16">
                        <div className="text-center space-y-4">
                            <h2 className="text-xs font-bold uppercase tracking-widest text-apple-blue">Platform Features</h2>
                            <p className="text-3xl md:text-4xl font-bold tracking-tight">Everything you need to excel</p>
                        </div>
                        <motion.div 
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                        >
                            {[
                                { 
                                    title: "Interactive Learning", 
                                    description: "Understand concepts like vital signs through guided simulations.",
                                    icon: Activity,
                                    color: "bg-red-500"
                                },
                                { 
                                    title: "Clinical Skills", 
                                    description: "Learn the science behind bed making and patient positioning.",
                                    icon: Stethoscope,
                                    color: "bg-apple-blue"
                                },
                                { 
                                    title: "Smart Resources", 
                                    description: "Access lab values and nursing guides in one simplified place.",
                                    icon: FileText,
                                    color: "bg-apple-indigo"
                                },
                                { 
                                    title: "Upload & Share", 
                                    description: "Upload and download learning materials in multiple formats.",
                                    icon: Zap,
                                    color: "bg-apple-green"
                                }
                            ].map((feature, idx) => (
                                <motion.div key={idx} variants={item}>
                                    <Card className="apple-card p-8 h-full border-none bg-[#fbfbfd] hover:scale-[1.02]">
                                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6", feature.color)}>
                                            <feature.icon size={28} />
                                        </div>
                                        <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed text-sm">
                                            {feature.description}
                                        </p>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Modules Preview */}
                <section className="py-24 px-6 md:px-10">
                    <div className="max-w-7xl mx-auto space-y-16">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div className="space-y-4">
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Core Learning Areas</h2>
                                <p className="text-muted-foreground max-w-xl">Comprehensive modules covering the entire first-year nursing curriculum.</p>
                            </div>
                            <Button variant="ghost" className="text-apple-blue font-bold px-0">
                                View Full Syllabus <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { title: "Fundamentals", icon: BookOpen, desc: "Process, ethics, and patient rights." },
                                { title: "Vital Signs", icon: Activity, desc: "Heart rate, BP, and O2 levels." },
                                { title: "Nursing Skills", icon: ClipboardList, desc: "Practical procedure demonstrations." },
                                { title: "Drug Administration", icon: Pill, desc: "Dosage math and safety rules." },
                                { title: "Lab Values", icon: FileText, desc: "Quick-reference reference cards." },
                                { title: "Assessment", icon: UserCircle, desc: "Head-to-toe clinical check-ups." },
                            ].map((mod, i) => (
                                <Card key={i} className="apple-card border-none p-2 overflow-hidden group cursor-pointer">
                                    <div className="p-6 space-y-4">
                                        <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center group-hover:bg-apple-blue group-hover:text-white transition-colors">
                                            <mod.icon size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg">{mod.title}</h4>
                                            <p className="text-sm text-muted-foreground mt-1">{mod.desc}</p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Section */}
                <section className="py-24 px-6 md:px-10 bg-white">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl font-bold tracking-tight">Why NurseCore?</h2>
                            <div className="space-y-6">
                                {[
                                    "Built specifically for Gokwe North student nurses",
                                    "Simplifies complex biological and clinical concepts",
                                    "Evidence-based nursing science for practical application",
                                    "Encourages critical thinking over rote memorization"
                                ].map((point, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-6 h-6 rounded-full bg-apple-green/10 flex items-center justify-center text-apple-green shrink-0 mt-1">
                                            <ShieldCheck size={16} />
                                        </div>
                                        <p className="font-medium text-lg text-apple-gray">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative aspect-square md:aspect-video lg:aspect-square bg-secondary rounded-[48px] overflow-hidden p-12 flex items-center justify-center">
                            <motion.div 
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <Brain size={240} className="text-apple-indigo opacity-20" />
                            </motion.div>
                            <div className="absolute inset-0 bg-gradient-to-tr from-apple-indigo/20 to-transparent pointer-events-none" />
                        </div>
                    </div>
                </section>

                {/* Skill Spotlight */}
                <section className="py-24 px-6 md:px-10">
                    <div className="max-w-4xl mx-auto">
                        <Card className="apple-card border-none bg-apple-blue p-10 md:p-16 text-white text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Activity size={180} />
                            </div>
                            <div className="space-y-8 relative z-10">
                                <div className="space-y-2">
                                    <p className="text-xs font-black uppercase tracking-[0.3em] opacity-70">Featured Skill Spotlight</p>
                                    <h2 className="text-4xl md:text-5xl font-bold">Vital Signs</h2>
                                </div>
                                <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto italic">
                                    &quot;Vital signs are the objective data that indicate the state of a patient&apos;s essential body functions.&quot;
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                                    {[
                                        { label: "Pulse", val: "60-100", unit: "bpm" },
                                        { label: "BP", val: "120/80", unit: "mmHg" },
                                        { label: "Temp", val: "36.5-37.2", unit: "°C" },
                                        { label: "O2 Sat", val: "95-100", unit: "%" },
                                    ].map((v, i) => (
                                        <div key={i} className="space-y-1">
                                            <p className="text-[10px] uppercase font-bold opacity-60">{v.label}</p>
                                            <p className="text-xl font-bold tabular-nums">{v.val}</p>
                                            <p className="text-[10px] uppercase font-bold opacity-40">{v.unit}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 p-6 bg-white/10 rounded-3xl border border-white/20 text-left">
                                    <h4 className="font-bold flex items-center gap-2 mb-2">
                                        <ShieldCheck size={18} />
                                        Clinical Significance
                                    </h4>
                                    <p className="text-sm text-white/70">
                                        In Zimbabwe&apos;s healthcare context, monitoring vital signs is the first line of defense in identifying sepsis, shock, or cardiorespiratory distress.
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="py-24 px-6 text-center space-y-10">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                        Start your journey to <br /> becoming a confident nurse
                    </h2>
                    <Link href="/dashboard">
                        <Button size="pill" variant="apple" className="text-xl h-16 px-12 shadow-apple-lg">
                            Get Started Now
                        </Button>
                    </Link>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-border/50 py-20 px-6 md:px-10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold tracking-tight text-apple-gray">NurseCore</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Excellence in nursing education. Empowering students at Gokwe North School of Nursing.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-apple-gray">Quick Links</h4>
                        <div className="flex flex-col gap-2">
                            {["Modules", "Skills", "Resources", "Uploads"].map(link => (
                                <Link key={link} href="#" className="text-sm text-muted-foreground hover:text-apple-blue transition-colors">{link}</Link>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-apple-gray">Contact</h4>
                        <div className="text-sm text-muted-foreground space-y-2">
                            <p>Gokwe North, Midlands</p>
                            <p>Zimbabwe</p>
                            <p>info@nursecore.gk</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-apple-gray">Connect</h4>
                        <div className="flex gap-4">
                            {/* Social Placeholders */}
                            <div className="w-10 h-10 rounded-full bg-secondary" />
                            <div className="w-10 h-10 rounded-full bg-secondary" />
                            <div className="w-10 h-10 rounded-full bg-secondary" />
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-border/30 text-center">
                    <p className="text-xs text-muted-foreground">
                        All rights reserved © Mugove Chakoma | {new Date().getFullYear()}
                    </p>
                </div>
            </footer>
        </div>
    )
}

