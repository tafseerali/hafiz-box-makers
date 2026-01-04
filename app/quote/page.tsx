'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Send, Package, Maximize, Layers, MessageSquare, ClipboardCheck } from 'lucide-react';

const categories = [
    'Retail & Gifting (Rigid Boxes)',
    'Cards & Stationery',
    'Marketing & Print (Flex/Banners)',
    'Industrial Packaging',
    'Custom Design Services',
    'Other',
];

export default function QuotePage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        category: categories[0],
        dimensions: '',
        quantity: '',
        material: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Construct WhatsApp Message
        const message = `*New Quote Request from Website*%0A%0A` +
            `*Name:* ${formData.name}%0A` +
            `*Email:* ${formData.email}%0A` +
            `*Phone:* ${formData.phone}%0A` +
            `*Category:* ${formData.category}%0A` +
            `*Dimensions:* ${formData.dimensions || 'Not specified'}%0A` +
            `*Quantity:* ${formData.quantity}%0A` +
            `*Requirements:* ${formData.message || 'None'}`;

        const whatsappNumber = '923434751291';
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        setIsSubmitted(true);
    };

    return (
        <main className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Header */}
            <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
                <div className="absolute inset-0 bg-[url('/img/grid-pattern.svg')] opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-heading font-bold text-white mb-6"
                    >
                        Request a <span className="text-gold">Quote</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-300 max-w-2xl mx-auto text-lg"
                    >
                        Get a personalized price estimate for your custom packaging or printing project. Our team will get back to you within 24 hours.
                    </motion.p>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">

                        {/* Left Side: Info */}
                        <div className="md:w-1/3 bg-navy p-12 text-white">
                            <h2 className="text-2xl font-bold font-heading mb-8">What happens next?</h2>
                            <ul className="space-y-8">
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                                        <ClipboardCheck className="w-5 h-5 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Review</h4>
                                        <p className="text-gray-400 text-sm">Our experts review your specific dimensions and material needs.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                                        <Maximize className="w-5 h-5 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Estimate</h4>
                                        <p className="text-gray-400 text-sm">We provide an accurate cost breakdown and MOQ requirements.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                                        <Layers className="w-5 h-5 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Sample</h4>
                                        <p className="text-gray-400 text-sm">Once approved, we can proceed with a physical sample production.</p>
                                    </div>
                                </li>
                            </ul>

                            <div className="mt-20 p-6 bg-white/5 rounded-2xl border border-white/10">
                                <p className="text-sm italic text-gray-300">
                                    "Accuracy is key for a perfect finish. Please provide exact dimensions for rigid box inquiries."
                                </p>
                            </div>
                        </div>

                        {/* Right Side: Form */}
                        <div className="md:w-2/3 p-12">
                            {!isSubmitted ? (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-navy mb-2">Full Name</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold/50 outline-none"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-navy mb-2">Email Address</label>
                                            <input
                                                required
                                                type="email"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold/50 outline-none"
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-navy mb-2">Phone Number</label>
                                            <input
                                                required
                                                type="tel"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold/50 outline-none"
                                                placeholder="+92 3XX XXXXXXX"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-navy mb-2">Category</label>
                                            <select
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold/50 outline-none appearance-none"
                                                value={formData.category}
                                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            >
                                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-navy mb-2 flex items-center gap-2">
                                                <Maximize className="w-4 h-4 text-gold" /> Dimensions (L x W x H)
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold/50 outline-none"
                                                placeholder="e.g. 10x8x4 inches"
                                                value={formData.dimensions}
                                                onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-navy mb-2 flex items-center gap-2">
                                                <Package className="w-4 h-4 text-gold" /> Quantity
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold/50 outline-none"
                                                placeholder="e.g. 500 units"
                                                value={formData.quantity}
                                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-navy mb-2 flex items-center gap-2">
                                            <MessageSquare className="w-4 h-4 text-gold" /> Additional Requirements
                                        </label>
                                        <textarea
                                            rows={4}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold/50 outline-none resize-none"
                                            placeholder="Tell us about the material, finish (matte/gloss/gold-foil), or any specific needs..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-navy text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-navy-light transition-all shadow-lg active:scale-[0.98]"
                                    >
                                        Submit Quote Request <Send className="w-5 h-5" />
                                    </button>
                                </form>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center py-20"
                                >
                                    <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                                        <ClipboardCheck className="w-12 h-12 text-gold" />
                                    </div>
                                    <h3 className="text-3xl font-bold font-heading text-navy mb-4">Request Received!</h3>
                                    <p className="text-gray-500 max-w-sm mx-auto mb-10">
                                        Thank you for your interest, {formData.name.split(' ')[0]}. Our experts are reviewing your requirements and will contact you shortly via {formData.email}.
                                    </p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="text-gold font-bold hover:underline"
                                    >
                                        Submit another request
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
