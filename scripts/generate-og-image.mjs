import sharp from "sharp";

const W = 1200;
const H = 630;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a0a0f"/>
      <stop offset="55%" stop-color="#131018"/>
      <stop offset="100%" stop-color="#2a1040"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.8" cy="0.2" r="0.9">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="none" stroke="#7C3AED" stroke-opacity="0.4" stroke-width="3"/>
  <circle cx="${H - 170}" cy="${H - 170}" r="150" fill="#7C3AED" fill-opacity="0.08"/>
  <circle cx="${H - 170}" cy="${H - 170}" r="110" fill="none" stroke="#7C3AED" stroke-opacity="0.25" stroke-width="2"/>
  <circle cx="${H - 170}" cy="${H - 170}" r="150" fill="#7C3AED" fill-opacity="0.08"/>
  <circle cx="245" cy="315" r="120" fill="#7C3AED" fill-opacity="0.12"/>
  <circle cx="245" cy="315" r="120" fill="none" stroke="#7C3AED" stroke-opacity="0.5" stroke-width="3"/>
  <text x="245" y="335" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="110" font-weight="800" fill="#fafafa">MS</text>
  <text x="420" y="290" font-family="Inter, Arial, sans-serif" font-size="72" font-weight="700" fill="#fafafa">Maria Serrano</text>
  <text x="422" y="360" font-family="JetBrains Mono, monospace" font-size="34" font-weight="500" fill="#a78bfa">&lt;Desarrolladora Full Stack /&gt;</text>
  <text x="422" y="420" font-family="Inter, Arial, sans-serif" font-size="24" fill="#c1c1c1">Laravel · React · Python · TypeScript · Inglés C1</text>
  <rect x="422" y="470" width="180" height="4" rx="2" fill="#7C3AED"/>
</svg>`;

await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9, palette: true })
  .toFile("public/og-image.png");

console.log("og-image.png generado");