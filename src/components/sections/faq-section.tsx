"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/config/site";

export function FAQSection() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container">
        <header className="mb-16 max-w-3xl mx-auto text-center">
          <h2 id="faq-title" className="section-title">
            Pertanyaan Umum
          </h2>
          <p className="section-subtitle">
            Jawaban untuk pertanyaan yang sering diajukan calon pelanggan.
          </p>
        </header>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {siteConfig.faq.map((item, index) => (
              <AccordionItem key={index} value={`faq-${index}`} className="border-border overflow-hidden">
                <AccordionTrigger className="focus-ring py-4 text-left font-medium text-foreground hover:bg-muted/50 transition-colors">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4 pt-0">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-10 card-elevated p-6 md:p-8 text-center border-primary/20">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Masih punya pertanyaan?
            </h3>
            <p className="text-muted-foreground mb-4">
              Tidak menemukan jawaban yang Anda cari? Ajukan konsultasi untuk diskusi lebih lanjut.
            </p>
            <a href="/pesan?jenis=web-consulting" className="btn-primary inline-flex">
              Ajukan Konsultasi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}