"use client";

import Image from "next/image";

const mockups = [
  {
    title: "E-Commerce Modern",
    category: "Demo konsep",
    description: "Antarmuka toko online dengan keranjang belanja, checkout, dan dashboard admin.",
    features: ["Produk & Kategori", "Keranjang & Checkout", "Dashboard Admin", "Pembayaran Integration"],
    accent: "primary",
  },
  {
    title: "Portfolio Personal Brand",
    category: "Eksplorasi desain",
    description: "Website portfolio clean untuk kreator dengan showcase proyek dan blog.",
    features: ["Hero Interaktif", "Grid Proyek", "Blog/Artikel", "Form Kontak"],
    accent: "secondary",
  },
];

const accentMap = {
  primary: { text: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  secondary: { text: "text-secondary", bg: "bg-secondary/10", border: "border-secondary/20" },
};

export function ShowcaseSection() {
  return (
    <section className="section" aria-labelledby="showcase-title">
      <div className="container">
        <header className="mb-16 max-w-3xl mx-auto text-center">
          <h2 id="showcase-title" className="section-title">
            Contoh Konsep Website
          </h2>
          <p className="section-subtitle">
            Eksplorasi desain untuk memberikan gambaran kualitas dan gaya kerja Orbyte. Bukan proyek klien nyata.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          {mockups.map((mockup, index) => {
            const colors = accentMap[mockup.accent as keyof typeof accentMap];
            return (
              <article
                key={index}
                className={`card-elevated overflow-hidden ${colors.border}`}
              >
                <div className="relative aspect-video overflow-hidden mb-6 rounded-lg bg-muted">
                  <Image
                    src="/brand/orbyte-mark.png"
                    alt={`${mockup.title} preview`}
                    width={600}
                    height={338}
                    className="w-full h-full object-cover opacity-10"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colors.bg} ${colors.text} mb-4`}>
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                      </div>
                      <p className="text-muted-foreground font-medium">Preview UI</p>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`badge ${colors.text === "text-primary" ? "badge-primary" : "badge-secondary"}`}>
                      {mockup.category}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {mockup.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {mockup.description}
                  </p>
                  <ul className="flex flex-wrap gap-2 pt-2 border-t border-border">
                    {mockup.features.map((feature, i) => (
                      <li
                        key={i}
                        className={`text-xs px-3 py-1.5 rounded-full border ${colors.border} ${colors.bg} ${colors.text}`}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Ingin melihat proyek klien nyata?{" "}
            <a href="/pesan?jenis=web-consulting" className="text-primary hover:underline font-medium">
              Ajukan konsultasi
            </a>
            {" untuk diskusi portofolio lengkap."}
          </p>
        </div>
      </div>
    </section>
  );
}