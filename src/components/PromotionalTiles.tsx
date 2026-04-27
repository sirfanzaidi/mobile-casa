import Image from "next/image";
import Link from "next/link";

const tiles = [
  { image: "/images/tile-1.png", link: "/delivery" },
  { image: "/images/tile-2.png", link: "/signup" },
  { image: "/images/tile-3.png", link: "/hub" },
  { image: "/images/tile-4.png", link: "/contact" },
];

export function PromotionalTiles() {
  return (
    <section className="w-full my-1"> {/* My-1 for top/bottom small gap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
        {tiles.map((tile, i) => (
          <Link key={i} href={tile.link} className="hover:opacity-95 transition-opacity">
            <Image
              src={tile.image}
              alt="Promo"
              width={600}
              height={300}
              className="w-full h-auto block"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}