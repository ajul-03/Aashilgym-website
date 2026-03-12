'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Instagram, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
            {/* Background gradients/effects */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent opacity-50" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-background via-background to-transparent z-10" />
            </div>

            <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4 border border-primary/20">
                        Certified Personal Trainer
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white font-heading leading-tight">
                        TRANSFORM <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">YOUR BODY</span> <br />
                        WITH AASHIL
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                        Expert coaching for fat loss, muscle gain, and holistic health. Join a community of transformers today and build the best version of yourself.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link
                            href="/register"
                            className={cn(
                                "group inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold transition-all duration-300",
                                "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 shadow-lg shadow-primary/25"
                            )}
                        >
                            Start Your Journey
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="#transformations"
                            className={cn(
                                "inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold transition-all duration-300",
                                "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-white/10 hover:border-primary/50"
                            )}
                        >
                            View Results
                        </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-8 text-muted-foreground border-t border-border mt-8 w-fit pr-8">
                        <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/60">Contact:</span>
                        <div className="flex gap-6">
                            <a href="https://instagram.com/koshiiihhh" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-2 group">
                                <Instagram className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                <span className="underline decoration-transparent group-hover:decoration-primary transition-all">@koshiiihhh</span>
                            </a>
                            <a href="tel:7510110712" className="hover:text-primary transition-colors flex items-center gap-2 group">
                                <Phone className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                <span className="underline decoration-transparent group-hover:decoration-primary transition-all">+91 7510110712</span>
                            </a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative h-[500px] md:h-[700px] w-full flex justify-center items-end"
                >
                    {/* Trainer Image Container */}
                    <div className="relative z-10 h-full w-full max-w-lg">
                        {/* Using a placeholder if image fails loading, but assuming it exists at /assets/trainer.jpg */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20" />
                        <Image
                            src="/assets/trainer.jpg"
                            alt="Aashil - Personal Trainer"
                            fill
                            className="object-cover object-top rounded-2xl shadow-2xl shadow-primary/10 brightness-105 contrast-105 mask-image-gradient"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                    {/* Decorative elements behind */}
                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[70%] bg-primary/20 rounded-full blur-[100px] opacity-60 animate-pulse" />
                </motion.div>
            </div>
        </section>
    )
}
