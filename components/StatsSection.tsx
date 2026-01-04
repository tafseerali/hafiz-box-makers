'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/lib/i18n';

export default function StatsSection() {
    const { language } = useLanguage();
    const t = useTranslation(language);

    const stats = [
        { label: t.stats.experience, value: '12+' },
        { label: t.stats.clients, value: '850+' },
        { label: t.stats.projects, value: '5k+' },
        { label: t.stats.delivery, value: '100%' },
    ];

    return (
        <section className="py-20 bg-gold/10 border-y border-gold/20">
            <div className="container mx-auto px-4">
                <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 text-center ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1, type: "spring" }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-4xl md:text-5xl font-bold font-heading text-navy mb-2">
                                {stat.value}
                            </h3>
                            <p className="text-sm md:text-base text-gray-600 font-medium uppercase tracking-wider">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
