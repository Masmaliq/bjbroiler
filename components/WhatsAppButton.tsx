import { whatsapp } from "../config";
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
  return (
    <a
      className="floating"
      href={whatsapp()}
      target="_blank"
      rel="noopener"
      aria-label="Chat WhatsApp dengan tim penjualan"
    >
      <WhatsAppIcon />
    </a>
  );
}
