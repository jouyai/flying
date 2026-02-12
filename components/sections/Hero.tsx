'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 0.1, 
            scale: [1, 1.1, 1],
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-[#FF6A00] rounded-full blur-[100px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 0.05, 
            scale: [1, 1.2, 1],
            x: [0, -30, 0],
            y: [0, 30, 0]
          }}
          transition={{ 
            duration: 10, 
            delay: 1, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#FF6A00] rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading mb-6 leading-tight px-2">
            Fly Beyond <br />
            <span className="text-[#FF6A00]">Boundaries</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed px-4">
            Temukan petualangan misterius yang akan mengubah cara Anda bermain. 
            Didesain untuk pasangan yang mencari tantangan baru.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-6">
            <Button size="lg" className="w-full sm:w-auto group">
              Mulai Petualangan
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Lihat Trailer
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Hero);
