'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';

interface LightboxProps {
    images: { src: string; alt: string; title: string }[];
    currentIndex: number;
    isOpen: boolean;
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
}

export default function Lightbox({ images, currentIndex, isOpen, onClose, onNext, onPrev }: LightboxProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-[110]"
                >
                    <X className="w-8 h-8" />
                </button>

                {/* Main Image */}
                <div className="relative w-full max-w-6xl aspect-[4/3] max-h-[80vh] flex items-center justify-center">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, scale: 0.9, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9, x: -20 }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src={images[currentIndex].src}
                            alt={images[currentIndex].alt}
                            fill
                            className="object-contain"
                            priority
                        />
                    </motion.div>

                    {/* Navigation */}
                    <button
                        onClick={onPrev}
                        className="absolute left-0 -translate-x-12 md:translate-x-0 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-gold transition-colors"
                    >
                        <ChevronLeft className="w-10 h-10" />
                    </button>
                    <button
                        onClick={onNext}
                        className="absolute right-0 translate-x-12 md:translate-x-0 top-1/2 -translate-y-1/2 p-4 text-white/50 hover:text-gold transition-colors"
                    >
                        <ChevronRight className="w-10 h-10" />
                    </button>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-10 left-0 w-full text-center px-4">
                    <h3 className="text-white text-2xl font-heading font-bold mb-2">
                        {images[currentIndex].title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                        {currentIndex + 1} / {images.length}
                    </p>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
