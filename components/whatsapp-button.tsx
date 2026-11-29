import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/contact";
import { testIds } from "@/lib/test-ids";

export function WhatsappButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      data-testid={testIds.whatsappFloat}
      className="btn-float fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full border-2 border-whatsapp shadow-[0_18px_25px_rgba(24,61,50,0.13)] nav:right-6 nav:bottom-6 nav:size-[60px]"
    >
      <Image
        src="/iconos/whatsapp.svg"
        alt=""
        width={32}
        height={32}
        unoptimized
        loading="eager"
        className="hidden nav:block"
      />
      <Image
        src="/iconos/whatsapp.svg"
        alt=""
        width={28}
        height={28}
        unoptimized
        loading="eager"
        className="nav:hidden"
      />
    </a>
  );
}
