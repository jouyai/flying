'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const BrandStory = () => {
  return (
    <section className="py-24 bg-[#171717] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FF6A00]/10 blur-[120px] rounded-full translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 lg:mb-8 leading-tight">
              Lebih dari Sekadar Game. <br />
              Ini Adalah <span className="text-[#FF6A00]">Koneksi</span>.
            </h2>
            <div className="space-y-6 text-gray-400 text-base sm:text-lg leading-relaxed">
              <p>
                Flying lahir dari keinginan sederhana: menciptakan momen berharga bagi pasangan melalui dunia digital. Kami percaya bahwa bermain bersama adalah salah satu cara terbaik untuk saling memahami.
              </p>
              <p>
                Setiap piksel dan baris kode yang kami buat ditujukan untuk menghadirkan kehangatan, tawa, dan tantangan yang sehat di tengah kesibukan dunia modern.
              </p>
            </div>
            <Button variant="primary" size="lg" className="mt-8 lg:mt-10 w-full sm:w-auto">
              Pelajari Lebih Lanjut
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square max-w-[300px] sm:max-w-[400px] lg:max-w-none mx-auto lg:mx-0 w-full"
          >
            <div className="absolute inset-0 border border-[#FF6A00]/30 rounded-full animate-pulse" />
            <div className="absolute inset-8 border border-[#FF6A00]/20 rounded-full animate-pulse delay-75" />
            <div className="absolute inset-16 border border-[#FF6A00]/10 rounded-full animate-pulse delay-150" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl sm:text-8xl md:text-9xl font-bold text-[#FF6A00] opacity-20 select-none">FLY</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
