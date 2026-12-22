import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./globals.css";
import { url, company } from "../config";
const title = "Berkah Jaya Broiler | Ayam Hidup, Ayam Potong, Fillet & Parting";
const description =
  "Berkah Jaya Broiler merupakan supplier ayam hidup, ayam potong, fillet, dan parting untuk kebutuhan bisnis di Bandung Barat dan sekitarnya.";
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  icons: {
    icon: [
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title,
    description,
    url,
    locale: "id_ID",
    siteName: company.name,
    images: ["/images/hero.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
