'use client'

import { motion } from 'framer-motion'
import { Phone, Instagram, Send, MessageSquare } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission logic
        console.log('Form submitted:', formData)
        alert('Message sent (mock)!')
    }

    return (
        <section id="contact" className="py-20 bg-secondary/5">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-card border border-border rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

                    <div className="md:w-1/2 bg-primary p-8 md:p-12 flex flex-col justify-between text-primary-foreground">
                        <div>
                            <h2 className="text-3xl font-bold font-heading mb-4 text-black">Get In Touch</h2>
                            <p className="text-primary-foreground/80 mb-8 text-black/80 font-medium">
                                Ready to transform? Contact me directly or fill out the form to start your journey.
                            </p>

                            <div className="space-y-6">
                                <a href="tel:7510110712" className="flex items-center gap-4 hover:translate-x-1 transition-transform group text-black">
                                    <div className="bg-black/10 p-3 rounded-full">
                                        <Phone className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold opacity-70 uppercase tracking-wider">Call Now</p>
                                        <p className="text-lg font-bold group-hover:underline">+91 7510110712</p>
                                    </div>
                                </a>

                                <a href="https://instagram.com/koshiiihhh" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:translate-x-1 transition-transform group text-black">
                                    <div className="bg-black/10 p-3 rounded-full">
                                        <Instagram className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold opacity-70 uppercase tracking-wider">Instagram</p>
                                        <p className="text-lg font-bold group-hover:underline">@koshiiihhh</p>
                                    </div>
                                </a>

                                <a href="https://wa.me/917510110712" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:translate-x-1 transition-transform group text-black">
                                    <div className="bg-black/10 p-3 rounded-full">
                                        <MessageSquare className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold opacity-70 uppercase tracking-wider">WhatsApp</p>
                                        <p className="text-lg font-bold group-hover:underline">Chat on WhatsApp</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="mt-12 text-black/60 text-sm">
                            <p>© 2026 Aashil Fitness.</p>
                        </div>
                    </div>

                    <div className="md:w-1/2 p-8 md:p-12 bg-background">
                        <h3 className="text-xl font-bold mb-6 text-foreground">Send a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-1">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full bg-secondary/20 border border-input rounded-lg px-4 py-3 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="Your Name"
                                    required
                                    suppressHydrationWarning
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full bg-secondary/20 border border-input rounded-lg px-4 py-3 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="your@email.com"
                                    required
                                    suppressHydrationWarning
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-1">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full bg-secondary/20 border border-input rounded-lg px-4 py-3 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="Tell me about your fitness goals..."
                                    required
                                    suppressHydrationWarning
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary text-black font-bold py-3 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                                suppressHydrationWarning
                            >
                                Send Message <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    )
}
