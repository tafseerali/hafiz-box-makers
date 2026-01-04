'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
    const whatsappNumber = '923434751291';
    const message = encodeURIComponent("Hi Hafiz Box Makers! I'm interested in your packaging and printing services. Can you help me?");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: 1
            }}
            className="fixed bottom-8 right-8 z-[100]"
        >
            {/* Pulse Effect */}
            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20 -z-10"></span>

            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="w-8 h-8 fill-current" />

                {/* Tooltip */}
                <span className="absolute right-full mr-4 px-4 py-2 bg-navy text-white text-sm font-bold rounded-xl whitespace-nowrap opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-xl pointer-events-none">
                    Chat with us on WhatsApp
                    {/* Arrow */}
                    <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-navy rotate-45"></div>
                </span>
            </a>
        </motion.div>
    );
}
