"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const aboutImages = {
    hero: '/images/juvane/JM_Camera.jpg',
    humble: '/images/juvane/JM_Humblebeginnings.jpg',
    headshot: '/images/juvane/JM_Bowtie.jpg',
    working: '/images/juvane/JM_Photos.jpg',
    personality: [
        '/images/juvane/JM1.jpg',
        '/images/juvane/JM2.jpg',
        '/images/juvane/JM3.jpg',
        '/images/juvane/JM4.jpg',
    ],
};

export default function About() {
    return (
        <div className="bg-[var(--color-bg)] text-[var(--color-text)]">
            {/* Hero Section - Immersive */}
            <section className="relative h-[80vh] min-h-[600px] flex items-end overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={aboutImages.hero}
                        alt="Juvane Moonsami"
                        fill
                        priority
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/40 to-transparent" />
                </div>

                <div className="container relative z-10 pb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <h1 className="font-[family-name:var(--font-signature)] text-[clamp(4rem,12vw,8rem)] font-normal leading-none mb-4">
                            Juvane Moonsami
                        </h1>
                        <p className="text-xl md:text-2xl text-[var(--color-text-muted)] font-light tracking-[0.2em] uppercase">
                            Vision Behind the Lens
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Body - Asymmetric Editorial */}
            <section className="py-32 overflow-hidden">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:col-span-6 relative group"
                        >
                            <div className="absolute -inset-4 border border-[var(--color-accent)] opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />
                            <Image
                                src={aboutImages.humble}
                                alt="Where it all started"
                                width={800}
                                height={1000}
                                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="lg:col-span-5 lg:col-start-8"
                        >
                            <span className="text-[var(--color-accent)] text-[10px] tracking-[0.4em] uppercase block mb-4">The Origin</span>
                            <h2 className="text-4xl md:text-5xl font-light mb-8 font-[family-name:var(--font-playfair)]">Humble Beginning</h2>
                            <div className="space-y-6 text-[var(--color-text-muted)] text-lg font-light leading-relaxed">
                                <p>Every master was once a beginner. My journey into photography started with a borrowed camera and an insatiable curiosity for capturing moments that tell stories without words.</p>
                                <p>What began as a passion quickly evolved into a calling—a relentless pursuit of visual excellence that has taken me from intimate portrait sessions to large-scale commercial productions.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Philosophy Section - Dark Contrast */}
            <section className="py-32 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]">
                <div className="container px-6 md:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:col-span-5 order-2 lg:order-1"
                        >
                            <span className="text-[var(--color-accent)] text-[10px] tracking-[0.4em] uppercase block mb-4">The Philosophy</span>
                            <h2 className="text-4xl md:text-5xl font-light mb-8 font-[family-name:var(--font-playfair)]">Crafting Emotion</h2>
                            <p className="text-[var(--color-text-muted)] text-lg font-light leading-relaxed mb-8">
                                I don't just capture light; I capture energy. My approach blends technical precision with raw, rhythmic intuition. Whether it's high-stakes fashion or silent lifestyle moments, the lens never lies.
                            </p>
                            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[var(--color-border)]">
                                <div>
                                    <h4 className="text-white text-xs tracking-widest uppercase mb-2">Technique</h4>
                                    <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-tighter">Precision • Lighting • Balance</p>
                                </div>
                                <div>
                                    <h4 className="text-white text-xs tracking-widest uppercase mb-2">Soul</h4>
                                    <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-tighter">Connection • Pacing • Truth</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2"
                        >
                            <div className="perspective-1000">
                                <motion.div
                                    whileHover={{ rotateY: 5, rotateX: -2 }}
                                    className="relative aspect-square"
                                >
                                    <Image
                                        src={aboutImages.working}
                                        alt="The Creative Process"
                                        fill
                                        className="object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                                    />
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Personality Grid - Rhythmic */}
            <section className="py-32">
                <div className="container">
                    <div className="flex flex-col items-center mb-16 space-y-4">
                        <h2 className="text-4xl font-light font-[family-name:var(--font-playfair)]">Behind the Lens</h2>
                        <div className="w-12 h-[1px] bg-[var(--color-accent)]" />
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {aboutImages.personality.map((img, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="relative aspect-[3/4] overflow-hidden group"
                            >
                                <Image
                                    src={img}
                                    alt={`Personality Shot ${idx + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-[var(--color-accent)]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border)] text-center">
                <div className="container max-w-2xl px-6">
                    <h2 className="text-4xl md:text-5xl font-light mb-8 font-[family-name:var(--font-playfair)]">Let's work together.</h2>
                    <p className="text-[var(--color-text-muted)] text-lg font-light mb-12">
                        I'm always looking for new stories to tell. Ready to start yours?
                    </p>
                    <Link href="/contact" className="btn btn-primary px-12 py-4">
                        Get In Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
