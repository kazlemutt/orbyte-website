import { z } from "zod";

export const standardWebsiteSchema = z.object({
  jenis: z.literal("website-standar"),
  paket: z.string().min(1, "Pilih paket standar"),
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  whatsapp: z
    .string()
    .min(10, "Nomor WhatsApp tidak valid")
    .regex(/^[0-9+\-\s()]+$/, "Format nomor tidak valid"),
  namaBisnis: z.string().optional(),
  tujuanWebsite: z.string().min(10, "Jelaskan tujuan website minimal 10 karakter"),
  temaWebsite: z.string().min(5, "Gambarkan tema/jenis website minimal 5 karakter"),
  fiturDiinginkan: z.string().min(10, "Sebutkan fitur yang diinginkan minimal 10 karakter"),
  referensiWebsite: z
    .string()
    .url("Format URL tidak valid")
    .optional()
    .or(z.literal("")),
  catatan: z.string().optional(),
});

export type StandardWebsiteFormSchema = z.infer<typeof standardWebsiteSchema>;
export type StandardWebsiteFormData = StandardWebsiteFormSchema;