import { z } from "zod";

export const customWebsiteSchema = z.object({
  jenis: z.literal("custom-website"),
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  whatsapp: z
    .string()
    .min(10, "Nomor WhatsApp tidak valid")
    .regex(/^[0-9+\-\s()]+$/, "Format nomor tidak valid"),
  namaBisnis: z.string().min(2, "Nama bisnis/proyek minimal 2 karakter"),
  tujuanWebsite: z.string().min(10, "Jelaskan tujuan website minimal 10 karakter"),
  gambaranWebsite: z.string().min(20, "Gambarkan website yang diinginkan minimal 20 karakter"),
  fiturKhusus: z.string().min(10, "Sebutkan fitur khusus yang dibutuhkan minimal 10 karakter"),
  referensiWebsite: z
    .string()
    .url("Format URL tidak valid")
    .optional()
    .or(z.literal("")),
  perkiraanBudget: z.string().optional(),
  targetWaktu: z.string().optional(),
  catatan: z.string().optional(),
});

export type CustomWebsiteFormSchema = z.infer<typeof customWebsiteSchema>;
export type CustomWebsiteFormData = CustomWebsiteFormSchema;