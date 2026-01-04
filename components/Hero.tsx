'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/img/hero_background_luxury.png')",
                }}
            >
                <div className="absolute inset-0 bg-navy/60" /> {/* Overlay */}
            </div>

            {/* Content */}
            <div className="container relative z-10 px-4 text-center text-white">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-6"
                >
                    Premium Packaging <br />
                    <span className="text-gold">Solutions</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
                >
                    Elevate your brand with luxury rigid boxes, high-quality cartons,
                    and stunning printed materials crafted to perfection.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Button>Get a Quote</Button>
                    <Button variant="outline" className="text-white border-white hover:bg-white hover:text-navy">
                        View Catalog
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
