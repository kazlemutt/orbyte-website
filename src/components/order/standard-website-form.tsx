"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { standardWebsiteSchema, type StandardWebsiteFormData } from "@/lib/validation/standard-order";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { standardPackages } from "@/config/order-options";

interface StandardWebsiteFormProps {
  onSubmit: (data: StandardWebsiteFormData) => void;
  defaultValues?: Partial<StandardWebsiteFormData>;
}

export function StandardWebsiteForm({ onSubmit, defaultValues }: StandardWebsiteFormProps) {
  const form = useForm<StandardWebsiteFormData>({
    resolver: zodResolver(standardWebsiteSchema),
    defaultValues: {
      jenis: "website-standar" as const,
      paket: "",
      nama: "",
      whatsapp: "",
      namaBisnis: "",
      tujuanWebsite: "",
      temaWebsite: "",
      fiturDiinginkan: "",
      referensiWebsite: "",
      catatan: "",
      ...defaultValues,
    },
  });

  const onFormSubmit = form.handleSubmit(onSubmit);

  return (
    <Form {...form}>
      <form onSubmit={onFormSubmit} className="space-y-6" noValidate>
        <div className="bg-muted/30 rounded-xl p-4">
          <h3 className="font-semibold text-foreground mb-1">Paket Website Standar</h3>
          <p className="text-sm text-muted-foreground">
            Harga indikatif: <strong className="text-foreground">Rp100.000 - Rp200.000</strong>. Harga final dikonfirmasi setelah review kebutuhan.
          </p>
        </div>

        <FormField
          control={form.control}
          name="paket"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pilih Paket <span className="text-primary">*</span></FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih paket standar" />
                  </SelectTrigger>
                </FormControl>
                <FormDescription>
                  Pilih paket yang paling sesuai. Detail fitur dapat dibicarakan saat diskusi.
                </FormDescription>
                <FormMessage />
                <SelectContent>
                  {standardPackages.map((pkg) => (
                    <SelectItem key={pkg.id} value={pkg.id}>
                      {pkg.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        />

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
              <FormLabel>Nomor WhatsApp Aktif <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input
                  type="tel"
                  placeholder="Contoh: 081234567890 atau 6281234567890"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Gunakan format Indonesia (08xx atau 628xx). Nomor ini digunakan untuk komunikasi dan pengiriman ringkasan.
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
              <FormLabel>Nama Bisnis / Proyek</FormLabel>
              <FormControl>
                <Input placeholder="Nama bisnis, brand, atau proyek (opsional jika belum ada)" {...field} />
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
                  placeholder="Jelaskan tujuan utama website (contoh: menampilkan produk, generate lead, informasi company profile, dll.)"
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
          name="temaWebsite"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Jenis / Tema Website <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Gambarkan tema, industri, atau jenis website yang diinginkan (contoh: toko online fashion, company profile konstruksi, portfolio desainer, blog kuliner, dll.)"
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
          name="fiturDiinginkan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fitur yang Diinginkan <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Sebutkan fitur utama (contoh: katalog produk, keranjang belanja, formulir kontak, blog/artikel, multi-bahasa, integrasi pembayaran, dll.)"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Fitur tambahan dan penyesuaian dapat dibicarakan sesuai ruang lingkup pekerjaan.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="referensiWebsite"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Referensi Website (Opsional)</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://contoh-website.com"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                URL website referensi desain/fitur yang Anda sukai (jika ada).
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
                  placeholder="Keterangan lain yang ingin disampaikan..."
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