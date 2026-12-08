"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { consultingSchema, type ConsultingFormData } from "@/lib/validation/consulting-order";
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
import { consultingMethods } from "@/config/order-options";

interface ConsultingFormProps {
  onSubmit: (data: ConsultingFormData) => void;
  defaultValues?: Partial<ConsultingFormData>;
}

export function ConsultingForm({ onSubmit, defaultValues }: ConsultingFormProps) {
  const form = useForm<ConsultingFormData>({
    resolver: zodResolver(consultingSchema),
    defaultValues: {
      jenis: "web-consulting" as const,
      nama: "",
      whatsapp: "",
      topikKonsultasi: "",
      deskripsiMasalah: "",
      tanggalDiinginkan: "",
      jamDiinginkan: "",
      metodeKonsultasi: "",
      catatan: "",
      ...defaultValues,
    },
  });

  const onFormSubmit = form.handleSubmit(onSubmit);

  return (
    <Form {...form}>
      <form onSubmit={onFormSubmit} className="space-y-6" noValidate>
        <div className="bg-muted/30 rounded-xl p-4">
          <h3 className="font-semibold text-foreground mb-1">Web Consulting</h3>
          <p className="text-sm text-muted-foreground">
            Fokus pada konsultasi website, evaluasi kebutuhan, struktur, fitur, dan arah pengembangan web.
            <br />
            <strong className="text-foreground">Alur: Ajukan Jadwal → Konfirmasi Biaya → Jadwal Pasti.</strong>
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
          name="topikKonsultasi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Topik Konsultasi <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input
                  placeholder="Contoh: Evaluasi website existing, Perencanaan website baru, Audit performa & SEO, Pemilihan teknologi, dll."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="deskripsiMasalah"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pertanyaan / Masalah yang Ingin Dibahas <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Jelaskan detail pertanyaan, tantangan, atau topik yang ingin dibahas selama konsultasi. Semakin detail, semakin efektif sesi konsultasinya."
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
          name="tanggalDiinginkan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tanggal yang Diinginkan <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Tanggal ini adalah permintaan jadwal, bukan booking terkonfirmasi. Orbyte akan mengecek ketersediaan.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="jamDiinginkan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Jam / Rentang Waktu <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input
                  placeholder="Contoh: 10:00-11:00, 14:00-15:30, atau 'Pagi hari', 'Sore hari'"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Rentang waktu yang Anda inginkan (WIB). Orbyte akan konfirmasi ketersediaan.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="metodeKonsultasi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Metode Konsultasi (Opsional)</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih metode (opsional)" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {consultingMethods.map((method) => (
                    <SelectItem key={method.value} value={method.value}>
                      {method.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
                  placeholder="Keterangan lain: zona waktu jika di luar WIB, kebutuhan khusus akses, dll."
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