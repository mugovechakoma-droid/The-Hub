"use client"

import React from "react"
import { Search, Bell, Sun, Moon, LogOut } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/Button"
import { auth } from "@/lib/firebase/config"
import { signOut } from "firebase/auth"
import { useRouter } from "next/navigation"

export function Header() {
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  const handleLogout = async () => {
      try {
          await signOut(auth)
          router.push("/")
      } catch (error) {
          console.error("Error signing out:", error)
      }
  }

  return (
    <header className="sticky top-0 z-30 w-full glass border-b border-border py-4 px-6 md:px-10 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search topics, drugs, or procedures..." 
            className="w-full bg-apple-gray-6 dark:bg-apple-gray-5/10 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-apple-blue transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2.5 rounded-full hover:bg-apple-gray-5/50 dark:hover:bg-apple-gray-5/10 transition-colors text-muted-foreground">
          <Bell className="w-5 h-5" />
        </button>
        <button 
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2.5 rounded-full hover:bg-apple-gray-5/50 dark:hover:bg-apple-gray-5/10 transition-colors text-muted-foreground"
        >
          {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <div className="h-6 w-[1px] bg-border mx-2" />
        <p className="text-xs font-medium text-muted-foreground hidden lg:block mr-2">Gokwe North</p>
        <Button onClick={handleLogout} variant="ghost" size="sm" className="hidden md:flex text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 gap-2">
            <LogOut className="w-4 h-4" />
            <span className="text-xs">Logout</span>
        </Button>
      </div>
    </header>
  )
}
