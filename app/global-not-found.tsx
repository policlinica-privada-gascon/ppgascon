import type { Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { NotFoundScreen, notFoundMetadata } from "@/components/not-found-screen";
import { ParticleField } from "@/components/particle-field";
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

export const metadata = notFoundMetadata;

export const viewport: Viewport = {
  themeColor: "#087d6b",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col overflow-x-clip bg-background font-sans text-ink">
        <ParticleField />
        <div className="relative z-10 flex min-h-dvh flex-1 flex-col">
          <NotFoundScreen />
        </div>
      </body>
    </html>
  );
}
