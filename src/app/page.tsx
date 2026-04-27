import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PromotionalTiles } from "@/components/PromotionalTiles";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-[132.5px]">
        <HeroCarousel />
        <CategoryGrid />
        <PromotionalTiles />
      </main>
      <Footer />
    </>
  );
}
