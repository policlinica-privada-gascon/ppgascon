import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/service-page";
import { servicePages } from "@/lib/content";

const page = servicePages.examenes;

export const metadata: Metadata = serviceMetadata(page);

export default function ExamenesPage() {
  return <ServicePage page={page} />;
}
