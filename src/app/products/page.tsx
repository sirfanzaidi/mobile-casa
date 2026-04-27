"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { allProducts } from "@/data/products";

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow pt-[210px] pb-12">
        <div className="max-w-[1140px] mx-auto px-[15px]">

          <nav className="flex items-center gap-2 text-[11px] uppercase text-gray-500 mb-6">
            <Link href="/" className="hover:text-[#0093d0]">Home</Link>
            <span>/</span>
            <span className="text-[#0093d0]">All Products</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8">

            <aside className="w-full lg:w-[220px] shrink-0">
              <div className="border border-gray-200">
                <div className="bg-[#f5f5f5] px-4 py-3 font-bold text-[13px] text-[#373737] uppercase">
                  Shop By Category
                </div>
                <ul>
                  <li className="border-b border-gray-100">
                    <Link href="/products" className="block px-4 py-3 text-[12px] uppercase bg-[#0093d0] text-white font-bold">
                      All Products
                    </Link>
                  </li>
                  <li className="border-b border-gray-100">
                    <Link href="/products/cables" className="block px-4 py-3 text-[12px] uppercase text-gray-600 hover:bg-gray-50">
                      Cables
                    </Link>
                  </li>
                  <li className="border-b border-gray-100">
                    <Link href="/products/charge" className="block px-4 py-3 text-[12px] uppercase text-gray-600 hover:bg-gray-50">
                      Charging
                    </Link>
                  </li>
                  <li className="border-b border-gray-100">
                    <Link href="/products/audio" className="block px-4 py-3 text-[12px] uppercase text-gray-600 hover:bg-gray-50">
                      Audio
                    </Link>
                  </li>
                  <li className="border-b border-gray-100">
                    <Link href="/products/on-the-move" className="block px-4 py-3 text-[12px] uppercase text-gray-600 hover:bg-gray-50">
                      On the Move
                    </Link>
                  </li>
                  <li className="border-b border-gray-100">
                    <Link href="/products/bundles" className="block px-4 py-3 text-[12px] uppercase text-gray-600 hover:bg-gray-50">
                      Product Bundles
                    </Link>
                  </li>
                  <li className="border-b border-gray-100">
                    <Link href="/products/batteries" className="block px-4 py-3 text-[12px] uppercase text-gray-600 hover:bg-gray-50">
                      Batteries
                    </Link>
                  </li>
                  <li className="border-b border-gray-100">
                    <Link href="/products/phone-repairs" className="block px-4 py-3 text-[12px] uppercase text-gray-600 hover:bg-gray-50">
                      Phones & Repairs
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>

            <div className="flex-grow">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-[#373737] uppercase">
                  All Products
                </h1>
                <p className="text-[12px] text-gray-500">
                  {allProducts.length} Items
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[1px] bg-gray-200 border border-gray-200">
                {allProducts.map((product) => (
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
