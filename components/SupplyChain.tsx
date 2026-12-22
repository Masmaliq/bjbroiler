import {
  ClipboardCheck,
  Handshake,
  PackageOpen,
  Tractor,
  Truck,
} from "lucide-react";
import styles from "./SupplyChain.module.css";

const stages = [
  { name: "Peternakan", Icon: Tractor },
  { name: "Pengadaan & Seleksi", Icon: ClipboardCheck },
  { name: "Penanganan Produk", Icon: PackageOpen, handling: true },
  { name: "Distribusi & Logistik", Icon: Truck },
  { name: "Mitra & Pelanggan", Icon: Handshake },
];

export default function SupplyChain() {
  return (
    <section
      id="supply-chain"
      aria-labelledby="supply-heading"
      className={`reveal text-center ${styles.section}`}
    >
      <div className="wrap">
        <p className="label justify-center">Alur Pasokan</p>
        <h2 id="supply-heading">Dari Peternakan hingga Pelanggan</h2>
        <p className="copy">
          Rantai pasokan yang terintegrasi untuk mendukung kebutuhan bisnis
          Anda.
        </p>
        <ol className={styles.flow} role="list">
          {stages.map(({ name, Icon, handling }) => (
            <li key={name}>
              <span className={styles.icon}>
                <Icon aria-hidden="true" size={32} strokeWidth={1.6} />
              </span>
              <div>
                <h3>{name}</h3>
                {handling && (
                  <dl className={styles.routes}>
                    <div>
                      <dt>Ayam hidup</dt>
                      <dd>Distribusi langsung.</dd>
                    </div>
                    <div>
                      <dt>Ayam potong, fillet, dan parting</dt>
                      <dd>
                        Setelah pemotongan, ayam disiapkan sebagai karkas,
                        fillet, atau parting, lalu dikemas dan didistribusikan.
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
