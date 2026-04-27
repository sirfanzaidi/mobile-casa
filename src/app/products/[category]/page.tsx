"use client";

import { useParams, useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { allProducts, Product } from "@/data/products";

const categoryData: Record<string, { title: string; products: Product[] }> = {
  cables: {
    title: "Cables",
    products: allProducts.filter(p => p.category === "Cables")
  },
  charge: {
    title: "Charging",
    products: allProducts.filter(p => p.category === "Charging")
  },
  audio: {
    title: "Audio",
    products: allProducts.filter(p => p.category === "Audio")
  },
  "on-the-move": {
    title: "On the Move",
    products: allProducts.filter(p => p.category === "On the Move")
  },
  bundles: {
    title: "Product Bundles",
    products: allProducts.filter(p => p.category === "Product Bundles")
  },
  batteries: {
    title: "Batteries",
    products: allProducts.filter(p => p.category === "Batteries")
  },
  "phone-repairs": {
    title: "Phones & Repairs",
    products: allProducts.filter(p => p.category === "Phones & Repairs")
  }
};
export default function ProductListingPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const categorySlug = (params?.category as string) || "cables";
  const typeFilter = searchParams.get("type");
  const currentCategory = categoryData[categorySlug] || categoryData.cables;

  // Filter products by type if type parameter exists
  const filteredProducts = typeFilter
    ? currentCategory.products.filter(product => {
        const productName = product.name.toLowerCase();
        const filter = typeFilter.toLowerCase();

        // Match based on type parameter
        if (filter === "lightning") return productName.includes("lightning");
        if (filter === "usb-c") return productName.includes("usb-c") || productName.includes("usb c");
        if (filter === "micro-usb") return productName.includes("micro usb");
        if (filter === "hdmi") return productName.includes("hdmi");
        if (filter === "aux") return productName.includes("aux");
        if (filter === "mains") return productName.includes("mains") || productName.includes("charger");
        if (filter === "wireless") return productName.includes("wireless");
        if (filter === "powerbank") return productName.includes("power bank") || productName.includes("powerbank");
        if (filter === "car") return productName.includes("car");
        if (filter === "bluetooth") return productName.includes("bluetooth");
        if (filter === "earphones") return productName.includes("earphone");
        if (filter === "headphones") return productName.includes("headphone");
        if (filter === "speakers") return productName.includes("speaker");
        if (filter === "mounts") return productName.includes("mount");
        if (filter === "handsfree") return productName.includes("handsfree");
        if (filter === "fm") return productName.includes("fm");
        if (filter === "cables") return productName.includes("cable");
        if (filter === "travel") return productName.includes("travel");
        if (filter === "standard") return productName.includes("aa") || productName.includes("aaa");
        if (filter === "phone") return productName.includes("phone");
        if (filter === "lcd") return productName.includes("lcd");
        if (filter === "tools") return productName.includes("tool");
        if (filter === "parts") return productName.includes("part");

        return true;
      })
    : currentCategory.products;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow pt-[210px] pb-12">
        <div className="max-w-[1140px] mx-auto px-[15px]">

          <nav className="flex items-center gap-2 text-[11px] uppercase text-gray-500 mb-6">
            <Link href="/" className="hover:text-[#0093d0]">Home</Link>
            <span>/</span>
            <span className="text-[#0093d0]">{currentCategory.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8">

            <aside className="w-full lg:w-[220px] shrink-0">
              <div className="border border-gray-200">
                <div className="bg-[#f5f5f5] px-4 py-3 font-bold text-[13px] text-[#373737] uppercase">
                  Shop By Category
                </div>
                <ul>
                  {Object.keys(categoryData).map((key) => (
                    <li key={key} className="border-b border-gray-100 last:border-0">
                      <Link
                        href={`/products/${key}`}
                        className={`block px-4 py-3 text-[12px] uppercase transition-colors ${
                          categorySlug === key
                            ? 'bg-[#0093d0] text-white font-bold'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {categoryData[key].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="flex-grow">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-[#373737] uppercase">
                  {currentCategory.title}
                </h1>
                <p className="text-[12px] text-gray-500">
                  {filteredProducts.length} Item{filteredProducts.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[1px] bg-gray-200 border border-gray-200">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white p-5 flex flex-col items-center group hover:shadow-lg transition-shadow">

                    <div className="relative w-full h-[200px] mb-4">
                      <Image
                        src={product.img}
                        alt={product.name}
                        fill
                        className="object-contain group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        unoptimized
                      />
                    </div>

                    <div className="w-full text-center">
                      <p className="text-[10px] text-gray-400 uppercase mb-2">
                        Code: {product.code}
                      </p>
                      <h3 className="text-[13px] font-bold text-[#373737] mb-3 h-[40px] line-clamp-2 leading-tight">
                        {product.name}
                      </h3>
                      <div className="text-[18px] font-bold text-[#0093d0] mb-4">
                        {product.price}
                      </div>
                      <button className="w-full bg-[#0093d0] text-white py-2.5 text-[11px] font-bold uppercase hover:bg-[#373737] transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}