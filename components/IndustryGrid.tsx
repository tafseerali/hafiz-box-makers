'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';
import { ShoppingBag, Globe, Palette } from 'lucide-react';

const industries = [
    {
        key: 'retail',
        title: 'Retail & Consumer',
        icon: ShoppingBag,
        items: ['Perfume Packaging', 'Rigid Gift Boxes', 'Cosmetic Cartons', 'Apparel Boxes'],
        bgClass: 'bg-rose-50',
        textClass: 'text-rose-900',
    },
    {
        key: 'ecom',
        title: 'E-Commerce & Logisitcs',
        icon: Globe,
        items: ['Corrugated Mailers', 'Subscription Boxes', 'Protective Inserts', 'Shipping Cartons'],
        bgClass: 'bg-blue-50',
        textClass: 'text-blue-900',
    },
    {
        key: 'marketing',
        title: 'Marketing & Print',
        icon: Palette,
        items: ['Flex Banners', 'Vinyl Stickers', 'Office Stationery', 'Wedding Cards'],
        bgClass: 'bg-amber-50',
        textClass: 'text-amber-900',
    }
];

export default function IndustryGrid() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-xl">
                        <h2 className="text-4xl font-heading font-bold text-navy mb-4">Packaging by <span className="text-gold">Industry</span></h2>
                        <p className="text-gray-500 text-lg">Specialized solutions tailored to your sector's unique demands.</p>
                    </div>
                    <Button variant="outline" className="hidden md:inline-flex mt-4 md:mt-0">View All Industries</Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {industries.map((ind, i) => (
                        <motion.div
                            key={ind.key}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className={`p-10 rounded-3xl ${ind.bgClass} transition-transform hover:-translate-y-2 cursor-pointer`}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-white rounded-xl shadow-sm">
                                    <ind.icon className={`w-8 h-8 ${ind.textClass}`} />
                                </div>
                                <h3 className={`text-2xl font-bold font-heading ${ind.textClass}`}>{ind.title}</h3>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {ind.items.map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-gray-700 font-medium">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <span className={`text-sm font-bold uppercase tracking-wide border-b-2 border-transparent hover:border-current transition-colors ${ind.textClass}`}>
                                Explore Solutions
                            </span>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Button variant="outline">View All Industries</Button>
                </div>
            </div>
        </section>
    );
}
