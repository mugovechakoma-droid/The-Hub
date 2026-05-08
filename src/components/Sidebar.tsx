"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Stethoscope, 
  Activity, 
  Settings, 
  FileText, 
  Pill, 
  UserCircle,
  HelpCircle,
  ChevronRight,
  ClipboardList,
  LayoutGrid,
  BookOpen,
  FlaskConical,
  FolderOpen,
  Heart
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { group: "General", items: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Modules Hub", href: "/modules", icon: LayoutGrid },
    { name: "Skills Lab", href: "/skills-lab", icon: Stethoscope },
  ]},
  { group: "Skills Lab", items: [
    { name: "Vital Signs", href: "/skills-lab/vitals", icon: Activity },
    { name: "Pulse Measurement", href: "/skills-lab/pulse", icon: Heart },
  ]},

  { group: "Modules", items: [
    { name: "Fundamentals", href: "/overview", icon: BookOpen },
    { name: "Vital Signs", href: "/modules/vitals", icon: Activity },
    { name: "Basic Skills", href: "/modules/skills", icon: Stethoscope },
    { name: "Drug Admin", href: "/modules/drug-admin", icon: Pill },
    { name: "Lab Values", href: "/modules/labs", icon: FlaskConical },
    { name: "Assessment", href: "/modules/assessment", icon: UserCircle },
  ]},
  { group: "Resources", items: [
    { name: "File Manager", href: "/files", icon: FolderOpen },
    { name: "Settings", href: "/settings", icon: Settings },
  ]}
]

export function Sidebar() {
  const pathname = usePathname()
  const [progress, setProgress] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("moduleProgress") || "{}")
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(saved)
    } catch {}
  }, [])

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-secondary/50 backdrop-blur-xl border-r border-border hidden md:flex flex-col z-40">
      <div className="p-8 pb-4">
        <Link href="/">
          <h1 className="text-2xl font-bold tracking-tight text-apple-blue cursor-pointer hover:opacity-80 transition-opacity">NurseCore</h1>
        </Link>
        <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest font-semibold">Gokwe North Nursing</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-8 scrollbar-hide">
        {navItems.map((group) => (
          <div key={group.group} className="space-y-1">
            <h2 className="px-4 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              {group.group}
            </h2>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                const isCompleted = progress[item.href]
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-200 group",
                      isActive 
                        ? "bg-apple-blue text-white shadow-apple" 
                        : "text-foreground hover:bg-apple-gray-5/50 dark:hover:bg-white/5"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-1.5 rounded-lg transition-colors",
                        isActive ? "bg-white/20" : "bg-apple-gray-6 dark:bg-white/10 group-hover:bg-apple-gray-5 dark:group-hover:bg-white/20"
                      )}>
                        <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-[14px] font-medium">{item.name}</span>
                    </div>
                    {isCompleted && !isActive && (
                      <span className="w-2 h-2 rounded-full bg-apple-green" />
                    )}
                    {!isActive && !isCompleted && (
                      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-6 border-t border-border mt-auto">
        <div className="flex items-center gap-3 bg-secondary rounded-2xl p-3">
          <div className="w-10 h-10 rounded-full bg-apple-blue/10 flex items-center justify-center text-apple-blue font-bold text-sm">
            SN
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Student Nurse</p>
            <p className="text-xs text-muted-foreground">Gokwe North · Year 1</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
