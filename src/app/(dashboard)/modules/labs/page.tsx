"use client"

import React, { useState } from "react"
import { 
  FileText, 
  TrendingUp, 
  TrendingDown, 
  Search, 
  ChevronRight, 
  Lightbulb,
  ArrowUpRight
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const labs = [
  { 
    group: "Complete Blood Count (CBC)", 
    items: [
      { name: "Hemoglobin (Hgb)", range: "Male: 14-18, Female: 12-16", unit: "g/dL", mnemonic: "12-18: The age range of active teenagers." },
      { name: "Hematocrit (Hct)", range: "Male: 42-52%, Female: 37-47%", unit: "%", mnemonic: "Normally 3x Hemoglobin." },
      { name: "WBC Count", range: "5,000 - 10,000", unit: "per mm³", mnemonic: "5,000 to 10,000 is a good crowd." },
      { name: "Platelets", range: "150,000 - 400,000", unit: "per mm³", mnemonic: "150k - 400k: A large audience." }
    ]
  },
  { 
    group: "Electrolytes (BMP)", 
    items: [
      { name: "Sodium (Na+)", range: "135 - 145", unit: "mEq/L", mnemonic: "135 to 145: Think of a hot summer day." },
      { name: "Potassium (K+)", range: "3.5 - 5.0", unit: "mEq/L", mnemonic: "3.5 to 5.0: The number of bananas you might buy." },
      { name: "Calcium (Ca2+)", range: "9.0 - 10.5", unit: "mg/dL", mnemonic: "Call 911 (subtly 9.0 to 11)." },
      { name: "Chloride (Cl-)", range: "98 - 106", unit: "mEq/L", mnemonic: "98 to 106: Temperature of a hot tub." }
    ]
  }
]

export default function LabValuesPage() {
  const [search, setSearch] = useState("")

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-apple-gray">
          <span className="text-sm">Modules</span>
          <ChevronRight size={14} />
          <span className="text-sm font-medium text-foreground">Lab Values</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Clinical Lab Reference</h1>
        <p className="text-lg text-muted-foreground">Quick-access normal ranges and memory tricks for common labs.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Filter by name, group, or mnemonic..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-secondary border-none rounded-3xl py-4 pl-12 pr-6 text-lg focus:ring-2 focus:ring-apple-blue outline-none transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {labs.map((group) => (
          <div key={group.group} className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight px-2">{group.group}</h2>
            <div className="space-y-4">
              {group.items.filter(item => 
                item.name.toLowerCase().includes(search.toLowerCase()) || 
                group.group.toLowerCase().includes(search.toLowerCase()) ||
                item.mnemonic.toLowerCase().includes(search.toLowerCase())
              ).map((item, idx) => (
                <Card key={idx} className="apple-card border-none hover:translate-x-1 duration-200">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg font-bold">{item.name}</CardTitle>
                      <ArrowUpRight size={18} className="text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-apple-blue">{item.range}</span>
                      <span className="text-xs font-bold text-muted-foreground uppercase">{item.unit}</span>
                    </div>
                    <div className="p-3 bg-apple-indigo/5 border border-apple-indigo/10 rounded-2xl flex gap-3">
                      <Lightbulb size={16} className="text-apple-indigo shrink-0 mt-0.5" />
                      <p className="text-xs italic text-apple-indigo/80">{item.mnemonic}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Card className="apple-card border-none bg-apple-blue text-white p-10 text-center space-y-6">
        <h3 className="text-3xl font-bold">ABG Interpretation Mastery</h3>
        <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">
            Struggling with Metabolic Acidosis vs Alkalosis? Check our step-by-step TictacToe method guide.
        </p>
        <Button variant="secondary" className="rounded-full bg-white text-apple-blue hover:bg-white/90 font-bold px-8 py-6 h-14">
            View ABG Cheat Sheet
        </Button>
      </Card>
    </div>
  )
}
