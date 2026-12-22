import { url } from "../config";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: url + "/sitemap.xml",
  };
}
