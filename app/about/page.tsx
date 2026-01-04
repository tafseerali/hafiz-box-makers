'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, TrendingUp, Users } from 'lucide-react';
import Image from 'next/image';

const values = [
    {
        title: 'Uncompromising Quality',
        desc: 'We never cut corners. Every box and banner is checked for perfection before it leaves our facility.',
        icon: <ShieldCheck className="w-10 h-10 text-gold" />
    },
    {
        title: 'Innovation First',
        desc: 'We invest in the latest printing technology to provide results that were previously impossible.',
        icon: <Target className="w-10 h-10 text-gold" />
    },
    {
        title: 'Customer Success',
        desc: 'Your growth is our growth. We provide branding solutions that actually move the needle for our clients.',
        icon: <TrendingUp className="w-10 h-10 text-gold" />
    },
    {
        title: 'Family Values',
        desc: 'As a legacy business, we treat every client like part of our family, ensuring trust and integrity.',
        icon: <Users className="w-10 h-10 text-gold" />
    }
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
                <div className="absolute inset-0 bg-[url('/img/grid-pattern.svg')] opacity-5"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                            Crafting Excellence Since <span className="text-gold">1995</span>
                        </h1>
                        <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
                            Hafiz Box Makers started with a single machine and a vision to redefine the packaging industry in Pakistan. Today, we stand as a leader in luxury rigid boxes and large-format printing.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl z-10">
                                <Image
                                    src="/img/portfolio-rigid-box-closed.jpeg"
                                    alt="Our Workshop"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gold/10 rounded-full blur-3xl -z-10"></div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:w-1/2"
                        >
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-6">From a Small Workshop to a Modern Production Hub</h2>
                            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                                Our journey is built on the foundation of hard work and attention to detail. We understood early on that packaging is not just a container; it is the first point of contact between your brand and your customer.
                            </p>
                            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                                Over three decades, we have continuously evolved, adopting modern technology while keeping our artisan roots alive. Whether it is a single prototype or a million-unit run, our commitment remains the same.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <div className="text-4xl font-bold text-gold mb-1">25+</div>
                                    <div className="text-sm font-bold text-navy uppercase tracking-wider">Years Exp</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-gold mb-1">1000+</div>
                                    <div className="text-sm font-bold text-navy uppercase tracking-wider">Projects</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-4">Our Core Values</h2>
                    <p className="text-gray-500 mb-16 max-w-2xl mx-auto">The principles that guide every decision we make and every product we create.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((val, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-10 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform">{val.icon}</div>
                                <h4 className="text-xl font-bold text-navy mb-4">{val.title}</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
