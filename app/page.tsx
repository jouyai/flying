import Hero from "@/components/sections/Hero";
import Values from "@/components/sections/Values";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import BrandStory from "@/components/sections/BrandStory";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Values />
      <FeaturedProducts />
      <BrandStory />
      
      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl mb-6">Siap untuk Terbang?</h2>
          <p className="text-gray-500 text-base md:text-lg mb-10">
            Bergabunglah dengan ribuan pasangan lainnya yang telah menemukan keseruan baru.
          </p>
          <Button size="lg" className="w-full sm:w-auto px-12">
            Beli Sekarang
          </Button>
        </div>
      </section>
    </div>
  );
}
