'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

const products = [
  {
    id: '1',
    name: 'Eternal Skies',
    slug: 'eternal-skies',
    price: 299000,
    imageUrl: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800',
    category: 'Adventure'
  },
  {
    id: '2',
    name: 'Neon Pulse',
    slug: 'neon-pulse',
    price: 199000,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    category: 'Rhythm'
  },
  {
    id: '3',
    name: 'Shadow Link',
    slug: 'shadow-link',
    price: 249000,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    category: 'Puzzle'
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl mb-4">Game Unggulan</h2>
            <p className="text-gray-500">Pilihan terbaik untuk pengalaman bermain tak terlupakan.</p>
          </div>
          <Link href="/products" className="text-[#FF6A00] font-medium hover:underline hidden md:block">
            Lihat Semua Produk
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 soft-shadow bg-gray-100">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute bottom-6 left-6 right-6">
                  <Link href={`/products/${product.slug}`}>
                    <Button variant="secondary" className="w-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      Lihat Detail
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-[#FF6A00] font-bold uppercase tracking-widest mb-1">{product.category}</p>
                  <h3 className="text-xl mb-1">{product.name}</h3>
                  <p className="font-heading text-[#FF6A00]">
                    Rp {product.price.toLocaleString('id-ID')}
                  </p>
                </div>
                <button className="p-3 rounded-full bg-gray-50 text-gray-400 hover:bg-[#FF6A00] hover:text-white transition-colors">
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/products" className="text-[#FF6A00] font-medium hover:underline">
            Lihat Semua Produk
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
