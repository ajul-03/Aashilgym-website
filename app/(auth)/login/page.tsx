'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Dumbbell, Lock, Phone, Eye, EyeOff, Loader2, ArrowLeft } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            // DEMO MODE CHECK
            if (phone === '1234567890' && password === 'password') {
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 1000))
                router.push('/dashboard/trainer')
                return
            }

            const { error } = await supabase.auth.signInWithPassword({
                phone,
                password,
            })

            if (error) throw error

            router.push('/dashboard') // Will implement redirection logic later
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-primary/5 rounded-b-[3rem] -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md space-y-8"
            >
                <div className="text-center">
                    <Link href="/" className="inline-flex items-center justify-center bg-primary p-3 rounded-xl mb-6 shadow-lg shadow-primary/20">
                        <Dumbbell className="h-8 w-8 text-black" />
                    </Link>
                    <h2 className="text-3xl font-bold font-heading">Welcome Back</h2>
                    <p className="text-muted-foreground mt-2">Sign in to access your workout plan</p>
                </div>

                <form onSubmit={handleLogin} className="bg-card border border-border p-6 rounded-2xl shadow-xl space-y-4">
                    {error && (
                        <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg text-center font-medium">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <input
                                type="tel"
                                placeholder="+1 234 567 8900"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full bg-secondary/20 border border-input rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                required
                                suppressHydrationWarning
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-secondary/20 border border-input rounded-xl pl-10 pr-12 py-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                required
                                minLength={8}
                                suppressHydrationWarning
                            />
                            <button 
                                type="button" 
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                        </div>
                        <div className="text-right">
                            <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-black font-bold py-3 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 mt-4"
                        suppressHydrationWarning
                    >
                        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Sign In'}
                    </button>
                </form>

                <p className="text-center text-sm text-muted-foreground">
                    Don't have an account?{' '}
                    <Link href="/register" className="text-primary font-bold hover:underline">
                        Join Now
                    </Link>
                </p>

                <div className="text-center pt-8">
                    <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors gap-1">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                </div>
            </motion.div>
        </div>
    )
}
