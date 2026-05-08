"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth, db } from "@/lib/firebase/config"
import { doc, getDoc } from "firebase/firestore"
import { onAuthStateChanged } from "firebase/auth"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Users, BookOpen, Activity } from "lucide-react"

export default function AdminDashboard() {
    const router = useRouter()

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

                    if (userData.role === 'Admin' || userData.role === 'Instructor') {
                        setAuthorized(true)
                    } else {
                        router.push("/dashboard") // Fallback for unauthorized users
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
    }, [router])

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading admin portal...</div>
    }

    if (!authorized) {
        return null // Will redirect
    }

    return (
        <div className="min-h-screen bg-background p-6 md:p-10">
            <header className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight">Admin & Instructor Dashboard</h1>
                <p className="text-muted-foreground mt-2">Manage courses, cohorts, and track student performance.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                 <Card className="apple-card border-none bg-apple-blue text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                        <Users className="w-4 h-4 text-white/80" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">124</div>
                        <p className="text-xs text-white/80 mt-1">Across all cohorts</p>
                    </CardContent>
                 </Card>
                 <Card className="apple-card border-none bg-apple-indigo text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Active Modules</CardTitle>
                        <BookOpen className="w-4 h-4 text-white/80" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">8</div>
                        <p className="text-xs text-white/80 mt-1">Currently in progress</p>
                    </CardContent>
                 </Card>
                 <Card className="apple-card border-none bg-apple-green text-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">System Health</CardTitle>
                        <Activity className="w-4 h-4 text-white/80" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">99.9%</div>
                        <p className="text-xs text-white/80 mt-1">Uptime this month</p>
                    </CardContent>
                 </Card>
            </div>

            <div className="bg-card rounded-xl border p-6">
                 <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
                 <p className="text-muted-foreground text-sm">No recent activity to display.</p>
            </div>
        </div>
    )
}
