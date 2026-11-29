import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SOCIAL_IMAGE } from "@/lib/seo";

export const socialImageSize = {
  width: SOCIAL_IMAGE.width,
  height: SOCIAL_IMAGE.height,
};

export const socialImageAlt = SOCIAL_IMAGE.alt;

export async function createSocialImage() {
  const geist = await readFile(
    join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#102f30",
          color: "#fbfcfa",
          fontFamily: "Geist",
        }}
      >
        <div style={{ width: 20, backgroundColor: "#087d6b" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 80px",
          }}
        >
          <div style={{ fontSize: 24, color: "#86d7c3", letterSpacing: 3 }}>
            DESDE 1978 · MAR DEL PLATA
          </div>
          <div style={{ fontSize: 68, lineHeight: 1.05, marginTop: 28 }}>
            Policlínica Privada Gascón
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.35, marginTop: 28, color: "#d6e3df" }}>
            Medicina laboral y asesoría médico-legal para empresas
          </div>
        </div>
      </div>
    ),
    {
      ...socialImageSize,
      fonts: [
        {
          name: "Geist",
          data: geist,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
