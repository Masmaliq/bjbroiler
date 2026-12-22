import Link from "next/link";
import { products, whatsapp } from "../config";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
export default function Products() {
  return (
    <section id="produk" className="wrap reveal">
      <p className="label justify-center">Produk Kami</p>
      <h2 className="text-center">Pilihan Produk Unggulan</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-11">
        {products.map((p) => (
          <article className="flex flex-col" key={p.name}>
            <div className="photo">
              <Image
                fill
                sizes="(min-width:1024px) 31vw,(min-width:768px) 45vw,90vw"
                src={"/images/" + p.image + ".webp"}
                alt={p.name}
              />
            </div>
            <h3>{p.name}</h3>
            <p className="copy grow">{p.description}</p>
            <a
              className="flex items-center gap-2"
              target="_blank"
              rel="noopener"
              data-sales-selector=""
              aria-haspopup="dialog"
              href={whatsapp(p.name)}
              aria-label={"Tanya Harga " + p.name}
            >
              Tanya Harga <ArrowUpRight size={18} />
            </a>
          </article>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/products" className="btn">
          Lihat Semua Produk <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
