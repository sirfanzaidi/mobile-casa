"use client";

import Link from "next/link";
import Image from "next/image";
import { SearchIcon } from "@/components/icons";

const navLinks = [
  {
    text: "Shop All",
    href: "/products",
    subItems: [
      { name: "Cables", href: "/products/cables" },
      { name: "Charging", href: "/products/charge" },
      { name: "Audio", href: "/products/audio" },
      { name: "On the move", href: "/products/on-the-move" },
      { name: "Product Bundles", href: "/products/bundles" },
      { name: "Batteries", href: "/products/batteries" },
      { name: "Phones & Repairs", href: "/products/phone-repairs" }
    ]
  },
  {
    text: "Cables",
    href: "/products/cables",
    subItems: [
      { name: "Lightning Cables", href: "/products/cables?type=lightning" },
      { name: "USB-C Cables", href: "/products/cables?type=usb-c" },
      { name: "Micro USB", href: "/products/cables?type=micro-usb" },
      { name: "HDMI Cables", href: "/products/cables?type=hdmi" },
      { name: "Aux Cables", href: "/products/cables?type=aux" }
    ]
  },
  {
    text: "Charger",
    href: "/products/charge",
    subItems: [
      { name: "Mains Chargers", href: "/products/charge?type=mains" },
      { name: "Wireless", href: "/products/charge?type=wireless" },
      { name: "Power Banks", href: "/products/charge?type=powerbank" },
      { name: "Car Chargers", href: "/products/charge?type=car" }
    ]
  },
  {
    text: "Audio",
    href: "/products/audio",
    subItems: [
      { name: "Bluetooth", href: "/products/audio?type=bluetooth" },
      { name: "Earphones", href: "/products/audio?type=earphones" },
      { name: "Headphones", href: "/products/audio?type=headphones" },
      { name: "Speakers", href: "/products/audio?type=speakers" }
    ]
  },
  {
    text: "On the move",
    href: "/products/on-the-move",
    subItems: [
      { name: "Car Mounts", href: "/products/on-the-move?type=mounts" },
      { name: "Handsfree", href: "/products/on-the-move?type=handsfree" },
      { name: "FM Transmitters", href: "/products/on-the-move?type=fm" }
    ]
  },
  {
    text: "Product Bundles",
    href: "/products/bundles",
    subItems: [
      { name: "Cable Bundles", href: "/products/bundles?type=cables" },
      { name: "Travel Kits", href: "/products/bundles?type=travel" }
    ]
  },
  {
    text: "Batteries",
    href: "/products/batteries",
    subItems: [
      { name: "AA/AAA Batteries", href: "/products/batteries?type=standard" },
      { name: "Phone Batteries", href: "/products/batteries?type=phone" }
    ]
  },
  {
    text: "Phones & Repairs",
    href: "/products/phone-repairs",
    subItems: [
      { name: "LCD Screens", href: "/products/phone-repairs?type=lcd" },
      { name: "Tools", href: "/products/phone-repairs?type=tools" },
      { name: "Small Parts", href: "/products/phone-repairs?type=parts" }
    ]
  },
];

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] w-full bg-white shadow-md">
      
      {/* Line 1: Top Bar */}
      <div className="hidden md:block bg-[#373737] text-white py-2">
        <div className="max-w-[1140px] mx-auto px-[15px] flex justify-between items-center text-[11px] uppercase font-bold tracking-wider">
          <Link href="/support">Customer Support : +25847772888 </Link>
          <Link href="/signup">Sign up for an account</Link>
        </div>
      </div>

      {/* Line 2: Main Blue Bar */}
      <div className="bg-[#0093d0] py-4">
        <div className="max-w-[1140px] mx-auto px-[15px] flex items-center gap-6">
          <Link href="/" className="shrink-0">
            <Image src="/images/iffi_logo_light_tag_325x145.png" alt="Core" width={160} height={70} priority className="w-[135px] md:w-[160px]" />
          </Link>

          <div className="flex-grow hidden md:flex bg-white rounded-md overflow-hidden">
            <input type="text" placeholder="Search products..." className="w-full px-4 py-2 text-sm outline-none text-gray-700" />
            <button className="px-5 py-2 bg-white border-l border-gray-200"><SearchIcon className="text-gray-500 w-5 h-5" /></button>
          </div>

          <div className="flex items-center gap-5 text-white shrink-0">
            <Link href="/signin" className="hidden md:block text-[13px] font-bold uppercase hover:underline">Sign in</Link>
            <div className="relative p-1 cursor-pointer"><CartIcon /></div>
          </div>
        </div>
      </div>

      {/* Line 3: Navigation with Small Black Dropdowns */}
      <nav className="hidden md:block bg-white border-b border-gray-200">
        <div className="max-w-[1140px] mx-auto px-[15px]">
          <ul className="flex items-center justify-between">
            {navLinks.map((link, index) => (
              <li key={link.text} className="group relative">
                <Link
                  href={link.href}
                  className="block py-3 text-[12px] font-bold uppercase text-[#373737] group-hover:text-[#0093d0] transition-colors"
                >
                  {link.text}
                </Link>

                {/* --- MEGA MENU FOR "SHOP ALL" --- */}
                {index === 0 && link.text === "Shop All" ? (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-screen max-w-[1140px] bg-white border border-gray-200 shadow-2xl invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-[110]">
                    <div className="grid grid-cols-4 gap-8 p-8">
                      {navLinks.slice(1).map((category) => (
                        <div key={category.text}>
                          <Link
                            href={category.href}
                            className="block text-[14px] font-bold uppercase text-[#0093d0] mb-4 hover:underline"
                          >
                            {category.text}
                          </Link>
                          <ul className="space-y-2">
                            {category.subItems?.map((item) => (
                              <li key={item.name}>
                                <Link
                                  href={item.href}
                                  className="text-[13px] text-gray-600 hover:text-[#0093d0] hover:underline"
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* --- SMALL BLACK DROPDOWN FOR OTHER CATEGORIES --- */
                  link.subItems && (
                    <div className="absolute left-0 top-full min-w-[200px] bg-[#1a1a1a] shadow-xl invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-[110]">
                      <div className="flex flex-col py-2">
                        {link.subItems.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="px-5 py-2.5 text-[13px] text-white hover:bg-[#0093d0] hover:text-white transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

function CartIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 01-8 0"></path>
    </svg>
  );
}