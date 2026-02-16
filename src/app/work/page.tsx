"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FocusWorkCards } from '@/components/ui/focus-work-cards';
import { projects } from '@/lib/data';

export default function Work() {
    return (
        <div className="bg-[var(--color-bg)] min-h-screen">
            {/* Page Header - Editorial Style */}
            <section className="pt-40 pb-20 text-center">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-light tracking-tight font-[family-name:var(--font-playfair)] mb-6">
                            Selected Work
                        </h1>
                        <div className="w-12 h-[1px] bg-[var(--color-accent)] mx-auto mb-8" />
                        <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto font-light leading-relaxed tracking-wider">
                            A curated selection of commercial and fashion photography
                            for South Africa's leading brands.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Projects Grid with Focus Card Effect */}
            <section className="pb-32">
                <div className="container">
                    <FocusWorkCards works={projects} showBrief={true} columns={2} />
                </div>
            </section>

            {/* CTA - Minimalist */}
            <section className="py-24 bg-[var(--color-bg-secondary)] text-center border-t border-[var(--color-border)]">
                <div className="container">
                    <p className="text-[var(--color-text-muted)] tracking-[0.2em] uppercase text-[10px] mb-6">
                        Interested in a collaboration?
                    </p>
                    <Link href="/contact" className="btn btn-primary px-12 py-4">
                        Request Rate Card
                    </Link>
                </div>
            </section>
        </div>
    );
}
