import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
        <div className="space-y-4">
          <Link href="/" className="text-2xl font-bold text-[#FF6A00]">
            FLYING
          </Link>
          <p className="text-gray-500 text-sm max-w-xs mx-auto sm:mx-0">
            Meningkatkan pengalaman bermain game Anda dengan produk berkualitas tinggi.
          </p>
        </div>
        
        <div>
          <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/" className="hover:text-[#FF6A00]">Home</Link></li>
            <li><Link href="/products" className="hover:text-[#FF6A00]">Games</Link></li>
            <li><Link href="/contact" className="hover:text-[#FF6A00]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/terms" className="hover:text-[#FF6A00]">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-[#FF6A00]">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-4">Contact Us</h3>
          <p className="text-sm text-gray-600">
            Email: hello@flying.com<br />
            Instagram: @flyinggames
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-200 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Flying Website. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
