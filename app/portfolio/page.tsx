'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Lightbox from '@/components/Lightbox';
import { Search, Filter, LayoutGrid, Maximize2 } from 'lucide-react';

const portfolioItems = [
    { id: 1, src: '/img/portfolio-rigid-box-closed.jpeg', alt: 'Luxury Rigid Box', title: 'Luxury Rigid Box', category: 'Retail' },
    { id: 2, src: '/img/portfolio-wedding-card-front.jpeg', alt: 'Wedding Invitation', title: 'Royal Wedding Card', category: 'Stationery' },
    { id: 3, src: '/img/portfolio-flex-banner-installed.jfif', alt: 'Shop Branding', title: 'Corporate Flex Branding', category: 'Marketing' },
    { id: 4, src: '/img/portfolio-perfume-box.jpeg', alt: 'Cosmetic Packaging', title: 'Premium Perfume Box', category: 'Retail' },
    { id: 5, src: '/img/portfolio-shipping-box.webp', alt: 'Industrial Cartons', title: 'Corrugated Shipping Box', category: 'Industrial' },
    { id: 6, src: '/img/portfolio-wedding-card-detail.jpeg', alt: 'Embossing Detail', title: 'Gold Foil Detail', category: 'Stationery' },
    { id: 7, src: '/img/portfolio-wedding-card-front.jpeg', alt: 'Event Card', title: 'Event Invitation Card', category: 'Stationery' },
    { id: 8, src: '/img/portfolio-rigid-box-open.jpeg', alt: 'Luxury Box Interior', title: 'Custom Insert Detail', category: 'Retail' },
    { id: 9, src: '/img/portfolio-flex-banner-installed.jfif', alt: 'Outdoor Banner', title: 'Large Format Flex', category: 'Marketing' },
    { id: 10, src: '/img/WhatsApp Image 2025-12-28 at 4.58.42 PM.jpeg', alt: 'Premium Box Design', title: 'Custom Printed Rigid Box', category: 'Retail' },
    { id: 11, src: '/img/WhatsApp Image 2025-12-28 at 4.58.46 PM.jpeg', alt: 'Luxury Packaging', title: 'Gifting Box Solutions', category: 'Retail' },
    { id: 12, src: '/img/WhatsApp Image 2025-12-28 at 4.58.50 PM.jpeg', alt: 'Wedding Card Collection', title: 'Modern Wedding Suite', category: 'Stationery' },
    { id: 13, src: '/img/WhatsApp Image 2025-12-28 at 4.58.53 PM (2).jpeg', alt: 'Product Showcase', title: 'Brand Packaging Display', category: 'Retail' },
    { id: 14, src: '/img/WhatsApp Image 2025-12-28 at 4.58.56 PM (2).jpeg', alt: 'Specialty Print', title: 'Spot UV Box Finish', category: 'Retail' },
    { id: 15, src: '/img/WhatsApp Image 2025-12-28 at 4.59.06 PM (1).jpeg', alt: 'Flex Display', title: 'Indoor Flex Installation', category: 'Marketing' },
    { id: 16, src: '/img/WhatsApp Image 2025-12-28 at 4.59.07 PM (2).jpeg', alt: 'Corporate Card', title: 'Executive Invitation Card', category: 'Stationery' },
    { id: 17, src: '/img/WhatsApp Image 2025-12-28 at 4.59.13 PM (1).jpeg', alt: 'Industrial Packaging', title: 'Heavy Duty Shipping Carton', category: 'Industrial' },
    { id: 18, src: '/img/WhatsApp Image 2025-12-28 at 4.59.21 PM (2).jpeg', alt: 'Luxury Gift Box', title: 'Matte Finish Rigid Box', category: 'Retail' },
    { id: 19, src: '/img/WhatsApp Image 2025-12-28 at 4.59.22 PM (1).jpeg', alt: 'Bespoke Stationery', title: 'Custom Note Cards', category: 'Stationery' },
];

const categories = ['All', 'Retail', 'Stationery', 'Marketing', 'Industrial'];

export default function PortfolioPage() {
    const [activeTab, setActiveTab] = useState('All');
    const [lightbox, setLightbox] = useState({ isOpen: false, index: 0 });

    const filteredItems = portfolioItems.filter(item =>
        activeTab === 'All' || item.category === activeTab
    );

    const openLightbox = (index: number) => {
        setLightbox({ isOpen: true, index });
    };

    const nextImage = () => {
        setLightbox(prev => ({ ...prev, index: (prev.index + 1) % filteredItems.length }));
    };

    const prevImage = () => {
        setLightbox(prev => ({ ...prev, index: (prev.index - 1 + filteredItems.length) % filteredItems.length }));
    };

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Header */}
            <section className="relative pt-32 pb-20 bg-navy overflow-hidden text-center">
                <div className="absolute inset-0 bg-[url('/img/grid-pattern.svg')] opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <motion.span
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="text-gold font-bold tracking-widest uppercase text-xs mb-4 block"
                    >
                        Our Showcase
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-heading font-bold text-white mb-6"
                    >
                        Project <span className="text-gold">Portfolio</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-300 max-w-2xl mx-auto text-lg"
                    >
                        A glimpse into the diverse range of premium packaging and printing projects we've delivered for our clients.
                    </motion.p>
                </div>
            </section>

            {/* Filtering */}
            <section className="py-10 bg-gray-50 border-b border-gray-200 sticky top-[72px] z-30">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === cat
                                    ? 'bg-navy text-white shadow-lg'
                                    : 'bg-white text-gray-500 hover:text-navy hover:bg-gray-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-20">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="group relative aspect-square rounded-3xl overflow-hidden shadow-md cursor-pointer"
                                onClick={() => openLightbox(index)}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6">
                                    <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center mb-4 translate-y-4 group-hover:translate-y-0 transition-transform">
                                        <Maximize2 className="w-6 h-6 text-navy" />
                                    </div>
                                    <h3 className="text-white text-xl font-bold font-heading translate-y-4 group-hover:translate-y-0 transition-transform delay-75">
                                        {item.title}
                                    </h3>
                                    <p className="text-gold text-xs font-bold uppercase tracking-wider mt-2 translate-y-4 group-hover:translate-y-0 transition-transform delay-100">
                                        {item.category}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <Lightbox
                images={filteredItems}
                currentIndex={lightbox.index}
                isOpen={lightbox.isOpen}
                onClose={() => setLightbox({ ...lightbox, isOpen: false })}
                onNext={nextImage}
                onPrev={prevImage}
            />

            <Footer />
        </main>
    );
}
