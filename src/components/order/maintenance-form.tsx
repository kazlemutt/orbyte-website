"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { maintenanceSchema, type MaintenanceFormData } from "@/lib/validation/maintenance-order";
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
import { maintenancePeriods, websitePlatforms, maintenanceTypes } from "@/config/order-options";

interface MaintenanceFormProps {
  onSubmit: (data: MaintenanceFormData) => void;
  defaultValues?: Partial<MaintenanceFormData>;
}

export function MaintenanceForm({ onSubmit, defaultValues }: MaintenanceFormProps) {
  const form = useForm<MaintenanceFormData>({
    resolver: zodResolver(maintenanceSchema),
    defaultValues: {
      jenis: "maintenance" as const,
      nama: "",
      whatsapp: "",
      urlWebsite: "",
      platform: "",
      periode: "",
      kondisiWebsite: "",
      jenisBantuan: [],
      catatan: "",
      ...defaultValues,
    },
  });

  const onFormSubmit = form.handleSubmit(onSubmit);

  const handleJenisBantuanChange = (value: string, checked: boolean) => {
    const current = form.getValues("jenisBantuan") || [];
    if (checked) {
      form.setValue("jenisBantuan", [...current, value], { shouldValidate: true });
    } else {
      form.setValue("jenisBantuan", current.filter((v) => v !== value), { shouldValidate: true });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={onFormSubmit} className="space-y-6" noValidate>
        <div className="bg-muted/30 rounded-xl p-4">
          <h3 className="font-semibold text-foreground mb-1">Maintenance Website</h3>
          <p className="text-sm text-muted-foreground">
            Cakupan perawatan disesuaikan dengan kondisi website.
            <br />
            <strong className="text-foreground">Alur: Pilih Periode → Konfirmasi Cakupan & Biaya → Pembayaran.</strong>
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
          name="urlWebsite"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL Website yang Akan Dirawat <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://website-anda.com"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Masukkan URL lengkap website (termasuk https://).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="platform"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Platform Website (Opsional)</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih platform atau Biarkan 'Belum tahu'" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {websitePlatforms.map((platform) => (
                    <SelectItem key={platform.value} value={platform.value}>
                      {platform.label}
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
          name="periode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Periode Maintenance <span className="text-primary">*</span></FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih periode" />
                  </SelectTrigger>
                </FormControl>
                <FormDescription>
                  Periode ini sebagai acuan. Biaya final dikonfirmasi setelah review cakupan pekerjaan.
                </FormDescription>
                <FormMessage />
                <SelectContent>
                  {maintenancePeriods.map((period) => (
                    <SelectItem key={period.value} value={period.value}>
                      {period.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="kondisiWebsite"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Kondisi / Kendala Website Saat Ini <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Jelaskan kondisi website saat ini: apakah ada error, lambat, butuh update konten, plugin usang, masalah keamanan, ingin redesign bagian tertentu, dll."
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
          name="jenisBantuan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Jenis Bantuan yang Dibutuhkan <span className="text-primary">*</span></FormLabel>
              <FormControl>
                <div className="grid gap-2 sm:grid-cols-2">
                  {maintenanceTypes.map((type) => (
                    <label
                      key={type.value}
                      className="flex items-center gap-2 rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={(field.value || []).includes(type.value)}
                        onChange={(e) => handleJenisBantuanChange(type.value, e.target.checked)}
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-foreground">{type.label}</span>
                    </label>
                  ))}
                </div>
              </FormControl>
              <FormDescription>
                Pilih minimal satu jenis bantuan. Bisa memilih lebih dari satu.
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
                  placeholder="Keterangan lain: jadwal preferensi, akses hosting/domain, kontak teknis, dll."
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