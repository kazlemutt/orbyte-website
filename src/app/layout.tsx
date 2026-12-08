import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Orbyte - Web Developer & Consultant",
    template: "%s | Orbyte",
  },
  description: "Orbyte membantu membangun website yang rapi, fungsional, dan sesuai kebutuhan - dari perencanaan hingga perawatan. Layanan: Paket Website Standar, Custom Website, Maintenance, Web Consulting.",
  keywords: ["web developer", "web consulting", "website maintenance", "custom website", "paket website", "indonesia"],
  authors: [{ name: "Orbyte" }],
  creator: "Orbyte",
  publisher: "Orbyte",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://orbyte.dev",
    siteName: "Orbyte",
    title: "Orbyte - Web Developer & Consultant",
    description: "Orbyte membantu membangun website yang rapi, fungsional, dan sesuai kebutuhan - dari perencanaan hingga perawatan.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Orbyte - Web Developer & Consultant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbyte - Web Developer & Consultant",
    description: "Orbyte membantu membangun website yang rapi, fungsional, dan sesuai kebutuhan.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/brand/orbyte-mark.png",
    shortcut: "/brand/orbyte-mark.png",
    apple: "/brand/orbyte-mark.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFBFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1220" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}