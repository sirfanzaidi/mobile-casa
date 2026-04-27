import Image from 'next/image';
import Link from 'next/link';

const mainCats = [
  { title: 'Cables', image: '/images/cable-tile.png', link: '/products/cables' },
  { title: 'Charging', image: '/images/charge-tile.png', link: '/products/charge' },
  { title: 'Audio', image: '/images/audio-tile.png', link: '/products/audio' },
  { title: 'Car', image: '/images/car-tile.png', link: '/products/on-the-move' },
];

const secondaryCats = [
  { title: 'Phone Batteries', image: '/images/phbattery-tile.png', link: '/products/batteries' },
  { title: 'Screen Protectors', image: '/images/screen-protectors-tile.png', link: '/products/on-the-move' },
  { title: 'LCD Screens', image: '/images/lcd-tile.png', link: '/products/phone-repairs' },
  { title: 'Batteries', image: '/images/batteries-tile.png', link: '/products/batteries' },
  { title: 'Large Bundles', image: '/images/bundles-tile-1.png', link: '/products/bundles' },
  { title: 'Small Bundles', image: '/images/bundles-tile-2.png', link: '/products/bundles' },
];

export function CategoryGrid() {
  return (
    <div className="flex flex-col gap-[2px]">
      <section className="grid grid-cols-2 md:grid-cols-4 gap-[2px]">
        {mainCats.map((cat) => (
          <Link key={cat.title} href={cat.link} className="relative group overflow-hidden">
            <Image src={cat.image} alt={cat.title} width={300} height={300} className="w-full h-auto transition-opacity group-hover:opacity-90" />
          </Link>
        ))}
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 gap-[2px]">
        {secondaryCats.map((cat) => (
          <Link key={cat.title} href={cat.link} className="relative group overflow-hidden">
            <Image src={cat.image} alt={cat.title} width={400} height={400} className="w-full h-auto transition-opacity group-hover:opacity-90" />
            <div className="absolute bottom-0 left-0 right-0 bg-white/90 py-2 text-center text-[rgb(47,67,87)] text-sm font-bold uppercase tracking-tight">
              {cat.title}
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}