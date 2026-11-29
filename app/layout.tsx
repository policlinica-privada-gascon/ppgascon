import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { ParticleField } from "@/components/particle-field";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsappButton } from "@/components/whatsapp-button";
import { clinicJsonLd, rootMetadata } from "@/lib/seo";
import { testIds } from "@/lib/test-ids";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#087d6b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-background font-sans text-ink">
        <JsonLd data={clinicJsonLd} />
        <ParticleField />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          <SiteHeader />
          <main className="flex-1" data-testid={testIds.main}>
            {children}
          </main>
          <SiteFooter />
        </div>
        <WhatsappButton />
      </body>
    </html>
  );
}
