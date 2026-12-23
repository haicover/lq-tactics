import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const championsPath = path.join(root, "src", "data", "champions.json");
const thumbDir = path.join(root, "public", "champions", "thumb");
const splashDir = path.join(root, "public", "champions", "splash");

fs.mkdirSync(thumbDir, { recursive: true });
fs.mkdirSync(splashDir, { recursive: true });

const ROLE_COLORS = {
  Top: { a: "#F59E0B", b: "#7C2D12", c: "#1F1610", label: "TOP" },
  Jungle: { a: "#22C55E", b: "#14532D", c: "#0F1E18", label: "JUNGLE" },
  Mid: { a: "#A78BFA", b: "#4C1D95", c: "#18132A", label: "MID" },
  ADC: { a: "#F97316", b: "#7F1D1D", c: "#211314", label: "ADC" },
  Support: { a: "#3DD6F5", b: "#0E7490", c: "#0E1D28", label: "SUPPORT" },
};

const TIER_ACCENT = {
  S: "#F5C542",
  A: "#3DD6F5",
  B: "#B794F6",
  C: "#8A93A6",
};

function escapeXml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function hashSeed(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function makeThumbSvg(champ) {
  const palette = ROLE_COLORS[champ.role] ?? ROLE_COLORS.Mid;
  const accent = TIER_ACCENT[champ.tier] ?? "#F5C542";
  const initials = escapeXml(getInitials(champ.name));
  const seed = hashSeed(champ.id);
  const angle = 115 + (seed % 50);
  const cx = 180 + (seed % 45);
  const cy = 50 + (seed % 50);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" role="img" aria-label="${escapeXml(champ.name)}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(${angle - 135} 0.5 0.5)">
      <stop offset="0%" stop-color="${palette.b}" />
      <stop offset="52%" stop-color="${palette.c}" />
      <stop offset="100%" stop-color="#0F1420" />
    </linearGradient>
    <radialGradient id="glow" cx="${(cx / 256).toFixed(2)}" cy="${(cy / 256).toFixed(2)}" r="0.65">
      <stop offset="0%" stop-color="${palette.a}" stop-opacity="0.48" />
      <stop offset="100%" stop-color="${palette.a}" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${palette.a}" stroke-opacity="0.11" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="256" height="256" fill="url(#bg)"/>
  <rect width="256" height="256" fill="url(#grid)"/>
  <rect width="256" height="256" fill="url(#glow)"/>
  <polygon points="128,28 214,78 214,178 128,228 42,178 42,78" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="2"/>
  <polygon points="128,44 198,85 198,171 128,212 58,171 58,85" fill="${palette.a}" fill-opacity="0.08" stroke="${palette.a}" stroke-opacity="0.35" stroke-width="1"/>
  <line x1="0" y1="212" x2="256" y2="188" stroke="${accent}" stroke-opacity="0.22" stroke-width="1.5"/>
  <text x="128" y="142" text-anchor="middle" dominant-baseline="middle" font-family="'Rajdhani', 'Be Vietnam Pro', system-ui, -apple-system, sans-serif" font-size="88" font-weight="700" letter-spacing="4" fill="#F8FAFC">${initials}</text>
  <rect x="64" y="182" width="128" height="2" rx="1" fill="${accent}" fill-opacity="0.75"/>
  <text x="128" y="206" text-anchor="middle" font-family="'Be Vietnam Pro', system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" letter-spacing="2.5" fill="${palette.a}" fill-opacity="0.95">${palette.label}</text>
</svg>`;
}

function makeSplashSvg(champ) {
  const palette = ROLE_COLORS[champ.role] ?? ROLE_COLORS.Mid;
  const accent = TIER_ACCENT[champ.tier] ?? "#F5C542";
  const initials = escapeXml(getInitials(champ.name));
  const safeName = escapeXml(champ.name.toUpperCase());
  const seed = hashSeed(champ.id);
  const cx = 860 + (seed % 160);
  const cy = 220 + (seed % 120);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${escapeXml(champ.name)}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F1420" />
      <stop offset="48%" stop-color="${palette.c}" />
      <stop offset="100%" stop-color="${palette.b}" />
    </linearGradient>
    <radialGradient id="glow1" cx="${(cx / 1280).toFixed(2)}" cy="${(cy / 720).toFixed(2)}" r="0.52">
      <stop offset="0%" stop-color="${palette.a}" stop-opacity="0.55" />
      <stop offset="60%" stop-color="${palette.a}" stop-opacity="0.14" />
      <stop offset="100%" stop-color="${palette.a}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow2" cx="0.18" cy="0.82" r="0.45">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.24" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${palette.a}" stroke-opacity="0.09" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <rect width="1280" height="720" fill="url(#grid)"/>
  <rect width="1280" height="720" fill="url(#glow1)"/>
  <rect width="1280" height="720" fill="url(#glow2)"/>
  <g opacity="0.22" stroke="${accent}" fill="none">
    <polygon points="940,80 1160,208 1160,464 940,592 720,464 720,208" stroke-width="3"/>
    <polygon points="940,126 1120,230 1120,442 940,546 760,442 760,230" stroke-width="1.5"/>
    <circle cx="940" cy="336" r="245" stroke="${palette.a}" stroke-dasharray="14 10" stroke-width="2"/>
  </g>
  <line x1="0" y1="620" x2="1280" y2="410" stroke="${accent}" stroke-opacity="0.2" stroke-width="2"/>
  <line x1="0" y1="650" x2="1280" y2="440" stroke="${palette.a}" stroke-opacity="0.16" stroke-width="1"/>
  <text x="940" y="370" text-anchor="middle" dominant-baseline="middle" font-family="'Rajdhani', 'Be Vietnam Pro', system-ui, -apple-system, sans-serif" font-size="250" font-weight="700" letter-spacing="10" fill="#F8FAFC" fill-opacity="0.22">${initials}</text>
  <text x="940" y="540" text-anchor="middle" font-family="'Rajdhani', 'Be Vietnam Pro', system-ui, -apple-system, sans-serif" font-size="40" font-weight="700" letter-spacing="8" fill="${palette.a}" fill-opacity="0.32">${safeName}</text>
  <text x="940" y="582" text-anchor="middle" font-family="'Be Vietnam Pro', system-ui, -apple-system, sans-serif" font-size="18" font-weight="600" letter-spacing="6" fill="#CBD5E1" fill-opacity="0.35">${palette.label} · TIER ${escapeXml(champ.tier)}</text>
</svg>`;
}

const champions = JSON.parse(fs.readFileSync(championsPath, "utf8"));
for (const champ of champions) {
  fs.writeFileSync(path.join(thumbDir, `${champ.id}.svg`), makeThumbSvg(champ), "utf8");
  fs.writeFileSync(path.join(splashDir, `${champ.id}.svg`), makeSplashSvg(champ), "utf8");
}

console.log(`Generated ${champions.length} thumb + ${champions.length} splash SVG placeholders.`);
