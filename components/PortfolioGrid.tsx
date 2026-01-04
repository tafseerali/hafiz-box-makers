'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const portfolioItems = [
    { id: 1, src: '/img/portfolio-rigid-box-closed.jpeg', alt: 'Luxury Rigid Box', title: 'Luxury Rigid Box' },
    { id: 2, src: '/img/portfolio-wedding-card-front.jpeg', alt: 'Wedding Invitation', title: 'Wedding Invitation' },
    { id: 3, src: '/img/portfolio-flex-banner-installed.jfif', alt: 'Shop Branding', title: 'Shop Branding' },
    { id: 4, src: '/img/portfolio-perfume-box.jpeg', alt: 'Cosmetic Packaging', title: 'Cosmetic Packaging' },
    { id: 5, src: '/img/portfolio-shipping-box.webp', alt: 'Industrial Cartons', title: 'Industrial Cartons' },
    { id: 6, src: '/img/portfolio-wedding-card-detail.jpeg', alt: 'Embossing Detail', title: 'Embossing Detail' },
];

export default function PortfolioGrid() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-4">Our Recent Work</h2>
                    <p className="text-gray-500">Real results for real clients. See the quality we deliver.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolioItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="group relative h-80 rounded-xl overflow-hidden cursor-pointer shadow-md"
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-end p-6">
                                <h3 className="text-white text-xl font-heading font-semibold">{item.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
