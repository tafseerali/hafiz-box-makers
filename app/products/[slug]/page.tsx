import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductGallery from '@/components/ProductGallery';
import ProductSpecs from '@/components/ProductSpecs';
import { products } from '@/lib/products';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

interface InfoPageProps {
    params: { slug: string };
}

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default async function ProductPage({ params }: InfoPageProps) {
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);

    if (!product) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Breadcrumb / Header */}
            <div className="bg-gray-50 border-b border-gray-200 py-8 mt-16">
                <div className="container mx-auto px-4">
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
                        <ChevronRight className="w-4 h-4 mx-2" />
                        <span className="font-medium text-navy">{product.title}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-heading font-bold text-navy">{product.title}</h1>
                    <p className="text-gold font-medium mt-2">{product.category} • {product.price_range}</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

                    {/* Left: Gallery */}
                    <div>
                        <ProductGallery images={product.images} title={product.title} />
                    </div>

                    {/* Right: Info & Specs */}
                    <div>
                        <div className="prose prose-lg text-gray-600 mb-10">
                            <p>{product.description}</p>
                        </div>

                        <ProductSpecs specs={product.specs} features={product.features} />

                        <div className="mt-12 p-8 bg-navy rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                            <div>
                                <h3 className="text-xl font-bold mb-1">Need a custom price?</h3>
                                <p className="text-gray-400 text-sm">Tell us your dimensions and quantity.</p>
                            </div>
                            <Link
                                href="/quote"
                                className="px-8 py-4 bg-gold text-navy font-bold rounded-xl hover:bg-white transition-all whitespace-nowrap"
                            >
                                Request a Quote
                            </Link>
                        </div>
                    </div>

                </div>
            </div>

            {/* Related Products */}
            <div className="bg-gray-50 py-20 border-t border-gray-100">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-heading font-bold text-navy mb-12">More Packaging Solutions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {products
                            .filter((p) => p.slug !== product.slug)
                            .slice(0, 3)
                            .map((p) => (
                                <Link
                                    key={p.id}
                                    href={`/products/${p.slug}`}
                                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                                >
                                    <div className="relative h-48">
                                        <Image src={p.images[0]} alt={p.title} fill className="object-cover transition-transform group-hover:scale-105" />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-navy mb-1 group-hover:text-gold">{p.title}</h3>
                                        <p className="text-gray-500 text-sm">{p.category}</p>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
