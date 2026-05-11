import fs from "node:fs";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const root = process.cwd();
const outDir = path.join(root, "design", "labels");
const svgFrontDir = path.join(outDir, "svg", "front");
const svgBackDir = path.join(outDir, "svg", "back");
const pdfFrontDir = path.join(outDir, "pdf", "front");
const pdfBackDir = path.join(outDir, "pdf", "back");
const dataDir = path.join(outDir, "data");
const proofDir = path.join(outDir, "proofs");

for (const dir of [svgFrontDir, svgBackDir, pdfFrontDir, pdfBackDir, dataDir, proofDir]) {
  fs.mkdirSync(dir, { recursive: true });
}

const brand = {
  ivory: "#FFF8EC",
  cream: "#F8F1E7",
  ink: "#17130F",
  muted: "#6D6256",
  gold: "#A37A28",
  goldSoft: "#D8BD80",
  line: "#CDBB9C",
  warning: "#4B4037",
};

const safety = "External use only. Patch test before use. Avoid contact with eyes. Discontinue use if irritation occurs. Keep out of reach of children.";

const skus = [
  {
    id: "01-pure-moroccan-argan-oil",
    productName: "Pure Moroccan Argan Oil",
    family: "Argan",
    color: "#B8903A",
    motif: "argan",
    size: "30 ml / 1 fl oz",
    dimensions: { w: 2.0, h: 2.5 },
    front: {
      eyebrow: "Single Ingredient Ritual",
      title: "Pure Moroccan Argan Oil",
      subtitle: "Face · Hair · Body · Nails",
      claim: "Softness, shine, and supple-looking skin",
    },
    back: {
      directions: "Use 1-3 drops on slightly damp skin, hair ends, beard, nails, or cuticles.",
      ingredients: "Argania Spinosa Kernel Oil.",
      avoid: "No added fragrance. No water. No filler oils.",
    },
    batch: "SS-YYMMDD-ARGAN-01",
  },
  {
    id: "02-rosemary-argan-prewash-hair-oil",
    productName: "Rosemary + Argan Pre-Wash Scalp & Hair Oil",
    family: "Hair Ritual",
    color: "#657A4D",
    motif: "rosemary",
    size: "60 ml / 2 fl oz",
    dimensions: { w: 2.25, h: 3.0 },
    front: {
      eyebrow: "Pre-Wash Hair Ritual",
      title: "Rosemary + Argan Hair Oil",
      subtitle: "Scalp Massage · Softness · Shine",
      claim: "Botanical conditioning oil for wash day",
    },
    back: {
      directions: "Massage a small amount into scalp and hair before washing. Leave 20-60 minutes, then shampoo.",
      ingredients: "Argania Spinosa Kernel Oil, Ricinus Communis (Castor) Seed Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Rosmarinus Officinalis (Rosemary) Leaf Oil, Tocopherol.",
      avoid: "Do not use on broken or irritated skin.",
    },
    batch: "SS-YYMMDD-ROSEHAIR-01",
  },
  {
    id: "03-argan-black-seed-rosehip-face-oil",
    productName: "Argan + Black Seed + Rosehip Face Oil",
    family: "Face Ritual",
    color: "#2E2A28",
    motif: "seed",
    size: "30 ml / 1 fl oz",
    dimensions: { w: 2.0, h: 2.5 },
    front: {
      eyebrow: "Fragrance-Free Face Ritual",
      title: "Argan Black Seed Rosehip",
      subtitle: "Botanical Facial Oil",
      claim: "For soft-feeling skin and a healthy-looking glow",
    },
    back: {
      directions: "Press 2-4 drops onto clean, slightly damp skin. Use alone or as the final oil step.",
      ingredients: "Argania Spinosa Kernel Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Rosa Canina Fruit Oil, Nigella Sativa Seed Oil, Tocopherol.",
      avoid: "Fragrance-free. Avoid eye area.",
    },
    batch: "SS-YYMMDD-BLACKROSE-01",
  },
  {
    id: "04-rosehip-jojoba-glow-face-oil",
    productName: "Rosehip Jojoba Glow Face Oil",
    family: "Face Ritual",
    color: "#B56A6D",
    motif: "rosehip",
    size: "30 ml / 1 fl oz",
    dimensions: { w: 2.0, h: 2.5 },
    front: {
      eyebrow: "Glow Face Ritual",
      title: "Rosehip Jojoba Glow Oil",
      subtitle: "Fragrance-Free Facial Oil",
      claim: "Softens the look of dry skin",
    },
    back: {
      directions: "Press 2-4 drops onto clean, slightly damp skin. Use morning or evening.",
      ingredients: "Simmondsia Chinensis (Jojoba) Seed Oil, Rosa Canina Fruit Oil, Argania Spinosa Kernel Oil, Tocopherol.",
      avoid: "Fragrance-free. Avoid eye area.",
    },
    batch: "SS-YYMMDD-GLOWFACE-01",
  },
  {
    id: "05-argan-camelina-dry-body-oil",
    productName: "Argan + Camelina Dry Body Oil",
    family: "Body Ritual",
    color: "#C8A66A",
    motif: "body",
    size: "60 ml / 2 fl oz",
    dimensions: { w: 2.25, h: 3.0 },
    front: {
      eyebrow: "After-Shower Ritual",
      title: "Argan Camelina Body Oil",
      subtitle: "Lightweight Botanical Oil",
      claim: "Soft skin feel with a subtle satin glow",
    },
    back: {
      directions: "Massage into clean skin after showering or bathing. Start with a small amount.",
      ingredients: "Argania Spinosa Kernel Oil, Camelina Sativa Seed Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol.",
      avoid: "Unscented. Avoid face and eye area.",
    },
    batch: "SS-YYMMDD-CAMELINA-01",
  },
  {
    id: "06-lightweight-dry-body-oil",
    productName: "Lightweight Dry Body Oil",
    family: "Body Ritual",
    color: "#D1A15E",
    motif: "body",
    size: "60 ml / 2 fl oz",
    dimensions: { w: 2.25, h: 3.0 },
    front: {
      eyebrow: "Dry-Touch Body Ritual",
      title: "Lightweight Dry Body Oil",
      subtitle: "After-Shower Botanical Oil",
      claim: "Satin sheen without a heavy feel",
    },
    back: {
      directions: "Apply to clean skin after showering. Massage until evenly spread.",
      ingredients: "Caprylic/Capric Triglyceride, Vitis Vinifera (Grape) Seed Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Argania Spinosa Kernel Oil, Tocopherol.",
      avoid: "Use on body only. Avoid face and eye area.",
    },
    batch: "SS-YYMMDD-DRYBODY-01",
  },
  {
    id: "07-moroccan-hair-body-shine-oil",
    productName: "Moroccan Hair and Body Shine Oil",
    family: "Multi-Use",
    color: "#B27B42",
    motif: "shine",
    size: "50 ml / 1.7 fl oz",
    dimensions: { w: 2.25, h: 3.0 },
    front: {
      eyebrow: "Multi-Use Shine Ritual",
      title: "Moroccan Hair + Body Shine",
      subtitle: "Argan · Jojoba · Botanical Oil",
      claim: "Smooths the look of frizz and adds satin finish",
    },
    back: {
      directions: "Use a few drops on hair ends or massage lightly onto body skin. Avoid scalp if hair is fine.",
      ingredients: "Caprylic/Capric Triglyceride, Simmondsia Chinensis (Jojoba) Seed Oil, Argania Spinosa Kernel Oil, Tocopherol.",
      avoid: "Use sparingly on hair. Avoid eyes.",
    },
    batch: "SS-YYMMDD-SHINE-01",
  },
  {
    id: "08-botanical-argan-oil-discovery-set",
    productName: "Botanical / Argan Oil Discovery Set",
    family: "Discovery",
    color: "#9B7D55",
    motif: "set",
    size: "3 x 10 ml / 3 x 0.34 fl oz",
    dimensions: { w: 3.0, h: 2.0 },
    front: {
      eyebrow: "Mini Ritual Set",
      title: "Botanical Oil Discovery Set",
      subtitle: "Face · Hair · Body Minis",
      claim: "A giftable way to discover SIROCCO oils",
    },
    back: {
      directions: "Use each mini according to its individual label. Start with a small amount.",
      ingredients: "Includes three minis. See individual labels or insert card for full ingredient lists.",
      avoid: "Patch test each formula before use.",
    },
    batch: "SS-YYMMDD-DISCOVERY-01",
  },
  {
    id: "09-brow-lash-conditioning-oil",
    productName: "Brow and Lash Conditioning Oil",
    family: "Beauty Detail",
    color: "#C789A3",
    motif: "brow",
    size: "10 ml / 0.34 fl oz",
    dimensions: { w: 1.25, h: 1.75 },
    front: {
      eyebrow: "Brow Grooming Ritual",
      title: "Brow + Lash Conditioning Oil",
      subtitle: "Castor · Jojoba · Argan",
      claim: "For glossy-looking brows and lashes",
    },
    back: {
      directions: "Apply a tiny amount to clean brows. For lashes, use sparingly on lash tips only. Not for waterline.",
      ingredients: "Ricinus Communis (Castor) Seed Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Argania Spinosa Kernel Oil, Tocopherol.",
      avoid: "Avoid getting product into eyes.",
    },
    batch: "SS-YYMMDD-BROWLASH-01",
  },
  {
    id: "10-argan-beard-ends-oil",
    productName: "Argan Beard + Ends Oil",
    family: "Grooming",
    color: "#6E4B32",
    motif: "beard",
    size: "30 ml / 1 fl oz",
    dimensions: { w: 2.0, h: 2.5 },
    front: {
      eyebrow: "Minimal Grooming Ritual",
      title: "Argan Beard + Ends Oil",
      subtitle: "Unscented Botanical Grooming Oil",
      claim: "Softens beard and smooths hair ends",
    },
    back: {
      directions: "Use 1-3 drops on beard, hair ends, or dry-feeling grooming areas.",
      ingredients: "Argania Spinosa Kernel Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol.",
      avoid: "Unscented. Avoid eyes.",
    },
    batch: "SS-YYMMDD-BEARD-01",
  },
  {
    id: "11-cuticle-nail-oil",
    productName: "Cuticle + Nail Oil",
    family: "Beauty Detail",
    color: "#C9A84E",
    motif: "nail",
    size: "10 ml / 0.34 fl oz",
    dimensions: { w: 1.25, h: 1.75 },
    front: {
      eyebrow: "Nail Care Ritual",
      title: "Cuticle + Nail Oil",
      subtitle: "Jojoba · Argan · Castor",
      claim: "Softens cuticles and adds natural-looking shine",
    },
    back: {
      directions: "Roll or drop a small amount around nails and cuticles. Massage in.",
      ingredients: "Simmondsia Chinensis (Jojoba) Seed Oil, Argania Spinosa Kernel Oil, Ricinus Communis (Castor) Seed Oil, Tocopherol.",
      avoid: "Do not use on broken skin.",
    },
    batch: "SS-YYMMDD-CUTICLE-01",
  },
  {
    id: "12-mini-argan-oil",
    productName: "Mini Argan Oil",
    family: "Argan",
    color: "#B8903A",
    motif: "argan",
    size: "10 ml / 0.34 fl oz",
    dimensions: { w: 1.25, h: 1.75 },
    front: {
      eyebrow: "Travel Ritual",
      title: "Mini Argan Oil",
      subtitle: "Face · Hair · Nails",
      claim: "Single-ingredient softness and shine",
    },
    back: {
      directions: "Use 1-2 drops on skin, hair ends, beard, nails, or cuticles.",
      ingredients: "Argania Spinosa Kernel Oil.",
      avoid: "No added fragrance.",
    },
    batch: "SS-YYMMDD-MINIARGAN-01",
  },
  {
    id: "13-rosemary-batana-castor-hair-oil",
    productName: "Rosemary + Batana + Castor Scalp & Hair Oil",
    family: "Hair Ritual",
    color: "#6B4A2F",
    motif: "batana",
    size: "50 ml / 1.7 fl oz",
    dimensions: { w: 2.25, h: 3.0 },
    front: {
      eyebrow: "Rich Pre-Wash Ritual",
      title: "Rosemary Batana Castor Oil",
      subtitle: "For Dry-Feeling Hair",
      claim: "A richer oil ritual for softness and shine",
    },
    back: {
      directions: "Apply before washing. Massage through scalp and hair, leave 20-60 minutes, then shampoo.",
      ingredients: "Argania Spinosa Kernel Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Ricinus Communis (Castor) Seed Oil, Elaeis Oleifera Kernel Oil, Rosmarinus Officinalis (Rosemary) Leaf Oil, Tocopherol.",
      avoid: "Contains rosemary essential oil. Avoid eyes and irritated skin.",
    },
    batch: "SS-YYMMDD-BATANA-01",
  },
  {
    id: "14-black-seed-rosehip-frankincense-face-oil",
    productName: "Black Seed + Rosehip + Frankincense Face Oil",
    family: "Face Ritual",
    color: "#4A3D36",
    motif: "resin",
    size: "30 ml / 1 fl oz",
    dimensions: { w: 2.0, h: 2.5 },
    front: {
      eyebrow: "Evening Face Ritual",
      title: "Black Seed Rosehip Face Oil",
      subtitle: "Frankincense Botanical Blend",
      claim: "For soft, radiant-looking skin",
    },
    back: {
      directions: "Press 2-3 drops onto clean, slightly damp skin in the evening. Avoid eye area.",
      ingredients: "Simmondsia Chinensis (Jojoba) Seed Oil, Argania Spinosa Kernel Oil, Rosa Canina Fruit Oil, Nigella Sativa Seed Oil, Boswellia Carterii Oil, Tocopherol.",
      avoid: "Contains essential oil. Patch test before use.",
    },
    batch: "SS-YYMMDD-FRANKFACE-01",
  },
  {
    id: "15-signature-scented-dry-body-oil",
    productName: "Signature Scented Dry Body Oil",
    family: "Body Ritual",
    color: "#B88462",
    motif: "scent",
    size: "60 ml / 2 fl oz",
    dimensions: { w: 2.25, h: 3.0 },
    front: {
      eyebrow: "Signature Body Ritual",
      title: "Scented Dry Body Oil",
      subtitle: "Soft Skin · Satin Glow",
      claim: "A lightweight body oil with a refined scent",
    },
    back: {
      directions: "Massage into clean body skin after showering. Use sparingly.",
      ingredients: "Caprylic/Capric Triglyceride, Argania Spinosa Kernel Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Parfum, Tocopherol.",
      avoid: "Contains fragrance. Avoid face and eye area.",
    },
    batch: "SS-YYMMDD-SCENTBODY-01",
  },
  {
    id: "16-moroccan-rose-face-oil",
    productName: "Moroccan Rose Face Oil",
    family: "Face Ritual",
    color: "#C47887",
    motif: "rose",
    size: "30 ml / 1 fl oz",
    dimensions: { w: 2.0, h: 2.5 },
    front: {
      eyebrow: "Rose Face Ritual",
      title: "Moroccan Rose Face Oil",
      subtitle: "Argan · Jojoba · Rosehip",
      claim: "A soft floral oil for radiant-looking skin",
    },
    back: {
      directions: "Press 2-3 drops onto clean, slightly damp skin. Avoid eye area.",
      ingredients: "Simmondsia Chinensis (Jojoba) Seed Oil, Argania Spinosa Kernel Oil, Rosa Canina Fruit Oil, Parfum, Tocopherol.",
      avoid: "Contains fragrance. Avoid eye area.",
    },
    batch: "SS-YYMMDD-ROSEFACE-01",
  },
  {
    id: "17-prickly-pear-luxury-face-oil",
    productName: "Prickly Pear Luxury Face Oil",
    family: "Face Ritual",
    color: "#7B9A68",
    motif: "cactus",
    size: "15 ml / 0.5 fl oz",
    dimensions: { w: 1.625, h: 2.0 },
    front: {
      eyebrow: "Desert Botanical Ritual",
      title: "Prickly Pear Face Oil",
      subtitle: "Luxury Mini Facial Oil",
      claim: "Silky finish for a healthy-looking glow",
    },
    back: {
      directions: "Use 1-3 drops on clean, slightly damp skin. Avoid eye area.",
      ingredients: "Argania Spinosa Kernel Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Opuntia Ficus-Indica Seed Oil, Rosa Canina Fruit Oil, Tocopherol.",
      avoid: "Use sparingly. Avoid eye area.",
    },
    batch: "SS-YYMMDD-PRICKLY-01",
  },
  {
    id: "18-moroccan-hammam-ritual-kit",
    productName: "Moroccan Hammam Ritual Kit",
    family: "Ritual Kit",
    color: "#7E6A58",
    motif: "arch",
    size: "Kit label",
    dimensions: { w: 3.5, h: 2.5 },
    front: {
      eyebrow: "At-Home Body Ritual",
      title: "Moroccan Hammam Ritual Kit",
      subtitle: "Body Care Minis + Ritual Card",
      claim: "A giftable ritual for soft-feeling skin",
    },
    back: {
      directions: "Use each component according to its own label. Patch test before use.",
      ingredients: "Includes SIROCCO oil minis. See individual labels or insert card for full ingredients.",
      avoid: "Use components according to their own labels.",
    },
    batch: "SS-YYMMDD-HAMMAM-01",
  },
];

const pt = (inches) => inches * 72;
const mm = (inches) => +(inches * 25.4).toFixed(2);
const bleed = 0.125;
const safe = 0.125;

const escapeXml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function slugToName(id) {
  return id.replace(/^\d+-/, "").replaceAll("-", " ");
}

function wrapWords(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function svgText(lines, x, y, options = {}) {
  const {
    size = 9,
    fill = brand.ink,
    family = "Montserrat, Arial, sans-serif",
    weight = 400,
    anchor = "start",
    leading = size * 1.25,
    letterSpacing = 0,
    transform = "",
  } = options;
  const lineArray = Array.isArray(lines) ? lines : [lines];
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${letterSpacing}"${transform ? ` transform="${transform}"` : ""}>${lineArray
    .map((line, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : leading}">${escapeXml(line)}</tspan>`)
    .join("")}</text>`;
}

function motifSvg(motif, x, y, color) {
  const stroke = color;
  if (motif === "rosemary") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round">
      <path d="M0 42 C8 28 12 15 14 0"/>
      ${Array.from({ length: 8 }, (_, i) => {
        const yy = 7 + i * 4.2;
        return `<path d="M${7 + i * 0.5} ${yy} C${-2} ${yy - 4}, ${-4} ${yy + 4}, ${7 + i * 0.5} ${yy + 1}"/><path d="M${10 + i * 0.5} ${yy} C${22} ${yy - 4}, ${22} ${yy + 4}, ${10 + i * 0.5} ${yy + 1}"/>`;
      }).join("")}
    </g>`;
  }
  if (motif === "rosehip" || motif === "rose") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round">
      <path d="M10 44 C12 26 17 13 28 0"/>
      <circle cx="8" cy="28" r="4" fill="${stroke}" opacity="0.25"/>
      <circle cx="19" cy="18" r="4" fill="${stroke}" opacity="0.25"/>
      <path d="M25 8 C38 2 43 10 31 15"/>
      <path d="M13 31 C3 36 0 29 8 25"/>
    </g>`;
  }
  if (motif === "cactus") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round">
      <path d="M18 46 V8 C18 1 28 1 28 8 V46"/>
      <path d="M18 25 C5 24 5 12 12 12 C17 12 17 18 17 22"/>
      <path d="M28 31 C43 30 43 16 36 16 C31 16 30 23 30 27"/>
    </g>`;
  }
  if (motif === "brow") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round">
      <path d="M0 25 C18 3 42 0 62 15"/>
      <path d="M7 29 C24 15 43 13 57 20" opacity="0.45"/>
    </g>`;
  }
  if (motif === "nail") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2">
      <path d="M18 4 C31 4 38 14 36 29 C34 43 27 50 18 50 C9 50 2 43 0 29 C-2 14 5 4 18 4Z"/>
      <path d="M7 31 C13 36 24 36 30 31"/>
    </g>`;
  }
  if (motif === "arch") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2">
      <path d="M0 48 V23 C0 10 11 0 24 0 C37 0 48 10 48 23 V48"/>
      <path d="M9 48 V25 C9 16 15 9 24 9 C33 9 39 16 39 25 V48"/>
    </g>`;
  }
  if (motif === "set") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2">
      <rect x="0" y="8" width="12" height="36" rx="5"/>
      <rect x="20" y="0" width="12" height="44" rx="5"/>
      <rect x="40" y="8" width="12" height="36" rx="5"/>
    </g>`;
  }
  if (motif === "body" || motif === "shine" || motif === "scent") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2">
      <path d="M25 0 C42 21 49 34 49 48 C49 62 38 72 25 72 C12 72 1 62 1 48 C1 34 8 21 25 0Z"/>
      <path d="M15 50 C22 56 31 56 38 50" opacity="0.5"/>
    </g>`;
  }
  if (motif === "beard") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2">
      <path d="M4 11 C13 0 35 0 44 11 C50 19 48 34 37 45 C30 52 18 52 11 45 C0 34 -2 19 4 11Z"/>
      <path d="M14 16 C19 22 29 22 34 16"/>
    </g>`;
  }
  if (motif === "seed" || motif === "resin") {
    return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2">
      <ellipse cx="16" cy="26" rx="10" ry="18" transform="rotate(-22 16 26)"/>
      <ellipse cx="35" cy="24" rx="9" ry="16" transform="rotate(22 35 24)"/>
      <path d="M10 41 C23 50 40 47 51 35"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y})" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round">
    <path d="M13 50 C18 32 24 15 42 0"/>
    <path d="M18 34 C4 30 2 21 15 20 C21 20 22 26 18 34Z"/>
    <path d="M27 19 C44 13 49 22 34 28 C29 30 26 25 27 19Z"/>
    <circle cx="10" cy="42" r="4" fill="${stroke}" opacity="0.25"/>
  </g>`;
}

function svgShell(sku, side, body) {
  const trimW = sku.dimensions.w;
  const trimH = sku.dimensions.h;
  const fileW = trimW + bleed * 2;
  const fileH = trimH + bleed * 2;
  const vbW = fileW * 100;
  const vbH = fileH * 100;
  const trimX = bleed * 100;
  const trimY = bleed * 100;
  const trimWidth = trimW * 100;
  const trimHeight = trimH * 100;
  const safeX = (bleed + safe) * 100;
  const safeY = (bleed + safe) * 100;
  const safeWidth = (trimW - safe * 2) * 100;
  const safeHeight = (trimH - safe * 2) * 100;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${fileW}in" height="${fileH}in" viewBox="0 0 ${vbW} ${vbH}">
  <title>${escapeXml(`SIROCCO SKIN ${sku.productName} ${side} label`)}</title>
  <desc>Print file includes 0.125 inch bleed and visible trim/safe guides. Remove guide group before final print if printer requests no guides.</desc>
  <rect width="100%" height="100%" fill="${sku.color}"/>
  <rect x="${trimX}" y="${trimY}" width="${trimWidth}" height="${trimHeight}" fill="${brand.ivory}"/>
  <rect x="${trimX + 8}" y="${trimY + 8}" width="${trimWidth - 16}" height="${trimHeight - 16}" fill="none" stroke="${brand.gold}" stroke-width="1"/>
  <rect x="${trimX + 15}" y="${trimY + 15}" width="${trimWidth - 30}" height="${trimHeight - 30}" fill="none" stroke="${brand.line}" stroke-width="0.6"/>
  ${body({ trimX, trimY, trimWidth, trimHeight, safeX, safeY, safeWidth, safeHeight, vbW, vbH })}
  <g id="print-guides" opacity="0.55">
    <rect x="${trimX}" y="${trimY}" width="${trimWidth}" height="${trimHeight}" fill="none" stroke="#E23B3B" stroke-width="0.5" stroke-dasharray="4 4"/>
    <rect x="${safeX}" y="${safeY}" width="${safeWidth}" height="${safeHeight}" fill="none" stroke="#2D6CDF" stroke-width="0.45" stroke-dasharray="3 3"/>
  </g>
</svg>`;
}

function frontSvg(sku) {
  return svgShell(sku, "front", ({ trimX, trimY, trimWidth, trimHeight }) => {
    const cx = trimX + trimWidth / 2;
    const top = trimY + 30;
    const maxTitleChars =
      sku.dimensions.w < 1.5 ? 11 : sku.dimensions.w < 1.7 ? 13 : sku.dimensions.w <= 2 ? 15 : sku.dimensions.w <= 2.3 ? 18 : 24;
    const titleLines = wrapWords(sku.front.title, maxTitleChars);
    const isMini = sku.dimensions.w < 1.7;
    const brandSize = isMini ? 8 : 11;
    const longestTitleLine = Math.max(...titleLines.map((line) => line.length));
    const titleSize = isMini ? 9.2 : sku.dimensions.w <= 2 ? (longestTitleLine > 14 ? 14 : 16.5) : sku.front.title.length > 28 ? 15.5 : 18;
    const subtitleSize = isMini ? 6.2 : 8.5;
    const claimSize = isMini ? 5.6 : 7.2;
    const motifScaleX = isMini ? cx - 20 : cx - 26;
    const motifY = isMini ? top + 18 : top + 28;
    return `
      <rect x="${trimX}" y="${trimY}" width="${trimWidth}" height="12" fill="${sku.color}"/>
      ${svgText("SIROCCO SKIN", cx, top, {
        size: brandSize,
        weight: 700,
        anchor: "middle",
        letterSpacing: isMini ? 1.7 : 2.6,
      })}
      ${svgText(sku.front.eyebrow.toUpperCase(), cx, top + (isMini ? 18 : 23), {
        size: isMini ? 4.8 : 6.4,
        fill: sku.color,
        weight: 700,
        anchor: "middle",
        letterSpacing: isMini ? 0.6 : 1.1,
      })}
      ${motifSvg(sku.motif, motifScaleX, motifY, sku.color)}
      ${svgText(titleLines, cx, trimY + trimHeight * (isMini ? 0.53 : 0.54), {
        size: titleSize,
        family: "Georgia, 'Times New Roman', serif",
        anchor: "middle",
        leading: titleSize * 1.05,
      })}
      <line x1="${trimX + trimWidth * 0.22}" x2="${trimX + trimWidth * 0.78}" y1="${trimY + trimHeight * 0.72}" y2="${trimY + trimHeight * 0.72}" stroke="${brand.gold}" stroke-width="0.8"/>
      ${svgText(wrapWords(sku.front.subtitle.toUpperCase(), isMini ? 24 : 35), cx, trimY + trimHeight * 0.78, {
        size: subtitleSize,
        weight: 700,
        anchor: "middle",
        letterSpacing: isMini ? 0.5 : 0.9,
        fill: brand.warning,
      })}
      ${svgText(wrapWords(sku.front.claim, isMini ? 26 : 40), cx, trimY + trimHeight * 0.87, {
        size: claimSize,
        anchor: "middle",
        fill: brand.muted,
        leading: claimSize * 1.25,
      })}
      ${svgText(sku.size, cx, trimY + trimHeight - (isMini ? 12 : 18), {
        size: isMini ? 5.5 : 7.5,
        weight: 700,
        anchor: "middle",
        fill: brand.ink,
      })}
    `;
  });
}

function backSvg(sku) {
  return svgShell(sku, "back", ({ trimX, trimY, trimWidth, trimHeight }) => {
    const isMini = sku.dimensions.w < 1.7;
    const left = trimX + (isMini ? 18 : 22);
    const widthChars = isMini ? 22 : sku.dimensions.w > 3 ? 58 : 39;
    const base = isMini ? 3.65 : sku.dimensions.w > 3 ? 8 : 6.4;
    const leading = base * 1.28;
    let y = trimY + (isMini ? 26 : 32);
    const blocks = [];
    const addBlock = (heading, text, maxLines = 8) => {
      blocks.push(svgText(heading.toUpperCase(), left, y, {
        size: base,
        weight: 700,
        fill: sku.color,
        letterSpacing: 0.6,
      }));
      y += leading * 1.15;
      const lines = wrapWords(text, widthChars).slice(0, maxLines);
      blocks.push(svgText(lines, left, y, {
        size: base,
        fill: brand.warning,
        leading,
      }));
      y += leading * (lines.length + 1);
    };
    addBlock("Directions", sku.back.directions, isMini ? 5 : 7);
    addBlock("Ingredients", sku.back.ingredients, isMini ? 10 : 10);
    addBlock("Warnings", `${safety} ${sku.back.avoid}`, isMini ? 5 : 9);

    return `
      <rect x="${trimX}" y="${trimY}" width="${trimWidth}" height="12" fill="${sku.color}"/>
      ${svgText("SIROCCO SKIN", trimX + trimWidth / 2, trimY + (isMini ? 17 : 22), {
        size: isMini ? 7 : 9,
        weight: 700,
        anchor: "middle",
        letterSpacing: isMini ? 1.3 : 2,
      })}
      ${blocks.join("\n")}
      ${svgText(`Batch: ${sku.batch}`, left, trimY + trimHeight - (isMini ? 20 : 28), {
        size: isMini ? 4.8 : 6.2,
        weight: 700,
        fill: brand.ink,
      })}
      ${svgText(sku.size, left, trimY + trimHeight - (isMini ? 11 : 17), {
        size: isMini ? 4.8 : 6.2,
        fill: brand.muted,
      })}
    `;
  });
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  return {
    r: parseInt(normalized.slice(0, 2), 16) / 255,
    g: parseInt(normalized.slice(2, 4), 16) / 255,
    b: parseInt(normalized.slice(4, 6), 16) / 255,
  };
}

function pdfColor(hex) {
  const c = hexToRgb(hex);
  return rgb(c.r, c.g, c.b);
}

async function writeLabelPdf(sku, side, filePath) {
  const pdf = await PDFDocument.create();
  const w = pt(sku.dimensions.w + bleed * 2);
  const h = pt(sku.dimensions.h + bleed * 2);
  const page = pdf.addPage([w, h]);
  const helv = await pdf.embedFont(StandardFonts.Helvetica);
  const helvBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const times = await pdf.embedFont(StandardFonts.TimesRoman);

  const trimX = pt(bleed);
  const trimY = pt(bleed);
  const trimW = pt(sku.dimensions.w);
  const trimH = pt(sku.dimensions.h);
  page.drawRectangle({ x: 0, y: 0, width: w, height: h, color: pdfColor(sku.color) });
  page.drawRectangle({ x: trimX, y: trimY, width: trimW, height: trimH, color: pdfColor(brand.ivory) });
  page.drawRectangle({ x: trimX, y: trimY + trimH - pt(0.12), width: trimW, height: pt(0.12), color: pdfColor(sku.color) });
  page.drawRectangle({ x: trimX + 6, y: trimY + 6, width: trimW - 12, height: trimH - 12, borderColor: pdfColor(brand.gold), borderWidth: 0.7 });
  page.drawRectangle({ x: trimX + 11, y: trimY + 11, width: trimW - 22, height: trimH - 22, borderColor: pdfColor(brand.line), borderWidth: 0.4 });

  const drawCentered = (text, y, size, font, color = brand.ink) => {
    const textWidth = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: trimX + trimW / 2 - textWidth / 2, y, size, font, color: pdfColor(color) });
  };
  const drawLines = (lines, x, y, size, font, color = brand.ink, lineGap = 1.25) => {
    lines.forEach((line, i) => {
      page.drawText(line, { x, y: y - i * size * lineGap, size, font, color: pdfColor(color) });
    });
  };

  const isMini = sku.dimensions.w < 1.7;
  if (side === "front") {
    drawCentered("SIROCCO SKIN", trimY + trimH - (isMini ? 18 : 24), isMini ? 6 : 8.5, helvBold);
    drawCentered(sku.front.eyebrow.toUpperCase(), trimY + trimH - (isMini ? 32 : 43), isMini ? 4.2 : 5.3, helvBold, sku.color);
    const maxTitleChars =
      sku.dimensions.w < 1.5 ? 11 : sku.dimensions.w < 1.7 ? 13 : sku.dimensions.w <= 2 ? 15 : sku.dimensions.w <= 2.3 ? 18 : 24;
    const titleLines = wrapWords(sku.front.title, maxTitleChars);
    const longestTitleLine = Math.max(...titleLines.map((line) => line.length));
    const titleSize = isMini ? 7.4 : sku.dimensions.w <= 2 ? (longestTitleLine > 14 ? 11.5 : 13) : sku.front.title.length > 28 ? 12.5 : 14.5;
    drawLines(
      titleLines,
      trimX + trimW / 2 - Math.max(...titleLines.map((line) => times.widthOfTextAtSize(line, titleSize))) / 2,
      trimY + trimH * 0.48,
      titleSize,
      times
    );
    drawCentered(sku.front.subtitle.toUpperCase().slice(0, 42), trimY + trimH * 0.25, isMini ? 4.2 : 6, helvBold, brand.warning);
    drawCentered(sku.size, trimY + (isMini ? 12 : 18), isMini ? 4.5 : 6.4, helvBold);
  } else {
    drawCentered("SIROCCO SKIN", trimY + trimH - (isMini ? 18 : 24), isMini ? 6 : 7.5, helvBold);
    let y = trimY + trimH - (isMini ? 34 : 44);
    const x = trimX + (isMini ? 14 : 18);
    const chars = isMini ? 22 : sku.dimensions.w > 3 ? 58 : 40;
    const size = isMini ? 3.2 : sku.dimensions.w > 3 ? 7 : 5.2;
    for (const [heading, text, maxLines] of [
      ["Directions", sku.back.directions, isMini ? 4 : 6],
      ["Ingredients", sku.back.ingredients, isMini ? 6 : 9],
      ["Warnings", `${safety} ${sku.back.avoid}`, isMini ? 6 : 8],
    ]) {
      page.drawText(heading.toUpperCase(), { x, y, size, font: helvBold, color: pdfColor(sku.color) });
      y -= size * 1.35;
      const lines = wrapWords(text, chars).slice(0, maxLines);
      drawLines(lines, x, y, size, helv, brand.warning);
      y -= size * 1.25 * (lines.length + 1);
    }
    page.drawText(`Batch: ${sku.batch}`, { x, y: trimY + (isMini ? 16 : 23), size, font: helvBold, color: pdfColor(brand.ink) });
    page.drawText(sku.size, { x, y: trimY + (isMini ? 9 : 14), size, font: helv, color: pdfColor(brand.muted) });
  }

  const bytes = await pdf.save();
  fs.writeFileSync(filePath, bytes);
}

function writeManifest() {
  const manifest = skus.map((sku) => ({
    id: sku.id,
    product_name: sku.productName,
    family: sku.family,
    color_code: sku.color,
    front_label_text: `${sku.front.eyebrow} | ${sku.front.title} | ${sku.front.subtitle} | ${sku.front.claim}`,
    back_label_text: `Directions: ${sku.back.directions} Ingredients: ${sku.back.ingredients} Warnings: ${safety} ${sku.back.avoid}`,
    inci_ingredients: sku.back.ingredients,
    net_weight: sku.size,
    batch_code: sku.batch,
    safety_warnings: `${safety} ${sku.back.avoid}`,
    print_dimensions_trim_inches: `${sku.dimensions.w} x ${sku.dimensions.h}`,
    print_dimensions_trim_mm: `${mm(sku.dimensions.w)} x ${mm(sku.dimensions.h)}`,
    bleed_inches: bleed,
    safe_zone_inches: safe,
  }));
  fs.writeFileSync(path.join(dataDir, "sirocco_label_system.json"), JSON.stringify({ brand, bleed, safe, skus: manifest }, null, 2));
  const csvHeader = Object.keys(manifest[0]).join(",");
  const csvRows = manifest.map((row) =>
    Object.values(row)
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(",")
  );
  fs.writeFileSync(path.join(dataDir, "sirocco_label_manifest.csv"), `${csvHeader}\n${csvRows.join("\n")}\n`);
}

function writeProofHtml() {
  const cards = skus
    .map((sku) => {
      const frontRel = `svg/front/${sku.id}-front.svg`;
      const backRel = `svg/back/${sku.id}-back.svg`;
      return `<section class="card">
        <h2>${escapeXml(sku.productName)}</h2>
        <p><strong>Family:</strong> ${escapeXml(sku.family)} <strong>Color:</strong> ${sku.color} <strong>Trim:</strong> ${sku.dimensions.w}" x ${sku.dimensions.h}"</p>
        <div class="labels">
          <iframe src="../${frontRel}" title="${escapeXml(sku.productName)} front"></iframe>
          <iframe src="../${backRel}" title="${escapeXml(sku.productName)} back"></iframe>
        </div>
      </section>`;
    })
    .join("\n");
  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>SIROCCO SKIN Label Proof Sheet</title>
  <style>
    body { margin: 0; background: #f8f1e7; color: #17130f; font-family: Arial, sans-serif; }
    header { padding: 32px; border-bottom: 1px solid #cdbb9c; background: #fff8ec; }
    h1 { margin: 0; font-family: Georgia, serif; letter-spacing: .18em; font-weight: 400; }
    p { color: #6d6256; }
    main { padding: 24px; display: grid; gap: 24px; }
    .card { background: #fffaf2; border: 1px solid #cdbb9c; padding: 18px; }
    h2 { margin: 0 0 6px; font-family: Georgia, serif; font-weight: 400; }
    .labels { display: flex; gap: 18px; flex-wrap: wrap; align-items: start; }
    iframe { width: 260px; height: 340px; border: 1px solid #d8bd80; background: white; }
    @media print {
      body { background: white; }
      .card { break-inside: avoid; page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <header>
    <h1>SIROCCO SKIN</h1>
    <p>Premium label system proof sheet. Red dashed line = trim. Blue dashed line = safe zone. Remove print guides before production if your printer requests clean art.</p>
  </header>
  <main>${cards}</main>
</body>
</html>`;
  fs.writeFileSync(path.join(proofDir, "label-proof-sheet.html"), html);
}

function writeReadme() {
  const rows = skus
    .map(
      (sku) =>
        `| ${sku.productName} | ${sku.family} | \`${sku.color}\` | ${sku.size} | ${sku.dimensions.w}" x ${sku.dimensions.h}" | ${mm(sku.dimensions.w)} x ${mm(sku.dimensions.h)} mm | \`${sku.batch}\` |`
    )
    .join("\n");
  const md = `# SIROCCO SKIN Label System

Generated: 2026-05-03

This folder contains professional starter label templates for the 18 SIROCCO products recommended in the research files.

## Files

- \`svg/front/\`: editable front label SVG templates.
- \`svg/back/\`: editable back label SVG templates.
- \`pdf/front/\`: front label PDF templates.
- \`pdf/back/\`: back label PDF templates.
- \`data/sirocco_label_manifest.csv\`: product names, text, INCI, net contents, batch codes, warnings, colors, and dimensions.
- \`proofs/label-proof-sheet.html\`: browser proof sheet for reviewing the full line.

## Print Specs

- Bleed: 0.125 inch on every side.
- Safe zone: 0.125 inch inside trim.
- SVG files include red trim and blue safe-zone guides in a group called \`print-guides\`.
- If your printer requests no guides, delete or hide the \`print-guides\` group before exporting final print files.
- Use oil-resistant / waterproof labels.
- Use matte cream, textured white, or clear BOPP only after testing readability on amber bottles.
- Final print should be CMYK PDF from your print vendor/design app. These SVGs are the editable master templates.

## Brand Direction

- Premium botanical apothecary.
- Female Etsy buyer, giftable self-care, Moroccan-inspired, clean but warm.
- Cream background, espresso-black typography, muted gold rules, one product-family color band.
- No medical claims. No hair growth, acne, eczema, dark spot, scar, inflammation, antibacterial, or therapeutic language.

## Product Label Map

| Product | Family | Color | Net Contents | Trim Inches | Trim mm | Batch Code |
|---|---|---:|---|---:|---:|---|
${rows}

## Important

Measure your exact bottles before mass printing. Bottle suppliers vary. These dimensions are professional starter sizes for common amber bottles, but the final label must match the actual printable panel on the bottle you buy.
`;
  fs.writeFileSync(path.join(outDir, "SIROCCO_LABEL_SYSTEM.md"), md);
}

async function main() {
  for (const sku of skus) {
    fs.writeFileSync(path.join(svgFrontDir, `${sku.id}-front.svg`), frontSvg(sku));
    fs.writeFileSync(path.join(svgBackDir, `${sku.id}-back.svg`), backSvg(sku));
    await writeLabelPdf(sku, "front", path.join(pdfFrontDir, `${sku.id}-front.pdf`));
    await writeLabelPdf(sku, "back", path.join(pdfBackDir, `${sku.id}-back.pdf`));
  }
  writeManifest();
  writeProofHtml();
  writeReadme();
  console.log(`Generated ${skus.length} SIROCCO label systems in ${outDir}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
