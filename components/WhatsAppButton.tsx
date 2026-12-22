"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { footerContacts, whatsapp } from "../config";
export function WhatsAppIcon() {
  return (
    <svg
      width="1.2em"
      height="1.2em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 1 1-5.4 20.58L.7 23.25l1.65-5.98A11 11 0 0 1 12 1Zm0 2a9 9 0 0 0-7.5 14l-.95 3.4 3.48-.94A9 9 0 1 0 12 3Z"
      />
      <path d="M8 6.7q-.7 0-1.3 1.1c-1.8 3.3 4.7 10.4 8.9 9.4 1.4-.4 2-1.3 1.9-2.5l-2.9-1.4-1.3 1.4q-3-1.3-4-4l1-1.2-1.1-2.7Z" />
    </svg>
  );
}
export default function WhatsAppButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    function chooseSales(event: MouseEvent) {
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
      const link = event.target.closest<HTMLAnchorElement>(
        "a[data-sales-selector]",
      );
      const panel = dialog.current;
      if (!link || !panel || typeof panel.showModal !== "function") return;
      const url = new URL(link.href);
      if (url.origin !== "https://wa.me") return;
      event.preventDefault();
      trigger.current = link;
      setMessage(url.searchParams.get("text") ?? "");
      if (!panel.open) panel.showModal();
    }
    document.addEventListener("click", chooseSales);
    return () => document.removeEventListener("click", chooseSales);
  }, []);

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <a
        className="floating"
        data-sales-selector=""
        aria-haspopup="dialog"
        href={whatsapp()}
        target="_blank"
        rel="noopener"
        aria-label="Chat WhatsApp dengan tim penjualan"
      >
        <WhatsAppIcon />
      </a>
      <dialog
        ref={dialog}
        className="sales-selector"
        aria-labelledby="sales-title"
        aria-describedby="sales-description"
        onClose={() => {
          if (trigger.current?.isConnected)
            trigger.current.focus({ preventScroll: true });
        }}
        onPointerDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            close();
        }}
      >
        <div className="sales-selector-header">
          <h2 id="sales-title">Hubungi Sales BJB</h2>
          <button
            type="button"
            className="sales-close"
            onClick={close}
            aria-label="Tutup pilihan sales"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p id="sales-description">Silakan pilih sales kami.</p>
        <div className="sales-options">
          {footerContacts.sales.map(({ name, phone, display }) => (
            <a
              key={phone}
              className="sales-option"
              href={`https://wa.me/${phone}${message ? "?text=" + encodeURIComponent(message) : ""}`}
              target="_blank"
              rel="noopener"
              onClick={close}
              aria-label={`Chat WhatsApp ${name} ${display}`}
            >
              <span className="sales-avatar">
                <WhatsAppIcon />
              </span>
              <span className="sales-option-text">
                <strong>{name}</strong>
                <span>{display}</span>
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
