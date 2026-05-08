"use client"

import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { auth, db } from "@/lib/firebase/config"
import { doc, getDoc } from "firebase/firestore"
import { onAuthStateChanged } from "firebase/auth"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card"
import { FileText, BookOpen, Clock } from "lucide-react"
import { Button } from "@/components/ui/Button"

// Example Curriculum Mapping based on RGN Guide
const CURRICULUM_DATA: Record<string, { title: string; modules: string[] }> = {
    "y1b1": { title: "Year 1 - Block 1", modules: ["Anatomy & Physiology", "Life Skills", "Fundamentals of Nursing"] },
    "y1b2": { title: "Year 1 - Block 2", modules: ["Basic Surgery", "Pharmacology", "HIV/AIDS"] },
    "y2b1": { title: "Year 2 - Block 1", modules: ["Paediatrics II", "Gastrointestinal"] },
    "y2b2": { title: "Year 2 - Block 2", modules: ["Neurology", "Orthopaedics", "Mental Health"] },
    "y3b1": { title: "Year 3 - Block 1", modules: ["Geriatrics", "Nursing Management"] },
    "y3b2": { title: "Year 3 - Block 2", modules: ["State Final Prep", "Consolidation"] },
}

export default function StudentDashboard() {
    const params = useParams()
    const router = useRouter()
    const yearBlock = params.yearBlock as string

    const [loading, setLoading] = useState(true)
    const [authorized, setAuthorized] = useState(false)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!user) {
                router.push("/login")
                return
            }

            try {
                const userDoc = await getDoc(doc(db, "users", user.uid))
                if (userDoc.exists()) {
                    const userData = userDoc.data()

                    // Principle of Least Privilege: Validate role & block
                    const isStudent = userData.role === 'Student'
                    const userCohort = `${userData.currentYear}${userData.currentBlock}`

                    if (isStudent && userCohort === yearBlock) {
                        setAuthorized(true)
                    } else {
                        // Redirect to their actual block or fallback
                        if (isStudent && userData.currentYear && userData.currentBlock) {
                             router.push(`/student/${userData.currentYear}${userData.currentBlock}`)
                        } else {
                             router.push("/dashboard") // Fallback
                        }
                    }
                } else {
                    router.push("/login")
                }
            } catch (error) {
                console.error("Auth error:", error)
                router.push("/login")
            } finally {
                setLoading(false)
            }
        })

        return () => unsubscribe()
    }, [router, yearBlock])

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading portal...</div>
    }

    if (!authorized) {
        return null // Will redirect
    }

    const cohortData = CURRICULUM_DATA[yearBlock] || { title: "Current Block", modules: ["General Nursing Studies"] }

    return (
        <div className="min-h-screen bg-background p-6 md:p-10">
            <header className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight">{cohortData.title} Dashboard</h1>
                <p className="text-muted-foreground mt-2">Welcome to your dedicated learning space. Access your course materials below.</p>
            </header>

            {/* F-Pattern Layout Structure for scanning content */}
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Content Area (Top horizontal bar of F) */}
                <div className="flex-1 space-y-8">
                    <section>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-apple-blue" />
                            Current Modules
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {cohortData.modules.map((mod: string, idx: number) => (
                                <Card key={idx} className="apple-card border-none hover:bg-secondary transition-colors cursor-pointer">
                                    <CardHeader className="py-4">
                                        <CardTitle className="text-lg">{mod}</CardTitle>
                                        <CardDescription>Module resources and notes</CardDescription>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                    </section>

                    {/* Secondary Content Area (Second horizontal bar of F) */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-apple-green" />
                            Recent Materials & Past Papers
                        </h2>
                        <div className="space-y-3">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex items-center justify-between p-4 bg-card rounded-lg shadow-sm border">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-secondary rounded-md">
                                            <FileText className="w-4 h-4 text-muted-foreground" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">Study Guide - Week {item}</p>
                                            <p className="text-xs text-muted-foreground">PDF Document • 2.4 MB</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">Download</Button>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar (Vertical bar of F) */}
                <aside className="w-full lg:w-80 space-y-6">
                     <Card className="apple-card border-none bg-apple-blue text-white">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Clock className="w-5 h-5" />
                                Upcoming Deadlines
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Anatomy Assignment</p>
                                <p className="text-xs text-white/80">Friday, 23:59</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Clinical Reflection</p>
                                <p className="text-xs text-white/80">Next Monday, 08:00</p>
                            </div>
                        </CardContent>
                     </Card>
                </aside>
            </div>
        </div>
    )
}
