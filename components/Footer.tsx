import { Mail, MapPin } from "lucide-react";
import { company as c, footerContacts, businessInfo } from "../config";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer
      className="bg-[#f8f7f4]"
      id="kontak"
      style={{ paddingTop: 0 }}
    >
      <div className="wrap">
        <div className="mx-auto max-w-4xl grid gap-7 py-9 md:grid-cols-2 md:gap-12 md:py-10">
          <div className="flex flex-col items-start gap-2">
            <Brand />
            <p className="mt-1 font-semibold text-neutral-800">{c.name}</p>
            <p className="text-sm font-semibold text-[var(--wine)]">
              Berkarya, Menebar Berkah.
            </p>
          </div>
          <div className="min-w-0">
            <strong className="text-base">Hubungi Kami</strong>
            <div className="grid gap-3">
              <a
                className="flex items-start gap-3"
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent(c.street + ", " + c.region + ", Indonesia")
                }
                target="_blank"
                rel="noopener"
              >
                <MapPin size={19} className="mt-1 shrink-0 text-[var(--wine)]" aria-hidden="true" />
                <span>
                  {c.street}
                  <br />
                  {c.region}
                </span>
              </a>
              <a
                className="flex items-center gap-3 break-words"
                href={`mailto:${footerContacts.email}`}
              >
                <Mail size={19} className="shrink-0 text-[var(--wine)]" aria-hidden="true" />
                <span>{footerContacts.email}</span>
              </a>
            </div>
          </div>
        </div>
        {businessInfo.mapsEmbedUrl && (
          <iframe
            title="Lokasi Berkah Jaya Broiler"
            loading="lazy"
            className="mb-8 w-full h-72 rounded-xl"
            src={businessInfo.mapsEmbedUrl}
          />
        )}
        <small className="mx-auto block max-w-4xl border-t border-[#dedbd5] px-10 py-5 text-center text-xs text-neutral-600">
          © 2026 {c.name}. All Rights Reserved.
        </small>
      </div>
    </footer>
  );
}
