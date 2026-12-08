import { siteConfig } from "@/config/site";
import { generateWhatsAppUrl } from "@/lib/utils";
import type {
  OrderFormData,
  StandardWebsiteOrderData,
  CustomWebsiteOrderData,
  MaintenanceOrderData,
  ConsultingOrderData,
} from "@/types/order";

export function buildStandardWebsiteMessage(data: StandardWebsiteOrderData): string {
  const lines = [
    `*Pengajuan: ${siteConfig.name} - Paket Website Standar*`,
    "",
    `*Detail Pemesan:*`,
    `Nama: ${data.nama}`,
    `WhatsApp: ${data.whatsapp}`,
    data.namaBisnis ? `Bisnis/Proyek: ${data.namaBisnis}` : null,
    "",
    `*Detail Kebutuhan:*`,
    `Paket: ${data.paket}`,
    `Tujuan Website: ${data.tujuanWebsite}`,
    `Tema/Jenis Website: ${data.temaWebsite}`,
    `Fitur Diinginkan: ${data.fiturDiinginkan}`,
    data.referensiWebsite ? `Referensi: ${data.referensiWebsite}` : null,
    data.catatan ? `Catatan: ${data.catatan}` : null,
    "",
    `*Catatan:* Harga indikatif Rp100.000-Rp200.000. Harga final dikonfirmasi setelah review kebutuhan.`,
    `Pengajuan ini belum terkonfirmasi sebagai pesanan. Orbyte akan menghubungi untuk diskusi dan konfirmasi harga.`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildCustomWebsiteMessage(data: CustomWebsiteOrderData): string {
  const lines = [
    `*Pengajuan: ${siteConfig.name} - Custom Website*`,
    "",
    `*Detail Pemesan:*`,
    `Nama: ${data.nama}`,
    `WhatsApp: ${data.whatsapp}`,
    `Bisnis/Proyek: ${data.namaBisnis}`,
    "",
    `*Detail Kebutuhan:*`,
    `Tujuan Website: ${data.tujuanWebsite}`,
    `Gambaran Website: ${data.gambaranWebsite}`,
    `Fitur Khusus: ${data.fiturKhusus}`,
    data.referensiWebsite ? `Referensi: ${data.referensiWebsite}` : null,
    data.perkiraanBudget ? `Perkiraan Budget: ${data.perkiraanBudget}` : null,
    data.targetWaktu ? `Target Waktu: ${data.targetWaktu}` : null,
    data.catatan ? `Catatan: ${data.catatan}` : null,
    "",
    `*Alur:* Konsultasi → Penawaran Harga → DP (setelah kesepakatan).`,
    `Pengajuan ini belum terkonfirmasi sebagai pesanan. Orbyte akan menghubungi untuk diskusi kebutuhan dan penawaran harga.`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildMaintenanceMessage(data: MaintenanceOrderData): string {
  const lines = [
    `*Pengajuan: ${siteConfig.name} - Maintenance*`,
    "",
    `*Detail Pemesan:*`,
    `Nama: ${data.nama}`,
    `WhatsApp: ${data.whatsapp}`,
    "",
    `*Detail Website:*`,
    `URL: ${data.urlWebsite}`,
    data.platform ? `Platform: ${data.platform}` : null,
    `Periode: ${data.periode}`,
    `Kondisi/Kendala: ${data.kondisiWebsite}`,
    `Jenis Bantuan: ${data.jenisBantuan.join(", ")}`,
    data.catatan ? `Catatan: ${data.catatan}` : null,
    "",
    `*Alur:* Pilih Periode → Konfirmasi Cakupan & Biaya → Pembayaran.`,
    `Pengajuan ini belum terkonfirmasi sebagai pesanan. Orbyte akan mengecek cakupan pekerjaan dan mengonfirmasi biaya.`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildConsultingMessage(data: ConsultingOrderData): string {
  const lines = [
    `*Pengajuan: ${siteConfig.name} - Web Consulting*`,
    "",
    `*Detail Pemesan:*`,
    `Nama: ${data.nama}`,
    `WhatsApp: ${data.whatsapp}`,
    "",
    `*Detail Konsultasi:*`,
    `Topik: ${data.topikKonsultasi}`,
    `Deskripsi: ${data.deskripsiMasalah}`,
    `Tanggal Diinginkan: ${data.tanggalDiinginkan}`,
    `Jam/Rentang Waktu: ${data.jamDiinginkan}`,
    data.metodeKonsultasi ? `Metode: ${data.metodeKonsultasi}` : null,
    data.catatan ? `Catatan: ${data.catatan}` : null,
    "",
    `*Catatan:* Tanggal/jam adalah permintaan jadwal, bukan booking terkonfirmasi.`,
    `Orbyte akan mengecek ketersediaan dan mengonfirmasi biaya sebelum jadwal pasti.`,
    `Pengajuan ini belum terkonfirmasi sebagai jadwal konsultasi.`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildWhatsAppMessage(data: OrderFormData): string {
  switch (data.jenis) {
    case "website-standar":
      return buildStandardWebsiteMessage(data as StandardWebsiteOrderData);
    case "custom-website":
      return buildCustomWebsiteMessage(data as CustomWebsiteOrderData);
    case "maintenance":
      return buildMaintenanceMessage(data as MaintenanceOrderData);
    case "web-consulting":
      return buildConsultingMessage(data as ConsultingOrderData);
    default:
      return "";
  }
}

export function getWhatsAppHandoffUrl(data: OrderFormData): string | null {
  const phoneNumber = siteConfig.whatsappNumber;
  if (!phoneNumber) return null;

  const message = buildWhatsAppMessage(data);
  return generateWhatsAppUrl(phoneNumber, message);
}

export function getOrderSummary(data: OrderFormData) {
  const summary: Record<string, string> = {
    "Jenis Layanan": siteConfig.services.find((s) => s.id === data.jenis)?.label || data.jenis,
  };

  switch (data.jenis) {
    case "website-standar":
      summary["Paket"] = data.paket;
      summary["Tujuan Website"] = data.tujuanWebsite;
      summary["Tema/Jenis"] = data.temaWebsite;
      if (data.namaBisnis) summary["Bisnis/Proyek"] = data.namaBisnis;
      break;
    case "custom-website":
      summary["Bisnis/Proyek"] = data.namaBisnis;
      summary["Tujuan Website"] = data.tujuanWebsite;
      summary["Gambaran Website"] = data.gambaranWebsite;
      break;
    case "maintenance":
      summary["URL Website"] = data.urlWebsite;
      summary["Periode"] = data.periode;
      summary["Jenis Bantuan"] = data.jenisBantuan.join(", ");
      break;
    case "web-consulting":
      summary["Topik"] = data.topikKonsultasi;
      summary["Tanggal Diinginkan"] = data.tanggalDiinginkan;
      summary["Jam"] = data.jamDiinginkan;
      break;
  }

  summary["Nama"] = data.nama;
  summary["WhatsApp"] = data.whatsapp;

  return summary;
}