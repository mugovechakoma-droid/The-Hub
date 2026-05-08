"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"

export default function LandingPage() {
    const { theme, setTheme } = useTheme()

    const isDark = theme === "dark" || (theme === "system" && typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-[#1c1c1e] transition-colors duration-300">
            {/* Header (Top-Left and Top-Right of Z-Pattern) */}
            <header className="py-6 px-8 md:px-16 flex items-center justify-between">
                {/* Top-Left: Logo */}
                <div className="flex items-center">
                    <span className="text-2xl font-light text-muted-foreground mr-1">The</span>
                    <span className="text-2xl font-bold tracking-tight text-foreground flex items-center">
                        HUB <span className="w-2 h-2 rounded-full bg-apple-green ml-1 mt-1"></span>
                    </span>
                </div>

                {/* Top-Right: CTA Buttons & Theme Toggle */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setTheme(isDark ? "light" : "dark")}
                        className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground"
                        aria-label="Toggle Dark Mode"
                    >
                        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                    <Link href="/contact-admin">
                        <Button variant="ghost" className="hidden sm:inline-flex text-muted-foreground hover:bg-muted">
                            Contact Admin
                        </Button>
                    </Link>
                    <Link href="/login">
                        <Button variant="apple" className="rounded-full px-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5">
                            Login
                        </Button>
                    </Link>
                </div>
            </header>

            {/* Main Content (Center/Diagonal and Bottom-Right of Z-Pattern) */}
            <main className="flex-1 flex flex-col justify-center px-8 md:px-16 relative">
                {/* Center/Diagonal: Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-3xl space-y-6 mx-auto text-center md:text-left md:mx-0"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-tight">
                        The Hub: Centralizing <br className="hidden md:block" /> Your Nursing Education
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light">
                        A minimalist, distraction-free environment for students and staff.
                    </p>
                </motion.div>

                {/* Bottom-Right: Main CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-16 md:absolute md:bottom-20 md:right-16 flex justify-center md:justify-end"
                >
                    <Link href="/login">
                        <Button size="pill" variant="apple" className="text-lg h-14 px-8 shadow-apple-lg hover:shadow-apple-xl transition-all duration-300 transform hover:-translate-y-1">
                            Student & Staff Portal Access
                        </Button>
                    </Link>
                </motion.div>
            </main>
        </div>
    )
}
