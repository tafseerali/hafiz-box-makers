'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import Link from 'next/link';

export default function HeroSplit() {
    const { language } = useLanguage();
    const t = useTranslation(language);

    return (
        <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-navy via-[#1e293b] to-navy text-white overflow-hidden pt-16">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-navy-light/50 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: language === 'ur' ? 50 : -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className={`space-y-8 text-center ${language === 'ur' ? 'lg:text-right' : 'lg:text-left'}`}
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-sm font-semibold tracking-wide uppercase">
                        {t.hero.title}
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold font-heading leading-tight">
                        {language === 'en' ? (
                            <>Unbox Your <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-[#f6d365]">Brand's Potential</span></>
                        ) : (
                            <>اپنے برانڈ کی <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-[#f6d365]">صلاحیت کو نکھاریں</span></>
                        )}
                    </h1>

                    <p className="text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        {t.hero.subtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link href="/quote">
                            <Button className="h-14 px-8 text-lg w-full sm:w-auto">{t.nav.getQuote}</Button>
                        </Link>
                        <Link href="/products">
                            <Button variant="outline" className="h-14 px-8 text-lg border-gray-600 text-gray-300 hover:text-navy hover:bg-white hover:border-white w-full sm:w-auto">
                                {t.hero.cta}
                            </Button>
                        </Link>
                    </div>

                    <div className={`pt-8 flex items-center justify-center ${language === 'ur' ? 'lg:justify-start flex-row-reverse' : 'lg:justify-start'} gap-4 text-sm text-gray-500 font-medium`}>
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-700 border-2 border-navy flex items-center justify-center text-[10px] text-white">
                                    {i}
                                </div>
                            ))}
                        </div>
                        <p>{language === 'en' ? 'Trusted by 500+ Local Brands' : '500 سے زائد مقامی برانڈز کا بھروسہ'}</p>
                    </div>
                </motion.div>

                {/* Right: Feature Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative h-[500px] w-full flex items-center justify-center p-6"
                >
                    <div className="absolute inset-0 bg-gold/5 rounded-full blur-[80px]" />

                    <div className="relative w-full max-w-md aspect-square">
                        <Image
                            src="/img/portfolio-rigid-box-closed.jpeg"
                            alt="Luxury Rigid Box Hero"
                            fill
                            className="object-cover drop-shadow-2xl hover:scale-105 transition-transform duration-700 rounded-2xl"
                            priority
                        />
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
