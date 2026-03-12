'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import { Calculator, Activity, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function CalculatorPage() {
    const [mode, setMode] = useState<'calories' | 'bodyfat'>('calories')
    const [result, setResult] = useState<any>(null)

    const [formData, setFormData] = useState({
        gender: 'male',
        age: '',
        weight: '',
        height: '',
        activity: '1.2',
        neck: '',
        waist: '',
        hip: '' // for females
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setResult(null) // Reset result on change
    }

    const calculateCalories = () => {
        const { gender, age, weight, height, activity } = formData
        let bmr = 0

        // Mifflin-St Jeor Equation
        if (gender === 'male') {
            bmr = 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) + 5
        } else {
            bmr = 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) - 161
        }

        const tdee = Math.round(bmr * Number(activity))

        setResult({
            maintenance: tdee,
            fatLoss: tdee - 500,
            muscleGain: tdee + 300,
            bmr: Math.round(bmr)
        })
    }

    const calculateBodyFat = () => {
        const { gender, height, neck, waist, hip } = formData
        let bf = 0

        // US Navy Method
        if (gender === 'male') {
            bf = 86.010 * Math.log10(Number(waist) - Number(neck)) - 70.041 * Math.log10(Number(height)) + 36.76
        } else {
            bf = 163.205 * Math.log10(Number(waist) + Number(hip) - Number(neck)) - 97.684 * Math.log10(Number(height)) - 78.387
        }

        setResult({ bodyFat: bf.toFixed(1) })
    }

    return (
        <div className="min-h-screen bg-background text-foreground pb-20">
            <Navbar />

            <div className="container mx-auto px-4 pt-32 max-w-2xl">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
                </Link>

                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold font-heading mb-4">Fitness Calculators</h1>
                    <div className="flex justify-center gap-4 p-1 bg-secondary/20 rounded-xl inline-flex">
                        <button
                            onClick={() => { setMode('calories'); setResult(null); }}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${mode === 'calories' ? 'bg-primary text-black shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Calorie Calculator
                        </button>
                        <button
                            onClick={() => { setMode('bodyfat'); setResult(null); }}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${mode === 'bodyfat' ? 'bg-primary text-black shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Body Fat %
                        </button>
                    </div>
                </div>

                <motion.div
                    key={mode}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border p-8 rounded-3xl shadow-xl"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary">
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Age (years)</label>
                            <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Weight (kg)</label>
                            <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Height (cm)</label>
                            <input type="number" name="height" value={formData.height} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" />
                        </div>

                        {mode === 'calories' && (
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-medium">Activity Level</label>
                                <select name="activity" value={formData.activity} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary">
                                    <option value="1.2">Sedentary (Little or no exercise)</option>
                                    <option value="1.375">Lightly Active (Exercise 1-3 days/week)</option>
                                    <option value="1.55">Moderately Active (Exercise 3-5 days/week)</option>
                                    <option value="1.725">Very Active (Exercise 6-7 days/week)</option>
                                    <option value="1.9">Super Active (Physical job or 2x training)</option>
                                </select>
                            </div>
                        )}

                        {mode === 'bodyfat' && (
                            <>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Neck Circumference (cm)</label>
                                    <input type="number" name="neck" value={formData.neck} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Waist Circumference (cm)</label>
                                    <input type="number" name="waist" value={formData.waist} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" />
                                </div>
                                {formData.gender === 'female' && (
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium">Hip Circumference (cm)</label>
                                        <input type="number" name="hip" value={formData.hip} onChange={handleChange} className="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" />
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    <button
                        onClick={mode === 'calories' ? calculateCalories : calculateBodyFat}
                        className="w-full bg-primary text-black font-bold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
                    >
                        <Calculator className="h-5 w-5" /> Calculate {mode === 'calories' ? 'Calories' : 'Body Fat'}
                    </button>

                    {result && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-8 pt-8 border-t border-border"
                        >
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Activity className="text-primary" /> Your Results
                            </h3>

                            {mode === 'calories' ? (
                                <div className="grid gap-4">
                                    <div className="p-4 bg-secondary/20 rounded-xl flex justify-between items-center border border-border">
                                        <span>Maintenance Calories</span>
                                        <span className="font-bold text-xl">{result.maintenance} kcal</span>
                                    </div>
                                    <div className="p-4 bg-primary/10 rounded-xl flex justify-between items-center border border-primary/20">
                                        <span>Fat Loss Target</span>
                                        <span className="font-bold text-xl text-primary">{result.fatLoss} kcal</span>
                                    </div>
                                    <div className="p-4 bg-green-500/10 rounded-xl flex justify-between items-center border border-green-500/20">
                                        <span>Muscle Gain Target</span>
                                        <span className="font-bold text-xl text-green-500">{result.muscleGain} kcal</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center p-8 bg-secondary/20 rounded-xl border border-border">
                                    <p className="text-muted-foreground mb-2">Estimated Body Fat Percentage</p>
                                    <span className="text-5xl font-bold text-primary">{result.bodyFat}%</span>
                                </div>
                            )}
                        </motion.div>
                    )}

                </motion.div>
            </div>
        </div>
    )
}
