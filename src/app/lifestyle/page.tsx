"use client";
import React, { useEffect } from 'react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const lifestyleGallery = [
    { id: 1, title: 'Sarah & Michael', subtitle: 'Engagement Session', image: '/images/juvane/JM1.jpg' },
    { id: 2, title: 'The Johnson Wedding', subtitle: 'Intimate Ceremony', image: '/images/juvane/JM2.jpg' },
    { id: 3, title: 'Emma & David', subtitle: 'Love Story', image: '/images/juvane/JM3.jpg' },
    { id: 4, title: 'The Williams Family', subtitle: 'Anniversary Portraits', image: '/images/juvane/JM4.jpg' },
];

export default function Lifestyle() {
    const { setTheme } = useTheme();

    useEffect(() => {
        setTheme('lifestyle');
        return () => setTheme('corporate');
    }, [setTheme]);

    return (
        <div className="bg-[#faf7f2] min-h-screen text-[#2d2d2d]">
            {/* Hero Section - Airy & Warm */}
            <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/juvane/clouds.jpg"
                        alt="Clouds Background"
                        fill
                        className="object-cover opacity-10"
                    />
                </div>

                <div className="container relative z-10 text-center px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl md:text-7xl font-light tracking-tight font-[family-name:var(--font-playfair)] mb-6 text-[#2d2d2d]">
                            Editorial Love Stories
                        </h1>
                        <div className="w-12 h-[1px] bg-[#d4af37] mx-auto mb-8" />
                        <p className="text-lg md:text-xl text-[#5a5a5a] max-w-xl mx-auto font-light leading-relaxed tracking-wider italic">
                            Capturing the authentic connection, joy, and silent rhythms of love.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Introduction - Soft & Minimal */}
            <section className="py-32">
                <div className="container max-w-3xl text-center px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37] mb-4">The Experience</h2>
                        <h3 className="text-3xl font-light mb-8 font-[family-name:var(--font-playfair)]">Authenticity Over Perfection</h3>
                        <p className="text-[#5a5a5a] text-lg font-light leading-relaxed">
                            A lifestyle session is more than just photos—it's an experience designed to capture the essence of your connection. From intimate engagement sessions to quiet anniversary celebrations, every frame tells your unique story with warmth and organic elegance.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Grid - Fine Art Treatment */}
            <section className="pb-32 px-6">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
                        {lifestyleGallery.map((item, idx) => (
                            <motion.article
                                key={item.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden bg-[#e5e5e5]">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                </div>
                                <div className="pt-8 text-center">
                                    <h4 className="text-xl font-light font-[family-name:var(--font-playfair)] mb-2 group-hover:text-[#d4af37] transition-colors">{item.title}</h4>
                                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#a0a0a0] italic">{item.subtitle}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section - Warm & Inviting */}
            <section className="py-32 bg-white border-t border-[#f0eee9] text-center">
                <div className="container max-w-2xl px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-light font-[family-name:var(--font-playfair)] mb-8">Let's tell your story.</h2>
                        <p className="text-[#5a5a5a] text-lg font-light mb-12 italic">
                            Currently booking sessions in South Africa and abroad.
                        </p>
                        <Link href="/contact" className="inline-block px-12 py-5 bg-[#d4af37] text-white text-[10px] tracking-[0.4em] uppercase hover:bg-[#c5a030] transition-colors shadow-xl">
                            Book Your Session
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
