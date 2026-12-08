"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function OrderTypeSelector() {
  const searchParams = useSearchParams();
  const preselectedType = searchParams.get("jenis");

  return (
    <section className="section" aria-labelledby="order-type-title">
      <div className="container">
        <header className="mb-12 max-w-2xl mx-auto text-center">
          <h2 id="order-type-title" className="section-title">
            Pilih Jenis Layanan
          </h2>
          <p className="section-subtitle">
            Pilih layanan yang sesuai kebutuhan Anda. Formulir akan menyesuaikan secara otomatis.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {siteConfig.services.map((service) => (
            <article
              key={service.id}
              className={`
                card flex flex-col h-full relative overflow-hidden transition-all duration-200
                ${preselectedType === service.id ? "ring-2 ring-primary" : ""}
              `}
            >
              {preselectedType === service.id && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-primary" aria-hidden="true" />
              )}
              <header className="mb-4">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.label}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </header>

              <div className="mb-4 flex-1">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-2xl font-bold text-primary">{service.priceRange}</span>
                </div>
                <p className="text-xs text-muted-foreground">{service.priceNote}</p>
              </div>

              <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                {service.id === "website-standar" && (
                  <>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Harga indikatif Rp100.000-Rp200.000
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Cocok untuk kebutuhan yang relatif standar
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Penyesuaian dibicarakan sesuai ruang lingkup
                    </li>
                  </>
                )}
                {service.id === "custom-website" && (
                  <>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Desain & fitur sepenuhnya custom
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Fleksibilitas maksimum
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Harga melalui penawaran setelah diskusi
                    </li>
                  </>
                )}
                {service.id === "maintenance" && (
                  <>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Periode fleksibel (1-12 bulan)
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Cakupan disesuaikan kondisi website
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Konfirmasi biaya sebelum pembayaran
                    </li>
                  </>
                )}
                {service.id === "web-consulting" && (
                  <>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Fokus pada website & kebutuhan digital web
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Evaluasi, perencanaan, audit, arah pengembangan
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Biaya dikonfirmasi berdasarkan topik & durasi
                    </li>
                  </>
                )}
              </ul>

              <Link
                href={service.ctaHref}
                className={`btn-primary w-full text-center ${
                  preselectedType === service.id ? "bg-primary" : ""
                }`}
              >
                {service.ctaLabel}
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Sudah tahu layanan yang diinginkan? Langsung ke formulir:
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {siteConfig.services.map((service) => (
              <Link
                key={service.id}
                href={service.ctaHref}
                className="btn-outline text-sm"
              >
                {service.shortLabel}
              </Link>
            ))}
          </div>
        </p>
      </div>
    </section>
  );
}