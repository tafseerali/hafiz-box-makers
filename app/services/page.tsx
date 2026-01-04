'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import {
    Package,
    Printer,
    Palette,
    Truck,
    CheckCircle2,
    Layers,
    Cpu,
    Award
} from 'lucide-react';
import Image from 'next/image';

const services = [
    {
        title: 'Custom Packaging Design',
        desc: 'Our design experts work with you to create structural and visual packaging that stands out on the shelf and protects your product.',
        icon: <Palette className="w-12 h-12 text-gold" />,
        features: ['3D Mockups', 'Structural Engineering', 'Material Selection', 'Brand Strategy']
    },
    {
        title: 'Premium Rigid Box Manufacturing',
        desc: 'Specializing in high-end rigid boxes for luxury items. We use premium boards and wrapping papers for an elite unboxing experience.',
        icon: <Layers className="w-12 h-12 text-gold" />,
        features: ['Magnetic Closures', 'Gold/Silver Foiling', 'Spot UV', 'Custom Inserts']
    },
    {
        title: 'Large Format Flex Printing',
        desc: 'High-resolution printing for outdoor and indoor marketing materials. Banners, standees, and shop branding with vibrant colors.',
        icon: <Printer className="w-12 h-12 text-gold" />,
        features: ['Weather Resistant', 'High DPI Resolution', 'Installation Support', 'Fast Turnaround']
    },
    {
        title: 'Offset & Digital Printing',
        desc: 'From brochures to business cards, we provide crisp, professional printing services for all your business stationery needs.',
        icon: <Cpu className="w-12 h-12 text-gold" />,
        features: ['CMYK Color Accuracy', 'Variety of Cardstock', 'Bespoke Finishes', 'Bulk Ordering']
    },
    {
        title: 'Brand Consultation',
        desc: 'We help you choose the right materials and techniques to convey your brands quality and message effectively.',
        icon: <Award className="w-12 h-12 text-gold" />,
        features: ['Market Trends', 'Cost Optimization', 'Sustainable Options', 'Visual Identity']
    },
    {
        title: 'Supply Chain & Logistics',
        desc: 'Efficient production and delivery systems to ensure your packaging reach you on time, every time.',
        icon: <Truck className="w-12 h-12 text-gold" />,
        features: ['Reliable Shipping', 'Secure Packaging', 'Inventory Support', 'Local Delivery']
    }
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
                <div className="absolute inset-0 bg-[url('/img/grid-pattern.svg')] opacity-5"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">What We Do</span>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                            Professional <span className="text-gold">Services</span>
                        </h1>
                        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                            From concept to delivery, we provide end-to-end packaging and printing solutions tailored to your unique business needs.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group"
                            >
                                <div className="mb-8 group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-navy mb-4 group-hover:text-gold transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 mb-8 leading-relaxed">
                                    {service.desc}
                                </p>
                                <ul className="space-y-3">
                                    {service.features.map((feature) => (
                                        <li key={feature} className="flex items-center text-sm text-gray-600">
                                            <CheckCircle2 className="w-4 h-4 text-gold mr-3 flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Workflow Preview */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-12">Tailored Process for Excellence</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {['Consultation', 'Design', 'Production', 'Delivery'].map((step, i) => (
                            <div key={step} className="relative">
                                <div className="text-5xl font-bold text-gray-100 mb-4">{i + 1}</div>
                                <h4 className="text-xl font-bold text-navy mb-2">{step}</h4>
                                {i < 3 && <div className="hidden md:block absolute top-6 -right-4 text-gold text-2xl">→</div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
