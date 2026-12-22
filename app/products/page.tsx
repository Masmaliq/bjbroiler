import PageMotion from "../../components/PageMotion";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import { catalog, company, url, whatsapp } from "../../config";
import styles from "./products.module.css";

const title = "Produk Ayam Broiler | Berkah Jaya Broiler";
const description =
  "Jelajahi pilihan ayam hidup, ayam potong, fillet, parting, dan bagian ayam lainnya. Hubungi Iwan Setiawan untuk harga dan ketersediaan.";
const canonical = url + "/products";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    locale: "id_ID",
    type: "website",
    siteName: company.name,
    images: ["/images/potong.webp"],
  },
};

export default function ProductsPage() {
  return (
    <>
      <Navbar catalog />
      <main className={`wrap ${styles.catalog}`}>
        <p className="label justify-center">Produk Kami</p>
        <h1>Produk Ayam Broiler</h1>
        <div className={styles.grid}>
          {catalog.map((product, index) => {
            const action = product.cta ?? "Tanya Harga";
            return (
              <article key={product.name} className={styles.card}>
                <div className={styles.photo}>
                  <Image
                    fill
                    src={"/images/" + product.image + ".webp"}
                    alt={product.name}
                    sizes="(min-width: 1455px) 408px, (min-width: 1024px) 29vw, 45vw"
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                </div>
                <div className={styles.info}>
                  <h2>{product.name}</h2>
                  <p lang="en">{product.english}</p>
                  <p>{product.description}</p>
                  <a
                    target="_blank"
                    rel="noopener"
                    data-sales-selector=""
                    aria-haspopup="dialog"
                    href={whatsapp(product.name)}
                    aria-label={action + " untuk " + product.name}
                  >
                    {action}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <PageMotion />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
