'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/lib/i18n';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { language, setLanguage } = useLanguage();
    const t = useTranslation(language);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t.nav.home, href: '/' },
        { name: t.nav.products, href: '/products' },
        { name: t.nav.portfolio, href: '/portfolio' },
        { name: t.nav.services, href: '/services' },
        { name: t.nav.about, href: '/about' },
        { name: t.nav.contact, href: '/contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
            }`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="group">
                    <h1 className={`text-2xl font-heading font-bold transition-all ${scrolled ? 'text-navy' : 'text-white'
                        }`}>
                        Hafiz Box <span className="text-gold group-hover:brightness-110 transition-all">Makers</span>
                    </h1>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-bold tracking-wide hover:text-gold transition-colors ${scrolled ? 'text-navy' : 'text-white'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Language Toggle */}
                    <button
                        onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
                        className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold transition-all ${scrolled
                                ? 'border-navy/20 text-navy hover:bg-navy hover:text-white'
                                : 'border-white/20 text-white hover:bg-white hover:text-navy'
                            }`}
                    >
                        <Globe className="w-3 h-3" />
                        {language === 'en' ? 'اردو' : 'English'}
                    </button>

                    <Link
                        href="/quote"
                        className="bg-gold text-navy px-6 py-2.5 rounded-full text-sm font-bold hover:bg-navy hover:text-white transition-all shadow-md active:scale-95"
                    >
                        {t.nav.getQuote}
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-navy' : 'text-white'}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 top-0 left-0 w-full h-screen bg-navy text-white z-40 flex flex-col items-center justify-center gap-8 lg:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-2xl font-bold font-heading hover:text-gold transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <button
                            onClick={() => {
                                setLanguage(language === 'en' ? 'ur' : 'en');
                                setIsOpen(false);
                            }}
                            className="flex items-center gap-2 px-6 py-2 rounded-full border border-gold/50 text-gold text-lg font-bold"
                        >
                            <Globe className="w-5 h-5" />
                            {language === 'en' ? 'اردو' : 'English'}
                        </button>

                        <Link
                            href="/quote"
                            onClick={() => setIsOpen(false)}
                            className="bg-gold text-navy px-10 py-4 rounded-full text-lg font-bold shadow-xl"
                        >
                            {t.nav.getQuote}
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
