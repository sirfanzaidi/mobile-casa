import Image from "next/image";
import Link from "next/link";
import type { PromotionalTile } from "@/types";

const promotionalTilesData: PromotionalTile[] = [
  {
    image: "/images/tile-1.png",
    link: "/delivery",
    alt: "Delivery Information",
  },
  {
    image: "/images/tile-2.png",
    link: "/login/request-a-login/existing",
    alt: "Sign up for an account",
  },
  {
    image: "/images/tile-3.png",
    link: "/hub/home",
    alt: "Access Hub",
  },
  {
    image: "/images/tile-4.png",
    link: "/contact",
    alt: "Contact Us",
  },
];

export function PromotionalTiles() {
  return (
    <section className="w-full my-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
        {promotionalTilesData.map((tile, index) => (
          <Link
            key={index}
            href={tile.link}
            className="block relative cursor-pointer transition-all duration-300 ease-in-out hover:opacity-95"
          >
            <Image
              src={tile.image}
              alt={tile.alt}
              width={1242}
              height={584}
              className="w-full h-auto block object-cover"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
