'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
    {
        title: 'Rigid & Fancy Boxes',
        desc: 'Premium rigid packaging for perfumes, gifts, and electronics.',
        icon: '/img/icon_rigid_box.png',
        href: '/products?category=Retail%20%26%20Gifting',
    },
    {
        title: 'Flex & Large Format',
        desc: 'High-quality flex banners, vinyls, and standees for your business.',
        icon: '/img/icon_flex_printing.png',
        href: '/products?category=Marketing%20%26%20Print',
    },
    {
        title: 'Cards & Stationery',
        desc: 'Beautifully crafted wedding cards and professional office stationery.',
        icon: '/img/icon_wedding_card.png',
        href: '/products?category=Cards%20%26%20Stationery',
    },
];

export default function FeaturedCategories() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-4">One Stop Solution</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">From industrial shipping needs to luxury invitation cards, we do it all.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group p-8 rounded-2xl bg-white border border-gray-100 shadow-[0_5px_15px_rgba(0,0,0,0.05)] text-center transition-all duration-300 hover:shadow-[0_20px_40px_rgba(15,23,42,0.1)] hover:-translate-y-2"
                        >
                            <div className="relative w-32 h-32 mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                                <Image
                                    src={cat.icon}
                                    alt={cat.title}
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            <h3 className="text-xl font-bold font-heading text-navy mb-3 group-hover:text-gold transition-colors">
                                {cat.title}
                            </h3>

                            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                                {cat.desc}
                            </p>

                            <Link
                                href={cat.href}
                                className="inline-flex items-center text-sm font-semibold text-gold hover:tracking-wide transition-all"
                            >
                                View Options &rarr;
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
