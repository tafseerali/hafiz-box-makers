'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Users, Trophy, Rocket, Heart } from 'lucide-react';

const features = [
    {
        title: '30+ Years Experience',
        desc: 'Decades of expertise in the packaging and printing industry, delivering excellence since 1995.',
        icon: <Trophy className="w-8 h-8 text-gold" />,
    },
    {
        title: 'Premium Quality',
        desc: 'We use the finest materials and state-of-the-art machinery to ensure unmatched product durability and finish.',
        icon: <ShieldCheck className="w-8 h-8 text-gold" />,
    },
    {
        title: 'Fast Turnaround',
        desc: 'Our efficient production processes allow us to meet tight deadlines without compromising on quality.',
        icon: <Zap className="w-8 h-8 text-gold" />,
    },
    {
        title: 'Custom Solutions',
        desc: 'From unique structural designs to bespoke printing techniques, we tailor every project to your brand.',
        icon: <Rocket className="w-8 h-8 text-gold" />,
    },
    {
        title: 'Expert Design Team',
        desc: 'Our in-house designers help you conceptualize packaging that stands out and connects with customers.',
        icon: <Heart className="w-8 h-8 text-gold" />,
    },
    {
        title: 'Customer Focused',
        desc: 'We pride ourselves on clear communication and building long-lasting partnerships with our clients.',
        icon: <Users className="w-8 h-8 text-gold" />,
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block"
                    >
                        The Hafiz Advantage
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-heading font-bold text-navy mb-6"
                    >
                        Why Partnership with <span className="text-gold">Us?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-gray-500 max-w-2xl mx-auto"
                    >
                        We combine traditional craftsmanship with modern innovation to provide packaging solutions that elevate your brand and protect your products.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-gold/20 hover:bg-white hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="mb-6 inline-block p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold font-heading text-navy mb-4 group-hover:text-gold transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
