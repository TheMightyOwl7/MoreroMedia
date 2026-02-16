import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[var(--color-bg-secondary)] border-t border-[var(--color-border)] pt-20 pb-10">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="font-[family-name:var(--font-signature)] text-2xl font-normal tracking-wide">
                            Juvane Moonsami
                        </Link>
                        <p className="text-[var(--color-text-muted)] text-sm leading-relaxed max-w-xs">
                            Curation of visual narratives across commercial, fashion, and lifestyle landscapes. South Africa.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="space-y-4">
                        <h4 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                            Navigation
                        </h4>
                        <nav className="flex flex-col gap-3">
                            {['Work', 'Lifestyle', 'About', 'Contact'].map((item) => (
                                <Link
                                    key={item}
                                    href={`/${item.toLowerCase()}`}
                                    className="text-xs tracking-wider hover:text-[var(--color-accent)] transition-colors w-fit"
                                >
                                    {item}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                            Connect
                        </h4>
                        <div className="flex flex-col gap-3">
                            <a
                                href="mailto:jm@moreromedia.co.za"
                                className="text-xs hover:text-[var(--color-accent)] transition-colors"
                            >
                                jm@moreromedia.co.za
                            </a>
                            <Link
                                href="/contact"
                                className="text-[10px] tracking-[0.2em] underline underline-offset-4 hover:text-[var(--color-accent)] transition-colors"
                            >
                                REQUEST RATE CARD
                            </Link>
                        </div>
                    </div>

                    {/* Statement */}
                    <div className="space-y-4">
                        <h4 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                            Office
                        </h4>
                        <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                            Based in Durban, South Africa.<br />
                            Available for travel worldwide.
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest text-[var(--color-text-muted)]">
                    <span>© {currentYear} JUVANE MOONSAMI PHOTOGRAPHY</span>
                    <div className="flex gap-6 uppercase">
                        <span className="opacity-50 hover:opacity-100 cursor-pointer">Privacy</span>
                        <span className="opacity-50 hover:opacity-100 cursor-pointer">Terms</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
