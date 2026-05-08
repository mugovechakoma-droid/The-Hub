"use client"

import React, { useState } from "react"
import { 
  BookOpen, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  HelpCircle,
  AlertCircle,
  FileText,
  Scale,
  HeartHandshake
 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const adpie = [
  { id: "A", title: "Assessment", desc: "Systematic collection of patient data.", icon: FileText, color: "bg-apple-blue" },
  { id: "D", title: "Diagnosis", desc: "Identifying patient problems based on data.", icon: AlertCircle, color: "bg-apple-indigo" },
  { id: "P", title: "Planning", desc: "Setting goals and interventions.", icon: BookOpen, color: "bg-apple-green" },
  { id: "I", title: "Implementation", desc: "Executing the nursing care plan.", icon: Zap, color: "bg-apple-blue-elevated" },
  { id: "E", title: "Evaluation", desc: "Assessing the outcome of care.", icon: CheckCircle2, color: "bg-apple-blue" }
]

export default function FundamentalsPage() {
    return (
        <div className="max-w-5xl mx-auto space-y-10 pb-20">
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-apple-gray">
                    <span className="text-sm font-medium text-foreground">Fundamentals</span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight">Nursing Core Principles</h1>
                <p className="text-lg text-muted-foreground">Master the ADPIE process and professional ethics.</p>
            </div>

            <div className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight px-2">The Nursing Process (ADPIE)</h2>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {adpie.map((item) => (
                        <Card key={item.id} className="apple-card border-none hover:-translate-y-1 transition-all">
                            <CardHeader className="text-center p-6 pb-2">
                                <div className={cn("w-14 h-14 rounded-2xl mx-auto flex items-center justify-center text-white mb-4 shadow-apple", item.color)}>
                                    <item.icon size={28} />
                                </div>
                                <CardTitle className="text-xl font-bold">{item.id}</CardTitle>
                                <CardDescription className="font-bold text-foreground">{item.title}</CardDescription>
                            </CardHeader>
                            <CardContent className="text-center p-6 text-sm text-muted-foreground">
                                {item.desc}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="apple-card border-none overflow-hidden h-fit">
                    <CardHeader className="bg-apple-indigo/5 p-8 border-b border-border">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-apple-indigo/10 text-apple-indigo rounded-2xl">
                                <Scale size={24} />
                            </div>
                            <CardTitle className="text-2xl">Nursing Ethics</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                        {[
                            { title: "Autonomy", desc: "Respecting the patient's right to self-determination." },
                            { title: "Beneficence", desc: "Doing good and acting in the patient's best interest." },
                            { title: "Non-maleficence", desc: "Duty to do no harm." },
                            { title: "Justice", desc: "Fairness and equality in healthcare delivery." }
                        ].map((eth, i) => (
                            <div key={i} className="flex gap-4 group cursor-help">
                                <div className="w-1.5 h-12 bg-apple-indigo/20 rounded-full group-hover:bg-apple-indigo transition-colors" />
                                <div className="space-y-1">
                                    <p className="font-bold text-lg leading-tight">{eth.title}</p>
                                    <p className="text-sm text-muted-foreground">{eth.desc}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <Card className="apple-card border-none bg-apple-green/5 p-8 space-y-4">
                        <div className="flex items-center gap-3 text-apple-green">
                            <HeartHandshake size={28} />
                            <h3 className="text-2xl font-bold">Patient Rights</h3>
                        </div>
                        <ul className="space-y-3">
                            {[
                                "Right to privacy and confidentiality",
                                "Right to informed consent",
                                "Right to refuse treatment",
                                "Right to respectful care"
                            ].map((right, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-sm font-medium">
                                    <CheckCircle2 size={18} className="text-apple-green" />
                                    {right}
                                </li>
                            ))}
                        </ul>
                    </Card>

                    <Card className="apple-card border-none bg-apple-blue text-white p-8 space-y-6 overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <HelpCircle size={100} />
                        </div>
                        <h3 className="text-2xl font-bold relative z-10">Case Scenario</h3>
                        <p className="text-sm text-white/80 leading-relaxed relative z-10">
                            A patient refuses their morning cardiac medication because &quot;it makes them dizzy.&quot; Which ethical principle are you balancing when you explain the benefits while respecting their choice?
                        </p>
                        <div className="flex gap-3 relative z-10">
                            <Button className="bg-white text-apple-blue font-bold rounded-2xl grow">Answer: Autonomy</Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function Zap(props: React.SVGProps<SVGSVGElement> & { size?: number | string }) {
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
      <path d="M4 14.5a8 8 0 1 0 11.45-6.91l-.45.41" />
      <path d="M11 11l4-4-4-4" />
      <path d="M11 11H3" />
      <path d="M7 11V3" />
      <path d="M15 15l4-4-4-4" />
      <path d="M15 11h8" />
      <path d="M11 18l4-4-4-4" />
      <path d="M11 11V19" />
    </svg>
  )
}
