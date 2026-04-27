import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Mobile Accessories Shop | Core",
  description: "Core Retail - Mobile accessories and phone parts",
  icons: {
    icon: [
      { url: "/seo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/seo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/seo/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/seo/favicon-128.png", sizes: "128x128", type: "image/png" },
      { url: "/seo/favicon-196x196.png", sizes: "196x196", type: "image/png" },
    ],
    apple: [
      { url: "/seo/apple-touch-icon-57x57.png", sizes: "57x57" },
      { url: "/seo/apple-touch-icon-60x60.png", sizes: "60x60" },
      { url: "/seo/apple-touch-icon-72x72.png", sizes: "72x72" },
      { url: "/seo/apple-touch-icon-76x76.png", sizes: "76x76" },
      { url: "/seo/apple-touch-icon-114x114.png", sizes: "114x114" },
      { url: "/seo/apple-touch-icon-120x120.png", sizes: "120x120" },
      { url: "/seo/apple-touch-icon-144x144.png", sizes: "144x144" },
      { url: "/seo/apple-touch-icon-152x152.png", sizes: "152x152" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
