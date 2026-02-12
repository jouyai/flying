'use client';

import React from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, CheckCircle2, Play } from 'lucide-react';

const products = [
  {
    id: '1',
    name: 'Eternal Skies',
    slug: 'eternal-skies',
    price: 299000,
    imageUrl: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1200',
    category: 'Adventure',
    description: 'Eternal Skies adalah sebuah mahakarya petualangan yang membawa Anda dan pasangan menjelajahi pulau-pulau melayang di angkasa. Dengan visual yang memukau dan cerita yang mendalam, setiap keputusan yang Anda ambil akan mempengaruhi jalannya cerita.',
    features: [
      'Mode Kooperatif yang Inovatif',
      'Visual 4K Ultra HD',
      'Cerita dengan Berbagai Akhir',
      'Soundtrack Orisinal yang Menenangkan'
    ],
    reviews: [
      { name: 'Andi & Siska', rating: 5, comment: 'Pengalaman bermain paling romantis yang pernah kami rasakan!' },
      { name: 'Budi', rating: 4, comment: 'Visualnya luar biasa, ceritanya sangat menyentuh.' }
    ]
  },
  {
    id: '2',
    name: 'Neon Pulse',
    slug: 'neon-pulse',
    price: 199000,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200',
    category: 'Rhythm',
    description: 'Masuki dunia siber yang penuh warna dan irama. Neon Pulse menantang koordinasi Anda dalam game ritme yang cepat dan intens. Sempurna untuk dimainkan saat pesta atau waktu santai.',
    features: [
      'Lebih dari 50 Lagu Elektronik',
      'Editor Level Kustom',
      'Papan Peringkat Global',
      'Efek Visual Reaktif'
    ],
    reviews: [
      { name: 'Reza', rating: 5, comment: 'Lagunya keren-keren banget! Bikin ketagihan.' }
    ]
  },
  {
    id: '3',
    name: 'Shadow Link',
    slug: 'shadow-link',
    price: 249000,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    category: 'Puzzle',
    description: 'Shadow Link adalah game teka-teki atmosferik di mana Anda harus memanipulasi cahaya dan bayangan untuk maju. Kerjasama tim adalah kunci utama untuk menyelesaikan tantangan yang semakin sulit.',
    features: [
      'Mekanisme Cahaya & Bayangan Unik',
      'Lebih dari 100 Level Tantangan',
      'Gaya Seni Minimalis',
      'Atmosfer yang Menenangkan'
    ],
    reviews: [
      { name: 'Maya', rating: 5, comment: 'Teka-tekinya cerdas dan menantang. Sangat direkomendasikan!' }
    ]
  }
];

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="py-40 text-center">
        <h1 className="text-2xl">Produk tidak ditemukan</h1>
        <Button className="mt-4" onClick={() => window.history.back()}>Kembali</Button>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left Side: Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4 md:space-y-6"
          >
            <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden soft-shadow bg-gray-100">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 flex items-center justify-center group cursor-pointer">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white" />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-video rounded-lg md:rounded-xl overflow-hidden bg-gray-100 relative">
                  <Image
                    src={product.imageUrl}
                    alt={`${product.name} screenshot ${i}`}
                    fill
                    sizes="(max-width: 768px) 33vw, 20vw"
                    className="object-cover opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <p className="text-[#FF6A00] text-sm md:text-base font-bold tracking-widest uppercase mb-2">{product.category}</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6">{product.name}</h1>
            
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-current" />
                ))}
              </div>
              <span className="text-gray-400 text-sm md:text-base">({product.reviews.length} Customer Reviews)</span>
            </div>

            <p className="text-2xl md:text-3xl font-heading text-[#FF6A00] mb-6 md:mb-8">
              Rp {product.price.toLocaleString('id-ID')}
            </p>

            <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
              {product.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-10">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-gray-600 text-sm md:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="w-full sm:flex-grow gap-2">
                <ShoppingCart className="w-5 h-5" />
                Tambah ke Keranjang
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Wishlist
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <div className="mt-20 md:mt-32">
          <h2 className="text-2xl md:text-3xl mb-8 md:mb-12">Review Pelanggan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {product.reviews.map((review, index) => (
              <div key={index} className="bg-gray-50 p-6 md:p-8 rounded-2xl">
                <div className="flex text-yellow-400 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className={`w-4 h-4 ${i <= review.rating ? 'fill-current' : 'text-gray-200'}`} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm md:text-base italic mb-6">"{review.comment}"</p>
                <p className="font-bold text-sm md:text-base">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
