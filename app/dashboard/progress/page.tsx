'use client'

import { LineChart, Upload } from 'lucide-react'

export default function ProgressPage() {
    return (
        <div className="space-y-6">
            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold font-heading">Progress Tracker</h1>
                    <p className="text-muted-foreground">Visualize your gains.</p>
                </div>
                <button className="bg-primary text-black font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-primary/90">
                    <Upload className="h-4 w-4" /> Log Today
                </button>
            </header>

            <div className="bg-card border border-border p-8 rounded-2xl flex flex-col items-center justify-center min-h-[300px] text-center border-dashed">
                <LineChart className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                <h3 className="font-bold text-lg">No Data Yet</h3>
                <p className="text-muted-foreground max-w-sm mt-2">
                    Start logging your weight and measurements to see your progress chart here.
                </p>
            </div>
        </div>
    )
}
