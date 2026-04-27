import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PromotionalTiles } from "@/components/PromotionalTiles";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      {/* Padding-top: 132.5px (Header ki height)
        max-w-[1140px]: Core Retail ki standard width
        mx-auto: Left/Right gap create karne ke liye
      */}
      <main className="flex-grow pt-[132.5px]">
        <div className="max-w-[1140px] mx-auto px-4 md:px-[15px]">
          <HeroCarousel />
          <CategoryGrid />
          <PromotionalTiles />
        </div>
      </main>

      <Footer />
    </div>
  );
}