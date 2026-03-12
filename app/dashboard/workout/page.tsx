'use client'

import { Activity } from 'lucide-react'

export default function WorkoutPage() {
    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold font-heading">Your Workout Plan</h1>
                <p className="text-muted-foreground">Week 1: Hypertrophy Focus</p>
            </header>

            <div className="grid gap-4">
                {['Monday - Chest & Triceps', 'Tuesday - Back & Biceps', 'Wednesday - Rest', 'Thursday - Legs', 'Friday - Shoulders', 'Saturday - Cardio & Abs', 'Sunday - Rest'].map((day, i) => (
                    <div key={i} className="bg-card border border-border p-4 rounded-xl flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl ${day.includes('Rest') ? 'bg-secondary text-muted-foreground' : 'bg-primary/20 text-primary'}`}>
                                <Activity className="h-5 w-5" />
                            </div>
                            <span className="font-medium">{day}</span>
                        </div>
                        <button className="text-sm border border-border px-3 py-1 rounded-lg hover:bg-secondary">
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}
