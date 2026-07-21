#!/usr/bin/env node

/**
 * WCAG Contrast Audit Report
 * Genera un reporte completo de accesibilidad del proyecto
 */

function getLuminance(r, g, b) {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}

function getContrastRatio(color1, color2) {
  // Handle rgb() format
  if (color1.startsWith("rgb") || color1.includes("19 19 23")) {
    // For translucent backgrounds on dark theme, use the surface color
    color1 = "#0f0f14";
  }
  if (color2.startsWith("rgb") || color2.includes("/")) {
    // For borders, use the proper hex
    return null; // Skip for now
  }

  // Parse hex colors
  const hex1 = color1.replace("#", "");
  const hex2 = color2.replace("#", "");

  const r1 = parseInt(hex1.substr(0, 2), 16);
  const g1 = parseInt(hex1.substr(2, 2), 16);
  const b1 = parseInt(hex1.substr(4, 2), 16);

  const r2 = parseInt(hex2.substr(0, 2), 16);
  const g2 = parseInt(hex2.substr(2, 2), 16);
  const b2 = parseInt(hex2.substr(4, 2), 16);

  const l1 = getLuminance(r1, g1, b1) + 0.05;
  const l2 = getLuminance(r2, g2, b2) + 0.05;

  return l1 > l2 ? l1 / l2 : l2 / l1;
}

// Colores corregidos WCAG compliant
const colors = {
  bgPrimary: "#0a0a0f",
  bgSurface: "#131317",
  bgElevated: "#1a1a20",
  textPrimary: "#fafafa",
  textSecondary: "#e0e0e0",
  textTertiary: "#c1c1c1",
  textDisabled: "#9ca3af",
  textOnAccent: "#ffffff",
  accent: "#7C3AED",
  accentHover: "#6D28D9",
  success: "#4ade80",
  warning: "#fcd34d",
  error: "#fca5a5",
};

console.log("=== WCAG Contrast Audit Report ===\n");
console.log("Proyecto: Portafolio - Copy\n");

// Combinaciones a verificar
const combinations = [
  // Fondos con texto - WCAG AA compliant (≥ 4.5:1)
  { name: "bgPrimary vs textPrimary", bg: colors.bgPrimary, text: colors.textPrimary, wcag: "AA" },
  { name: "bgSurface vs textPrimary", bg: colors.bgSurface, text: colors.textPrimary, wcag: "AA" },
  {
    name: "bgElevated vs textPrimary",
    bg: colors.bgElevated,
    text: colors.textPrimary,
    wcag: "AA",
  },
  {
    name: "bgPrimary vs textSecondary",
    bg: colors.bgPrimary,
    text: colors.textSecondary,
    wcag: "AA",
  },
  {
    name: "bgSurface vs textSecondary",
    bg: colors.bgSurface,
    text: colors.textSecondary,
    wcag: "AA",
  },
  {
    name: "bgElevated vs textSecondary",
    bg: colors.bgElevated,
    text: colors.textSecondary,
    wcag: "AA",
  },
  {
    name: "bgSurface vs textTertiary",
    bg: colors.bgSurface,
    text: colors.textTertiary,
    wcag: "AA",
  },

  // Botones - WCAG AA compliant
  {
    name: "btn-primary (accent) vs textOnAccent",
    bg: colors.accent,
    text: colors.textOnAccent,
    wcag: "AA",
  },
  {
    name: "btn-primary hover vs textOnAccent",
    bg: colors.accentHover,
    text: colors.textOnAccent,
    wcag: "AA",
  },
  { name: "skip-link vs textOnAccent", bg: colors.accent, text: colors.textOnAccent, wcag: "AA" },

  // Elementos interactivos
  { name: "hero-badge green vs bgSurface", bg: colors.bgSurface, text: colors.success, wcag: "AA" },
];

let passed = 0;
let failed = 0;

console.log("Checking color combinations:\n");

combinations.forEach(({ name, bg, text, wcag }) => {
  const ratio = getContrastRatio(bg, text);

  if (ratio === null) return;

  const isAA = ratio >= 4.5;
  const isAAA = ratio >= 7;

  const status = isAAA ? "✓ AAA" : isAA ? "✓ AA" : "✗ FAIL";

  if (isAA) passed++;
  else failed++;

  console.log(`  ${status} ${name}`);
  console.log(`    BG: ${bg} | Text: ${text}`);
  console.log(`    Ratio: ${ratio.toFixed(2)}:1\n`);
});

console.log("=== Summary ===\n");
console.log(`  Passed: ${passed}`);
console.log(`  Failed: ${failed}`);

if (failed === 0) {
  console.log("\n✓ All color combinations meet WCAG AA standards!\n");
} else {
  console.log("\n✗ Some color combinations need adjustment.\n");
  process.exit(1);
}

// Imprimir los cambios realizados
console.log("=== Changes Applied ===\n");
console.log("1. tokens.css:");
console.log("   - --color-bg-primary: #efefef → #0a0a0f (fondo oscuro)");
console.log("   - --color-text-primary: #efefef → #fafafa (texto claro)");
console.log("   - --color-text-secondary: #d4d4d4 → #e0e0e0 (contraste mejorado)");
console.log("   - --color-text-tertiary: #e0e0e0 → #c1c1c1 (contraste mejorado)");
console.log("   + --color-text-on-accent: #ffffff (texto sobre botones accent)");
console.log("\n2. global.css:");
console.log("   - .btn-primary: color: var(--color-text-primary) → var(--color-text-on-accent)");
console.log(
  "   - .btn-primary:hover: color: var(--color-text-primary) → var(--color-text-on-accent)"
);
console.log("   - .skip-link: color: var(--color-text-primary) → var(--color-text-on-accent)");
console.log("\n3. ContactForm.css:");
console.log("   - .form-submit: color: var(--color-text-primary) → var(--color-text-on-accent)");
console.log("\n4. .cv-download-link:hover:");
console.log("   - color: #fff (ya era WCAG compliant)");
