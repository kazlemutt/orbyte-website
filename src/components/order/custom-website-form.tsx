"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customWebsiteSchema, type CustomWebsiteFormData } from "@/lib/validation/custom-order";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface CustomWebsiteFormProps {
  onSubmit: (data: CustomWebsiteFormData) => void;
  defaultValues?: Partial<CustomWebsiteFormData>;
}

export function CustomWebsiteForm({ onSubmit, defaultValues }: CustomWebsiteFormProps) {
  const form = useForm<CustomWebsiteFormData>({
    resolver: zodResolver(customWebsiteSchema),
    defaultValues: {
      jenis: "custom-website" as const,
      nama: "",
      whatsapp: "",
      namaBisnis: "",
      tujuanWebsite: "",
      gambaranWebsite: "",
      fiturKhusus: "",
      referensiWebsite: "",
      perkiraanBudget: "",
      targetWaktu: "",
      catatan: "",
      ...defaultValues,
    },
  });

  const onFormSubmit = form.handleSubmit(onSubmit);

  return (
    <Form {...form}>
      <form onSubmit={onFormSubmit} className="space-y-6" noValidate>
        <div className="bg-muted/30 rounded-xl p-4">
          <h3 className="font-semibold text-foreground mb-1">Custom Website</h3>
          <p className="text-sm text-muted-foreground">
            Desain dan fitur sepenuhnya disesuaikan kebutuhan. Harga melalui penawaran setelah diskusi kebutuhan.
            <br />
            <strong className="text-foreground">Alur: Konsultasi → Penawaran Harga → DP (setelah kesepakatan).</strong>
          </p>
        </div>

        <FormField
          control={form.control}
          name="nama"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Lengkap <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input placeholder="Nama lengkap Anda" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="whatsapp"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nomor WhatsApp <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input
                  type="tel"
                  placeholder="Contoh: 081234567890 atau 6281234567890"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Gunakan format Indonesia (08xx atau 628xx).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="namaBisnis"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Bisnis / Proyek <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input placeholder="Nama bisnis, brand, atau proyek" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tujuanWebsite"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tujuan Website <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Jelaskan tujuan utama website secara detail"
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gambaranWebsite"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gambaran Website yang Diinginkan <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Deskripsikan struktur halaman, alur pengguna, desain visual, warna brand, referensi kompetitor, dan kebutuhan khusus lainnya se detail mungkin."
                  rows={5}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fiturKhusus"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fitur Khusus yang Dibutuhkan <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Sebutkan fitur custom yang spesifik (contoh: dashboard admin custom, integrasi API tertentu, sistem booking, membership, multi-vendor, kalkulator harga dinamis, dll.)"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="referensiWebsite"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Referensi Website / Desain (Opsional)</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://contoh-referensi.com"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                URL website referensi desain, struktur, atau fitur yang Anda sukai.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="perkiraanBudget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Perkiraan Budget (Opsional)</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: Rp5.000.000 - Rp10.000.000" {...field} />
              </FormControl>
              <FormDescription>
                Bantu kami menyiapkan solusi yang tepat. Tidak wajib diisi.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="targetWaktu"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Target Waktu (Opsional)</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: 2-3 bulan, sebelum Lebaran 2025, dll." {...field} />
              </FormControl>
              <FormDescription>
                Estimasi kapan website ingin selesai. Bukan janji deadline.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="catatan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan Tambahan (Opsional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Keterangan lain, constraint teknis, preferensi teknologi, dll."
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" size="lg">
          Lanjut ke Ringkasan
        </Button>
      </form>
    </Form>
  );
}