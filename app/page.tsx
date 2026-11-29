import type { Metadata } from "next";
import { Coverage } from "@/components/home/coverage";
import { Hero } from "@/components/home/hero";
import { Program } from "@/components/home/program";
import { Services } from "@/components/home/services";
import { JsonLd } from "@/components/json-ld";
import { homeSeo, pageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(homeSeo);

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(homeSeo)} />
      <Hero />
      <Services />
      <Program />
      <Coverage />
    </>
  );
}
