'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Dumbbell, Target, Users, Award, MapPin } from 'lucide-react'

export default function About() {
    return (
        <section id="about" className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 z-10 relative">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div>
                            <span className="text-primary font-semibold tracking-wider uppercase text-sm">About The Coach</span>
                            <h2 className="text-4xl md:text-5xl font-bold mt-2 font-heading leading-tight">
                                Passion for <span className="text-primary">Fitness</span>, <br />
                                Driven by Results.
                            </h2>
                        </div>

                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Aashil is a dedicated fitness trainer currently working at <span className="text-foreground font-semibold">Beyond Fitness Gym</span>. With over 1 year of hands-on coaching experience, he helps clients achieve fat loss and muscle gain goals through structured workout and diet planning.
                        </p>

                        <div className="bg-secondary/20 border-l-4 border-primary p-6 rounded-r-lg">
                            <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                                <Target className="h-5 w-5 text-primary" /> Mission Statement
                            </h3>
                            <p className="text-muted-foreground italic">
                                "To empower individuals to take control of their health through sustainable fitness practices, simple nutrition, and consistent effort."
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Beyond Fitness Gym</h4>
                                    <p className="text-sm text-muted-foreground">Certified Trainer</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                    <Users className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">50+ Clients</h4>
                                    <p className="text-sm text-muted-foreground">Successfully Trained</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Specialize cards */}
                        <div className="grid gap-4">
                            <Link href="/register?goal=fat_loss" className="block">
                                <div className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors group cursor-pointer hover:bg-secondary/10">
                                    <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">Fat Loss Specialist</h3>
                                    <p className="text-muted-foreground text-sm">Scientific approach to caloric deficit and metabolic conditioning without starving.</p>
                                </div>
                            </Link>
                            <div className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors group cursor-default">
                                <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">Muscle Gain</h3>
                                <p className="text-muted-foreground text-sm">Hypertrophy-focused training programs designed to build lean muscle mass effectively.</p>
                            </div>
                            <div className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors group cursor-default">
                                <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">Beginner Transitions</h3>
                                <p className="text-muted-foreground text-sm">Perfect for first-timers. Learn form, build confidence, and establish a routine.</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
