export const maintenancePeriods = [
  { value: "1-bulan", label: "1 Bulan" },
  { value: "3-bulan", label: "3 Bulan" },
  { value: "6-bulan", label: "6 Bulan" },
  { value: "12-bulan", label: "12 Bulan" },
] as const;

export const standardPackages = [
  {
    id: "paket-standar",
    name: "Paket Website Standar",
    description: "Website dengan fitur standar yang dapat disesuaikan sesuai ruang lingkup yang disepakati.",
    indicativePrice: "Rp100.000 - Rp200.000",
  },
] as const;

export const consultingMethods = [
  { value: "online", label: "Online (Google Meet / Zoom)" },
  { value: "offline", label: "Offline (Lokasi tertentu)" },
  { value: "chat", label: "Chat/Call WhatsApp" },
] as const;

export const websitePlatforms = [
  { value: "wordpress", label: "WordPress" },
  { value: "custom", label: "Custom Code" },
  { value: "shopify", label: "Shopify" },
  { value: "wix", label: "Wix" },
  { value: "framer", label: "Framer" },
  { value: "webflow", label: "Webflow" },
  { value: "other", label: "Lainnya" },
  { value: "unknown", label: "Belum tahu" },
] as const;

export const maintenanceTypes = [
  { value: "content-update", label: "Pembaruan Konten" },
  { value: "security-monitoring", label: "Pemantauan Keamanan" },
  { value: "backup", label: "Backup Berkala" },
  { value: "plugin-update", label: "Pembaruan Plugin/CMS" },
  { value: "bug-fix", label: "Perbaikan Bug" },
  { value: "performance", label: "Optimasi Performa" },
  { value: "other", label: "Lainnya" },
] as const;

export const businessTypes = [
  { value: "umkm", label: "UMKM / Bisnis Kecil" },
  { value: "personal-brand", label: "Personal Brand / Kreator" },
  { value: "corporate", label: "Perusahaan / Korporat" },
  { value: "non-profit", label: "Organisasi Non-Profit" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "portfolio", label: "Portfolio / Showcase" },
  { value: "other", label: "Lainnya" },
] as const;

export type MaintenancePeriod = (typeof maintenancePeriods)[number]["value"];
export type StandardPackage = (typeof standardPackages)[number]["id"];
export type ConsultingMethod = (typeof consultingMethods)[number]["value"];
export type WebsitePlatform = (typeof websitePlatforms)[number]["value"];
export type MaintenanceType = (typeof maintenanceTypes)[number]["value"];
export type BusinessType = (typeof businessTypes)[number]["value"];