'use client';

import { motion } from 'framer-motion';
import { Search, PenTool, Factory, Truck } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Discovery',
        desc: 'We analyze your product dimensions and brand capability needs.',
        icon: Search,
    },
    {
        id: 2,
        title: 'Solution Design',
        desc: 'Our structural engineers create 3D prototypes and die-lines.',
        icon: PenTool,
    },
    {
        id: 3,
        title: 'Premium Production',
        desc: 'Manufacturing using offset printing, foiling, and rigid assembly.',
        icon: Factory,
    },
    {
        id: 4,
        title: 'Secure Delivery',
        desc: 'Quality checks and safe shipping to your doorstep.',
        icon: Truck,
    },
];

export default function WorkflowSteps() {
    return (
        <section className="py-24 bg-navy text-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold text-sm font-bold tracking-widest uppercase"
                    >
                        How We Work
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-heading font-bold mt-2"
                    >
                        From Concept to <span className="text-gold">Reality</span>
                    </motion.h2>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-navy-light z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative z-10 flex flex-col items-center text-center"
                        >
                            <div className="w-24 h-24 rounded-full bg-navy border-4 border-navy-light flex items-center justify-center mb-6 transition-colors duration-300 hover:border-gold hover:bg-navy-light group shadow-lg shadow-black/20">
                                <step.icon className="w-10 h-10 text-gold group-hover:scale-110 transition-transform" />
                            </div>

                            <div className="bg-navy-light/50 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold text-gray-400 mb-4 ring-2 ring-navy">
                                {step.id}
                            </div>

                            <h3 className="text-xl font-bold font-heading mb-3">{step.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
