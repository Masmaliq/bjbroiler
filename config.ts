export const company = {
  name: "Berkah Jaya Broiler",
  domain: "bjbroiler.com",
  phone: "6283850964919",
  display: "0838-5096-4919",
  sales: "Iwan Setiawan",
  street: "Kp. Babakan, Cililin",
  region: "Kabupaten Bandung Barat, Jawa Barat",
};
export const footerContacts = {
  email: "adm@bjbroiler.com",
  sales: [
    { name: company.sales, phone: company.phone, display: company.display },
    { name: "Awit", phone: "6281321050520", display: "0813-2105-0520" },
  ],
};
export const url = "https://" + company.domain;
export const products = [
  {
    name: "Ayam Hidup",
    image: "hidup",
    description:
      "Ayam broiler hidup untuk kebutuhan pasar, rumah potong, dan mitra usaha.",
  },
  {
    name: "Ayam Potong",
    image: "potong",
    description:
      "Ayam karkas segar dan ayam gebrus untuk berbagai kebutuhan usaha.",
  },
  {
    name: "Fillet & Parting",
    image: "olahan",
    description:
      "Fillet dada, fillet paha, dan ayam potong sesuai porsi yang dibutuhkan.",
  },
];
export function whatsapp(topic?: string) {
  const message =
    topic === "partner"
      ? "Halo Berkah Jaya Broiler, saya tertarik untuk menjalin kerja sama bisnis. Mohon informasi lebih lanjut."
      : topic
        ? "Halo, saya mau tanya harga " + topic + "."
        : "Halo Berkah Jaya Broiler, saya ingin mendapatkan informasi mengenai produk ayam yang tersedia.";
  return (
    "https://wa.me/" + company.phone + "?text=" + encodeURIComponent(message)
  );
}

export const catalog = [
  { ...products[0], english: "Live Broiler Chicken" },
  {
    name: "Ayam Karkas",
    english: "Whole Chicken",
    image: "potong",
    description:
      "Ayam utuh tanpa kepala dan ceker untuk dipanggang atau dipotong sesuai porsi.",
  },
  {
    name: "Ayam Gebrus",
    english: "Whole Plucked Chicken",
    image: "products/gebrus",
    description:
      "Ayam utuh yang sudah dicabut bulunya untuk diolah lebih lanjut.",
  },
  {
    name: "Ayam Parting",
    english: "Chicken Cuts",
    image: "products/parting",
    description:
      "Ayam potong bertulang untuk memudahkan pembagian porsi di dapur.",
  },
  {
    name: "Fillet Dada",
    english: "Chicken Breast Fillet",
    image: "olahan",
    description:
      "Daging dada tanpa tulang untuk ayam katsu, tumisan, atau isian roti.",
  },
  {
    name: "Fillet Paha",
    english: "Chicken Thigh Fillet",
    image: "products/fillet-paha",
    description:
      "Daging paha tanpa tulang untuk sate, teriyaki, dan ayam panggang.",
  },
  {
    name: "Sayap Ayam",
    english: "Chicken Wings",
    image: "products/sayap",
    description: "Sayap ayam untuk menu goreng, bakar, atau balutan saus.",
  },
  {
    name: "Paha Ayam",
    english: "Chicken Legs",
    image: "products/paha",
    description:
      "Paha ayam bertulang untuk menu ayam ungkep, goreng, atau bakar.",
  },
  {
    name: "Ceker Ayam",
    english: "Chicken Feet",
    image: "products/ceker",
    description: "Ceker ayam untuk bahan kaldu, dimsum, dan seblak.",
  },
  {
    name: "Kulit Ayam",
    english: "Chicken Skin",
    image: "products/kulit",
    description: "Kulit ayam untuk camilan renyah atau bahan minyak ayam.",
  },
  {
    name: "Kepala Ayam",
    english: "Chicken Heads",
    image: "products/kepala",
    description:
      "Kepala ayam untuk olahan berbumbu dan pelengkap menu tradisional.",
  },
  {
    name: "Ati Ampela",
    english: "Chicken Liver & Gizzard",
    image: "products/ati-ampela",
    description:
      "Hati dan ampela ayam untuk sambal goreng, sate, atau tumisan.",
  },
  {
    name: "Brutu Ayam",
    english: "Chicken Tails",
    image: "products/brutu",
    description: "Bagian ekor ayam berlemak untuk sate dan gorengan.",
  },
  {
    name: "Kerongkong Ayam",
    english: "Chicken Frames",
    image: "products/kerongkong",
    description:
      "Rangka ayam dengan sisa daging untuk dasar kaldu dan kuah sup.",
  },
  {
    name: "Produk Lainnya",
    english: "Other Chicken Products",
    image: "products/lainnya",
    description:
      "Berbagai bagian dan potongan ayam lainnya sesuai kebutuhan usaha Anda.",
    cta: "Hubungi Sales",
  },
];

// Populate only after confirmation. Use a Google Maps embed URL, not a share link.
export const businessInfo = {
  delivery: {
    "Area Pengiriman": "",
    "Minimum Pemesanan": "",
    "Kapasitas Pasokan": "",
    "Jadwal Pengiriman": "",
  },
  credentials: { "Sertifikasi Halal": "", NKV: "", NIB: "" },
  testimonials: [] as { customer: string; quote: string }[],
  faq: [] as { question: string; answer: string }[],
  mapsEmbedUrl: "",
};
