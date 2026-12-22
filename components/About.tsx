import Image from "next/image";
export default function About() {
  return (
    <section id="tentang" className="reveal">
      <div className="wrap split">
        <div className="photo">
          <Image
            src="/images/tentang.webp"
            alt="Ilustrasi peternak memeriksa ayam broiler"
            fill
            sizes="(max-width:760px) 90vw, 45vw"
          />
        </div>
        <div>
          <p className="label">Tentang Kami</p>
          <h2>Mitra Terpercaya Penyedia Ayam Broiler</h2>
          <p className="copy">
            Berkah Jaya Broiler hadir sebagai mitra penyedia dan distribusi ayam
            hidup, ayam potong, serta berbagai produk olahan ayam untuk memenuhi
            kebutuhan pasar, rumah potong, restoran, katering, dan industri
            pengolahan.
          </p>
          <p className="copy">
            Kami berkomitmen mengutamakan kualitas produk, pelayanan
            profesional, dan kesinambungan pasokan untuk mendukung kebutuhan
            bisnis Anda.
          </p>
        </div>
      </div>
    </section>
  );
}
