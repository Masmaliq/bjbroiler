import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { company, whatsapp } from "../config";
export default function Hero() {
  return (
    <section id="home" className="wrap split hero">
      <div>
        <p className="label">{company.name}</p>
        <h1>
          Supplier Ayam
          <br />
          Broiler Berkualitas
          <br />
          <span>&amp; Terpercaya</span>
        </h1>
        <p className="mt-4 text-base font-semibold text-[var(--wine)] sm:text-lg">
          Berkarya, Menebar Berkah.
        </p>
        <p className="copy">
          Menyediakan ayam hidup, ayam potong, fillet, dan parting untuk
          kebutuhan usaha Anda.
        </p>
        <div className="flex gap-4">
          <a
            className="btn"
            data-sales-selector=""
            aria-haspopup="dialog"
            href={whatsapp()}
            target="_blank"
            rel="noopener"
          >
            Pesan Sekarang <ArrowRight size={19} />
          </a>
          <a className="btn outline-btn" href="#kerja-sama">
            Jadi Mitra
          </a>
        </div>
      </div>
      <div className="relative">
        <div className="photo main-photo">
          <Image
            src="/images/hero.webp"
            alt="Ayam broiler berbulu putih"
            fill
            preload
            sizes="(max-width: 760px) 90vw, 48vw"
          />
        </div>
        <div className="inset-photo photo">
          <Image
            src="/images/potong.webp"
            alt="Karkas ayam segar"
            fill
            sizes="270px"
          />
        </div>
      </div>
    </section>
  );
}
