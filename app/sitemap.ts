import { url } from "../config";
export default function sitemap() {
  return [{ url }, { url: url + "/products" }, { url: url + "/about" }];
}
