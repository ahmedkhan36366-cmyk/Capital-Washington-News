// =========================================================================
// Capital News Washington — 100+ Unique E-Paper Graphics (OFFICIAL LOGO)
// Har ek article ki graphic ke upar aapka REAL OFFICIAL Capital News
// Washington logo laga deta hai (0 duplicates, 0 npm install!)
//
// Chalane ka tarika (viewsnewsnow-complete folder ke Terminal mein):
//   taskkill /F /IM node.exe
//   node generate_100_epaper_graphics.js
//   npm start
// =========================================================================
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "database.sqlite");
const EPAPER_DIR = path.join(__dirname, "images", "epaper");
const LOGO_PATH = path.join(__dirname, "images", "capital_news_logo.jpg");

if (!fs.existsSync(EPAPER_DIR)) fs.mkdirSync(EPAPER_DIR, { recursive: true });

if (!fs.existsSync(LOGO_PATH)) {
  console.error("ERROR: images/capital_news_logo.jpg nahi mili! ZIP ke andar wala images folder viewsnewsnow-complete mein copy karein.");
  process.exit(1);
}

const OFFICIAL_LOGO_URI = "data:image/jpeg;base64," + fs.readFileSync(LOGO_PATH).toString("base64");

function escXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/[\u0000-\u001F\u007F]/g, " ");
}

function wrapText(text, maxChars, maxLines) {
  const words = String(text || "").replace(/\s+/g, " ").trim().split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if (!w) continue;
    const next = cur ? cur + " " + w : w;
    if (next.length <= maxChars) {
      cur = next;
    } else {
      if (cur) lines.push(cur);
      cur = w.length > maxChars ? w.slice(0, maxChars - 1) + "-" : w;
      if (lines.length >= maxLines) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (lines.length === maxLines && words.join(" ").length > lines.join(" ").length + 5) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/[.,;:\s-]+$/, "") + "...";
  }
  return lines;
}

const THEMES = [
  {
    name: "WASHINGTON, D.C. EDITION",
    bannerBg: "#12386b",
    bannerBg2: "#0a2244",
    accent: "#cc0000",
    subBg: "#facc15",
    subText: "#0f172a",
    boxHeader: "#12386b",
    footerBg: "#12386b",
    tagBg: "#cc0000"
  },
  {
    name: "BREAKING NEWS EDITION",
    bannerBg: "#b91c1c",
    bannerBg2: "#7f1d1d",
    accent: "#facc15",
    subBg: "#111827",
    subText: "#facc15",
    boxHeader: "#b91c1c",
    footerBg: "#111827",
    tagBg: "#12386b"
  },
  {
    name: "INTERNATIONAL REPORT",
    bannerBg: "#1e3a8a",
    bannerBg2: "#172554",
    accent: "#0ea5e9",
    subBg: "#e0f2fe",
    subText: "#0c4a6e",
    boxHeader: "#1e3a8a",
    footerBg: "#0f172a",
    tagBg: "#0284c7"
  },
  {
    name: "SOUTH ASIA & DIASPORA",
    bannerBg: "#065f46",
    bannerBg2: "#064e3b",
    accent: "#f59e0b",
    subBg: "#fef3c7",
    subText: "#78350f",
    boxHeader: "#065f46",
    footerBg: "#064e3b",
    tagBg: "#b45309"
  },
  {
    name: "SPECIAL FEATURE EDITION",
    bannerBg: "#1f2937",
    bannerBg2: "#0f172a",
    accent: "#dc2626",
    subBg: "#dc2626",
    subText: "#ffffff",
    boxHeader: "#991b1b",
    footerBg: "#1e293b",
    tagBg: "#dc2626"
  }
];

function formatDateNice(raw) {
  try {
    const d = raw ? new Date(raw.replace(" ", "T")) : new Date();
    if (isNaN(d.getTime())) return "December 2026  |  Washington, D.C.";
    return (
      d.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      }) + "  |  Washington, D.C."
    );
  } catch (_) {
    return "December 2026  |  Washington, D.C.";
  }
}

// Masthead featuring your REAL OFFICIAL Capital News Washington Logo
function buildMasthead(theme, dateLabel, editionNum) {
  return `
  <!-- Tall Masthead Background for EXTRA BIG Logo -->
  <rect x="24" y="16" width="1352" height="236" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="4"/>
  <!-- EXTRA BIG Official Capital News Washington Logo -->
  <image href="${OFFICIAL_LOGO_URI}" x="32" y="22" width="440" height="224" preserveAspectRatio="xMidYMid meet"/>
  <!-- Right Edition Header -->
  <g transform="translate(490, 52)">
    <rect x="0" y="0" width="862" height="50" fill="${theme.bannerBg}" rx="3"/>
    <text x="431" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="#ffffff" letter-spacing="3">${escXml(theme.name)}</text>
    <text x="431" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16.5" font-weight="700" fill="#1e293b" letter-spacing="1">THREE PLATFORMS. ONE VOICE. CONNECTING WASHINGTON TO THE WORLD.</text>
    <line x1="0" y1="112" x2="862" y2="112" stroke="#cbd5e1" stroke-width="2"/>
    <text x="0" y="146" font-family="Georgia, serif" font-size="19" font-weight="700" fill="#475569">${escXml(dateLabel)}</text>
    <text x="862" y="146" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#cc0000">EDITION #${editionNum}</text>
  </g>`;
}

function renderBullets(x, startY, bulletGroups, accentColor) {
  let out = "";
  let y = startY;
  for (const lines of bulletGroups) {
    out += `<rect x="${x}" y="${y - 12}" width="10" height="10" fill="${accentColor}" rx="2"/>`;
    for (let i = 0; i < lines.length; i++) {
      out += `<text x="${x + 20}" y="${y + i * 24}" font-family="Segoe UI, Arial, sans-serif" font-size="16.5" font-weight="600" fill="#1e293b">${escXml(lines[i])}</text>`;
    }
    y += lines.length * 24 + 28;
  }
  return out;
}

function createEpaperSvg(art, index, photoDataUri) {
  const theme = THEMES[index % THEMES.length];
  const layoutType = index % 3;
  const category = (art.category_name || "U.S.").toUpperCase();
  const titleLines = wrapText(art.title, 44, 2);
  const subLines = wrapText(art.excerpt || art.body || "", 72, 2);
  const fullBody = (art.body || art.excerpt || "").replace(/\n+/g, " ");
  const dateLabel = formatDateNice(art.published_at);
  const editionNum = 1001 + index;

  const sentences = fullBody
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);
  const bullet1 = wrapText(sentences[0] || art.excerpt || art.title, 28, 3);
  const bullet2 = wrapText(sentences[1] || "Developing story covered by Capital News Washington desk.", 28, 3);
  const bullet3 = wrapText(sentences[2] || "Full digital edition available online for readers worldwide.", 28, 3);

  const bannerHeight = titleLines.length > 1 ? 128 : 88;
  const subY = 270 + bannerHeight;
  const bodyTop = subY + 62;

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="64" y="${318 + idx * 46}" font-family="Georgia, Times New Roman, serif" font-size="40" font-weight="900" fill="#ffffff">${escXml(line)}</text>`
    )
    .join("\n");

  const subSvg = subLines
    .map(
      (line, idx) =>
        `<text x="48" y="${subY + 24 + idx * 22}" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="${theme.subText}">${escXml(line)}</text>`
    )
    .join("\n");

  let middleSection = "";

  if (layoutType === 0) {
    const leftLines = wrapText(fullBody, 31, 15);
    const leftTextSvg = leftLines
      .map((l, idx) => `<text x="44" y="${bodyTop + 62 + idx * 28}" font-family="Georgia, serif" font-size="18" fill="#1e293b">${escXml(l)}</text>`)
      .join("\n");

    middleSection = `
    <rect x="24" y="${bodyTop}" width="320" height="${995 - bodyTop}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" rx="4"/>
    <rect x="38" y="${bodyTop + 14}" width="220" height="28" fill="${theme.tagBg}" rx="2"/>
    <text x="148" y="${bodyTop + 34}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800" fill="#ffffff">CAPITAL NEWS DESK • ${escXml(category)}</text>
    ${leftTextSvg}

    <g>
      <defs><clipPath id="photoClipA"><rect x="364" y="${bodyTop}" width="664" height="${995 - bodyTop}" rx="6"/></clipPath></defs>
      <rect x="364" y="${bodyTop}" width="664" height="${995 - bodyTop}" fill="#0f172a" rx="6"/>
      <image href="${photoDataUri}" x="364" y="${bodyTop}" width="664" height="${995 - bodyTop}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClipA)"/>
      <rect x="364" y="925" width="664" height="70" fill="rgba(15,23,42,0.82)"/>
      <text x="384" y="956" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="800" fill="#facc15">${escXml(category)} REPORT</text>
      <text x="384" y="982" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#f1f5f9">${escXml(wrapText(art.title, 68, 1)[0] || "")}</text>
    </g>

    <rect x="1048" y="${bodyTop}" width="328" height="${995 - bodyTop}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" rx="4"/>
    <rect x="1048" y="${bodyTop}" width="328" height="44" fill="${theme.boxHeader}" rx="4"/>
    <text x="1212" y="${bodyTop + 30}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#ffffff" letter-spacing="1.5">KEY DETAILS</text>
    ${renderBullets(1068, bodyTop + 74, [bullet1, bullet2, bullet3], theme.accent)}`;
  } else if (layoutType === 1) {
    const rightLines = wrapText(fullBody, 44, 8);
    const rightTextSvg = rightLines
      .map((l, idx) => `<text x="862" y="${bodyTop + 72 + idx * 27}" font-family="Georgia, serif" font-size="18.5" fill="#1e293b">${escXml(l)}</text>`)
      .join("\n");

    middleSection = `
    <g>
      <defs><clipPath id="photoClipB"><rect x="24" y="${bodyTop}" width="796" height="${995 - bodyTop}" rx="6"/></clipPath></defs>
      <rect x="24" y="${bodyTop}" width="796" height="${995 - bodyTop}" fill="#0f172a" rx="6"/>
      <image href="${photoDataUri}" x="24" y="${bodyTop}" width="796" height="${995 - bodyTop}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClipB)"/>
      <rect x="44" y="${bodyTop + 20}" width="180" height="36" fill="${theme.tagBg}" rx="4"/>
      <text x="134" y="${bodyTop + 44}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="900" fill="#ffffff" letter-spacing="1">${escXml(category)}</text>
      <rect x="24" y="925" width="796" height="70" fill="rgba(15,23,42,0.84)"/>
      <text x="44" y="967" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#ffffff">${escXml(wrapText(art.title, 64, 1)[0] || "")}</text>
    </g>

    <rect x="840" y="${bodyTop}" width="536" height="${995 - bodyTop}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" rx="4"/>
    <rect x="840" y="${bodyTop}" width="536" height="44" fill="${theme.boxHeader}" rx="4"/>
    <text x="862" y="${bodyTop + 30}" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="800" fill="#ffffff" letter-spacing="1">IN-DEPTH COVERAGE • ${escXml(category)}</text>
    ${rightTextSvg}
    <rect x="862" y="810" width="492" height="164" fill="#f1f5f9" stroke="${theme.accent}" stroke-width="3" rx="6"/>
    <text x="884" y="844" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="900" fill="${theme.boxHeader}">AT A GLANCE</text>
    ${wrapText(sentences[1] || art.excerpt || art.title, 44, 4)
      .map((l, idx) => `<text x="884" y="${874 + idx * 24}" font-family="Georgia, serif" font-size="17" font-style="italic" fill="#334155">${escXml(l)}</text>`)
      .join("\n")}`;
  } else {
    const photoH = 315;
    const colsTop = bodyTop + photoH + 18;
    const col1Lines = wrapText(fullBody, 48, 5);
    const col2Lines = wrapText(sentences.slice(1).join(" ") || fullBody, 48, 5);

    middleSection = `
    <g>
      <defs><clipPath id="photoClipC"><rect x="24" y="${bodyTop}" width="1352" height="${photoH}" rx="6"/></clipPath></defs>
      <rect x="24" y="${bodyTop}" width="1352" height="${photoH}" fill="#0f172a" rx="6"/>
      <image href="${photoDataUri}" x="24" y="${bodyTop}" width="1352" height="${photoH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClipC)"/>
      <rect x="44" y="${bodyTop + 18}" width="210" height="36" fill="${theme.tagBg}" rx="4"/>
      <text x="149" y="${bodyTop + 42}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="900" fill="#ffffff" letter-spacing="1.5">SPECIAL • ${escXml(category)}</text>
    </g>

    <rect x="24" y="${colsTop}" width="664" height="${995 - colsTop}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" rx="4"/>
    <text x="46" y="${colsTop + 34}" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="900" fill="${theme.boxHeader}">WASHINGTON BRIEFING</text>
    <line x1="46" y1="${colsTop + 44}" x2="664" y2="${colsTop + 44}" stroke="${theme.accent}" stroke-width="3"/>
    ${col1Lines
      .map((l, idx) => `<text x="46" y="${colsTop + 74 + idx * 25}" font-family="Georgia, serif" font-size="18" fill="#1e293b">${escXml(l)}</text>`)
      .join("\n")}

    <rect x="712" y="${colsTop}" width="664" height="${995 - colsTop}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" rx="4"/>
    <text x="734" y="${colsTop + 34}" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="900" fill="${theme.boxHeader}">KEY TAKEAWAYS</text>
    <line x1="734" y1="${colsTop + 44}" x2="1352" y2="${colsTop + 44}" stroke="${theme.boxHeader}" stroke-width="3"/>
    ${col2Lines
      .map((l, idx) => `<text x="734" y="${colsTop + 74 + idx * 25}" font-family="Georgia, serif" font-size="18" fill="#1e293b">${escXml(l)}</text>`)
      .join("\n")}`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1100" viewBox="0 0 1400 1100">
  <defs>
    <linearGradient id="bannerGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${theme.bannerBg}"/>
      <stop offset="100%" stop-color="${theme.bannerBg2}"/>
    </linearGradient>
  </defs>

  <rect width="1400" height="1100" fill="#f4f3ee"/>
  <rect x="10" y="10" width="1380" height="1080" fill="none" stroke="#94a3b8" stroke-width="2"/>

  ${buildMasthead(theme, dateLabel, editionNum)}

  <rect x="24" y="266" width="1352" height="${bannerHeight}" fill="url(#bannerGrad)" rx="4"/>
  <rect x="24" y="266" width="16" height="${bannerHeight}" fill="${theme.accent}"/>
  ${titleSvg}

  <rect x="24" y="${subY}" width="1352" height="52" fill="${theme.subBg}" rx="3"/>
  ${subSvg}

  ${middleSection}

  <rect x="24" y="1014" width="1352" height="60" fill="${theme.footerBg}" rx="4"/>
  <text x="700" y="1052" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#ffffff" letter-spacing="1.2">CAPITAL NEWS WASHINGTON  •  ${escXml(category)} DESK  •  DIGITAL E-PAPER EDITION</text>
</svg>`;
}

// Extract existing embedded article photo Data URI from an already-generated SVG so re-runs never lose unique photos
function extractExistingPhotoUri(svgPath) {
  try {
    if (!fs.existsSync(svgPath)) return "";
    const content = fs.readFileSync(svgPath, "utf8");
    const matches = [...content.matchAll(/href="(data:image\/(?:jpeg|png);base64,[^"]+)"/g)];
    // Return the last embedded photo (skipping the masthead logo if already present)
    for (let i = matches.length - 1; i >= 0; i--) {
      if (matches[i][1] !== OFFICIAL_LOGO_URI) return matches[i][1];
    }
  } catch (_) {}
  return "";
}

(async () => {
  if (!fs.existsSync(DB_PATH)) {
    console.error("ERROR: database.sqlite nahi mili! Pehle 'npm start' chalayein.");
    process.exit(1);
  }

  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(DB_PATH));

  const queryAll = (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  };

  const articles = queryAll(`
    SELECT a.id, a.title, a.excerpt, a.body, a.image_url, a.published_at, c.name AS category_name
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.id
    ORDER BY a.is_featured DESC, a.published_at DESC, a.id DESC
  `);

  const fallbackPool = [];
  for (const dir of [path.join(__dirname, "images", "unique"), path.join(__dirname, "images")]) {
    if (fs.existsSync(dir)) {
      for (const f of fs.readdirSync(dir)) {
        if (/\.(jpg|jpeg|png)$/i.test(f) && !f.startsWith("fb_") && f !== "capital_news_logo.jpg") {
          fallbackPool.push(path.join(dir, f));
        }
      }
    }
  }

  let updated = 0;
  let keptFb = 0;

  for (let i = 0; i < articles.length; i++) {
    const art = articles[i];
    const curImg = art.image_url || "";

    if (
      curImg.startsWith("/images/fb_") ||
      curImg.startsWith("/images/uploads/") ||
      curImg.startsWith("/images/fb_posts/")
    ) {
      keptFb++;
      continue;
    }

    const outFile = `epaper_${art.id}.svg`;
    const outPath = path.join(EPAPER_DIR, outFile);

    // 1. Try preserving existing unique photo from previous E-Paper SVG
    let dataUri = extractExistingPhotoUri(outPath);

    // 2. Otherwise load unique local photo from disk
    if (!dataUri) {
      let photoPath = "";
      const uniqueCandidate = path.join(__dirname, "images", "unique", `article_${art.id}.jpg`);
      if (fs.existsSync(uniqueCandidate)) {
        photoPath = uniqueCandidate;
      } else if (curImg.startsWith("/images/") && /\.(jpg|jpeg|png)$/i.test(curImg)) {
        const cand = path.join(__dirname, curImg.slice(1));
        if (fs.existsSync(cand)) photoPath = cand;
      } else if (fallbackPool.length > 0) {
        photoPath = fallbackPool[i % fallbackPool.length];
      }

      if (photoPath && fs.existsSync(photoPath)) {
        const mime = /\.png$/i.test(photoPath) ? "image/png" : "image/jpeg";
        dataUri = `data:${mime};base64,${fs.readFileSync(photoPath).toString("base64")}`;
      }
    }

    const svgContent = createEpaperSvg(art, i, dataUri);
    fs.writeFileSync(outPath, svgContent, "utf8");

    const webUrl = `/images/epaper/${outFile}`;
    db.run("UPDATE articles SET image_url = ?, author_name = '' WHERE id = ?", [webUrl, art.id]);
    updated++;
  }

  fs.writeFileSync(DB_PATH, Buffer.from(db.export()));

  console.log("=================================================================");
  console.log(`SUCCESS! ${updated} E-Paper graphics par aapka OFFICIAL LOGO lag gaya!`);
  console.log(`Aapki ${keptFb} real Facebook graphics top par safe hain!`);
  console.log("Ab 'npm start' chalayein aur http://localhost:3000 Ctrl+F5 se refresh karein!");
  console.log("=================================================================");
})();