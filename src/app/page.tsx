"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FocusWorkCards } from '@/components/ui/focus-work-cards';
import Image from 'next/image';

// Sample work data - will be replaced with real portfolio
const featuredWork = [
  {
    id: 'edgars-winter-2025',
    client: 'Edgars',
    title: 'Winter 2025 Collection',
    image: '', // Placeholder removed
    category: 'Fashion',
  },
  {
    id: 'woolworths-home',
    client: 'Woolworths',
    title: 'Home Collection',
    image: '', // Placeholder removed
    category: 'Lifestyle',
  },
];

const trustedClients = ['Edgars', 'Woolworths', 'Brand 3', 'Brand 4', 'Brand 5'];

export default function Home() {
  return (
    <>
      {/* Hero Section - Adventurous & Asymmetric */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[var(--color-bg)]">
        {/* Main Background Image - Optimized */}
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/images/juvane/JM_Camera.jpg"
            alt="Juvane Moonsami - Original Composition"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Dynamic Editorial Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,10,10,0.3)] to-[rgba(10,10,10,0.9)]" />

        {/* Adventurous Layout Elements */}
        {/* Floating Detail Image 1 */}
        <motion.div
          initial={{ opacity: 0, x: -50, rotate: -5 }}
          animate={{ opacity: 0.6, x: 0, rotate: -2 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute left-[10%] top-[20%] w-[15rem] h-[20rem] hidden lg:block border border-[var(--color-border)] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
        >
          <Image
            src="/images/juvane/JM_Camera.jpg"
            alt="Detail 1"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Floating Detail Image 2 */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: 5 }}
          animate={{ opacity: 0.7, x: 0, rotate: 3 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="absolute right-[8%] bottom-[15%] w-[18rem] h-[22rem] hidden lg:block border border-[var(--color-border)] shadow-2xl hover:scale-105 transition-transform duration-500"
        >
          <Image
            src="/images/juvane/JM_Camera.jpg"
            alt="Detail 2"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Content Container */}
        <div className="container relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-[family-name:var(--font-signature)] text-[clamp(4rem,15vw,9rem)] font-normal tracking-wide mb-2 pointer-events-none"
          >
            Juvane Moonsami
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-[1px] bg-[var(--color-accent)] mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[var(--color-text-muted)] text-lg tracking-[0.3em] uppercase mb-12"
          >
            Commercial & Lifestyle Storyteller
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap gap-6 justify-center"
          >
            <Link href="/work" className="btn btn-primary px-10 py-4 group relative overflow-hidden transition-all duration-300">
              <span className="relative z-10">Explore Work</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            <Link href="/contact" className="btn btn-outline px-10 py-4 border-white/20 hover:border-white transition-colors duration-300">
              Request Rate Card
            </Link>
          </motion.div>
        </div>

        {/* Minimal Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--color-text-muted)] opacity-50">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-accent)] to-transparent relative overflow-hidden">
            <motion.div
              animate={{ y: [0, 48] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-4 bg-white opacity-50"
            />
          </div>
        </motion.div>
      </section>

      {/* Trusted By - Minimalist Ribbon */}
      <section className="py-12 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)]">
        <div className="container">
          <p className="text-center text-[10px] tracking-[0.3em] uppercase text-[var(--color-text-muted)] mb-8">
            Collaborated With
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20">
            {trustedClients.map((client, index) => (
              <motion.span
                key={client}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.4 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ opacity: 1, y: -2 }}
                className="text-xl font-semibold tracking-tighter uppercase grayscale hover:grayscale-0 cursor-default transition-all duration-300"
              >
                {client}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Preview - Focus on Visuals */}
      <section className="section py-32 bg-[var(--color-bg)]">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <h2 className="text-[10px] font-semibold tracking-[0.4em] uppercase text-[var(--color-accent)] mb-2">
                Curated Series
              </h2>
              <h3 className="text-5xl md:text-6xl font-light tracking-tight font-[family-name:var(--font-playfair)]">
                Selected Work
              </h3>
            </div>
            <Link
              href="/work"
              className="group flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[var(--color-text-muted)] hover:text-white transition-colors"
            >
              Enter Gallery
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Link>
          </div>

          <FocusWorkCards works={featuredWork} />
        </div>
      </section>

      {/* CTA Section - Dark & Elegant */}
      <section className="py-32 bg-[var(--color-bg-secondary)] text-center relative overflow-hidden">
        {/* Abstract background detail */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent)] opacity-[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

        <div className="container relative z-10">
          <h2 className="text-4xl md:text-6xl font-light mb-8 font-[family-name:var(--font-playfair)]">
            Let's Capture the <span className="italic">Unseen.</span>
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed">
            From commercial campaigns to intimate lifestyle moments, I bring a unique lens to every project.
          </p>
          <div className="flex flex-wrap gap-6 justify-center">
            <Link href="/contact" className="btn btn-primary px-12 py-4">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
