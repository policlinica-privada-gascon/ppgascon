import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/service-page";
import { servicePages } from "@/lib/content";

const page = servicePages.laboral;

export const metadata: Metadata = serviceMetadata(page);

export default function MedicinaLaboralPage() {
  return <ServicePage page={page} />;
}
