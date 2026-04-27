import Image from 'next/image';
import Link from 'next/link';
import type { CategoryTile } from '@/types';

const mainCategories: CategoryTile[] = [
  {
    title: 'Cables',
    image: '/images/cable-tile.png',
    link: '/products?tag=cables',
    alt: 'Cables',
  },
  {
    title: 'Charging',
    image: '/images/charge-tile.png',
    link: '/products?tag=charge',
    alt: 'Charging',
  },
  {
    title: 'Audio',
    image: '/images/audio-tile.png',
    link: '/products?tag=audio',
    alt: 'Audio',
  },
  {
    title: 'Car',
    image: '/images/car-tile.png',
    link: '/products?tag=in-car',
    alt: 'Car',
  },
];

const secondaryCategories: CategoryTile[] = [
  {
    title: 'Phone Batteries',
    image: '/images/phbattery-tile.png',
    link: '/products?tag=phone-repairs',
    alt: 'Phone Batteries',
  },
  {
    title: 'Screen Protectors',
    image: '/images/screen-protectors-tile.png',
    link: '/products?tag=screen-protectors',
    alt: 'Screen Protectors',
  },
  {
    title: 'LCD Screens',
    image: '/images/lcd-tile.png',
    link: '/products?tag=lcd-screens',
    alt: 'LCD Screens',
  },
  {
    title: 'Batteries',
    image: '/images/batteries-tile.png',
    link: '/products?tag=batteries',
    alt: 'Batteries',
  },
  {
    title: 'Large Bundles',
    image: '/images/bundles-tile-1.png',
    link: '/products?tag=bundles',
    alt: 'Large Bundles',
  },
  {
    title: 'Small Bundles',
    image: '/images/bundles-tile-2.png',
    link: '/products?tag=bundles',
    alt: 'Small Bundles',
  },
];

export function CategoryGrid() {
  return (
    <>
      {/* Section 1: Main Categories */}
      <section className="w-full mb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[2px]">
          {mainCategories.map((category) => (
            <Link
              key={category.title}
              href={category.link}
              className="block relative cursor-pointer transition-all duration-300 ease-in-out hover:opacity-90"
            >
              <Image
                src={category.image}
                alt={category.alt}
                width={300}
                height={300}
                className="w-full h-auto block object-cover"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Section 2: Secondary Categories */}
      <section className="w-full mb-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-[2px]">
          {secondaryCategories.map((category) => (
            <Link
              key={category.title}
              href={category.link}
              className="block relative cursor-pointer transition-all duration-300 ease-in-out hover:opacity-90"
            >
              <Image
                src={category.image}
                alt={category.alt}
                width={300}
                height={300}
                className="w-full h-auto block object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-white/90 text-[rgb(47,67,87)] text-sm font-bold uppercase text-center">
                {category.title}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
