"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";
import { getWhatsAppHandoffUrl, buildWhatsAppMessage } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { copyToClipboard } from "@/lib/utils";
import type { OrderFormData } from "@/types/order";

interface WhatsAppHandoffProps {
  data: OrderFormData;
  onClose: () => void;
}

export function WhatsAppHandoff({ data, onClose }: WhatsAppHandoffProps) {
  const [copied, setCopied] = useState(false);

  const handleSend = useCallback(async () => {
    const phoneNumber = siteConfig.whatsappNumber;
    const message = buildWhatsAppMessage(data);

    if (!phoneNumber) {
      try {
        await copyToClipboard(message);
        setCopied(true);
        toast.success("Ringkasan disalin ke clipboard", {
          description: "Buka WhatsApp manual dan tempel pesan ini.",
        });
        setTimeout(() => setCopied(false), 3000);
      } catch {
        toast.error("Gagal menyalin", {
          description: "Silakan salin manual teks di bawah ini.",
        });
      }
      return;
    }

    const url = getWhatsAppHandoffUrl(data);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      toast.success("WhatsApp dibuka", {
        description: "Periksa pesan lalu kirim manual dari WhatsApp.",
      });
      onClose();
    }
  }, [data, onClose]);

  const handleCopyMessage = useCallback(async () => {
    const message = buildWhatsAppMessage(data);
    try {
      await copyToClipboard(message);
      setCopied(true);
      toast.success("Disalin ke clipboard");
      setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.error("Gagal menyalin");
    }
  }, [data]);

  const message = buildWhatsAppMessage(data);
  const isWhatsAppConfigured = Boolean(siteConfig.whatsappNumber);

  return (
    <div className="space-y-6">
      <Toaster position="bottom-right" />

      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
          <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.48-1.653-1.653-.173-.172-.447-.298-.644-.298-.498 0-.947.499-.947.499-.1.355.25.652.448.797.298.297.784.995.906 1.164.12.167.22.298.099.47-.15.2-.327.225-.644.075-.372-.198-.986-.634-1.463-1.134-.37-.366-.668-.595-.94-.797-.273-.2-.547-.372-.547-.873 0-.42.3-.767.448-.986.149-.223.149-.47-.049-.67-.172-.197-.608-.448-1.113-.868-.497-.42-1.22-.84-1.58-1.114-.357-.273-.693-.273-.994-.025-.3.25-.598.548-.848.872-1.16 1.195-2.733 3.527-3.286 4.13-.434.47-.784.797-1.013 1.07-.23.273-.348.447-.348.74 0 .298.099.635.273.848.148.198.149.298-.049.472-.198.198-.448.497-.547.72-.099.223-.148.497-.148.994 0 .498.398.848.848.97.324.074.63.074.916-.05.272-.1.94-.372 2.273-1.134 2.273-.917 0 3.207.57 3.207 1.293 0 .5-.149 1.02-.42 1.472-.273.45-.82 1.197-1.164 1.846-.346.65-.67 1.378-.848 1.798-.173.42-.074.742.198.994.272.25.624.372.994.324.373-.05 1.463-.298 2.298-1.164.916-.867 1.24-2.014 1.24-3.42 0-1.164-.324-2.348-.897-3.213-.6-.916-1.22-1.834-1.62-2.655z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Siap Mengirim ke WhatsApp
        </h2>
        <p className="text-muted-foreground">
          {isWhatsAppConfigured
            ? "Klik tombol di bawah untuk membuka WhatsApp dengan pesan yang sudah disiapkan. Anda tetap perlu menekan tombol Kirim di WhatsApp."
            : "Nomor WhatsApp Orbyte belum dikonfigurasi. Pesan sudah disiapkan untuk disalin."}
        </p>
      </div>

      <div className="rounded-lg border border-border bg-background p-4 max-h-64 overflow-y-auto">
        <pre className="text-sm text-foreground whitespace-pre-wrap font-sans leading-relaxed">{message}</pre>
      </div>

      {!isWhatsAppConfigured && (
        <div className="rounded-lg bg-amber/10 border border-amber/30 p-4">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            <strong>Catatan:</strong> Nomor WhatsApp Orbyte belum diatur di environment variable
            <code className="px-1.5 py-0.5 rounded bg-amber/20 dark:bg-amber/30 text-amber-900 dark:text-amber-900">
              NEXT_PUBLIC_ORBYTE_WHATSAPP_NUMBER
            </code>
            . Gunakan tombol &ldquo;Salin Pesan&rdquo; di bawah.
          </p>
        </div>
      )}

      <div className="flex gap-3">
        <Button
          onClick={handleSend}
          className="flex-1"
          size="lg"
        >
          {isWhatsAppConfigured ? "Buka WhatsApp & Kirim" : "Salin Pesan & Buka WhatsApp Manual"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCopyMessage}
          className="flex-1"
          size="lg"
        >
          {copied ? "✓ Disalin" : "Salin Pesan Saja"}
        </Button>
      </div>

      <Button type="button" variant="ghost" onClick={onClose} className="w-full">
        Selesai / Tutup
      </Button>
    </div>
  );
}