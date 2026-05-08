"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Activity, 
  ChevronDown, 
  ChevronUp, 
  Play, 
  BookOpen, 
  ShieldCheck, 
  Info, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight,
  HelpCircle,
  Timer,
  BarChart3,
  Stethoscope
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const procedureSteps = [
  { id: 1, title: "Perform hand hygiene", desc: "Wash hands or sanitize before patient contact to prevent cross-infection." },
  { id: 2, title: "Introduce yourself and identify the patient", desc: "Confirm name and date of birth to ensure right patient." },
  { id: 3, title: "Explain the procedure", desc: "Use simple, non-medical language to gain consent and reduce anxiety." },
  { id: 4, title: "Ensure patient comfort and privacy", desc: "Position patient appropriately and close curtains." },
  { id: 5, title: "Measure temperature", desc: "Use digital thermometer (oral/axillary/tympanic) according to hospital policy." },
  { id: 6, title: "Assess pulse", desc: "Use radial artery. Count for 60 seconds (or 30 × 2 if regular)." },
  { id: 7, title: "Measure respiratory rate", desc: "Observe chest movement discreetly. Count for 60 seconds." },
  { id: 8, title: "Measure blood pressure", desc: "Apply cuff correctly using appropriate size. Record systolic/diastolic." },
  { id: 9, title: "Check oxygen saturation", desc: "Use pulse oximeter on finger to measure SpO₂." },
  { id: 10, title: "Document findings accurately", desc: "Record values immediately and report abnormalities to senior staff." }
]

const quizQuestions = [
  {
    id: 1,
    q: "What is the normal adult resting pulse range?",
    options: ["40-60 bpm", "60-100 bpm", "100-120 bpm", "120-140 bpm"],
    correct: 1
  },
  {
    id: 2,
    q: "What is the first step in the Vital Signs assessment procedure?",
    options: ["Introduce yourself", "Identify the patient", "Explain procedure", "Perform hand hygiene"],
    correct: 3
  },
  {
    id: 3,
    q: "A low SpO₂ reading (below 95%) typically indicates:",
    options: ["Hypertension", "Hypoxia", "Hyperthermia", "Bradycardia"],
    correct: 1
  }
]

export default function SkillsLabVitalsPage() {
    const [expandedStep, setExpandedStep] = useState<number | null>(1)
    const [quizState, setQuizState] = useState<Record<number, number | null>>({})
    const [quizSubmitted, setQuizSubmitted] = useState(false)
    const [completed, setCompleted] = useState(false)

    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem("moduleProgress") || "{}")
            // eslint-disable-next-line react-hooks/set-state-in-effect
            if (saved["/skills-lab/vitals"]) setCompleted(true)
        } catch {}
    }, [])

    const score = quizSubmitted
        ? quizQuestions.filter(q => quizState[q.id] === q.correct).length
        : null

    const markCompleted = () => {
        try {
            const saved = JSON.parse(localStorage.getItem("moduleProgress") || "{}")
            saved["/skills-lab/vitals"] = true
            localStorage.setItem("moduleProgress", JSON.stringify(saved))
            setCompleted(true)
        } catch {}
    }

    const handleQuizSelect = (qId: number, optIdx: number) => {
        if (quizSubmitted) return
        setQuizState(prev => ({ ...prev, [qId]: optIdx }))
    }

    return (
        <div className="max-w-5xl mx-auto space-y-12 pb-32">
            {/* Header section */}
            <div className="space-y-6">
                <Link href="/modules" className="flex items-center gap-2 text-sm font-bold text-apple-gray hover:text-apple-blue transition-colors">
                    <ArrowLeft size={16} />
                    Back to Modules
                </Link>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-3">
                        <h1 className="text-5xl font-heavy tracking-tight text-foreground">Vital Signs Assessment</h1>
                        <p className="text-xl text-muted-foreground max-w-2xl">
                            Accurate measurement and interpretation of essential physiological parameters.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <span className="px-4 py-1.5 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-black uppercase tracking-widest">Beginner</span>
                        <span className="px-4 py-1.5 rounded-full bg-secondary text-muted-foreground text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
                            <Timer size={14} />
                            20 Min
                        </span>
                    </div>
                </div>
            </div>

            {/* Overview Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="apple-card border-none p-8 space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <Info className="text-apple-blue" size={24} />
                        Definition
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                        Vital signs are the objective data that indicate the state of a patient&apos;s essential body functions. They provide a baseline for future comparisons and signal health changes.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: "Pulse", icon: Activity },
                            { label: "Blood Pressure", icon: BarChart3 },
                            { label: "Respiration", icon: Timer },
                            { label: "Temperature", icon: Stethoscope }
                        ].map(v => (
                            <div key={v.label} className="p-4 bg-secondary/50 rounded-2xl flex items-center gap-3">
                                <v.icon size={18} className="text-apple-blue" />
                                <span className="text-sm font-bold">{v.label}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="apple-card border-none bg-apple-blue text-white p-8 space-y-6 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Activity size={180} />
                    </div>
                    <h2 className="text-2xl font-bold relative z-10">Normal Adult Ranges</h2>
                    <div className="grid grid-cols-2 gap-y-6 relative z-10">
                        {[
                            { label: "Pulse", val: "60-100", unit: "bpm" },
                            { label: "BP", val: "120/80", unit: "mmHg" },
                            { label: "Respirations", val: "12-20", unit: "/min" },
                            { label: "Temperature", val: "36.5-37.5", unit: "°C" },
                            { label: "O2 Sat (SpO₂)", val: "95-100", unit: "%" },
                        ].map(r => (
                            <div key={r.label}>
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{r.label}</p>
                                <p className="text-2xl font-bold tracking-tight">{r.val} <span className="text-sm font-medium opacity-80">{r.unit}</span></p>
                            </div>
                        ))}
                    </div>
                </Card>
            </section>

            {/* Procedure Section */}
            <section className="space-y-6">
                <div className="flex items-center justify-between px-2">
                    <h2 className="text-3xl font-bold tracking-tight">Step-by-Step Procedure</h2>
                    <span className="text-sm font-bold text-apple-gray uppercase tracking-widest">{procedureSteps.length} Steps</span>
                </div>
                <div className="space-y-3">
                    {procedureSteps.map((step) => (
                        <div key={step.id} className="group">
                            <button
                                onClick={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
                                className={cn(
                                    "w-full flex items-center gap-6 p-6 rounded-3xl transition-all text-left",
                                    expandedStep === step.id 
                                        ? "bg-card shadow-apple border border-border" 
                                        : "hover:bg-secondary/50 border border-transparent"
                                )}
                            >
                                <span className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors shrink-0",
                                    expandedStep === step.id ? "bg-apple-blue text-white" : "bg-secondary text-apple-gray group-hover:bg-apple-blue/10 group-hover:text-apple-blue"
                                )}>
                                    {step.id}
                                </span>
                                <span className="text-lg font-bold flex-1">{step.title}</span>
                                {expandedStep === step.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                            <AnimatePresence>
                                {expandedStep === step.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-8 pt-2 pl-[88px] text-muted-foreground leading-relaxed">
                                            {step.desc}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </section>

            {/* Video Section */}
            <section className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight px-2">Embedded Learning</h2>
                <Card className="apple-card border-none overflow-hidden aspect-video bg-black group relative">
                    <iframe 
                        className="w-full h-full border-none"
                        src="https://www.youtube.com/embed/SshY7UfL16E"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </Card>
            </section>

            {/* Rationale Section */}
            <section className="space-y-8">
                <h2 className="text-3xl font-bold tracking-tight px-2">Nursing Science Rationale</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        { title: "Pulse", desc: "Reflects cardiac output and circulation efficiency. Abnormalities may indicate shock, fever, or cardiac issues.", color: "bg-red-500" },
                        { title: "Blood Pressure", desc: "Measures force against arterial walls. Helps detect hypertension, hypotension, and organ perfusion status.", color: "bg-apple-blue" },
                        { title: "Respiratory Rate", desc: "Indicates respiratory function and oxygen demand. Early indicator of distress or metabolic imbalance.", color: "bg-apple-indigo" },
                        { title: "Oxygen Saturation", desc: "Measures oxygen delivery to tissues. Low levels (hypoxia) require immediate clinical attention.", color: "bg-apple-green" }
                    ].map(r => (
                        <div key={r.title} className="flex gap-6 group">
                            <div className={cn("w-1.5 h-full rounded-full shrink-0 group-hover:scale-x-150 transition-transform", r.color)} />
                            <div className="space-y-2">
                                <h4 className="text-xl font-bold">{r.title}</h4>
                                <p className="text-muted-foreground leading-relaxed">{r.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Clinical Tips */}
            <Card className="apple-card border-none bg-apple-green/5 p-10 space-y-6 border-l-8 border-apple-green">
                <h3 className="text-2xl font-bold flex items-center gap-3 text-apple-green">
                    <ShieldCheck size={28} />
                    Clinical Tips
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        "Always use correct cuff size for accurate BP readings.",
                        "Count respirations without alerting patient (minimize awareness).",
                        "Recheck abnormal readings after 1-2 minutes of rest.",
                        "Always compare current findings with patient baseline values."
                    ].map((tip, i) => (
                        <li key={i} className="flex gap-4 text-apple-gray font-medium">
                            <div className="w-1.5 h-1.5 rounded-full bg-apple-green mt-2 shrink-0" />
                            {tip}
                        </li>
                    ))}
                </ul>
            </Card>

            {/* Quiz Section */}
            <section className="space-y-8">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Quick Quiz</h2>
                    <p className="text-muted-foreground tracking-wide uppercase text-xs font-black">Test your clinical knowledge</p>
                </div>
                <div className="space-y-6">
                    {quizQuestions.map((q, idx) => (
                        <Card key={q.id} className="apple-card border-none p-8 space-y-6">
                            <div className="flex gap-4">
                                <span className="text-apple-blue font-black opacity-30 text-4xl leading-none">{idx + 1}</span>
                                <h4 className="text-xl font-bold pt-1">{q.q}</h4>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-12">
                                {q.options.map((opt, optIdx) => {
                                    const isSelected = quizState[q.id] === optIdx
                                    const isCorrect = q.correct === optIdx
                                    const showResult = quizSubmitted

                                    return (
                                        <button
                                            key={optIdx}
                                            onClick={() => handleQuizSelect(q.id, optIdx)}
                                            className={cn(
                                                "p-5 rounded-2xl text-left font-bold transition-all border-2",
                                                !showResult && isSelected ? "border-apple-blue bg-apple-blue/5" : "border-secondary bg-secondary/10",
                                                showResult && isCorrect ? "border-apple-green bg-apple-green/10 text-apple-green" : "",
                                                showResult && isSelected && !isCorrect ? "border-red-500 bg-red-500/10 text-red-500" : ""
                                            )}
                                        >
                                            <div className="flex items-center justify-between">
                                                {opt}
                                                {showResult && isCorrect && <CheckCircle2 size={20} />}
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        </Card>
                    ))}
                </div>
                <div className="flex justify-center flex-col items-center gap-4">
                    {quizSubmitted && score !== null && (
                        <div className={cn(
                            "px-8 py-4 rounded-2xl text-center font-bold",
                            score === quizQuestions.length ? "bg-apple-green/10 text-apple-green" : score > 0 ? "bg-apple-blue/10 text-apple-blue" : "bg-red-500/10 text-red-500"
                        )}>
                            You scored {score}/{quizQuestions.length} — {score === quizQuestions.length ? "Perfect! Excellent work." : "Review the rationale and try again."}
                        </div>
                    )}
                    {!quizSubmitted ? (
                        <Button 
                            onClick={() => setQuizSubmitted(true)}
                            size="pill" 
                            variant="apple" 
                            className="px-12 h-14"
                            disabled={Object.keys(quizState).length < quizQuestions.length}
                        >
                            Submit Quiz
                        </Button>
                    ) : (
                        <Button 
                            onClick={() => { setQuizSubmitted(false); setQuizState({}); }}
                            size="pill" 
                            variant="outline" 
                            className="px-12 h-14"
                        >
                            Retry Quiz
                        </Button>
                    )}
                </div>
            </section>

            {/* Navigation Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between pt-10 border-t border-border gap-4">
                <Link href="/skills-lab">
                    <Button variant="ghost" className="rounded-2xl gap-2 font-bold px-6 py-4">
                        <ArrowLeft size={18} />
                        Back to Skills Lab
                    </Button>
                </Link>
                <div className="flex gap-4">
                    {completed ? (
                        <div className="flex items-center gap-2 px-6 py-3 bg-apple-green/10 text-apple-green rounded-2xl font-bold">
                            <CheckCircle2 size={20} />
                            Completed!
                        </div>
                    ) : (
                        <Button onClick={markCompleted} variant="outline" className="rounded-2xl font-bold px-8 py-4 border-apple-blue text-apple-blue hover:bg-apple-blue hover:text-white transition-colors">
                            Mark as Completed
                        </Button>
                    )}
                    <Link href="/modules">
                        <Button variant="apple" className="rounded-2xl gap-2 font-bold px-8 py-4 shadow-apple">
                            Next Module
                            <ArrowRight size={18} />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
