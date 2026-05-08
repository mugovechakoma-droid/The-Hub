"use client"

import React, { useState, useRef } from "react"
import { 
  Brain, 
  X, 
  Send, 
  MessageCircle, 
  Sparkles,
  User,
  Loader2
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const RESPONSES: Record<string, string> = {
  adpie: "ADPIE is the nursing process: **Assessment** (collect data), **Diagnosis** (identify problems), **Planning** (set goals), **Implementation** (execute care), and **Evaluation** (measure outcomes). It is a systematic, cyclic framework for clinical decision-making.",
  pulse: "Normal adult pulse is **60–100 bpm**. Measure at the radial artery for 60 seconds. Bradycardia (<60 bpm) may indicate athletic fitness or cardiac disease; tachycardia (>100 bpm) may signal fever, pain, or haemorrhage.",
  bp: "Normal BP is **120/80 mmHg**. Hypertension is ≥140/90. Hypotension is <90/60. Always use the correct cuff size — too small gives a falsely high reading.",
  vitals: "Vital signs include: **Pulse** (60–100 bpm), **Blood Pressure** (120/80 mmHg), **Respiration** (12–20/min), **Temperature** (36.5–37.5 °C), and **SpO₂** (95–100%). They provide a physiological baseline for patient assessment.",
  temperature: "Normal body temperature is **36.5–37.5 °C**. Fever (>38°C) indicates infection or inflammation. Hypothermia (<35°C) is a medical emergency. Use a digital thermometer via oral, axillary, or tympanic route.",
  spo2: "SpO₂ (oxygen saturation) should be **95–100%**. Values below 94% indicate hypoxia and require supplemental oxygen. Use a pulse oximeter on a finger or earlobe. Peripheral vasoconstriction or nail polish can give false readings.",
  respiration: "Normal respiratory rate is **12–20 breaths/min**. Count discreetly for 60 seconds — patients alter breathing when aware. Tachypnoea (>20) may signal pain, fever, or respiratory distress.",
  infection: "Infection prevention is based on the **chain of infection**. Break the chain by: hand hygiene, using PPE, safe sharps disposal, aseptic technique, and patient isolation when required.",
  hygiene: "Patient hygiene includes bed baths, oral care, and skin integrity checks. The nursing rationale is to prevent hospital-acquired infections (HAIs), maintain dignity, and detect early skin breakdown.",
  default: "I'm your NurseCore Clinical Assistant! I can explain nursing concepts like vital signs, ADPIE, infection control, medication safety, and more. Try asking: *'Explain SpO₂'* or *'What is ADPIE?'*"
}

function getResponse(msg: string): string {
  const lower = msg.toLowerCase()
  if (lower.includes("adpie") || lower.includes("nursing process")) return RESPONSES.adpie
  if (lower.includes("pulse") || lower.includes("heart rate") || lower.includes("bpm")) return RESPONSES.pulse
  if (lower.includes("blood pressure") || lower.includes("bp") || lower.includes("hypertension")) return RESPONSES.bp
  if (lower.includes("vital") || lower.includes("vitals")) return RESPONSES.vitals
  if (lower.includes("temperature") || lower.includes("fever") || lower.includes("temp")) return RESPONSES.temperature
  if (lower.includes("spo2") || lower.includes("oxygen") || lower.includes("hypoxia") || lower.includes("oximeter")) return RESPONSES.spo2
  if (lower.includes("respir") || lower.includes("breathing") || lower.includes("breath")) return RESPONSES.respiration
  if (lower.includes("infection") || lower.includes("hygiene") || lower.includes("hand")) return RESPONSES.infection
  if (lower.includes("bed") || lower.includes("patient hygiene") || lower.includes("bath")) return RESPONSES.hygiene
  return RESPONSES.default
}

type Message = { role: "user" | "assistant"; text: string }

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: RESPONSES.default }
  ])
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  const send = async () => {
    if (!message.trim() || loading) return
    const userMsg = message.trim()
    setMessage("")
    setMessages(prev => [...prev, { role: "user", text: userMsg }])
    setLoading(true)
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", text: getResponse(userMsg) }])
      setLoading(false)
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50)
    }, 800)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send() }
  }

  const suggestions = ["Explain ADPIE", "Normal BP?", "Measure SpO₂", "Infection control"]

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="mb-4 w-[380px] bg-card rounded-[32px] shadow-apple-lg border border-border overflow-hidden flex flex-col max-h-[600px]"
          >
            {/* Header */}
            <div className="p-5 bg-apple-indigo text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Brain size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-none">NurseCore Scholar</h3>
                  <p className="text-[10px] opacity-60 uppercase font-black tracking-widest mt-0.5">AI Clinical Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-xl transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-secondary/10">
              {messages.map((m, i) => (
                <div key={i} className={cn("flex gap-2.5", m.role === "user" ? "flex-row-reverse" : "flex-row")}>
                  <div className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold",
                    m.role === "assistant" ? "bg-apple-indigo" : "bg-apple-blue"
                  )}>
                    {m.role === "assistant" ? <Brain size={14} /> : <User size={14} />}
                  </div>
                  <div className={cn(
                    "px-4 py-3 rounded-3xl text-sm leading-relaxed max-w-[85%]",
                    m.role === "assistant" 
                      ? "bg-card border border-border text-foreground rounded-tl-sm"
                      : "bg-apple-blue text-white rounded-tr-sm"
                  )}>
                    {m.text.split("**").map((part, pi) =>
                      pi % 2 === 1 ? <strong key={pi}>{part}</strong> : part
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-apple-indigo flex items-center justify-center">
                    <Brain size={14} className="text-white" />
                  </div>
                  <div className="px-4 py-3 bg-card border border-border rounded-3xl rounded-tl-sm">
                    <Loader2 size={16} className="animate-spin text-apple-indigo" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 flex gap-2 flex-wrap shrink-0">
                {suggestions.map(s => (
                  <button 
                    key={s} 
                    onClick={() => { setMessage(s); }}
                    className="px-3 py-1.5 rounded-full border border-border bg-card text-xs font-medium hover:bg-apple-indigo hover:text-white hover:border-apple-indigo transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 bg-card border-t border-border flex gap-2 shrink-0">
              <input 
                type="text"
                placeholder="Ask a nursing question..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={handleKey}
                className="flex-1 bg-secondary border-none rounded-2xl py-3 px-4 text-sm focus:ring-2 focus:ring-apple-indigo outline-none"
              />
              <button
                onClick={send}
                disabled={!message.trim() || loading}
                className="w-11 h-11 shrink-0 rounded-2xl bg-apple-indigo text-white flex items-center justify-center hover:bg-apple-indigo/80 transition-colors disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.92 }}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-apple-lg transition-colors duration-300 relative",
          isOpen ? "bg-foreground text-background" : "bg-apple-indigo text-white"
        )}
      >
        <AnimatePresence mode="wait">
          {isOpen 
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={22} /></motion.div>
            : <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageCircle size={22} /></motion.div>
          }
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-apple-green rounded-full border-2 border-background flex items-center justify-center">
            <Sparkles size={8} className="text-white" />
          </span>
        )}
      </motion.button>
    </div>
  )
}
