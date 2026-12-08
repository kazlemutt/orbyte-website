export type OrderType = "website-standar" | "custom-website" | "maintenance" | "web-consulting";

export interface BaseOrderData {
  nama: string;
  whatsapp: string;
  catatan?: string;
}

export interface StandardWebsiteOrderData extends BaseOrderData {
  jenis: "website-standar";
  paket: string;
  namaBisnis?: string;
  tujuanWebsite: string;
  temaWebsite: string;
  fiturDiinginkan: string;
  referensiWebsite?: string;
}

export interface CustomWebsiteOrderData extends BaseOrderData {
  jenis: "custom-website";
  namaBisnis: string;
  tujuanWebsite: string;
  gambaranWebsite: string;
  fiturKhusus: string;
  referensiWebsite?: string;
  perkiraanBudget?: string;
  targetWaktu?: string;
}

export interface MaintenanceOrderData extends BaseOrderData {
  jenis: "maintenance";
  urlWebsite: string;
  platform?: string;
  periode: string;
  kondisiWebsite: string;
  jenisBantuan: string[];
}

export interface ConsultingOrderData extends BaseOrderData {
  jenis: "web-consulting";
  topikKonsultasi: string;
  deskripsiMasalah: string;
  tanggalDiinginkan: string;
  jamDiinginkan: string;
  metodeKonsultasi?: string;
}

export type OrderFormData =
  | StandardWebsiteOrderData
  | CustomWebsiteOrderData
  | MaintenanceOrderData
  | ConsultingOrderData;

export interface OrderSummary {
  jenisLayanan: string;
  detail: Record<string, string>;
  estimasiHarga?: string;
  catatanHarga: string;
}

export interface WhatsAppMessageData {
  phoneNumber: string;
  message: string;
  url: string;
}