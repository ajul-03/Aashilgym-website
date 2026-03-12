'use client'

import { User } from 'lucide-react'
import { useState } from 'react'

export default function ProfilePage() {
    // Mock data
    const [user] = useState({
        name: 'Aashil Client',
        email: 'client@example.com',
        joined: 'Feb 2026',
        goal: 'Fat Loss'
    })

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-2xl font-bold font-heading">My Profile</h1>
            </header>

            <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-6">
                <div className="h-20 w-20 bg-secondary rounded-full flex items-center justify-center">
                    <User className="h-10 w-10 text-muted-foreground" />
                </div>
                <div>
                    <h2 className="text-xl font-bold">{user.name}</h2>
                    <p className="text-muted-foreground">{user.email}</p>
                    <div className="flex gap-3 mt-2">
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20">{user.goal}</span>
                        <span className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded border border-border">Member since {user.joined}</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-6">
                <section className="space-y-4">
                    <h3 className="font-bold text-lg">Account Settings</h3>
                    <div className="bg-card border border-border rounded-xl divide-y divide-border">
                        <button className="w-full text-left p-4 hover:bg-secondary/50">Change Password</button>
                        <button className="w-full text-left p-4 hover:bg-secondary/50">Update Body Stats</button>
                        <button className="w-full text-left p-4 hover:bg-secondary/50 text-destructive">Delete Account</button>
                    </div>
                </section>
            </div>
        </div>
    )
}
