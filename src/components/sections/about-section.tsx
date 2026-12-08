"use client";

import { siteConfig } from "@/config/site";

const approachItems = [
  {
    title: "Memahami Kebutuhan",
    description: "Memulai dengan diskusi mendalam untuk memahami tujuan bisnis, audiens, dan tantangan spesifik Anda — bukan hanya daftar fitur.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: "Menyusun Solusi",
    description: "Menerjemahkan kebutuhan ke arsitektur teknis yang realistis: stack yang tepat, struktur data yang bersih, dan rencana teknis yang dapat dieksekusi.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Membangun Website",
    description: "Development dengan standar tinggi: kode modular, performa optimal, aksesibilitas, dan dokumentasi yang memudahkan maintenance jangka panjang.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 16l4-16M6 12l-4 8m4-8l4 8" />
      </svg>
    ),
  },
  {
    title: "Bantuan Berkelanjutan",
    description: "Relasi tidak berakhir di luncur. Maintenance, konsultasi, dan pengembangan fitur baru — kami hadap sebagai mitra teknis jangka panjang.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export function AboutSection() {
  return (
    <section id="tentang" className="section" aria-labelledby="about-title">
      <div className="container">
        <header className="mb-16 max-w-3xl mx-auto text-center">
          <h2 id="about-title" className="section-title">
            Tentang Orbyte
          </h2>
          <p className="section-subtitle">
            {siteConfig.about.description}
          </p>
        </header>

        <div className="max-w-4xl mx-auto space-y-8">
          {approachItems.map((item, index) => (
            <article
              key={index}
              className="card-elevated relative overflow-hidden group"
            >
              <div className="flex gap-6 md:gap-8 p-6 md:p-8">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary md:w-14 md:h-14 flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors`}>
                  {item.icon}
                </div>
                <div className="flex-1 pt-1 md:pt-0">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <div className="card-elevated p-8 md:p-12 text-center border-primary/20 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Siap memulai proyek Anda?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
                Ceritakan kebutuhan website Anda. Kami akan balas dengan arahan jelas dan estimasi yang realistis.
              </p>
              <a href="/pesan" className="btn-primary inline-flex">
                Mulai Diskusi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}