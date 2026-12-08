"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OrderTypeSelector } from "@/components/order/order-type-selector";
import { StandardWebsiteForm } from "@/components/order/standard-website-form";
import { CustomWebsiteForm } from "@/components/order/custom-website-form";
import { MaintenanceForm } from "@/components/order/maintenance-form";
import { ConsultingForm } from "@/components/order/consulting-form";
import { OrderSummary } from "@/components/order/order-summary";
import { WhatsAppHandoff } from "@/components/order/whatsapp-handoff";
import { siteConfig } from "@/config/site";
import type { OrderType, OrderFormData } from "@/types/order";

const ORDER_TYPES: OrderType[] = ["website-standar", "custom-website", "maintenance", "web-consulting"];

function PesanPageContent() {
  const searchParams = useSearchParams();
  const preselectedType = searchParams.get("jenis") as OrderType | null;

  const [step, setStep] = useState<"select" | "form" | "summary" | "handoff">(
    preselectedType && ORDER_TYPES.includes(preselectedType) ? "form" : "select"
  );
  const [selectedType, setSelectedType] = useState<OrderType | null>(
    preselectedType && ORDER_TYPES.includes(preselectedType) ? preselectedType : null
  );
  const [formData, setFormData] = useState<Partial<OrderFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const whatsappConfigured = Boolean(siteConfig.whatsappNumber);

  const handleFormSubmit = (data: OrderFormData) => {
    setFormData(data);
    setStep("summary");
  };

  const handleSummarySubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep("handoff");
    }, 500);
  };

  const handleBackToForm = () => {
    setStep("form");
  };

  const handleBackToSelect = () => {
    setStep("select");
    setSelectedType(null);
    setFormData({});
  };

  const handleHandoffClose = () => {
    setStep("select");
    setSelectedType(null);
    setFormData({});
  };

  const renderForm = () => {
    if (!selectedType) return null;

    switch (selectedType) {
      case "website-standar":
        return (
          <StandardWebsiteForm
            onSubmit={handleFormSubmit}
            defaultValues={formData as Partial<import("@/lib/validation/standard-order").StandardWebsiteFormData>}
          />
        );
      case "custom-website":
        return (
          <CustomWebsiteForm
            onSubmit={handleFormSubmit}
            defaultValues={formData as Partial<import("@/lib/validation/custom-order").CustomWebsiteFormData>}
          />
        );
      case "maintenance":
        return (
          <MaintenanceForm
            onSubmit={handleFormSubmit}
            defaultValues={formData as Partial<import("@/lib/validation/maintenance-order").MaintenanceFormData>}
          />
        );
      case "web-consulting":
        return (
          <ConsultingForm
            onSubmit={handleFormSubmit}
            defaultValues={formData as Partial<import("@/lib/validation/consulting-order").ConsultingFormData>}
          />
        );
      default:
        return null;
    }
  };

  const renderSummary = () => {
    if (!selectedType) return null;
    return (
      <OrderSummary
        data={formData as OrderFormData}
        onEdit={handleBackToForm}
        onSubmit={handleSummarySubmit}
        isSubmitting={isSubmitting}
        whatsappConfigured={whatsappConfigured}
      />
    );
  };

  const renderHandoff = () => {
    if (!selectedType) return null;
    return (
      <WhatsAppHandoff
        data={formData as OrderFormData}
        onClose={handleHandoffClose}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">
        {step === "select" && <OrderTypeSelector />}

        {step === "form" && selectedType && (
          <section className="section" aria-labelledby="form-title">
            <div className="container">
              <div className="max-w-2xl mx-auto">
                <header className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <button
                      onClick={handleBackToSelect}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      style={{ boxShadow: "none" }}
                      onFocus={(e) => {
                        e.currentTarget.style.boxShadow = "0 0 0 2px var(--background), 0 0 0 4px var(--primary)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.boxShadow = "none";
                      }}
                      aria-label="Kembali ke pilihan layanan"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <span className="text-sm text-muted-foreground">
                      {siteConfig.services.find((s) => s.id === selectedType)?.label}
                    </span>
                  </div>
                  <h1 id="form-title" className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {selectedType === "website-standar" && "Pilih Paket & Ajukan Pesanan"}
                    {selectedType === "custom-website" && "Konsultasi & Ajukan Proyek Custom"}
                    {selectedType === "maintenance" && "Pilih Periode & Ajukan Maintenance"}
                    {selectedType === "web-consulting" && "Ajukan Jadwal Konsultasi"}
                  </h1>
                  <p className="text-muted-foreground">
                    Isi formulir di bawah. Anda dapat kembali mengedit sebelum mengirim.
                  </p>
                </header>

                <div className="card">
                  {renderForm()}
                </div>
              </div>
            </div>
          </section>
        )}

        {step === "summary" && (
          <section className="section" aria-labelledby="summary-title">
            <div className="container">
              <div className="max-w-2xl mx-auto">
                <header className="mb-8">
                  <h1 id="summary-title" className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    Tinjau Ringkasan
                  </h1>
                  <p className="text-muted-foreground">
                    Periksa detail pengajuan sebelum mengirim ke WhatsApp Orbyte.
                  </p>
                </header>

                <div className="card">
                  {renderSummary()}
                </div>
              </div>
            </div>
          </section>
        )}

        {step === "handoff" && (
          <section className="section" aria-labelledby="handoff-title">
            <div className="container">
              <div className="max-w-2xl mx-auto">
                <header className="mb-8 text-center">
                  <h1 id="handoff-title" className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    Kirim ke WhatsApp
                  </h1>
                </header>

                <div className="card">
                  {renderHandoff()}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function PesanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Memuat...</div>}>
      <PesanPageContent />
    </Suspense>
  );
}