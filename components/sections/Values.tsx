'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Heart, Users, Zap } from 'lucide-react';

const values = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Dibuat dengan Cinta',
    description: 'Setiap game dirancang dengan penuh perhatian untuk menciptakan momen berharga.'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Untuk Pasangan',
    description: 'Fokus kami adalah mempererat hubungan melalui pengalaman bermain yang unik.'
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Pengalaman Intens',
    description: 'Gameplay yang menantang namun tetap menyenangkan untuk dimainkan bersama.'
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

const Values = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center p-8 bg-white rounded-3xl soft-shadow transition-shadow hover:shadow-xl"
            >
              <div className="w-16 h-16 bg-[#FF6A00]/10 rounded-2xl flex items-center justify-center text-[#FF6A00] mb-6">
                {value.icon}
              </div>
              <h3 className="text-2xl mb-4">{value.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Values;
