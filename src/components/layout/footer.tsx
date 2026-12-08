import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30" role="contentinfo">
      <div className="container py-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label={`${siteConfig.name} - Beranda`}>
              <Image
                src="/brand/orbyte-logo.png"
                alt={`Logo ${siteConfig.name}`}
                width={1872}
                height={536}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {siteConfig.footer.description}
            </p>
            <p className="text-sm text-muted-foreground">
              {siteConfig.footer.copyright}
            </p>
          </div>

          <nav aria-label="Navigasi utama">
            <h3 className="font-semibold text-foreground mb-4">Navigasi</h3>
            <ul className="space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Layanan Orbyte">
            <h3 className="font-semibold text-foreground mb-4">Layanan</h3>
            <ul className="space-y-3">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.ctaHref}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Kontak</h3>
            <address className="not-italic space-y-3 text-sm text-muted-foreground">
              {siteConfig.whatsappNumber && (
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.48-1.653-1.653-.173-.172-.447-.298-.644-.298-.498 0-.947.499-.947.499-.1.355.25.652.448.797.298.297.784.995.906 1.164.12.167.22.298.099.47-.15.2-.327.225-.644.075-.372-.198-.986-.634-1.463-1.134-.37-.366-.668-.595-.94-.797-.273-.2-.547-.372-.547-.873 0-.42.3-.767.448-.986.149-.223.149-.47-.049-.67-.172-.197-.608-.448-1.113-.868-.497-.42-1.22-.84-1.58-1.114-.357-.273-.693-.273-.994-.025-.3.25-.598.548-.848.872-1.16 1.195-2.733 3.527-3.286 4.13-.434.47-.784.797-1.013 1.07-.23.273-.348.447-.348.74 0 .298.099.635.273.848.148.198.149.298-.049.472-.198.198-.448.497-.547.72-.099.223-.148.497-.148.994 0 .498.398.848.848.97.324.074.63.074.916-.05.272-.1.94-.372 2.273-1.134 2.273-.917 0 3.207.57 3.207 1.293 0 .5-.149 1.02-.42 1.472-.273.45-.82 1.197-1.164 1.846-.346.65-.67 1.378-.848 1.798-.173.42-.074.742.198.994.272.25.624.372.994.324.373-.05 1.463-.298 2.298-1.164.916-.867 1.24-2.014 1.24-3.42 0-1.164-.324-2.348-.897-3.213-.6-.916-1.22-1.834-1.62-2.655z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              )}
              {siteConfig.contactEmail && (
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{siteConfig.contactEmail}</span>
                </a>
              )}
              {!siteConfig.whatsappNumber && !siteConfig.contactEmail && (
                <p className="text-sm text-muted-foreground">
                  Informasi kontak akan segera tersedia.
                </p>
              )}
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Dibangun dengan fokus pada kualitas, kejelasan, dan kemudahan maintenance.
            </p>
            <div className="flex items-center gap-6">
              <a href="/pesan" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Mulai Proyek
              </a>
              <a href="#layanan" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Layanan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}