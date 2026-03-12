'use client'

import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

export default function Certificates() {
    return (
        <section className="py-16 bg-background border-y border-white/5">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold font-heading mb-12 flex items-center justify-center gap-3">
                    <Award className="h-8 w-8 text-primary" />
                    Certifications & Credentials
                </h2>

                <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                    {/* Placeholder for certificates */}
                    {[1, 2].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                            className="bg-card w-full max-w-sm mx-auto p-4 rounded-xl border border-border hover:shadow-lg hover:shadow-primary/5 transition-all"
                        >
                            <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center border border-dashed border-white/10 mb-4">
                                <span className="text-muted-foreground text-sm">Certificate Image {i}</span>
                            </div>
                            <h3 className="font-bold text-lg">Certified Personal Trainer</h3>
                            <p className="text-sm text-muted-foreground">Issuing Authority Name</p>
                            <p className="text-xs text-muted-foreground/60 mt-1">2023</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
