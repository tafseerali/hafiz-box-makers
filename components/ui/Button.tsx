import { ButtonHTMLAttributes, ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost';
    children: ReactNode;
}

export default function Button({ className, variant = 'primary', children, ...props }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center rounded px-6 py-3 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold/50 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-gradient-to-r from-gold to-[#f6d365] text-navy shadow-lg shadow-gold/20 hover:translate-y-[-2px] hover:shadow-xl hover:shadow-gold/30",
        outline: "border border-gold text-gold hover:bg-gold hover:text-navy",
        ghost: "text-navy hover:text-gold hover:bg-navy/5"
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
}
