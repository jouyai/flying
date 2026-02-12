'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, MessageSquare, Phone, MapPin, Send } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form data:', data);
    alert('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  return (
    <div className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl mb-4">Hubungi Kami</h1>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
            Punya pertanyaan atau masukan? Kami senang mendengar dari Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8 md:space-y-12 order-2 lg:order-1"
          >
            <div>
              <h2 className="text-xl md:text-2xl mb-6 md:mb-8 text-center lg:text-left">Informasi Kontak</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="p-3 bg-orange-50 rounded-lg shrink-0">
                    <Mail className="w-5 h-5 md:w-6 md:h-6 text-[#FF6A00]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">Email</p>
                    <p className="text-gray-500 text-sm md:text-base">hello@flying.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="p-3 bg-orange-50 rounded-lg shrink-0">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-[#FF6A00]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">Telepon</p>
                    <p className="text-gray-500 text-sm md:text-base">+62 812 3456 7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="p-3 bg-orange-50 rounded-lg shrink-0">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-[#FF6A00]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">Alamat</p>
                    <p className="text-gray-500 text-sm md:text-base">Digital Hub, BSD City, Tangerang</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl mb-6 md:mb-8 text-center lg:text-left">Social Media</h2>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-4">
                {['Instagram', 'Twitter', 'Facebook'].map((social) => (
                  <button key={social} className="px-4 md:px-6 py-2 rounded-full border border-gray-200 hover:border-[#FF6A00] hover:text-[#FF6A00] transition-all text-sm md:text-base">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-50 p-8 md:p-12 rounded-3xl soft-shadow"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                <input
                  {...register('name')}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-[#FF6A00] transition-all`}
                  placeholder="Masukkan nama Anda"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  {...register('email')}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-[#FF6A00] transition-all`}
                  placeholder="email@contoh.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
                <textarea
                  {...register('message')}
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-[#FF6A00] transition-all resize-none`}
                  placeholder="Bagaimana kami bisa membantu Anda?"
                />
                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
