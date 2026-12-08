import { z } from "zod";

export const maintenanceSchema = z.object({
  jenis: z.literal("maintenance"),
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  whatsapp: z
    .string()
    .min(10, "Nomor WhatsApp tidak valid")
    .regex(/^[0-9+\-\s()]+$/, "Format nomor tidak valid"),
  urlWebsite: z
    .string()
    .min(1, "URL website wajib diisi")
    .url("Format URL website tidak valid (contoh: https://example.com)"),
  platform: z.string().optional(),
  periode: z.string().min(1, "Pilih periode maintenance"),
  kondisiWebsite: z.string().min(10, "Jelaskan kondisi/kendala website minimal 10 karakter"),
  jenisBantuan: z.array(z.string()).min(1, "Pilih minimal satu jenis bantuan"),
  catatan: z.string().optional(),
});

export type MaintenanceFormSchema = z.infer<typeof maintenanceSchema>;
export type MaintenanceFormData = MaintenanceFormSchema;