'use client'

import { motion } from 'framer-motion'
import { Activity, Flame, Scale, ChevronRight, Utensils } from 'lucide-react'
import Link from 'next/link'

export default function ClientDashboard() {
    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold font-heading">Good Morning, Client!</h1>
                    <p className="text-muted-foreground">Let's crush today's goals.</p>
                </div>
                <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                    C
                </div>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-card border border-border p-4 rounded-xl flex flex-col justify-between h-32 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Scale className="h-12 w-12" />
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">Weight</span>
                    <div>
                        <span className="text-2xl font-bold">75.5</span> <span className="text-xs text-muted-foreground">kg</span>
                        <span className="text-xs text-green-500 block mt-1">-0.5kg this week</span>
                    </div>
                </div>

                <div className="bg-card border border-border p-4 rounded-xl flex flex-col justify-between h-32 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Flame className="h-12 w-12 text-orange-500" />
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">Calories</span>
                    <div>
                        <span className="text-2xl font-bold">1,850</span>
                        <span className="text-xs text-muted-foreground block mt-1">Remaining: 650</span>
                    </div>
                </div>

                <div className="bg-card border border-border p-4 rounded-xl flex flex-col justify-between h-32 relative overflow-hidden col-span-2 md:col-span-1 group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Activity className="h-12 w-12 text-blue-500" />
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">Workout Streak</span>
                    <div>
                        <span className="text-2xl font-bold">5 Days</span>
                        <span className="text-xs text-muted-foreground block mt-1">Keep it up! 🔥</span>
                    </div>
                </div>
            </div>

            {/* Today's Tasks */}
            <section>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Today's Plan</h2>
                    <Link href="/dashboard/workout" className="text-sm text-primary hover:underline">View Full Plan</Link>
                </div>

                <div className="space-y-4">
                    <Link href="/dashboard/workout" className="block">
                        <div className="bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/20 p-5 rounded-2xl flex items-center justify-between hover:scale-[1.02] transition-transform">
                            <div className="flex items-center gap-4">
                                <div className="bg-primary text-black p-3 rounded-xl">
                                    <Activity className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Push Day (Chest & Tris)</h3>
                                    <p className="text-sm text-muted-foreground">5 Exercises • 45 Mins</p>
                                </div>
                            </div>
                            <ChevronRight className="text-primary/50" />
                        </div>
                    </Link>

                    <Link href="/dashboard/diet" className="block">
                        <div className="bg-card border border-border p-5 rounded-2xl flex items-center justify-between hover:bg-secondary/20 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="bg-green-500/10 text-green-500 p-3 rounded-xl">
                                    <Utensils className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Lunch: Chicken & Rice</h3>
                                    <p className="text-sm text-muted-foreground">550 Kcal • 40g Protein</p>
                                </div>
                            </div>
                            <div className="h-6 w-6 rounded-full border-2 border-muted-foreground/30" />
                        </div>
                    </Link>
                </div>
            </section>

            {/* Progress Graph Placeholder */}
            <section className="bg-card border border-border p-6 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-bold text-lg">Weight Progress</h2>
                    <select className="bg-transparent text-sm border-none outline-none text-muted-foreground">
                        <option>Last 30 Days</option>
                    </select>
                </div>
                <div className="h-40 flex items-center justify-center bg-secondary/10 rounded-xl border border-dashed border-white/10">
                    <p className="text-muted-foreground text-sm">Graph will appear here</p>
                </div>
            </section>

        </div>
    )
}
