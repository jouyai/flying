'use client';

import React, { useState, useCallback, memo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Close mobile menu when clicking a link
  const closeMenu = useCallback(() => setIsOpen(false), []);
  const toggleMenu = useCallback(() => setIsOpen(prev => !prev), []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF6A00] origin-left"
        style={{ scaleX }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-[#FF6A00] tracking-tight">
              FLYING
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-[#FF6A00] transition-colors">Home</Link>
            <Link href="/products" className="text-gray-600 hover:text-[#FF6A00] transition-colors">Games</Link>
            <Link href="/contact" className="text-gray-600 hover:text-[#FF6A00] transition-colors">Contact</Link>
            <Button variant="primary" size="sm" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Shop Now
            </Button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-600 p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <Link href="/" onClick={closeMenu} className="block text-lg font-medium text-gray-600 hover:text-[#FF6A00] py-2 border-b border-gray-50">Home</Link>
              <Link href="/products" onClick={closeMenu} className="block text-lg font-medium text-gray-600 hover:text-[#FF6A00] py-2 border-b border-gray-50">Games</Link>
              <Link href="/contact" onClick={closeMenu} className="block text-lg font-medium text-gray-600 hover:text-[#FF6A00] py-2 border-b border-gray-50">Contact</Link>
              <div className="pt-4">
                <Button variant="primary" className="w-full" onClick={closeMenu}>Shop Now</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default memo(Navbar);
