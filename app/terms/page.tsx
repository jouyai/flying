import React from 'react';

export default function TermsPage() {
  const sections = [
    {
      title: '1. Penerimaan Ketentuan',
      content: 'Dengan mengakses dan menggunakan situs web Flying, Anda menyetujui untuk terikat oleh Ketentuan Layanan ini dan semua hukum serta peraturan yang berlaku.'
    },
    {
      title: '2. Lisensi Penggunaan',
      content: 'Izin diberikan untuk mengunduh sementara satu salinan materi di situs web Flying untuk dilihat secara pribadi, non-komersial saja.'
    },
    {
      title: '3. Penafian',
      content: 'Materi di situs web Flying disediakan "sebagaimana adanya". Flying tidak memberikan jaminan, tersurat maupun tersirat, dan dengan ini menafikan semua jaminan lainnya.'
    },
    {
      title: '4. Batasan',
      content: 'Dalam keadaan apa pun Flying tidak akan bertanggung jawab atas kerusakan apa pun yang timbul dari penggunaan atau ketidakmampuan untuk menggunakan materi di situs web kami.'
    },
    {
      title: '5. Revisi dan Errata',
      content: 'Materi yang muncul di situs web Flying dapat mencakup kesalahan teknis, tipografi, atau fotografi. Flying tidak menjamin bahwa materi apa pun di situs webnya akurat, lengkap, atau mutakhir.'
    }
  ];

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl mb-8">Terms of Service</h1>
        <p className="text-gray-500 mb-12 italic">Terakhir diperbarui: 12 Februari 2026</p>
        
        <div className="prose prose-orange max-w-none space-y-12">
          {sections.map((section, index) => (
            <section key={index}>
              <h2 className="text-2xl mb-4 text-gray-900">{section.title}</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-20 p-8 bg-gray-50 rounded-2xl">
          <p className="text-gray-600">
            Jika Anda memiliki pertanyaan tentang Ketentuan Layanan kami, silakan hubungi kami di <a href="mailto:legal@flying.com" className="text-[#FF6A00] hover:underline">legal@flying.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
