'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
    {
        name: 'Ahmed Hassan',
        role: 'CEO, Luxe Fragrances',
        content: 'Hafiz Box Makers transformed our product presentation. Their luxury rigid boxes are of international standard and helped us enter the premium market.',
        stars: 5,
    },
    {
        name: 'Sara Khan',
        role: 'Marketing Director, Elite Stationery',
        content: 'Their attention to detail in wedding card printing is unmatched. The gold foiling and paper quality exceeded our expectations.',
        stars: 5,
    },
    {
        name: 'Zeeshan Malik',
        role: 'Founder, TechLogistics',
        content: 'The flex banners and shop branding they provided are durable and vibrant. Fast delivery and excellent customer support.',
        stars: 5,
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-navy text-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/img/grid-pattern.svg')] opacity-5 pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-heading font-bold mb-6"
                    >
                        Client <span className="text-gold">Stories</span>
                    </motion.h2>
                    <p className="text-gray-400 max-w-xl mx-auto">Hear from the brands that trust us for their packaging and printing needs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm relative"
                        >
                            <Quote className="absolute top-8 right-8 text-gold/20 w-12 h-12" />

                            <div className="flex gap-1 mb-6">
                                {[...Array(t.stars)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                                ))}
                            </div>

                            <p className="text-gray-300 mb-8 italic leading-relaxed">
                                "{t.content}"
                            </p>

                            <div>
                                <h4 className="font-bold text-lg text-white">{t.name}</h4>
                                <p className="text-gold text-sm tracking-wide">{t.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
