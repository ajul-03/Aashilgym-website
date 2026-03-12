'use client'

import { Utensils } from 'lucide-react'

export default function DietPage() {
    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold font-heading">Your Nutrition Plan</h1>
                <p className="text-muted-foreground">Daily Calorie Target: 2400 kcal</p>
            </header>

            <div className="space-y-4">
                {[
                    { meal: 'Breakfast', items: 'Oats (100g), Whey Protein, Almonds' },
                    { meal: 'Lunch', items: 'Chicken Breast (200g), Rice (150g), Salad' },
                    { meal: 'Snack', items: 'Greek Yogurt, Apple' },
                    { meal: 'Dinner', items: 'Paneer/Tofu (150g), Roti (2), Mixed Veg' }
                ].map((meal, i) => (
                    <div key={i} className="bg-card border border-border p-5 rounded-xl">
                        <div className="flex items-center gap-3 mb-2">
                            <Utensils className="h-4 w-4 text-green-500" />
                            <h3 className="font-bold">{meal.meal}</h3>
                        </div>
                        <p className="text-muted-foreground text-sm pl-7">{meal.items}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
