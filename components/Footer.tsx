import { company as c, footerContacts, businessInfo } from "../config";
import Brand from "./Brand";
export default function Footer() {
  return (
    <footer className="wrap" id="kontak">
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div className="flex flex-col items-start gap-3">
          <Brand />
          <p className="text-sm font-semibold text-[var(--wine)]">
            Berkarya, Menebar Berkah.
          </p>
        </div>
        <div>
          <strong>Alamat</strong>
          <a
            href={
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(c.street + ", " + c.region + ", Indonesia")
            }
            target="_blank"
            rel="noopener"
          >
            {c.street}
            <br />
            {c.region}
          </a>
        </div>
        <div>
          <strong>Email</strong>
          <a href={`mailto:${footerContacts.email}`}>{footerContacts.email}</a>
        </div>
      </div>
      {businessInfo.mapsEmbedUrl && (
        <iframe
          title="Lokasi Berkah Jaya Broiler"
          loading="lazy"
          className="mt-8 w-full h-72 rounded-xl"
          src={businessInfo.mapsEmbedUrl}
        />
      )}
      <small className="block border-t border-neutral-200 mt-8 md:mt-12 py-7 pr-14">
        © 2026 {c.name}. All Rights Reserved.
      </small>
    </footer>
  );
}
