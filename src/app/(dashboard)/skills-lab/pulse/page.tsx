"use client"

import React, { useState, useRef, useEffect } from "react"
import Link from "next/link"
import {
  Activity,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  BookOpen,
  Heart,
  ShieldCheck,
  Clock,
  Timer,
  Stethoscope,
  ExternalLink,
  AlertTriangle,
  Zap
} from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

// ─── Data ────────────────────────────────────────────────────────────────────

const TABS = [
  { id: "overview",   label: "Overview",          icon: Info },
  { id: "procedure",  label: "Procedure",         icon: Activity },
  { id: "video",      label: "Video Demo",         icon: Clock },
  { id: "rationale",  label: "Nursing Rationale", icon: BookOpen },
  { id: "related",    label: "Related Learning",  icon: ExternalLink },
]

const STEPS = [
  {
    num: 1,
    title: "Perform hand hygiene",
    desc: "Wash hands thoroughly or use alcohol-based sanitiser before any patient contact.",
    why: "Prevents transmission of microorganisms to the patient and cross-contamination between patients."
  },
  {
    num: 2,
    title: "Identify the patient and explain the procedure",
    desc: "Confirm name and date of birth. Explain what you are going to do in simple language.",
    why: "Ensures right-patient safety and informed consent, reducing patient anxiety."
  },
  {
    num: 3,
    title: "Position the patient comfortably",
    desc: "Ensure the arm is relaxed and supported, ideally resting with palm facing upward.",
    why: "Muscle tension and awkward positioning can compress the artery, producing a falsely weak pulse."
  },
  {
    num: 4,
    title: "Locate the radial artery",
    desc: "Find the pulse on the thumb side of the inner wrist, just lateral to the flexor carpi radialis tendon.",
    why: "The radial artery is superficial and easily palpable, making it the most accessible primary pulse site."
  },
  {
    num: 5,
    title: "Place index and middle fingers over the artery",
    desc: "Apply gentle but firm pressure using the pads of your index and middle fingers only.",
    why: "Using two fingers increases tactile sensitivity. Excessive pressure occludes the artery; too little makes it imperceptible."
  },
  {
    num: 6,
    title: "Never use your thumb",
    desc: "The thumb has its own pulsation, which can be confused with the patient's pulse.",
    why: "Using the thumb risks recording your own heartbeat, producing an inaccurate and potentially dangerous reading."
  },
  {
    num: 7,
    title: "Count beats for 30 seconds, multiply by 2",
    desc: "If the rhythm is irregular, count for the full 60 seconds instead.",
    why: "A full minute ensures that irregular rhythms (e.g., atrial fibrillation) are not averaged out and missed."
  },
  {
    num: 8,
    title: "Assess rate, rhythm, and strength",
    desc: "Note: Is the rate normal (60–100 bpm)? Is the rhythm regular or irregular? Is the strength weak, normal, or bounding?",
    why: "Each characteristic reveals different aspects of cardiovascular function and can indicate specific pathologies."
  },
  {
    num: 9,
    title: "Document findings accurately",
    desc: "Record the pulse rate, rhythm, and quality immediately. Report any abnormalities to the supervising nurse or clinician.",
    why: "Timely and accurate documentation enables clinical decision-making and ensures continuity of care."
  },
]

const RATIONALE = [
  {
    title: "Pulse and Cardiac Output",
    icon: Heart,
    color: "text-red-500",
    bg: "bg-red-500/10",
    content: "The pulse reflects the heart's stroke volume and rate — together they determine cardiac output (CO = SV × HR). A change in pulse rate or quality often signals a change in cardiovascular status before other signs appear.",
    expanded: true
  },
  {
    title: "Weak Pulse — Clinical Significance",
    icon: AlertTriangle,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    content: "A weak (thready) pulse suggests reduced stroke volume or peripheral vasoconstriction. Common causes include: haemorrhagic shock, severe dehydration, heart failure, and severe sepsis. Requires urgent assessment.",
    expanded: false
  },
  {
    title: "Bounding Pulse — Clinical Significance",
    icon: Zap,
    color: "text-apple-blue",
    bg: "bg-apple-blue/10",
    content: "A bounding pulse (easily felt, wide pulse pressure) may indicate fever, anaemia, hyperthyroidism, aortic regurgitation, or hypertension. The increased amplitude reflects higher-than-normal stroke volume or peripheral vasodilation.",
    expanded: false
  },
  {
    title: "Irregular Rhythm",
    icon: Activity,
    color: "text-apple-indigo",
    bg: "bg-apple-indigo/10",
    content: "An irregular rhythm warrants a full 60-second count and may indicate a cardiac arrhythmia such as atrial fibrillation (AF) — the most common sustained arrhythmia. AF significantly increases stroke risk and requires medical evaluation.",
    expanded: false
  },
]

// ─── Component ───────────────────────────────────────────────────────────────

export default function PulseMeasurementPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [expandedStep, setExpandedStep] = useState<number | null>(1)
  const [rationaleOpen, setRationaleOpen] = useState<Record<number, boolean>>({ 0: true })
  const [completed, setCompleted] = useState(false)

  const overviewRef = useRef<HTMLDivElement>(null)
  const procedureRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLDivElement>(null)
  const rationaleRef = useRef<HTMLDivElement>(null)
  const relatedRef = useRef<HTMLDivElement>(null)
  const sectionRefs = { overview: overviewRef, procedure: procedureRef, video: videoRef, rationale: rationaleRef, related: relatedRef }

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("moduleProgress") || "{}")
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved["/skills-lab/pulse"]) setCompleted(true)
    } catch {}
  }, [])

  const scrollTo = (id: string) => {
    setActiveTab(id)
    sectionRefs[id as keyof typeof sectionRefs]?.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const markCompleted = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("moduleProgress") || "{}")
      saved["/skills-lab/pulse"] = true
      localStorage.setItem("moduleProgress", JSON.stringify(saved))
      setCompleted(true)
    } catch {}
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveTab(entry.target.id)
        })
      },
      { rootMargin: "-30% 0px -60% 0px" }
    )
    Object.values(sectionRefs).forEach(ref => {
      if (ref.current) observer.observe(ref.current)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="max-w-7xl mx-auto pb-24">
      {/* ── Breadcrumb ── */}
      <nav className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-8">
        <Link href="/modules" className="hover:text-apple-blue transition-colors">Modules</Link>
        <ChevronRight size={12} />
        <Link href="/modules/vitals" className="hover:text-apple-blue transition-colors">Vital Signs</Link>
        <ChevronRight size={12} />
        <span className="text-foreground">Pulse Measurement</span>
      </nav>

      {/* ── Skill Header ── */}
      <div className="mb-10 space-y-4">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-[10px] font-black uppercase tracking-widest">Beginner</span>
          <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
            <Timer size={12} /> 15 Min
          </span>
          <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-[10px] font-black uppercase tracking-widest">Clinical Skills</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight leading-tight">Skills Lab: Pulse Measurement</h1>
        <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Understanding heart rate assessment and its clinical significance in patient care.
        </p>
      </div>

      {/* ── Tab Bar ── */}
      <div className="sticky top-0 z-30 -mx-6 md:-mx-10 px-6 md:px-10 bg-background/80 backdrop-blur-xl border-b border-border mb-12 py-0">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => scrollTo(tab.id)}
              className={cn(
                "flex items-center gap-2 px-5 py-4 text-sm font-semibold border-b-2 transition-all whitespace-nowrap",
                activeTab === tab.id
                  ? "border-apple-blue text-apple-blue"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <tab.icon size={15} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
        {/* Content column */}
        <div className="space-y-20 min-w-0">

          {/* ══ SECTION 1: OVERVIEW ══ */}
          <section id="overview" ref={overviewRef} className="scroll-mt-28 space-y-8">
            <SectionLabel label="Section 1" />
            <h2 className="text-3xl font-bold tracking-tight">Overview</h2>

            <Card className="apple-card border-none bg-apple-blue text-white p-10 relative overflow-hidden">
              <div className="absolute -right-8 -top-8 opacity-10">
                <Heart size={180} />
              </div>
              <blockquote className="relative z-10 text-2xl font-medium leading-relaxed italic">
                &quot;Pulse is the rhythmic expansion of an artery caused by the contraction of the heart.&quot;
              </blockquote>
              <p className="text-white/60 mt-4 text-sm font-bold uppercase tracking-widest">Clinical Definition</p>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InfoCard label="Normal Range" value="60–100" unit="bpm" color="bg-apple-blue" desc="Adult at rest" />
              <InfoCard label="Bradycardia" value="< 60" unit="bpm" color="bg-apple-indigo" desc="Slow heart rate" />
              <InfoCard label="Tachycardia" value="> 100" unit="bpm" color="bg-red-500" desc="Fast heart rate" />
            </div>

            {/* Pulse sites */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Common Pulse Assessment Sites</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { site: "Radial", loc: "Thumb side of inner wrist", note: "Primary site — most accessible", primary: true },
                  { site: "Carotid", loc: "Side of the neck (carotid artery)", note: "Used in emergencies / cardiac arrest" },
                  { site: "Apical", loc: "Over the cardiac apex (chest)", note: "Used for infants and cardiac patients" },
                ].map(s => (
                  <div key={s.site} className={cn("p-6 rounded-3xl border-2 space-y-2", s.primary ? "border-apple-blue bg-apple-blue/5" : "border-border bg-secondary/20")}>
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg font-bold">{s.site}</h4>
                      {s.primary && <span className="text-[10px] font-black uppercase tracking-widest text-apple-blue bg-apple-blue/10 px-2 py-1 rounded-lg">Primary</span>}
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">{s.loc}</p>
                    <p className="text-xs text-muted-foreground">{s.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══ SECTION 2: PROCEDURE ══ */}
          <section id="procedure" ref={procedureRef} className="scroll-mt-28 space-y-8">
            <SectionLabel label="Section 2" />
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight">Procedure: Radial Pulse</h2>
              <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{STEPS.length} Steps</span>
            </div>

            <div className="space-y-3">
              {STEPS.map(step => (
                <div key={step.num}>
                  <button
                    onClick={() => setExpandedStep(expandedStep === step.num ? null : step.num)}
                    className={cn(
                      "w-full flex items-center gap-5 p-6 rounded-3xl transition-all text-left",
                      expandedStep === step.num
                        ? "bg-card shadow-apple border border-border"
                        : "hover:bg-secondary/40 border border-transparent"
                    )}
                  >
                    <span className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 text-sm transition-colors",
                      expandedStep === step.num ? "bg-apple-blue text-white" : "bg-secondary text-muted-foreground"
                    )}>
                      {step.num}
                    </span>
                    <span className="text-lg font-bold flex-1 text-left">{step.title}</span>
                    <ChevronDown className={cn("w-5 h-5 text-muted-foreground transition-transform shrink-0", expandedStep === step.num && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {expandedStep === step.num && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 ml-[60px] space-y-3">
                          <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                          <div className="flex gap-3 p-4 bg-apple-blue/5 rounded-2xl">
                            <Info size={16} className="text-apple-blue shrink-0 mt-0.5" />
                            <p className="text-sm text-apple-blue font-medium">{step.why}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* ══ SECTION 3: VIDEO ══ */}
          <section id="video" ref={videoRef} className="scroll-mt-28 space-y-8">
            <SectionLabel label="Section 3" />
            <h2 className="text-3xl font-bold tracking-tight">Video Demonstration</h2>
            <p className="text-muted-foreground">Watch a clinical demonstration of radial pulse measurement technique.</p>
            <Card className="apple-card border-none overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/ftAFHScOFWU"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Pulse Measurement Demonstration"
              />
            </Card>
          </section>

          {/* ══ SECTION 4: RATIONALE ══ */}
          <section id="rationale" ref={rationaleRef} className="scroll-mt-28 space-y-8">
            <SectionLabel label="Section 4" />
            <h2 className="text-3xl font-bold tracking-tight">Nursing Science Rationale</h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              Understanding the <em>why</em> behind clinical steps transforms a procedure into genuine nursing knowledge. Each action has a physiological basis.
            </p>

            <div className="space-y-4">
              {RATIONALE.map((item, i) => (
                <div key={i} className="rounded-3xl border border-border overflow-hidden">
                  <button
                    onClick={() => setRationaleOpen(prev => ({ ...prev, [i]: !prev[i] }))}
                    className="w-full flex items-center gap-5 p-6 text-left hover:bg-secondary/20 transition-colors"
                  >
                    <div className={cn("w-11 h-11 rounded-2xl flex items-center justify-center shrink-0", item.bg)}>
                      <item.icon size={20} className={item.color} />
                    </div>
                    <span className="text-lg font-bold flex-1">{item.title}</span>
                    <ChevronDown className={cn("w-5 h-5 text-muted-foreground transition-transform shrink-0", rationaleOpen[i] && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {rationaleOpen[i] && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 ml-16 text-muted-foreground leading-relaxed">
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <Card className="apple-card border-none bg-apple-green/5 p-8 border-l-4 border-apple-green space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-3 text-apple-green">
                <ShieldCheck size={24} /> Clinical Tips
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Always ensure the patient has been resting for at least 5 minutes before assessment.",
                  "Re-check abnormal readings before reporting — position the patient and repeat.",
                  "Document the rhythm (regular/irregular) as well as the rate.",
                  "Report any pulse < 50 bpm or > 120 bpm immediately."
                ].map((tip, i) => (
                  <li key={i} className="flex gap-3 text-sm font-medium text-apple-gray">
                    <div className="w-1.5 h-1.5 rounded-full bg-apple-green mt-2 shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          {/* ══ SECTION 5: RELATED LEARNING ══ */}
          <section id="related" ref={relatedRef} className="scroll-mt-28 space-y-8">
            <SectionLabel label="Section 5" />
            <h2 className="text-3xl font-bold tracking-tight">Related Learning</h2>

            <Link href="/modules/vitals">
              <Card className="apple-card border-none bg-apple-blue text-white p-10 cursor-pointer group hover:scale-[1.01] transition-all relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Activity size={180} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-4">Recommended Next</p>
                <h3 className="text-3xl font-bold leading-tight mb-3 relative z-10">Explore Full Vital Signs Module</h3>
                <p className="text-white/70 leading-relaxed max-w-xl relative z-10">
                  Learn blood pressure, temperature, respiration, and oxygen saturation with in-depth explanations and clinical illustrations.
                </p>
                <div className="flex items-center gap-2 mt-6 font-bold relative z-10">
                  Open Module <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { title: "Skills Lab: Vitals", desc: "Complete vital signs procedure guide", href: "/skills-lab/vitals", icon: Stethoscope },
                { title: "Fundamentals", desc: "ADPIE nursing process & ethics", href: "/overview", icon: BookOpen },
                { title: "Lab Values", desc: "CBC, electrolytes & renal function", href: "/modules/labs", icon: Activity },
              ].map(r => (
                <Link key={r.title} href={r.href}>
                  <Card className="apple-card border-none p-6 cursor-pointer group hover:scale-[1.02] transition-all h-full">
                    <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-apple-blue/10 group-hover:text-apple-blue transition-colors">
                      <r.icon size={20} />
                    </div>
                    <h4 className="font-bold text-base leading-tight">{r.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{r.desc}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* ── Sticky Sidebar ── */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3">On this page</p>
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => scrollTo(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all text-left",
                    activeTab === tab.id
                      ? "bg-apple-blue/10 text-apple-blue"
                      : "text-muted-foreground hover:bg-secondary/50"
                  )}
                >
                  <tab.icon size={15} className="shrink-0" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-3">
              {completed ? (
                <div className="flex items-center gap-2 p-4 bg-apple-green/10 text-apple-green rounded-2xl font-bold text-sm">
                  <CheckCircle2 size={18} />
                  Completed
                </div>
              ) : (
                <Button
                  onClick={markCompleted}
                  className="w-full rounded-2xl border-2 border-apple-blue text-apple-blue bg-transparent hover:bg-apple-blue hover:text-white font-bold transition-colors"
                  variant="outline"
                >
                  Mark as Completed
                </Button>
              )}
              <Link href="/skills-lab">
                <Button variant="ghost" className="w-full rounded-2xl font-semibold text-muted-foreground">
                  <ArrowLeft size={16} className="mr-2" />
                  Back to Skills Lab
                </Button>
              </Link>
            </div>

            <div className="p-5 rounded-3xl bg-secondary/40 space-y-3">
              <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Skill Summary</p>
              {[
                ["Site", "Radial Artery"],
                ["Duration", "30 or 60 sec"],
                ["Normal", "60–100 bpm"],
                ["Tool", "Fingers only"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-bold">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  return (
    <span className="inline-block text-[10px] font-black uppercase tracking-[0.25em] text-apple-blue bg-apple-blue/10 px-3 py-1.5 rounded-lg">
      {label}
    </span>
  )
}

function InfoCard({ label, value, unit, color, desc }: { label: string; value: string; unit: string; color: string; desc: string }) {
  return (
    <Card className="apple-card border-none p-6 space-y-2 relative overflow-hidden">
      <div className={cn("absolute -right-4 -bottom-4 w-20 h-20 rounded-full opacity-10", color)} />
      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="text-3xl font-bold tracking-tight">{value} <span className="text-base font-medium text-muted-foreground">{unit}</span></p>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </Card>
  )
}
