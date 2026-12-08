"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getOrderTypeLabel } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import type { OrderFormData } from "@/types/order";

interface OrderSummaryProps {
  data: OrderFormData;
  onEdit: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  whatsappConfigured: boolean;
}

export function OrderSummary({
  data,
  onEdit,
  onSubmit,
  isSubmitting,
  whatsappConfigured,
}: OrderSummaryProps) {
  const serviceConfig = siteConfig.services.find((s) => s.id === data.jenis);

  const getSummaryItems = () => {
    const items: Array<{ label: string; value: string }> = [
      { label: "Jenis Layanan", value: serviceConfig?.label || getOrderTypeLabel(data.jenis) },
    ];

    switch (data.jenis) {
      case "website-standar":
        items.push(
          { label: "Paket", value: data.paket },
          { label: "Tujuan Website", value: data.tujuanWebsite },
          { label: "Tema/Jenis", value: data.temaWebsite },
        );
        if (data.namaBisnis) items.push({ label: "Bisnis/Proyek", value: data.namaBisnis });
        break;
      case "custom-website":
        items.push(
          { label: "Bisnis/Proyek", value: data.namaBisnis },
          { label: "Tujuan Website", value: data.tujuanWebsite },
          { label: "Gambaran Website", value: data.gambaranWebsite },
        );
        break;
      case "maintenance":
        items.push(
          { label: "URL Website", value: data.urlWebsite },
          { label: "Periode", value: data.periode },
          { label: "Jenis Bantuan", value: data.jenisBantuan.join(", ") },
        );
        break;
      case "web-consulting":
        items.push(
          { label: "Topik", value: data.topikKonsultasi },
          { label: "Tanggal Diinginkan", value: data.tanggalDiinginkan },
          { label: "Jam", value: data.jamDiinginkan },
        );
        break;
    }

    items.push(
      { label: "Nama", value: data.nama },
      { label: "WhatsApp", value: data.whatsapp },
    );

    return items;
  };

  const summaryItems = getSummaryItems();

  const getPriceInfo = () => {
    switch (data.jenis) {
      case "website-standar":
        return {
          estimate: "Rp100.000 - Rp200.000",
          note: "Harga indikatif. Harga final dikonfirmasi setelah review kebutuhan.",
        };
      case "custom-website":
        return {
          estimate: undefined,
          note: "Harga melalui penawaran setelah diskusi kebutuhan dan ruang lingkup pekerjaan.",
        };
      case "maintenance":
        return {
          estimate: undefined,
          note: "Biaya dikonfirmasi setelah review cakupan pekerjaan dan kondisi website.",
        };
      case "web-consulting":
        return {
          estimate: undefined,
          note: "Biaya dikonfirmasi berdasarkan topik dan durasi konsultasi.",
        };
    }
  };

  const priceInfo = getPriceInfo();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Ringkasan Pengajuan</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Periksa detail berikut sebelum mengirim ke WhatsApp Orbyte.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={onEdit} size="sm">
          Edit
        </Button>
      </div>

      <Separator />

      <dl className="grid gap-4 sm:grid-cols-2">
        {summaryItems.map((item, index) => (
          <div key={index} className="flex flex-col gap-1">
            <dt className="text-sm text-muted-foreground">{item.label}</dt>
            <dd className="text-sm font-medium text-foreground break-words">{item.value}</dd>
          </div>
        ))}
      </dl>

      {priceInfo.estimate && (
        <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">{priceInfo.estimate}</span>
            <span className="text-xs text-muted-foreground">(indikatif)</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{priceInfo.note}</p>
        </div>
      )}

      {!priceInfo.estimate && (
        <div className="rounded-lg bg-muted/50 border border-border p-4">
          <p className="text-sm text-muted-foreground">{priceInfo.note}</p>
        </div>
      )}

      <Separator />

      <div className="rounded-lg bg-muted/30 p-4">
        <h3 className="font-medium text-foreground mb-2">Catatan Penting</h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Pengajuan ini <strong className="text-foreground">belum terkonfirmasi sebagai pesanan/jadwal</strong>.</li>
          <li>• Orbyte akan meninjau detail dan menghubungi melalui WhatsApp untuk diskusi dan konfirmasi.</li>
          <li>• Harga/jadwal final hanya berlaku setelah kesepakatan bersama.</li>
          <li>• Data hanya digunakan untuk keperluan komunikasi pengajuan ini.</li>
        </ul>
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1"
          size="lg"
        >
          {isSubmitting ? "Mempersiapkan..." : whatsappConfigured ? "Kirim ke WhatsApp" : "Salin & Buka WhatsApp"}
        </Button>
        <Button type="button" variant="outline" onClick={onEdit} className="flex-1" size="lg">
          Kembali Edit
        </Button>
      </div>
    </div>
  );
}