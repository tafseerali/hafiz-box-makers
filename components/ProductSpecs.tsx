'use client';

import { CheckCircle2 } from 'lucide-react';
import Button from './ui/Button';

interface Spec {
    label: string;
    value: string;
}

interface ProductSpecsProps {
    specs: Spec[];
    features: string[];
}

export default function ProductSpecs({ specs, features }: ProductSpecsProps) {
    return (
        <div className="space-y-8">
            {/* Specifications Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <h3 className="bg-gray-50 px-6 py-4 font-bold text-navy border-b border-gray-200">
                    Technical Specifications
                </h3>
                <div className="divide-y divide-gray-100">
                    {specs.map((spec, i) => (
                        <div key={i} className="grid grid-cols-2 px-6 py-4 hover:bg-gray-50/50 transition-colors">
                            <span className="text-gray-500 font-medium text-sm">{spec.label}</span>
                            <span className="text-navy font-semibold text-sm">{spec.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Key Features List */}
            <div>
                <h4 className="font-bold text-navy mb-4">Key Features</h4>
                <ul className="space-y-3">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                            <span className="text-gray-600 leading-tight">{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Sticky CTA for Mobile or Standard for Desktop */}
            <div className="pt-6 border-t border-gray-100">
                <Button className="w-full py-6 text-lg shadow-xl shadow-gold/20">
                    Request a Custom Quote
                </Button>
                <p className="text-center text-xs text-gray-400 mt-3">
                    Minimum Order Quantity applies. Fast delivery options available.
                </p>
            </div>
        </div>
    );
}
