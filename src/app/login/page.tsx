"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { signInWithEmailAndPassword } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { auth, db } from "@/lib/firebase/config"
import { motion } from "framer-motion"
import Link from "next/link"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            const user = userCredential.user

            const userDoc = await getDoc(doc(db, "users", user.uid))

            setSuccess(true)

            setTimeout(() => {
                if (userDoc.exists()) {
                    const userData = userDoc.data()
                    const role = userData.role

                    if (role === 'Admin' || role === 'Instructor') {
                        router.push('/admin/dashboard')
                    } else if (role === 'Student') {
                        const year = userData.currentYear
                        const block = userData.currentBlock
                        if (year && block) {
                            router.push(`/student/${year}${block}`)
                        } else {
                            // Fallback if missing year/block metadata
                            router.push('/student/dashboard')
                        }
                    } else {
                        router.push('/dashboard')
                    }
                } else {
                     router.push('/dashboard')
                }
            }, 800)

        } catch (_err) {
            setError("Incorrect credentials, please try again")
        } finally {
            if(!success) {
                setLoading(false)
            }
        }
    }

    return (
        <div className="flex flex-col min-h-screen items-center justify-center bg-white dark:bg-[#1c1c1e] px-4">
             <Link href="/" className="absolute top-8 left-8 text-2xl font-bold tracking-tight text-foreground flex items-center">
                 HUB <span className="w-2 h-2 rounded-full bg-apple-green ml-1 mt-1"></span>
             </Link>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-8 apple-card"
            >
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold tracking-tight">Welcome Back</h1>
                    <p className="text-sm text-muted-foreground mt-2">Sign in with your institutional email</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium" htmlFor="email">Institutional Email</label>
                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border bg-transparent focus:ring-2 focus:ring-apple-blue outline-none transition-all"
                            placeholder="student@nursecore.gk"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium" htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border bg-transparent focus:ring-2 focus:ring-apple-blue outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    {error && (
                        <div className="text-orange-500 text-sm text-center py-2 bg-orange-50 dark:bg-orange-950/30 rounded-md">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="text-apple-green text-sm text-center py-2 bg-green-50 dark:bg-green-950/30 rounded-md font-medium">
                            Login successful! Redirecting...
                        </div>
                    )}

                    <Button
                        type="submit"
                        disabled={loading || success}
                        className="w-full h-12 text-base"
                        variant="apple"
                    >
                        {loading && !success ? "Authenticating..." : "Sign In"}
                    </Button>
                </form>
            </motion.div>
        </div>
    )
}
