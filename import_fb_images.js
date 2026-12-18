// =========================================================================
// BULK FACEBOOK NEWS GRAPHICS IMPORTER (1 Command Mein 50-100 Photos!)
//
// Kaise chalayein:
// 1. Apni saari saved Facebook news photos (.jpg/.png/.webp) ko
//    "images/fb_posts" folder ke andar paste kar dein.
// 2. Terminal mein pehle server band karein:  taskkill /F /IM node.exe
// 3. Yeh command chalayein:                   node import_fb_images.js
//    (Agar purane sample articles hata kar SIRF apni photos lagani hon toh
//     likhein: node import_fb_images.js --replace)
// 4. Server start karein:                     npm start
// =========================================================================
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "database.sqlite");
const FB_DIR = path.join(__dirname, "images", "fb_posts");
const REPLACE_OLD = process.argv.includes("--replace");

function makeSlug(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function cleanTitleFromFilename(filename, index) {
  const raw = path.parse(filename).name.replace(/[_-]+/g, " ").trim();
  // Agar Facebook ka random number filename ho (jaise 468239123_98234_n), toh clean edition title dein
  const letters = raw.replace(/[^a-zA-Z]/g, "");
  if (letters.length < 4 || /^\d+/.test(raw)) {
    return `Capital News Washington — Special Report #${index}`;
  }
  return raw.replace(/\b\w/g, (c) => c.toUpperCase());
}

(async () => {
  fs.mkdirSync(FB_DIR, { recursive: true });

  const files = fs
    .readdirSync(FB_DIR)
    .filter((f) => /\.(jpg|jpeg|png|webp|avif)$/i.test(f))
    .sort();

  if (files.length === 0) {
    console.log("==========================================================");
    console.log("images/fb_posts/ folder abhi khaali hai!");
    console.log("Apni Facebook news photos is folder mein paste karein:");
    console.log("  " + FB_DIR);
    console.log("Phir dobara chalayein: node import_fb_images.js");
    console.log("==========================================================");
    process.exit(0);
  }

  if (!fs.existsSync(DB_PATH)) {
    console.error("ERROR: database.sqlite nahi mili! Pehle ek baar 'npm start' chalayein.");
    process.exit(1);
  }

  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(DB_PATH));

  function queryOne(sql, params = []) {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const row = stmt.step() ? stmt.getAsObject() : null;
    stmt.free();
    return row;
  }

  if (REPLACE_OLD) {
    db.run("DELETE FROM articles");
    console.log("Purane articles clear kar diye gaye (--replace mode).");
  }

  const defaultCat = queryOne("SELECT id FROM categories WHERE name = 'U.S.'") || queryOne("SELECT id FROM categories LIMIT 1");
  const catId = defaultCat ? defaultCat.id : 1;

  let added = 0;
  files.forEach((file, idx) => {
    const imgUrl = `/images/fb_posts/${file}`;
    const exists = queryOne("SELECT id FROM articles WHERE image_url = ?", [imgUrl]);
    if (!exists) {
      const title = cleanTitleFromFilename(file, idx + 1);
      db.run(
        `INSERT INTO articles (title, slug, excerpt, body, image_url, category_id, author_name, is_featured, is_trending)
         VALUES (?, ?, ?, ?, ?, ?, 'Capital News Desk', ?, ?)`,
        [
          title,
          makeSlug(title) + "-" + (idx + 1),
          "Click to read the full Capital News Washington edition graphic in high resolution.",
          "Click the Open Full-Size Graphic button above to read every detail of this Capital News Washington report.",
          imgUrl,
          catId,
          idx < 4 ? 1 : 0,
          idx < 6 ? 1 : 0
        ]
      );
      added++;
    }
  });

  fs.writeFileSync(DB_PATH, Buffer.from(db.export()));
  const total = queryOne("SELECT COUNT(*) AS c FROM articles").c;
  console.log("==========================================================");
  console.log(`SUCCESS! ${added} nayi Facebook news photos import ho gayi!`);
  console.log(`Total Articles on Website: ${total}`);
  console.log("Ab 'npm start' chalayein aur http://localhost:3000 refresh karein!");
  console.log("==========================================================");
})();
