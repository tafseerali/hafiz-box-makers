'use client';

import { Facebook, Instagram, Linkedin, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import Link from 'next/link';

export default function Footer() {
    const { language } = useLanguage();
    const t = useTranslation(language);

    const navLinks = [
        { name: t.nav.products, href: '/products' },
        { name: t.nav.services, href: '/services' },
        { name: t.nav.getQuote, href: '/quote' },
    ];

    return (
        <footer className="bg-navy text-white py-16">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className={language === 'ur' ? 'text-right' : 'text-left'}>
                    <h3 className="text-2xl font-heading font-bold mb-6">Hafiz Box <span className="text-gold">Makers</span></h3>
                    <p className="text-gray-400 leading-relaxed mb-8">
                        {t.footer.about}
                    </p>
                    <div className={`flex gap-4 ${language === 'ur' ? 'justify-end' : ''}`}>
                        <a href="https://facebook.com" className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center hover:bg-gold transition-all">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="https://instagram.com" className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center hover:bg-gold transition-all">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="https://linkedin.com" className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center hover:bg-gold transition-all">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="https://wa.me/923434751291" className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center hover:bg-gold transition-all">
                            <Phone className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className={language === 'ur' ? 'text-right' : 'text-left'}>
                    <h4 className="text-lg font-bold mb-6 text-gold">{t.footer.quickLinks}</h4>
                    <ul className="space-y-3 text-gray-400">
                        {navLinks.map(link => (
                            <li key={link.name}>
                                <Link href={link.href} className="hover:text-white transition">{link.name}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={language === 'ur' ? 'text-right' : 'text-left'}>
                    <h4 className="text-lg font-bold mb-6 text-gold">{t.footer.contactUs}</h4>
                    <p className="text-gray-400 mb-2">Ground Floor Al Jannat building Royal park Lakshami chowk Lahore Pakistan</p>
                    <p className="text-gray-400 mb-2">+92 343 4751291</p>
                    <p className="text-gray-400">rajazeem86@gmail.com</p>
                </div>
            </div>
            <div className="border-t border-navy-light mt-12 pt-8 text-center text-gray-500 text-sm">
                © {new Date().getFullYear()} Hafiz Box Makers. All rights reserved.
            </div>
        </footer>
    );
}
