# Policlínica Privada Gascón

Sitio público de la Policlínica Privada Gascón, en Gascón 1622, Mar del Plata. Presenta la clínica, sus servicios y los datos para comunicarse. El sitio informa y redirige: no hay formulario, no guarda consultas y no promete un resultado médico.

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio: presentación, cuatro servicios, programa de abono mensual y cobertura regional |
| `/medicina-laboral` | Medicina laboral, industrial y comercial |
| `/urgencia-medica-ambulatoria` | Urgencia médica ambulatoria |
| `/examenes` | Chequeos médicos personales. En la barra el enlace se llama Exámenes |

La barra tiene esos tres enlaces y un solo botón, **Portal empresas**, que abre el acceso externo en otra pestaña. La tarjeta de pericias médicas abre el sitio del Dr. Marino. No es una página de este proyecto.

## Contacto

- Teléfono: 0223 451 1812
- WhatsApp: +54 9 223 602-8090
- LinkedIn de la clínica

«Solicitar información» en el inicio abre WhatsApp con un mensaje inicial. El resto de los botones de contacto abre WhatsApp sin ese texto. El teléfono abre el marcado del dispositivo.

## Identidad

Se conservan el verde `#087D6B`, Manrope para los títulos, Inter para el texto y las fotografías reales de la clínica. El diseño de referencia es el archivo de Figma Branding: inicio y las tres páginas del folleto, en escritorio y en celular.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

Otros comandos:

```bash
npm run build
npm run start
npm run lint
```

## Stack

Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4. Las fuentes se cargan con `next/font`. El despliegue previsto es Vercel, con el dominio en Hostinger.

## Estructura

- `app/` — rutas, layout y estilos (`styles/tokens.css`, `styles/components.css`, `styles/motion.css`)
- `components/` — barra, pie, inicio y la página compartida de cada servicio
- `lib/contact.ts` — teléfono, WhatsApp, portal y navegación
- `lib/content.ts` — textos de las páginas
- `public/fotos/` y `public/iconos/` — fotografías de la clínica e íconos
