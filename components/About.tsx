import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function About() {
  return (
    <section id="tentang" className="reveal">
      <div className="wrap split">
        <div className="photo">
          <Image
            src="/images/tentang-iwan.webp"
            alt="Ilustrasi peternak memeriksa ayam broiler"
            fill
            sizes="(max-width:760px) 90vw, 45vw"
          />
        </div>
        <div>
          <p className="label">Tentang Kami</p>
          <h2>Mitra Terpercaya Penyedia Ayam Broiler</h2>
          <p className="copy">
            Berkah Jaya Broiler memasok ayam hidup, ayam potong, fillet, dan
            parting untuk pasar, rumah potong, restoran, katering, dan industri
            pengolahan.
          </p>
          <p className="copy">
            Kami berkomitmen mengutamakan kualitas produk, pelayanan
            profesional, dan kesinambungan pasokan untuk mendukung kebutuhan
            bisnis Anda.
          </p>
          <Link href="/about" className="btn outline-btn mt-6">
            Selengkapnya <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
