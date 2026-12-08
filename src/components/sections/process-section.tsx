"use client";

import { siteConfig } from "@/config/site";

export function ProcessSection() {
  return (
    <section id="proses" className="section" aria-labelledby="process-title">
      <div className="container">
        <header className="mb-16 max-w-3xl mx-auto text-center">
          <h2 id="process-title" className="section-title">
            Proses Kerja
          </h2>
          <p className="section-subtitle">
            Alur yang jelas dan transparan dari pengajuan hingga penyelesaian.
          </p>
        </header>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />

          <div className="space-y-10">
            {siteConfig.processSteps.map((step, index) => (
              <article
                key={step.step}
                className="relative flex gap-6"
              >
                <div className="relative z-10 flex-shrink-0">
                  <div className="relative w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">
                    <span className="relative z-10">{step.step}</span>
                  </div>
                  {index < siteConfig.processSteps.length - 1 && (
                    <div className="absolute left-6.5 top-14 bottom-0 w-0.5 bg-border" aria-hidden="true" />
                  )}
                </div>
                <div className="flex-1 pt-2">
                  <div className="card-elevated p-6 relative">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary" aria-hidden="true" />
                    <h3 className="text-lg font-semibold text-foreground mb-2 relative z-10">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed relative z-10">
                      {step.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="card-elevated p-6 md:p-8 text-center border-primary/20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Catatan Penting
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              <strong className="text-foreground">Pengajuan formulir tidak berarti pesanan otomatis disetujui.</strong> Orbyte akan meninjau detail, mengonfirmasi ruang lingkup dan biaya, baru kemudian mencapai kesepakatan bersama.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}