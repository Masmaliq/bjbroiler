import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Handshake, HeartHandshake, ShieldCheck, Sprout, TrendingUp, Award } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import { company, url } from "../../config";
import styles from "./about.module.css";

const title = "Tentang Kami | Berkah Jaya Broiler";
const description = "Kenali sejarah, perjalanan, pendiri, filosofi, visi dan misi Berkah Jaya Broiler sejak 2023 di Cililin, Bandung Barat.";
const canonical = url + "/about";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", siteName: company.name, locale: "id_ID", images: ["/images/tentang-iwan.webp"] },
};

const milestones = [
  { year: "2023", title: "Awal Sebuah Perjuangan", text: "Iwan Setiawan merintis usaha penyediaan dan distribusi ayam broiler dengan menjadikan pasar tradisional sebagai fondasi awal. Bermodalkan tekad, kerja keras, dan keberanian, kami mulai membangun usaha dari bawah." },
  { year: "2024", title: "Membangun Kepercayaan", text: "Kepercayaan pelanggan menjadi kekuatan dalam perjalanan kami. Jaringan distribusi terus berkembang, menjangkau restoran, rumah makan, serta berbagai pelaku usaha kuliner." },
  { year: "2025", title: "Memperluas Jangkauan", text: "Kami mulai merambah sektor industri pengolahan pangan, memperkaya variasi produk, memperluas jaringan kemitraan, serta memperkuat fondasi operasional untuk mendukung pertumbuhan usaha." },
  { year: "2026", title: "Identitas Baru, Semangat yang Sama", text: "Berkah Jaya Broiler melangkah menuju babak baru dengan memperkuat identitas perusahaan, meningkatkan profesionalisme, mengembangkan sistem operasional, serta membangun kehadiran digital untuk menjangkau pasar yang lebih luas." },
  { year: "2027 dan Seterusnya", title: "Bertumbuh Tanpa Batas", text: "Kami berkomitmen untuk terus berkembang, meningkatkan kapasitas produksi, memperluas jaringan distribusi, membuka peluang kemitraan, serta menciptakan kesempatan kerja dan manfaat yang lebih luas bagi masyarakat." },
];

const missions = [
  "Menyediakan produk ayam broiler berkualitas dengan mengutamakan kebersihan, kesegaran, dan kepuasan pelanggan.",
  "Membangun sistem produksi dan distribusi yang profesional, efektif, dan berkelanjutan.",
  "Menjaga kepercayaan melalui pelayanan yang bertanggung jawab dan berintegritas.",
  "Mengembangkan jaringan pemasaran dan kemitraan yang saling menguntungkan.",
  "Meningkatkan kapasitas usaha melalui inovasi dan pengembangan sumber daya manusia.",
  "Membuka kesempatan kerja serta memberikan kontribusi positif bagi masyarakat.",
];

const values = [
  { title: "Integritas", icon: ShieldCheck, text: "Menjaga kejujuran, tanggung jawab, dan kepercayaan dalam setiap hubungan bisnis." },
  { title: "Kualitas", icon: Award, text: "Mengutamakan mutu produk dan pelayanan sebagai bagian dari komitmen kepada pelanggan." },
  { title: "Kerja Keras", icon: Sprout, text: "Menjalankan setiap pekerjaan dengan ketekunan, kedisiplinan, dan kesungguhan." },
  { title: "Kemitraan", icon: Handshake, text: "Membangun hubungan yang sehat, saling menghargai, dan bertumbuh bersama." },
  { title: "Pertumbuhan", icon: TrendingUp, text: "Terus belajar, berinovasi, dan mengembangkan kemampuan untuk menghadapi perubahan." },
  { title: "Kebermanfaatan", icon: HeartHandshake, text: "Menjadikan setiap pencapaian usaha sebagai kesempatan untuk memberikan manfaat yang lebih luas." },
];

const products = [
  "Ayam broiler",
  "Ayam segar",
  "Fillet dada dan paha",
  "Ayam potong dan parting",
  "Sayap ayam",
  "Kulit ayam",
  "Ceker dan kepala ayam",
  "Berbagai produk sampingan ayam lainnya",
];

export default function AboutPage() {
  return (
    <>
      <Navbar aboutPage />
      <main className={styles.page}>
        <section className={styles.hero} aria-labelledby="about-title">
          <div className={styles.reading}>
            <h1 id="about-title">Berkah Jaya Broiler</h1>
            <p className={styles.tagline}>Berkarya, Menebar Berkah.</p>
          </div>
        </section>

        <section className={styles.reading} aria-labelledby="intro-title">
          <h2 id="intro-title">Tentang Kami</h2>
          <p>Berkah Jaya Broiler (BJB) merupakan usaha yang bergerak di bidang penyediaan, pengolahan, dan distribusi ayam broiler, yang berlokasi di Cililin, Kabupaten Bandung Barat, Jawa Barat.</p>
          <p>Berawal dari usaha berskala kecil, kami terus bertumbuh menuju skala usaha menengah dengan melayani berbagai kebutuhan pelanggan, mulai dari pasar tradisional, restoran, rumah makan, pelaku usaha kuliner, hingga industri pengolahan pangan.</p>
          <p>Kami hadir dengan komitmen untuk menyediakan produk berkualitas, menjaga kepercayaan pelanggan, serta membangun hubungan kemitraan yang berkelanjutan.</p>
          <p>Bagi kami, setiap pelanggan bukan sekadar bagian dari transaksi bisnis, melainkan mitra dalam perjalanan menuju pertumbuhan dan keberhasilan bersama.</p>
        </section>

        <section className={styles.tinted} aria-labelledby="history-title">
          <div className={styles.reading}>
            <h2 id="history-title">Sejarah Kami</h2>
            <blockquote className={styles.statement}>Kami berdiri saat yang lain belum bangun.</blockquote>
            <p>Ketika sebagian orang masih terlelap, kami telah memulai pekerjaan. Mempersiapkan pasokan, menjaga kualitas, dan memastikan kebutuhan pelanggan dapat terpenuhi.</p>
            <p>Berkah Jaya Broiler dirintis pada tahun 2023 oleh Iwan Setiawan. Berawal dari sebuah usaha sederhana dengan tekad dan cita-cita yang besar, kami memulai perjalanan di bidang penyediaan dan distribusi ayam broiler.</p>
            <p>Pada masa itu, kami belum memiliki identitas perusahaan sebagaimana yang tengah kami bangun hari ini. Kami hanya memiliki keberanian untuk memulai, kemauan untuk bekerja keras, dan keyakinan bahwa kepercayaan merupakan modal utama dalam membangun sebuah usaha.</p>
            <p>Perjalanan kami dimulai dengan memasok kebutuhan ayam ke pasar-pasar tradisional. Dari sana, kepercayaan tumbuh, jaringan semakin luas, dan langkah kami membawa Berkah Jaya Broiler menjangkau restoran, rumah makan, pelaku usaha kuliner, hingga industri pengolahan pangan.</p>
            <p>Kami tidak tumbuh dalam semalam. Setiap kilogram produk yang kami distribusikan, setiap pelanggan yang mempercayai kami, dan setiap tantangan yang kami lalui menjadi bagian dari fondasi perjalanan kami.</p>
            <p>Seiring berjalannya waktu, Berkah Jaya Broiler terus bertransformasi menjadi usaha berskala menengah yang berorientasi pada profesionalisme, kualitas, dan pertumbuhan berkelanjutan.</p>
            <p>Hari ini, kami hadir dengan identitas yang semakin kuat, semangat yang sama, dan cita-cita yang lebih besar.</p>
            <p>Kami berangkat dari kesederhanaan, bertumbuh melalui kepercayaan, dan melangkah tanpa mengenal batas.</p>
          </div>
        </section>

        <section className={styles.reading} aria-labelledby="timeline-title">
          <h2 id="timeline-title">Perjalanan Kami</h2>
          <ol className={styles.timeline}>
            {milestones.map(({ year, title, text }) => (
              <li key={year}>
                <div className={styles.year}>{year}</div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.tinted} aria-labelledby="founder-title">
          <div className={styles.wide}>
            <h2 id="founder-title">Pendiri Kami</h2>
            <div className={styles.founder}>
              <figure>
                <div className={styles.portrait}>
                  <Image src="/images/tentang-iwan.webp" alt="Ilustrasi Iwan Setiawan dalam seragam Berkah Jaya Broiler memegang ayam" fill sizes="(max-width: 800px) 88vw, 42vw" />
                </div>
                <figcaption>Ilustrasi pendiri di peternakan.</figcaption>
              </figure>
              <div>
                <h3 className={styles.founderName}>Iwan Setiawan</h3>
                <p className={styles.role}>Pendiri Berkah Jaya Broiler</p>
                <p>Berangkat dari semangat kewirausahaan dan keyakinan bahwa sebuah usaha harus mampu memberikan manfaat bagi kehidupan, Iwan Setiawan merintis Berkah Jaya Broiler dengan menjadikan kerja keras, kepercayaan, dan tanggung jawab sebagai fondasi utama usaha.</p>
                <p>Perjalanan membangun Berkah Jaya Broiler bukan semata-mata tentang memperbesar bisnis, melainkan tentang membangun ekosistem usaha yang mampu tumbuh bersama pelanggan, mitra, pekerja, dan masyarakat.</p>
                <p>Semangat tersebut menjadi landasan bagi Berkah Jaya Broiler untuk terus berkembang, beradaptasi, dan menghadapi setiap tantangan dalam perjalanan menuju masa depan.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.philosophy} aria-labelledby="philosophy-title">
          <div className={styles.reading}>
            <h2 id="philosophy-title">Filosofi Kami</h2>
            <blockquote className={styles.statement}>Berkarya, Menebar Berkah.</blockquote>
            <p>Bagi kami, bekerja bukan sekadar mencari penghasilan. Bekerja adalah tentang menciptakan nilai, membuka kesempatan, menghidupi keluarga, dan memberikan manfaat bagi sesama.</p>
            <p>Kami percaya bahwa keberhasilan sebuah usaha tidak hanya diukur dari besarnya keuntungan yang diperoleh, tetapi juga dari seberapa besar manfaat yang mampu diberikan.</p>
            <p>Kami ingin setiap langkah pertumbuhan Berkah Jaya Broiler menjadi bagian dari pertumbuhan orang-orang yang berjalan bersama kami.</p>
            <p>Sebab usaha yang baik bukan hanya mampu menghidupi dirinya sendiri, tetapi juga mampu menghidupi kehidupan di sekitarnya.</p>
          </div>
        </section>

        <section className={styles.wide} aria-label="Visi dan Misi">
          <div className={styles.visionMission}>
            <div className={styles.vision}>
              <h2>Visi</h2>
              <p>Menjadi perusahaan penyedia dan distributor ayam broiler yang berkualitas, terpercaya, dan berdaya saing, dengan pertumbuhan berkelanjutan serta memberikan manfaat bagi pelanggan, mitra usaha, pekerja, dan masyarakat.</p>
            </div>
            <div>
              <h2>Misi</h2>
              <ol className={styles.missions}>
                {missions.map((mission) => <li key={mission}>{mission}</li>)}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.tinted} aria-labelledby="values-title">
          <div className={styles.wide}>
            <h2 id="values-title">Nilai-Nilai Kami</h2>
            <div className={styles.values}>
              {values.map(({ title, icon: Icon, text }) => (
                <div key={title} className={styles.value}>
                  <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.reading} aria-labelledby="business-title">
          <h2 id="business-title">Bidang Usaha</h2>
          <p>Berkah Jaya Broiler berfokus pada penyediaan, pengolahan, dan distribusi berbagai produk ayam broiler untuk memenuhi kebutuhan pasar, usaha kuliner, dan industri pengolahan pangan.</p>
          <p>Produk yang kami sediakan meliputi:</p>
          <ul className={styles.products}>
            {products.map((product) => <li key={product}><Check size={18} aria-hidden="true" />{product}</li>)}
          </ul>
          <p>Kami terus mengembangkan kapasitas dan variasi produk sesuai dengan kebutuhan pelanggan serta perkembangan pasar.</p>
          <Link href="/products" className="btn">Lihat Semua Produk <ArrowRight size={18} aria-hidden="true" /></Link>
        </section>

        <section className={styles.tinted} aria-labelledby="commitment-title">
          <div className={styles.reading}>
            <h2 id="commitment-title">Komitmen Kami</h2>
            <p>Kami berkomitmen untuk terus menjaga kualitas produk, meningkatkan pelayanan, memperkuat keandalan pasokan, serta membangun hubungan jangka panjang dengan seluruh pelanggan dan mitra usaha.</p>
            <p>Kami menyadari bahwa kepercayaan tidak dapat dibangun hanya melalui kata-kata, melainkan melalui konsistensi, tanggung jawab, dan tindakan nyata.</p>
            <p>Oleh karena itu, setiap langkah yang kami ambil merupakan bagian dari upaya untuk menjadi mitra usaha yang semakin baik dan dapat diandalkan.</p>
          </div>
        </section>

        <section className={styles.reading} aria-labelledby="future-title">
          <h2 id="future-title">Melangkah Menuju Masa Depan</h2>
          <p>Perjalanan kami masih panjang. Masih banyak peluang yang ingin kami raih, tantangan yang harus kami hadapi, dan manfaat yang ingin kami hadirkan.</p>
          <p>Kami tidak ingin berhenti hanya karena telah mencapai sesuatu. Kami ingin terus bertumbuh, memperluas jangkauan, memperkuat fondasi, dan membangun masa depan yang lebih baik bersama seluruh pihak yang mempercayai kami.</p>
          <p>Karena bagi Berkah Jaya Broiler, keberhasilan bukanlah akhir dari sebuah perjalanan, melainkan awal dari tanggung jawab yang lebih besar.</p>
        </section>

        <section className={styles.closing} aria-label="Berkah Jaya Broiler">
          <div className={styles.reading}>
            <h2>BERKAH JAYA BROILER</h2>
            <p>Berawal dari Kesederhanaan.<br />Bertumbuh melalui Kepercayaan.<br />Melangkah Tanpa Batas.</p>
            <p className={styles.closingTagline}>Berkarya, Menebar Berkah.</p>
            <Link href="/">www.bjbroiler.com</Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
