"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

const serviceConfigs: Record<string, { color: ServiceColor; lightBg: string; icon: React.ReactNode; features: string[] }> = {
  "website-standar": {
    color: "primary",
    lightBg: "primary-light",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    features: [
      "Harga indikatif Rp100.000–Rp200.000",
      "Cocok untuk kebutuhan standar",
      "Penyesuaian dibicarakan sesuai ruang lingkup",
    ],
  },
  "custom-website": {
    color: "secondary",
    lightBg: "secondary-light",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 16l4-16M6 12l-4 8m4-8l4 8" />
      </svg>
    ),
    features: [
      "Desain & fitur sepenuhnya custom",
      "Fleksibilitas maksimum",
      "Harga melalui penawaran setelah diskusi",
    ],
  },
  "maintenance": {
    color: "accent",
    lightBg: "accent-light",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    features: [
      "Periode fleksibel (1–12 bulan)",
      "Cakupan disesuaikan kondisi website",
      "Konfirmasi biaya sebelum pembayaran",
    ],
  },
  "web-consulting": {
    color: "primary",
    lightBg: "primary-light",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    features: [
      "Fokus pada website & kebutuhan digital web",
      "Evaluasi, perencanaan, audit, arah pengembangan",
      "Biaya dikonfirmasi berdasarkan topik & durasi",
    ],
  },
};

type ServiceColor = "primary" | "secondary" | "accent";

function getColorClasses(color: ServiceColor) {
  const colorMap: Record<ServiceColor, { text: string; bg: string; hover: string; border: string; badge: string }> = {
    primary: { text: "text-primary", bg: "bg-primary/10", hover: "hover:bg-primary/20", border: "border-primary/20", badge: "badge-primary" },
    secondary: { text: "text-secondary", bg: "bg-secondary/10", hover: "hover:bg-secondary/20", border: "border-secondary/20", badge: "badge-secondary" },
    accent: { text: "text-[#0369a1]", bg: "bg-accent/10", hover: "hover:bg-accent/20", border: "border-accent/20", badge: "badge-accent" },
  };
  return colorMap[color] || colorMap.primary;
}

export function ServicesSection() {
  return (
    <section id="layanan" className="section" aria-labelledby="services-title">
      <div className="container">
        <header className="mb-16 max-w-3xl mx-auto text-center">
          <h2 id="services-title" className="section-title">
            Layanan Orbyte
          </h2>
          <p className="section-subtitle">
            Empat jenis layanan untuk kebutuhan website yang berbeda. Pilih yang sesuai dengan kondisi Anda.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.services.map((service) => {
            const config = serviceConfigs[service.id as keyof typeof serviceConfigs];
            const colors = getColorClasses(config.color);
            return (
              <article
                key={service.id}
                className={`card-elevated group relative overflow-hidden ${colors.border}`}
              >
                <header className="mb-6 relative z-10">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${colors.bg} ${colors.text} mb-4`}>
                    {config.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {service.label}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </header>

                <div className="mb-6 relative z-10">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-primary">{service.priceRange}</span>
                    <span className={`badge ${colors.badge} ml-2`}>{service.id === "website-standar" ? "Indikatif" : "Kutipan"}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{service.priceNote}</p>
                </div>

                <ul className="space-y-3 mb-6 relative z-10">
                  {config.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 ${colors.text}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.ctaHref}
                  className={`btn-primary w-full text-center relative z-10 ${colors.border}`}
                >
                  {service.ctaLabel}
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}