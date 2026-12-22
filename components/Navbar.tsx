"use client";
import {
  Menu,
  X,
  House,
  Building2,
  Package,
  Handshake,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import { whatsapp } from "../config";
import { WhatsAppIcon } from "./WhatsAppButton";
const links = [
  ["home", "Home", House],
  ["tentang", "Tentang Kami", Building2],
  ["produk", "Produk", Package],
  ["kerja-sama", "Kerja Sama", Handshake],
  ["kontak", "Kontak", Phone],
] as const;
export default function Navbar({ catalog = false }: { catalog?: boolean }) {
  const [open, set] = useState(false),
    [active, select] = useState(catalog ? "produk" : "home");
  useEffect(() => {
    if (catalog) return;
    function track() {
      const id = links
        .filter(
          ([key]) =>
            (document.getElementById(key)?.getBoundingClientRect().top ??
              Infinity) <= 130,
        )
        .at(-1)?.[0];
      select(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? location.hash === "#kerja-sama"
            ? "kerja-sama"
            : "kontak"
          : id || "home",
      );
    }
    track();
    window.addEventListener("scroll", track);
    window.addEventListener("hashchange", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("hashchange", track);
    };
  }, [catalog]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          document.getElementById("toggle")?.focus();
        }
      }}
    >
      <div
        className="wrap flex justify-between items-center"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) set(false);
        }}
      >
        <Brand />
        <button
          id="toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Menu navigasi"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="menu" className={open ? "open" : ""}>
          {links.map(([id, label, Icon]) => (
            <a
              key={id}
              className="flex items-center gap-2"
              href={
                id === "produk"
                  ? "/products"
                  : catalog && id !== "kontak"
                    ? "/#" + id
                    : "#" + id
              }
              aria-current={id === active ? "location" : undefined}
            >
              <Icon
                size={18}
                strokeWidth={1.75}
                color="currentColor"
                aria-hidden="true"
              />
              {label}
            </a>
          ))}
        </nav>
        <a
          className="btn contact"
          href={whatsapp()}
          target="_blank"
          rel="noopener"
        >
          <WhatsAppIcon />
          Hubungi Kami
        </a>
      </div>
    </header>
  );
}
