'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Dumbbell, ChevronRight, ChevronLeft, Loader2, Phone, Eye, EyeOff } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function RegisterPage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showPassword, setShowPassword] = useState(false)

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        password: '',
        age: '',
        gender: 'male',
        height: '',
        weight: '',
        goal: 'fat_loss',
        activityLevel: 'moderate'
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleNext = () => setStep(step + 1)
    const handleBack = () => setStep(step - 1)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            // DEMO MODE BYPASS
            // If we are using the placeholder URL (which happens when no real env vars are set),
            // we bypass the actual Supabase call to avoid "Failed to fetch" errors.
            const isDemoMode = process.env.NEXT_PUBLIC_SUPABASE_URL === undefined ||
                process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('placeholder') ||
                !process.env.NEXT_PUBLIC_SUPABASE_URL?.startsWith('http')

            if (isDemoMode) {
                // Simulate network delay for realism
                await new Promise(resolve => setTimeout(resolve, 1500))

                // Demo success - redirect to client dashboard
                console.log("Demo Registration data:", formData)
                router.push('/dashboard/client')
                return
            }

            const { error: signUpError } = await supabase.auth.signUp({
                phone: formData.phone,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                        // We'll save other details to the 'client_details' table after sign up
                        // For now, we just register the user
                    }
                }
            })

            if (signUpError) throw signUpError

            // In a real app, we would insert into client_details here
            // const { error: detailsError } = await supabase.from('client_details').insert(...)

            router.push('/dashboard') // Redirect to dashboard setup
        } catch (err: any) {
            console.error("Registration error:", err)
            setError(err.message || "An unexpected error occurred")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">

            <div className="w-full max-w-md">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground/60 mb-2">
                        <span>Account</span>
                        <span>Body Stats</span>
                        <span>Review</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: '33%' }}
                            animate={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>
                </div>

                <motion.div
                    className="bg-card border border-border p-6 rounded-2xl shadow-xl space-y-6"
                    layout
                >
                    <div className="text-center mb-2">
                        <h2 className="text-2xl font-bold font-heading">
                            {step === 1 && "Create Account"}
                            {step === 2 && "Body Statistics"}
                            {step === 3 && "Confirm & Join"}
                        </h2>
                    </div>

                    {error && (
                        <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4"
                                >
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Full Name</label>
                                        <input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Phone Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                            <input type="tel" name="phone" placeholder="+1 234 567 8900" value={formData.phone} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary" required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Password</label>
                                        <div className="relative">
                                            <input 
                                                type={showPassword ? "text" : "password"} 
                                                name="password" 
                                                placeholder="••••••••"
                                                value={formData.password} 
                                                onChange={handleChange} 
                                                className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-primary" 
                                                required 
                                                minLength={8}
                                            />
                                            <button 
                                                type="button" 
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                                            >
                                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                            </button>
                                        </div>
                                    </div>
                                    <button type="button" onClick={handleNext} className="w-full bg-primary text-black font-bold py-3 rounded-xl mt-4 flex items-center justify-center gap-2">
                                        Next Step <ChevronRight className="h-4 w-4" />
                                    </button>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4"
                                >
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Age</label>
                                            <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Gender</label>
                                            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary">
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Height (cm)</label>
                                            <input type="number" name="height" value={formData.height} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Weight (kg)</label>
                                            <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Goal</label>
                                        <select name="goal" value={formData.goal} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary">
                                            <option value="fat_loss">Fat Loss</option>
                                            <option value="muscle_gain">Muscle Gain</option>
                                            <option value="maintenance">Maintenance</option>
                                        </select>
                                    </div>

                                    <div className="flex gap-4 mt-4">
                                        <button type="button" onClick={handleBack} className="w-1/3 bg-secondary text-secondary-foreground font-bold py-3 rounded-xl flex items-center justify-center">
                                            <ChevronLeft className="h-4 w-4" />
                                        </button>
                                        <button type="button" onClick={handleNext} className="w-2/3 bg-primary text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                                            Next Step <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6 text-center"
                                >
                                    <div className="bg-primary/10 p-4 rounded-xl border border-primary/20">
                                        <p className="text-sm text-muted-foreground">You are about to start your journey as:</p>
                                        <p className="font-bold text-lg text-foreground mt-1">{formData.fullName}</p>
                                        <div className="flex justify-center gap-4 mt-2 text-sm">
                                            <span>{formData.age} yrs</span>
                                            <span>•</span>
                                            <span>{formData.weight} kg</span>
                                            <span>•</span>
                                            <span className="capitalize">{formData.goal.replace('_', ' ')}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full bg-primary text-black font-bold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
                                        >
                                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Confirm & Register'}
                                        </button>
                                        <button type="button" onClick={handleBack} className="text-sm text-muted-foreground hover:text-foreground">
                                            Edit Details
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>
                </motion.div>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Already a member?{' '}
                    <Link href="/login" className="text-primary font-bold hover:underline">
                        Login Here
                    </Link>
                </p>

            </div>
        </div>
    )
}
