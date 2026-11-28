import type { Metadata } from "next";
import { Coverage } from "@/components/home/coverage";
import { Hero } from "@/components/home/hero";
import { Program } from "@/components/home/program";
import { Services } from "@/components/home/services";

export const metadata: Metadata = {
  title: {
    absolute: "Policlínica Privada Gascón",
  },
  description:
    "Medicina laboral y asesoría médico-legal para empresas en Mar del Plata. Desde 1978.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Program />
      <Coverage />
    </>
  );
}
