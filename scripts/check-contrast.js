#!/usr/bin/env node

/**
 * WCAG Contrast Checker
 * Verifica el contraste de colores según las pautas WCAG 2.1
 * WCAG AA requiere: 4.5:1 para texto normal, 3:1 para texto grande
 * WCAG AAA requiere: 7:1 para texto normal, 4.5:1 para texto grande
 */

function getLuminance(r, g, b) {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}

function getContrastRatio(color1, color2) {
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

function getContrastLevel(ratio) {
  if (ratio >= 7) return "AAA (Text)";
  if (ratio >= 4.5) return "AA (Text)";
  if (ratio >= 4.5) return "AAA (Large Text)";
  if (ratio >= 3) return "AA (Large Text)";
  return "FAIL";
}

// Colores del proyecto (tokens.css actualizado)
const colors = {
  // DARK MODE (default :root)
  bgPrimary: "#0a0a0f",
  bgSurface: "#131317",
  bgElevated: "#1a1a20",
  textPrimary: "#fafafa",
  textSecondary: "#e0e0e0",
  textTertiary: "#c1c1c1",
  textDisabled: "#9ca3af",
  accent: "#7C3AED",
  accentHover: "#6D28D9",
  accentMuted: "rgba(124, 58, 237, 0.12)",
  success: "#4ade80",
  warning: "#fcd34d",
  error: "#fca5a5",

  // LIGHT MODE ([data-theme="light"])
  bgPrimaryLight: "#f5f5f0",
  bgSurfaceLight: "#ffffff",
  bgElevatedLight: "#eaeae5",
  textPrimaryLight: "#0a0a0f",
  textSecondaryLight: "#1f1f23",
  textTertiaryLight: "#4a4a52",

  // SEMANTIC COLORS - LIGHT MODE (WCAG compliant)
  successLight: "#15803d",
  warningLight: "#a16207",
  errorLight: "#dc2626",
};

console.log("=== WCAG Contrast Audit ===\n");

// Combinaciones críticas a verificar
const combinations = [
  // DARK MODE combinations
  { name: "DARK: bgPrimary vs textPrimary", bg: colors.bgPrimary, text: colors.textPrimary },
  { name: "DARK: bgSurface vs textPrimary", bg: colors.bgSurface, text: colors.textPrimary },
  { name: "DARK: bgElevated vs textPrimary", bg: colors.bgElevated, text: colors.textPrimary },
  { name: "DARK: bgSurface vs textSecondary", bg: colors.bgSurface, text: colors.textSecondary },
  { name: "DARK: bgElevated vs textSecondary", bg: colors.bgElevated, text: colors.textSecondary },
  { name: "DARK: bgPrimary vs textSecondary", bg: colors.bgPrimary, text: colors.textSecondary },
  { name: "DARK: bgSurface vs textTertiary", bg: colors.bgSurface, text: colors.textTertiary },
  { name: "DARK: bgElevated vs textTertiary", bg: colors.bgElevated, text: colors.textTertiary },

  // LIGHT MODE combinations
  {
    name: "LIGHT: bgPrimary vs textPrimary",
    bg: colors.bgPrimaryLight,
    text: colors.textPrimaryLight,
  },
  {
    name: "LIGHT: bgSurface vs textPrimary",
    bg: colors.bgSurfaceLight,
    text: colors.textPrimaryLight,
  },
  {
    name: "LIGHT: bgElevated vs textPrimary",
    bg: colors.bgElevatedLight,
    text: colors.textPrimaryLight,
  },
  {
    name: "LIGHT: bgSurface vs textSecondary",
    bg: colors.bgSurfaceLight,
    text: colors.textSecondaryLight,
  },
  {
    name: "LIGHT: bgElevated vs textSecondary",
    bg: colors.bgElevatedLight,
    text: colors.textSecondaryLight,
  },
  {
    name: "LIGHT: bgPrimary vs textSecondary",
    bg: colors.bgPrimaryLight,
    text: colors.textSecondaryLight,
  },
  {
    name: "LIGHT: bgSurface vs textTertiary",
    bg: colors.bgSurfaceLight,
    text: colors.textTertiaryLight,
  },
  {
    name: "LIGHT: bgElevated vs textTertiary",
    bg: colors.bgElevatedLight,
    text: colors.textTertiaryLight,
  },

  // Botones - DARK
  { name: "DARK Btn: accent background with white text", bg: colors.accent, text: "#ffffff" },
  {
    name: "DARK Btn: accent-muted background with textPrimary",
    bg: colors.bgSurface,
    text: colors.textPrimary,
  },
  { name: "DARK Btn: ghost with textSecondary", bg: "transparent", text: colors.textSecondary },

  // Botones - LIGHT
  { name: "LIGHT Btn: accent background with white text", bg: colors.accent, text: "#ffffff" },
  {
    name: "LIGHT Btn: accent-muted background with textPrimary",
    bg: colors.bgSurfaceLight,
    text: colors.textPrimaryLight,
  },
  {
    name: "LIGHT Btn: ghost with textSecondary",
    bg: "transparent",
    text: colors.textSecondaryLight,
  },

  // Badges - DARK
  { name: "DARK Badge: success on bgSurface", bg: colors.bgSurface, text: colors.success },
  { name: "DARK Badge: warning on bgSurface", bg: colors.bgSurface, text: colors.warning },
  { name: "DARK Badge: error on bgSurface", bg: colors.bgSurface, text: colors.error },

  // Badges - LIGHT
  {
    name: "LIGHT Badge: success on bgSurface",
    bg: colors.bgSurfaceLight,
    text: colors.successLight,
  },
  {
    name: "LIGHT Badge: warning on bgSurface",
    bg: colors.bgSurfaceLight,
    text: colors.warningLight,
  },
  { name: "LIGHT Badge: error on bgSurface", bg: colors.bgSurfaceLight, text: colors.errorLight },
];

let issuesFound = [];

combinations.forEach(({ name, bg, text }) => {
  // Handle rgba/transparent backgrounds
  let bgColor = bg;
  if (bg === "transparent" || bg.startsWith("rgba") || bg.includes("/")) {
    // For translucent/transparent backgrounds, skip or use appropriate surface
    if (bg === "transparent") {
      console.log(`⊘ ${name} (transparent background - skipped)`);
      return;
    }
    // For translucent backgrounds, check against the appropriate surface
    if (name.includes("LIGHT")) {
      bgColor = colors.bgSurfaceLight;
    } else {
      bgColor = colors.bgSurface;
    }
  }

  const ratio = getContrastRatio(bgColor, text);
  const level = getContrastLevel(ratio);

  const status = ratio >= 4.5 ? "✓" : ratio >= 3 ? "⚠" : "✗";

  console.log(`${status} ${name}`);
  console.log(`  BG: ${bgColor} | Text: ${text}`);
  console.log(`  Contrast ratio: ${ratio.toFixed(2)}:1 (${level})\n`);

  if (ratio < 4.5) {
    issuesFound.push({ name, bg: bgColor, text, ratio });
  }
});

console.log("\n=== Summary ===\n");
const totalChecked = combinations.filter((c) => c.bg !== "transparent").length;
console.log(`Total combinations checked: ${totalChecked}`);
console.log(`Issues found: ${issuesFound.length}`);
console.log(`WCAG AA compliant: ${totalChecked - issuesFound.length}/${totalChecked}\n`);

if (issuesFound.length > 0) {
  console.log("=== Issues Summary ===\n");
  console.log("Problems found:");
  issuesFound.forEach(({ name, bg, text, ratio }) => {
    console.log(`  ✗ ${name}: ${ratio.toFixed(2)}:1 (needs >= 4.5:1)`);
    console.log(`    BG: ${bg} | Text: ${text}`);
  });
} else {
  console.log("✓ All color combinations meet WCAG AA standards!");
}
