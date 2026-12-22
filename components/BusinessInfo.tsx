import { businessInfo } from "../config";
import styles from "./BusinessInfo.module.css";

const steps = [
  ["Chat WhatsApp", "Sampaikan kebutuhan produk dan kuantitas pesanan."],
  [
    "Konfirmasi Stok & Harga",
    "Tim sales menginformasikan ketersediaan dan harga.",
  ],
  ["Pembayaran", "Lakukan pembayaran sesuai kesepakatan."],
  ["Pengiriman", "Produk dikirim sesuai jadwal yang disepakati."],
];

export function Ordering() {
  return (
    <section
      id="cara-pemesanan"
      className="wrap reveal"
      aria-labelledby="order-title"
    >
      <h2 id="order-title" className="text-center">
        Cara Pemesanan
      </h2>
      <ol className={styles.steps} role="list">
        {steps.map(([name, description], i) => (
          <li key={name}>
            <span aria-hidden="true">0{i + 1}</span>
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Facts({ data }: { data: Record<string, string> }) {
  return (
    <dl className={styles.facts}>
      {Object.entries(data)
        .filter(([, value]) => value.trim())
        .map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  );
}

export function DeliveryStrip() {
  if (!Object.values(businessInfo.delivery).some((value) => value.trim()))
    return null;
  return (
    <aside className="wrap" aria-label="Informasi pemesanan">
      <Facts data={businessInfo.delivery} />
    </aside>
  );
}

export function OptionalSections() {
  const { credentials, testimonials, faq } = businessInfo;
  const reviews = testimonials.filter(
    ({ customer, quote }) => customer.trim() && quote.trim(),
  );
  const questions = faq.filter(
    ({ question, answer }) => question.trim() && answer.trim(),
  );
  return (
    <>
      {Object.values(credentials).some((value) => value.trim()) && (
        <section className="wrap reveal">
          <h2>Legalitas</h2>
          <Facts data={credentials} />
        </section>
      )}
      {reviews.length > 0 && (
        <section className="wrap reveal">
          <h2>Testimoni Pelanggan</h2>
          {reviews.map(({ customer, quote }) => (
            <figure className="mt-8" key={customer}>
              <blockquote>{quote}</blockquote>
              <figcaption className="mt-2 font-semibold">{customer}</figcaption>
            </figure>
          ))}
        </section>
      )}
      {questions.length > 0 && (
        <section className="wrap reveal">
          <h2>Pertanyaan yang Sering Diajukan</h2>
          <div className={styles.faq}>
            {questions.map(({ question, answer }) => (
              <details name="faq" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
