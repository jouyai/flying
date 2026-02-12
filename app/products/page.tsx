'use client';

import React, { memo, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const products = [
  {
    id: '1',
    name: 'Eternal Skies',
    slug: 'eternal-skies',
    price: 299000,
    imageUrl: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800',
    category: 'Adventure',
    description: 'Jelajahi langit tanpa batas dalam petualangan epik ini.'
  },
  {
    id: '2',
    name: 'Neon Pulse',
    slug: 'neon-pulse',
    price: 199000,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    category: 'Rhythm',
    description: 'Rasakan ritme masa depan dalam game musik yang memacu adrenalin.'
  },
  {
    id: '3',
    name: 'Shadow Link',
    slug: 'shadow-link',
    price: 249000,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    category: 'Puzzle',
    description: 'Pecahkan teka-teki rumit bersama pasangan Anda.'
  },
  {
    id: '4',
    name: 'Star Drift',
    slug: 'star-drift',
    price: 159000,
    imageUrl: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800',
    category: 'Racing',
    description: 'Balapan melintasi galaksi dengan kecepatan cahaya.'
  }
];

const ProductCard = memo(({ product }: { product: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -8 }}
    transition={{ duration: 0.5 }}
    className="group flex flex-col"
  >
    <Link href={`/products/${product.slug}`} className="relative aspect-square rounded-2xl overflow-hidden mb-6 soft-shadow bg-gray-100">
      <Image
        src={product.imageUrl}
        alt={product.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
        loading="lazy"
      />
      <motion.div 
        className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" 
      />
    </Link>
    <div className="flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs text-[#FF6A00] font-bold uppercase tracking-widest">{product.category}</p>
        <p className="font-heading text-[#FF6A00]">
          Rp {product.price.toLocaleString('id-ID')}
        </p>
      </div>
      <h3 className="text-xl mb-2 group-hover:text-[#FF6A00] transition-colors">
        <Link href={`/products/${product.slug}`}>{product.name}</Link>
      </h3>
      <p className="text-gray-500 text-sm mb-6 flex-grow line-clamp-2">
        {product.description}
      </p>
      <Link href={`/products/${product.slug}`}>
        <Button variant="outline" className="w-full group-hover:bg-[#FF6A00] group-hover:text-white transition-all duration-300">
          Lihat Detail
        </Button>
      </Link>
    </div>
  </motion.div>
));

ProductCard.displayName = 'ProductCard';

export default function ProductsPage() {
  const memoizedProducts = useMemo(() => products, []);

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl mb-4">Koleksi Game Kami</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Temukan berbagai pilihan game yang dirancang khusus untuk memberikan pengalaman bermain terbaik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {memoizedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
