"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function Header() {
    const { theme } = useTheme();
    const pathname = usePathname();

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/work', label: 'Work' },
        { path: '/lifestyle', label: 'Lifestyle' },
        { path: '/about', label: 'About' },
        { path: '/contact', label: 'Contact' },
    ];

    const isActive = (path) => {
        if (path === '/') return pathname === '/';
        return pathname.startsWith(path);
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={cn(
                "fixed top-0 left-0 right-0 h-[var(--header-height)] z-[1000] border-b border-[var(--color-border)] backdrop-blur-md transition-colors duration-300",
                theme === 'lifestyle' ? "bg-[#faf7f2]/95 text-[#2d2d2d]" : "bg-[#0a0a0a]/95 text-white"
            )}
        >
            <div className="container h-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-[family-name:var(--font-signature)] text-3xl font-normal tracking-wide hover:text-[var(--color-accent)] transition-colors">
                    Juvane Moonsami
                </Link>

                {/* Navigation */}
                <nav className="flex gap-8 items-center">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={cn(
                                "text-[10px] font-medium tracking-[0.2em] uppercase relative group transition-colors",
                                isActive(item.path) ? "text-[var(--color-accent)]" : "text-[var(--color-text-muted)] hover:text-white"
                            )}
                        >
                            {item.label}
                            {isActive(item.path) && (
                                <motion.span
                                    layoutId="underline"
                                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[var(--color-accent)]"
                                />
                            )}
                            <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[var(--color-accent)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                        </Link>
                    ))}

                    {/* Minimalist Theme Toggle could go here */}
                </nav>
            </div>
        </motion.header>
    );
}
