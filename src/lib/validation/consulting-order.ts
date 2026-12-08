import { z } from "zod";

export const consultingSchema = z.object({
  jenis: z.literal("web-consulting"),
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  whatsapp: z
    .string()
    .min(10, "Nomor WhatsApp tidak valid")
    .regex(/^[0-9+\-\s()]+$/, "Format nomor tidak valid"),
  topikKonsultasi: z.string().min(5, "Topik konsultasi minimal 5 karakter"),
  deskripsiMasalah: z.string().min(20, "Jelaskan pertanyaan/masalah minimal 20 karakter"),
  tanggalDiinginkan: z.string().min(1, "Pilih tanggal konsultasi"),
  jamDiinginkan: z.string().min(1, "Pilih jam/rangka waktu"),
  metodeKonsultasi: z.string().optional(),
  catatan: z.string().optional(),
});

export type ConsultingFormData = z.infer<typeof consultingSchema>;