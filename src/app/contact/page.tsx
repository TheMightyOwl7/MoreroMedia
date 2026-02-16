"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        projectType: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('https://formspree.io/f/mjgevpne', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setSubmitted(true);
            } else {
                const data = await response.json();
                if (Object.hasOwn(data, 'errors')) {
                    alert(data["errors"].map((error: { message: string }) => error["message"]).join(", "));
                } else {
                    alert("Oops! There was a problem submitting your form");
                }
            }
        } catch (error) {
            alert("Oops! There was a problem submitting your form");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-[var(--color-bg)] min-h-screen text-[var(--color-text)]">
            {/* Hero Section */}
            <section className="pt-40 pb-20 text-center">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-light tracking-tight font-[family-name:var(--font-playfair)] mb-6">
                            Start a Conversation
                        </h1>
                        <div className="w-12 h-[1px] bg-[var(--color-accent)] mx-auto mb-8" />
                        <p className="text-[var(--color-text-muted)] text-lg max-w-xl mx-auto font-light leading-relaxed tracking-wider">
                            Ready to bring your vision to life? Fill out the form below or reach out directly.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="pb-32">
                <div className="container max-w-3xl">
                    {submitted ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-sm shadow-2xl"
                        >
                            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-black text-2xl font-bold">
                                ✓
                            </div>
                            <h2 className="text-3xl font-light font-[family-name:var(--font-playfair)] mb-2">Message Sent</h2>
                            <p className="text-[var(--color-text-muted)]">
                                Thank you for reaching out. I'll get back to you within 24-48 hours.
                            </p>
                            <Link href="/" className="mt-8 inline-block text-[10px] tracking-[0.3em] uppercase border-b border-[var(--color-accent)] pb-1 hover:text-[var(--color-accent)] transition-colors">
                                Return Home
                            </Link>
                        </motion.div>
                    ) : (
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            onSubmit={handleSubmit}
                            className="space-y-8 bg-[var(--color-bg-secondary)] p-8 md:p-12 border border-[var(--color-border)] shadow-2xl"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="JOHN SMITH"
                                        className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] p-4 text-xs tracking-widest outline-none focus:border-[var(--color-accent)] transition-colors uppercase"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="JOHN@EMAIL.COM"
                                        className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] p-4 text-xs tracking-widest outline-none focus:border-[var(--color-accent)] transition-colors uppercase"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="projectType" className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Project Type</label>
                                <div className="relative">
                                    <select
                                        id="projectType"
                                        name="projectType"
                                        value={formData.projectType}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] p-4 text-xs tracking-widest outline-none focus:border-[var(--color-accent)] transition-colors appearance-none cursor-pointer uppercase"
                                    >
                                        <option value="">SELECT A PROJECT TYPE</option>
                                        <option value="commercial">COMMERCIAL / ADVERTISING</option>
                                        <option value="editorial">EDITORIAL / FASHION</option>
                                        <option value="lifestyle">LIFESTYLE</option>
                                        <option value="other">OTHER</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-text-muted)]">↓</div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Project Details</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    placeholder="TELL ME ABOUT YOUR PROJECT, TIMELINE, AND VISION..."
                                    className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] p-4 text-xs tracking-widest outline-none focus:border-[var(--color-accent)] transition-colors resize-none uppercase"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full btn btn-primary py-5 text-[10px] tracking-[0.4em] uppercase disabled:opacity-50 group relative overflow-hidden"
                            >
                                <span className="relative z-10">{isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}</span>
                                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </button>
                        </motion.form>
                    )}

                    {/* Contact Info Footer */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        viewport={{ once: true }}
                        className="mt-20 pt-12 border-t border-[var(--color-border)] grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left"
                    >
                        <div>
                            <span className="text-[var(--color-accent)] text-[10px] tracking-[0.4em] uppercase block mb-4">Direct</span>
                            <a href="mailto:jm@moreromedia.co.za" className="text-xl font-light hover:text-[var(--color-accent)] transition-colors">
                                jm@moreromedia.co.za
                            </a>
                        </div>
                        <div>
                            <span className="text-[var(--color-accent)] text-[10px] tracking-[0.4em] uppercase block mb-4">Download</span>
                            <a
                                href="/downloads/juvane-portfolio-2026.pdf"
                                download
                                className="text-[10px] tracking-[0.3em] uppercase border-b border-[var(--color-border)] pb-1 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all"
                            >
                                Rate Card (PDF)
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
