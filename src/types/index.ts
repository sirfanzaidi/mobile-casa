export interface CategoryTile {
  title: string;
  image: string;
  link: string;
  alt: string;
}

export interface CarouselBanner {
  image: string;
  alt: string;
  link?: string;
}

export interface PromotionalTile {
  image: string;
  alt: string;
  link: string;
}

export interface PaymentMethod {
  image: string;
  alt: string;
}

export interface NavigationLink {
  text: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: NavigationLink[];
}
