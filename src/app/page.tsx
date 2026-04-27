import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PromotionalTiles } from "@/components/PromotionalTiles";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      {/* Yahan 'pt-[210px]' kiya hai taaki header ke niche thoda extra gap rahe.
          Agar gap zyada lage to aap 'pt-[195px]' ya 'pt-[200px]' try kar sakte hain.
      */}
      <main className="flex-grow pt-[210px] bg-white transition-all duration-300">
        <div className="max-w-[1140px] mx-auto px-4 md:px-[15px]">
          {/* Carousel ke upar mazeed thoda gap dene ke liye 'mt-2' add kiya hai */}
          <div className="mt-2">
            <HeroCarousel />
          </div>
          
          <CategoryGrid />
          <PromotionalTiles />
        </div>
      </main>

      <Footer />
    </div>
  );
}