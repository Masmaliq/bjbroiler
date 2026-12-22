import type { MetadataRoute } from "next";
import { company } from "../config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.name,
    short_name: "BJB",
    start_url: "/",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
