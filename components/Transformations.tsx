'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star, Quote } from 'lucide-react'
import { cn } from '@/lib/utils'

const transformations = [
    {
        id: 1,
        name: "Rahul S.",
        goal: "Fat Loss",
        weightLost: "12kg",
        duration: "3 Months",
        testimonial: "Aashil's guidance was game-changing. The diet plan was easy to follow and the workouts were intense but effective.",
        rating: 5,
        imageBefore: "/assets/placeholders/before-1.jpg", // Placeholder path
        imageAfter: "/assets/placeholders/after-1.jpg"
    },
    {
        id: 2,
        name: "Priya M.",
        goal: "Muscle Toning",
        weightLost: "5kg",
        duration: "4 Months",
        testimonial: "I never thought I could lift weights, but Aashil made me confident. The results speak for themselves!",
        rating: 5,
        imageBefore: "/assets/placeholders/before-2.jpg",
        imageAfter: "/assets/placeholders/after-2.jpg"
    },
    {
        id: 3,
        name: "Vikram K.",
        goal: "Body Recomposition",
        weightLost: "8kg",
        duration: "6 Months",
        testimonial: "Professional, knowledgeable, and motivating. Best trainer at Beyond Fitness Gym!",
        rating: 5,
        imageBefore: "/assets/placeholders/before-3.jpg",
        imageAfter: "/assets/placeholders/after-3.jpg"
    }
]

export default function Transformations() {
    return (
        <section id="transformations" className="py-20 bg-secondary/5">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-semibold tracking-wider uppercase text-sm">Real Results</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 font-heading">Client Transformations</h2>
                    <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                        See how dedicated training and nutrition planning have changed lives. You could be next.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {transformations.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-primary/5 transition-all group"
                        >
                            <div className="relative h-64 flex">
                                <div className="w-1/2 relative border-r border-white/5 bg-black/50 flex items-center justify-center">
                                    <span className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">Before</span>
                                    {/* Placeholder for now */}
                                    <div className="text-center p-4">
                                        <p className="text-muted-foreground text-xs italic">Image Pending</p>
                                    </div>
                                </div>
                                <div className="w-1/2 relative bg-black/30 flex items-center justify-center">
                                    <span className="absolute top-2 right-2 bg-primary text-black text-xs px-2 py-1 rounded font-bold">After</span>
                                    {/* Placeholder */}
                                    <div className="text-center p-4">
                                        <p className="text-muted-foreground text-xs italic">Image Pending</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-lg">{item.name}</h3>
                                        <p className="text-sm text-primary">{item.goal}</p>
                                    </div>
                                    <div className="flex text-yellow-500">
                                        {[...Array(item.rating)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-current" />
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4 text-sm text-muted-foreground border-y border-white/5 py-3">
                                    <div>
                                        <span className="block text-foreground font-semibold">{item.weightLost}</span>
                                        <span>Lost/Gained</span>
                                    </div>
                                    <div className="border-l border-white/5 pl-4">
                                        <span className="block text-foreground font-semibold">{item.duration}</span>
                                        <span>Duration</span>
                                    </div>
                                </div>

                                <div className="relative">
                                    <Quote className="h-8 w-8 text-white/5 absolute -top-2 -left-2" />
                                    <p className="text-muted-foreground text-sm relative z-10 pl-4 italic">
                                        "{item.testimonial}"
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
