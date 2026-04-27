"use client";

import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  "Cables": [
    { name: "Lightning Cables", href: "/products/cables?type=lightning" },
    { name: "USB-C Cables", href: "/products/cables?type=usb-c" },
    { name: "Micro USB", href: "/products/cables?type=micro-usb" },
    { name: "HDMI Cables", href: "/products/cables?type=hdmi" },
    { name: "Aux Cables", href: "/products/cables?type=aux" }
  ],
  "Charge": [
    { name: "Mains Chargers", href: "/products/charge?type=mains" },
    { name: "Wireless", href: "/products/charge?type=wireless" },
    { name: "Power Banks", href: "/products/charge?type=powerbank" },
    { name: "Car Chargers", href: "/products/charge?type=car" }
  ],
  "Audio": [
    { name: "Bluetooth", href: "/products/audio?type=bluetooth" },
    { name: "Earphones", href: "/products/audio?type=earphones" },
    { name: "Headphones", href: "/products/audio?type=headphones" },
    { name: "Speakers", href: "/products/audio?type=speakers" }
  ],
  "On the Move": [
    { name: "Car Mounts", href: "/products/on-the-move?type=mounts" },
    { name: "Handsfree", href: "/products/on-the-move?type=handsfree" },
    { name: "FM Transmitters", href: "/products/on-the-move?type=fm" }
  ],
  "Product Bundles": [
    { name: "Cable Bundles", href: "/products/bundles?type=cables" },
    { name: "Travel Kits", href: "/products/bundles?type=travel" }
  ],
  "Batteries": [
    { name: "AA/AAA Batteries", href: "/products/batteries?type=standard" },
    { name: "Phone Batteries", href: "/products/batteries?type=phone" }
  ],
  "Phones & Repairs": [
    { name: "LCD Screens", href: "/products/phone-repairs?type=lcd" },
    { name: "Tools", href: "/products/phone-repairs?type=tools" },
    { name: "Small Parts", href: "/products/phone-repairs?type=parts" }
  ],
};

const brands = [
  { name: "Apple", logo: "https://ext.same-assets.com/638294991/1076094485.png" },
  { name: "Samsung", logo: "https://ext.same-assets.com/638294991/624725105.png" },
  { name: "Xiaomi", logo: "https://ext.same-assets.com/638294991/4224304900.png" },
  { name: "Oppo", logo: "https://ext.same-assets.com/638294991/835209965.png" },
  { name: "Realme", logo: "https://ext.same-assets.com/638294991/237949170.png" },
  { name: "Infinix", logo: "https://ext.same-assets.com/638294991/3497208467.png" },
  { name: "Tecno", logo: "https://ext.same-assets.com/638294991/2806823664.png" },
  { name: "itel", logo: "https://ext.same-assets.com/638294991/2026177497.png" },
  { name: "Nokia", logo: "https://ext.same-assets.com/638294991/627115793.png" },
  { name: "ZTE", logo: "https://ext.same-assets.com/638294991/3918084263.png" },
  { name: "Honor", logo: "https://ext.same-assets.com/638294991/350687686.png" },
  { name: "Nothing", logo: "https://ext.same-assets.com/638294991/478990092.png" },
  { name: "HMD", logo: "https://ext.same-assets.com/638294991/1496753200.png" },
  { name: "Vivo", logo: "https://ext.same-assets.com/638294991/2726023866.png" },
  { name: "Huawei", logo: "https://ext.same-assets.com/638294991/3508469139.png" },
];

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="w-full mt-10">
      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        className="w-full bg-[#0093d0] hover:bg-[#007ab8] text-white py-4 text-sm font-medium transition-colors"
      >
        Back to Top
      </button>

      {/* Brand Logos Strip */}
      <div className="bg-white py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-8 gap-4">
            {brands.map((brand) => (
              <div key={brand.name} className="flex items-center justify-center p-2 border border-gray-100 rounded hover:shadow-sm grayscale hover:grayscale-0 transition-all cursor-pointer">
                <Image src={brand.logo} alt={brand.name} width={80} height={30} className="object-contain h-6" unoptimized />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#373737] text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 mb-12">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="font-bold text-base mb-4 text-white">{title}</h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-[13px] text-gray-300 hover:text-[#0093d0] hover:underline">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact & Address Section */}
          <div className="pt-8 border-t border-gray-600 grid md:grid-cols-2 gap-8 text-sm text-gray-300">
            <div>
              <h3 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">Our Stores</h3>
              <p className="mb-2 leading-relaxed">
                <span className="text-[#0093d0] font-bold">Casa Saad & Casa Sharia:</span><br />
                <span className="text-[#0093d0] font-bold">Xipamanine :</span>
                <br />
                Rua irmãos ruby , Em frente ao banco bci tem uma loja verde
.
              </p>
              <p className="leading-relaxed">
                <span className="text-[#0093d0] font-bold">Guerra Popular:</span><br />
                Esquina com Ahmed sekou toure perto da antiga movitel


              </p>
            </div>
            <div className="md:text-right">
              <h3 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">Contact Numbers</h3>
              <p className="text-lg font-bold text-white mb-1">Xipamanine  +25847772888 | Guerra popular  +25847772888</p>
              <p>Email: sharia@mobizone.pkmz</p>

              {/* Social Icons Placeholder */}
              <div className="flex md:justify-end gap-4 mt-4">
                 <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center hover:bg-[#0093d0] cursor-pointer transition-colors">FB</div>
                 <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center hover:bg-[#0093d0] cursor-pointer transition-colors">IG</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Footer */}
      <div className="bg-[#2a2a2a] py-10 text-center border-t border-gray-700">
        <p className="text-[12px] text-gray-400">
          © 2026 Core Retail. All rights reserved.
        </p>
        <p className="text-[10px] text-gray-500 mt-2 max-w-2xl mx-auto px-4">
          This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
        </p>
      </div>
    </footer>
  );
}