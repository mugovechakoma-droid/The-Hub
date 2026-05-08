"use client"

import React, { useState } from "react"
import { 
  Pill, 
  Calculator, 
  ShieldAlert, 
  CheckCircle2, 
  Zap,
  Info,
  ChevronRight,
  AlertTriangle,
  RotateCcw,
  Activity
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

export default function DrugAdminPage() {
  const [dose, setDose] = useState<string>("")
  const [onHand, setOnHand] = useState<string>("")
  const [volume, setVolume] = useState<string>("1")
  const [result, setResult] = useState<number | null>(null)

  const calculateDose = () => {
    const d = parseFloat(dose)
    const h = parseFloat(onHand)
    const v = parseFloat(volume)

    if (d && h && v) {
      setResult((d / h) * v)
    }
  }

  const clearCalculator = () => {
    setDose("")
    setOnHand("")
    setVolume("1")
    setResult(null)
  }

  const safetyRules = [
    { title: "Right Patient", description: "Use at least two patient identifiers." },
    { title: "Right Drug", description: "Check label three times before administration." },
    { title: "Right Dose", description: "Verify calculations with a colleague if high-risk." },
    { title: "Right Route", description: "Ensure medication is appropriate for the route." },
    { title: "Right Time", description: "Administer within the facility's policy window." },
    { title: "Right Documentation", description: "Record immediately after administration." }
  ]

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-apple-gray">
          <span className="text-sm">Modules</span>
          <ChevronRight size={14} />
          <span className="text-sm font-medium text-foreground">Drug Administration</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Medication Management</h1>
        <p className="text-lg text-muted-foreground">Master safety protocols and accurate dosage calculations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <Card className="apple-card border-none bg-apple-indigo text-white p-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <ShieldAlert size={120} />
            </div>
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <ShieldAlert size={24} />
                </div>
                <h2 className="text-2xl font-bold">The 6 Rights of Medication</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {safetyRules.map((rule, idx) => (
                    <div key={idx} className="p-4 bg-white/10 rounded-2xl border border-white/10 group hover:bg-white/20 transition-colors">
                        <p className="font-bold text-sm mb-1">{rule.title}</p>
                        <p className="text-xs text-white/70 leading-snug">{rule.description}</p>
                    </div>
                ))}
              </div>
              <div className="flex items-center gap-3 text-xs bg-black/10 p-3 rounded-xl border border-white/5">
                <AlertTriangle size={16} className="text-orange-300" />
                <p>Never use trailing zeros (e.g., use 5 mg, not 5.0 mg).</p>
              </div>
            </div>
          </Card>

          <Card className="apple-card border-none p-8 space-y-6">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-apple-blue/10 text-apple-blue rounded-xl">
                  <Calculator size={24} />
                </div>
                <h2 className="text-2xl font-bold">Interactive Calculator</h2>
            </div>
            <div className="grid grid-cols-1 gap-6">
                <div className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase text-muted-foreground tracking-widest pl-2">Ordered Dose (D)</label>
                        <input 
                            type="number" 
                            placeholder="e.g. 500" 
                            value={dose}
                            onChange={(e) => setDose(e.target.value)}
                            className="w-full bg-secondary border-none rounded-2xl py-4 px-6 text-lg focus:ring-2 focus:ring-apple-blue outline-none"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase text-muted-foreground tracking-widest pl-2">On Hand Dose (H)</label>
                        <input 
                            type="number" 
                            placeholder="e.g. 250" 
                            value={onHand}
                            onChange={(e) => setOnHand(e.target.value)}
                            className="w-full bg-secondary border-none rounded-2xl py-4 px-6 text-lg focus:ring-2 focus:ring-apple-blue outline-none"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase text-muted-foreground tracking-widest pl-2">Volume/Vehicle (V)</label>
                        <input 
                            type="number" 
                            placeholder="e.g. 5" 
                            value={volume}
                            onChange={(e) => setVolume(e.target.value)}
                            className="w-full bg-secondary border-none rounded-2xl py-4 px-6 text-lg focus:ring-2 focus:ring-apple-blue outline-none"
                        />
                    </div>
                </div>

                <div className="flex gap-3">
                    <Button onClick={calculateDose} variant="apple" className="flex-1 rounded-2xl h-14 text-lg font-bold">
                        Calculate Result
                    </Button>
                    <Button onClick={clearCalculator} variant="secondary" className="w-14 h-14 rounded-2xl text-muted-foreground">
                        <RotateCcw size={20} />
                    </Button>
                </div>

                {result !== null && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-apple-green/10 border-2 border-apple-green/20 rounded-3xl p-8 text-center"
                    >
                        <p className="text-sm font-bold text-apple-green uppercase tracking-widest mb-2">Result (Amount to give)</p>
                        <p className="text-5xl font-black text-apple-green tracking-tight">
                            {result.toFixed(2)} <span className="text-2xl font-bold">ml/units</span>
                        </p>
                    </motion.div>
                )}
            </div>
          </Card>
        </div>

        <div className="space-y-8">
            <h2 className="text-2xl font-bold tracking-tight">Medication Administration</h2>
            <div className="space-y-4">
                {[
                    { title: "Intramuscular (IM)", description: "Delivered into deep muscle tissue.", icon: Zap },
                    { title: "Intravenous (IV)", description: "Directly into blood circulation.", icon: Activity },
                    { title: "Subcutaneous", description: "Injected into the fat layer under skin.", icon: Info },
                    { title: "Oral/Sublingual", description: "Tablets, liquids, or under tongue.", icon: Pill },
                ].map((route, i) => (
                    <Card key={i} className="apple-card p-6 cursor-pointer group hover:bg-apple-gray-6 dark:hover:bg-apple-gray-5/10">
                        <div className="flex items-center gap-6">
                            <div className="p-3 bg-secondary rounded-2xl group-hover:bg-apple-blue group-hover:text-white transition-colors">
                                <route.icon size={22} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-lg">{route.title}</h3>
                                <p className="text-sm text-muted-foreground">{route.description}</p>
                            </div>
                            <ChevronRight size={18} className="text-muted-foreground" />
                        </div>
                    </Card>
                ))}
            </div>

            <Card className="apple-card border-none bg-apple-gray-6 dark:bg-apple-gray-2/20 p-8">
                <div className="space-y-4 text-center">
                    <h3 className="text-xl font-bold">Need help with calculations?</h3>
                    <p className="text-muted-foreground">Practice makes perfect. Complete our &quot;Dose Calculation&quot; drills twice a week.</p>
                    <Button variant="outline" className="rounded-full border-apple-blue text-apple-blue hover:bg-apple-blue/5">
                        Start Math Drills
                    </Button>
                </div>
            </Card>
        </div>
      </div>
    </div>
  )
}
