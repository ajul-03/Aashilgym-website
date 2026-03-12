'use client'

import { Users, ClipboardList, TrendingUp, Plus } from 'lucide-react'
import Link from 'next/link'

export default function TrainerDashboard() {
    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-heading">Trainer Dashboard</h1>
                    <p className="text-muted-foreground">Welcome back, Aashil.</p>
                </div>
                <button className="bg-primary text-black font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-primary/90 transition-colors">
                    <Plus className="h-5 w-5" /> Add Client
                </button>
            </header>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-blue-500/10 p-3 rounded-xl text-blue-500">
                            <Users className="h-6 w-6" />
                        </div>
                        <h3 className="font-semibold text-lg">Active Clients</h3>
                    </div>
                    <p className="text-3xl font-bold">12</p>
                </div>

                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-green-500/10 p-3 rounded-xl text-green-500">
                            <ClipboardList className="h-6 w-6" />
                        </div>
                        <h3 className="font-semibold text-lg">Plans Active</h3>
                    </div>
                    <p className="text-3xl font-bold">8</p>
                </div>

                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-orange-500/10 p-3 rounded-xl text-orange-500">
                            <TrendingUp className="h-6 w-6" />
                        </div>
                        <h3 className="font-semibold text-lg">Pending Check-ins</h3>
                    </div>
                    <p className="text-3xl font-bold">3</p>
                </div>
            </div>

            {/* Recent Activity / Clients List */}
            <section className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-border flex justify-between items-center">
                    <h2 className="text-xl font-bold">Recent Clients</h2>
                    <Link href="#" className="text-primary text-sm hover:underline">View All</Link>
                </div>
                <div className="divide-y divide-border">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="p-4 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-secondary rounded-full flex items-center justify-center font-bold">
                                    C{i}
                                </div>
                                <div>
                                    <p className="font-bold">Client Name {i}</p>
                                    <p className="text-xs text-muted-foreground">Fat Loss Program</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="text-xs bg-secondary hover:bg-secondary/80 px-3 py-1.5 rounded-lg border border-border">
                                    View Profile
                                </button>
                                <button className="text-xs bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1.5 rounded-lg border border-primary/20">
                                    Update Plan
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
