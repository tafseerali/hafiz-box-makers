'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    MessageSquare,
    Facebook,
    Instagram,
    Linkedin
} from 'lucide-react';

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Header Section */}
            <section className="relative pt-32 pb-20 bg-navy overflow-hidden text-center">
                <div className="absolute inset-0 bg-[url('/img/grid-pattern.svg')] opacity-5"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-4xl md:text-6xl font-heading font-bold text-white mb-6"
                    >
                        Get In <span className="text-gold">Touch</span>
                    </motion.h1>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Have a project in mind? We are here to help you bring your packaging ideas to life. Reach out and let is start something great.
                    </p>
                </div>
            </section>

            <section className="py-24 -mt-10 relative z-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Contact Info Cards */}
                        <div className="space-y-6 lg:col-span-1">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-start"
                            >
                                <div className="bg-gold/10 p-4 rounded-2xl mr-6">
                                    <Phone className="text-gold w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-navy font-bold text-lg mb-1">Call Us</h4>
                                    <p className="text-gray-500 text-sm font-medium">+92 303 9557766</p>
                                    <p className="text-gray-500 text-sm font-medium">+92 343 4751291</p>
                                    <p className="text-gray-500 text-sm mt-1">Mon-Sat, 9AM-7PM</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-start"
                            >
                                <div className="bg-gold/10 p-4 rounded-2xl mr-6">
                                    <Mail className="text-gold w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-navy font-bold text-lg mb-1">Email Us</h4>
                                    <p className="text-gray-500 text-sm font-medium">rajazeem86@gmail.com</p>
                                    <p className="text-gray-500 text-sm mt-1">Fast response within 24h</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-start"
                            >
                                <div className="bg-gold/10 p-4 rounded-2xl mr-6">
                                    <MapPin className="text-gold w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-navy font-bold text-lg mb-1">Our Studio</h4>
                                    <p className="text-gray-500 text-sm font-medium leading-relaxed">
                                        Al Jannat building Royal park lakshami chowk lahore pakistan
                                    </p>
                                </div>
                            </motion.div>

                            {/* Social Links */}
                            <div className="pt-8 flex justify-center lg:justify-start gap-4">
                                {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
                                    <a
                                        key={idx}
                                        href="#"
                                        className="bg-navy text-white p-3 rounded-full hover:bg-gold hover:text-navy transition-all duration-300"
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white p-10 lg:p-12 rounded-[2rem] shadow-2xl border border-gray-100 lg:col-span-2"
                        >
                            <h3 className="text-3xl font-heading font-bold text-navy mb-8">Send a Message</h3>

                            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-navy ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-navy ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-medium"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-bold text-navy ml-1">Subject</label>
                                    <select className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-medium appearance-none">
                                        <option>Select a service</option>
                                        <option>Rigid Box Inquiry</option>
                                        <option>Flex Printing</option>
                                        <option>Wedding Cards</option>
                                        <option>General Support</option>
                                    </select>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-bold text-navy ml-1">Your Message</label>
                                    <textarea
                                        rows={5}
                                        placeholder="How can we help you?"
                                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-medium resize-none"
                                    ></textarea>
                                </div>

                                <div className="md:col-span-2 pt-4">
                                    <button className="w-full md:w-auto px-10 py-5 bg-gold text-navy font-bold rounded-2xl shadow-lg shadow-gold/20 hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-3">
                                        Send Inquiry <Send className="w-5 h-5" />
                                    </button>
                                </div>
                            </form>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Simple Map Placeholder */}
            <section className="h-[400px] bg-gray-100 w-full relative">
                <div className="absolute inset-0 flex items-center justify-center opacity-30 select-none grayscale">
                    <p className="text-2xl font-bold text-navy">Interactive Map Coming Soon</p>
                </div>
            </section>

            <Footer />
        </main>
    );
}
