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
import { useRouter } from "next/navigation";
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
export default function Navbar({ catalog = false, aboutPage = false }: { catalog?: boolean; aboutPage?: boolean }) {
  const router = useRouter();
  const [open, set] = useState(false),
    [active, select] = useState(catalog ? "produk" : aboutPage ? "tentang" : "home");
  useEffect(() => {
    const pendingKey = "bjb:section";
    let destination: string | null = null;
    let frame = 0;

    function track() {
      if (catalog || aboutPage) return;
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
          ? destination === "kerja-sama"
            ? "kerja-sama"
            : "kontak"
          : id || "home",
      );
    }

    function scrollToSection(id: string) {
      const target = document.getElementById(id);
      if (!target) return;
      destination = id;
      // Preserve Next.js history state and any query parameters.
      if (location.hash) {
        history.replaceState(
          history.state,
          "",
          location.pathname + location.search,
        );
      }
      if (id === "home") window.scrollTo({ top: 0, behavior: "auto" });
      else target.scrollIntoView({ block: "start", behavior: "auto" });
      track();
    }

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      )
        return;
      const url = new URL(anchor.href, location.href);
      const id = url.hash.slice(1);
      if (
        url.origin !== location.origin ||
        !id ||
        !links.some(([key]) => key === id)
      )
        return;

      if (url.pathname === location.pathname && document.getElementById(id)) {
        event.preventDefault();
        set(false);
        scrollToSection(id);
      } else if (url.pathname === "/") {
        // Keep the anchor as a fallback for modified clicks or disabled JS.
        // Normal navigation from the catalog opens a clean homepage URL.
        try {
          sessionStorage.setItem(pendingKey, id);
        } catch {
          return;
        }
        event.preventDefault();
        set(false);
        router.push("/", { scroll: false });
      }
    }

    function restoreTarget() {
      let id = location.hash.slice(1);
      if (!catalog && !aboutPage) {
        try {
          id ||= sessionStorage.getItem(pendingKey) || "";
          sessionStorage.removeItem(pendingKey);
        } catch {
          // Existing fragment links still work if storage is disabled.
        }
      }
      if (links.some(([key]) => key === id) && document.getElementById(id)) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => scrollToSection(id));
      }
    }

    function clearDestination() {
      destination = null;
    }

    track();
    restoreTarget();
    document.addEventListener("click", handleClick, true);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("hashchange", restoreTarget);
    window.addEventListener("wheel", clearDestination, { passive: true });
    window.addEventListener("touchstart", clearDestination, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("scroll", track);
      window.removeEventListener("hashchange", restoreTarget);
      window.removeEventListener("wheel", clearDestination);
      window.removeEventListener("touchstart", clearDestination);
    };
  }, [catalog, aboutPage, router]);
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
                  : aboutPage && id === "tentang"
                    ? "/about"
                    : (catalog || aboutPage) && id !== "kontak"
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
          data-sales-selector=""
          aria-haspopup="dialog"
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
