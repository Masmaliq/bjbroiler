import { whatsapp } from "../config";
import { ArrowRight } from "lucide-react";
export default function Partnership() {
  return (
    <section id="kerja-sama" className="text-center reveal">
      <p className="label justify-center">Kerja Sama</p>
      <h2>Mari Bermitra Bersama</h2>
      <p className="mx-auto max-w-xl my-6 leading-7">
        Kami siap menjadi mitra penyedia ayam broiler untuk mendukung kebutuhan
        dan pertumbuhan bisnis Anda.
      </p>
      <a
        className="btn"
        target="_blank"
        rel="noopener"
        data-sales-selector=""
        aria-haspopup="dialog"
        href={whatsapp("partner")}
      >
        Ajukan Kerja Sama <ArrowRight size={18} />
      </a>
    </section>
  );
}
