"use client";

import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative pt-28 lg:pt-36 pb-20 lg:pb-28" aria-labelledby="hero-title">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 lg:col-start-1 text-center lg:text-left">
            <h1
              id="hero-title"
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.05]"
            >
              Website yang tepat, dibangun dengan arah yang jelas.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Orbyte membantu membangun website yang rapi, fungsional, dan sesuai kebutuhan — dari perencanaan hingga perawatan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href="/pesan" className="btn-primary w-full sm:w-auto">
                Mulai Proyek
              </Link>
              <Link href="#layanan" className="btn-secondary w-full sm:w-auto">
                Jelajahi Layanan
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 relative">
            <div className="relative rounded-2xl border border-border overflow-hidden bg-surface">
              <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" aria-hidden="true" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" aria-hidden="true" />
                  <div className="w-3 h-3 rounded-full bg-green-400" aria-hidden="true" />
                </div>
                <div className="ml-4 flex-1 px-3 py-1 rounded-md bg-background text-xs text-muted-foreground font-mono text-center">
                  orbyte.dev
                </div>
              </div>
              <div className="p-6 md:p-8 min-h-[380px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <svg className="w-24 h-24 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  <p className="text-sm font-medium">Kosong — siap untuk proyek Anda</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}