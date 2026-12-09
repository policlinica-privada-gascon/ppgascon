const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  // HTTPS por un año. Sin subdominios: el correo y el portal viven en otros.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

/**
 * JavaScript y no TypeScript: en Hostinger no hay SWC nativo (glibc antigua)
 * y Next no puede transpilar un `next.config.ts` con la versión WASM.
 *
 * @type {import("next").NextConfig}
 */
const nextConfig = {
  poweredByHeader: false,
  headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  redirects() {
    return [
      // Una sola dirección: `www` lleva a la misma ruta sin `www`.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ppgascon.com" }],
        destination: "https://ppgascon.com/:path*",
        permanent: true,
      },
      // URLs del sitio anterior (HTML estático), para no perder lo que Google
      // ya tiene indexado. Las tres páginas viejas tratan temas que hoy cubre
      // medicina laboral: control de ausentismo, preocupacionales y medicina legal.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/medicina-laboral.html", destination: "/medicina-laboral", permanent: true },
      {
        source: "/examenes-preocupacionales.html",
        destination: "/medicina-laboral",
        permanent: true,
      },
      {
        source: "/asesoria-medico-legal.html",
        destination: "/medicina-laboral",
        permanent: true,
      },
    ];
  },
  // El correo de contacto adjunta el isotipo, que se lee del disco en el servidor.
  outputFileTracingIncludes: {
    "/contacto": ["./app/icon.png"],
  },
  experimental: {
    agentFeedback: true,
    globalNotFound: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
