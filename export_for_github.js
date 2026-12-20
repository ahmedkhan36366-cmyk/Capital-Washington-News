const fs = require("fs");
const path = require("path");
const initSqlJs = require("sql.js");

const DB_FILE = path.join(__dirname, "database.sqlite");
const OUT_FILE = path.join(__dirname, "data.json");

function normalizeImg(url) {
  if (!url) return "images/world.jpg";
  if (/^(https?:|data:)/i.test(url)) return url;
  return String(url).replace(/^\/+/, "");
}

function extractYouTubeId(input) {
  if (!input) return null;
  const trimmed = String(input).trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/
  ];
  for (const r of patterns) {
    const m = trimmed.match(r);
    if (m && m[1]) return m[1];
  }
  return trimmed;
}

function queryAll(db, sql) {
  const stmt = db.prepare(sql);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

(async () => {
  if (!fs.existsSync(DB_FILE)) {
    console.error("ERROR: database.sqlite not found!");
    process.exit(1);
  }
  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(DB_FILE));

  const categories = queryAll(db, `
    SELECT c.id, c.name, c.slug, COUNT(a.id) AS article_count
    FROM categories c
    LEFT JOIN articles a ON a.category_id = c.id AND a.status = 'published'
    GROUP BY c.id
    ORDER BY c.display_order ASC, c.name ASC
  `);

  const articles = queryAll(db, `
    SELECT a.*, c.name AS category
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.id
    WHERE a.status = 'published'
    ORDER BY a.is_featured DESC, a.id DESC
  `).map(a => {
    const rawVid = String(a.video_url || "").trim();
    let video_type = "";
    let video_embed_url = "";
    if (rawVid) {
      if (rawVid.startsWith("images/videos/") || rawVid.endsWith(".mp4") || rawVid.endsWith(".webm")) {
        video_type = "mp4";
        video_embed_url = normalizeImg(rawVid);
      } else if (/(facebook\.com|fb\.watch)/i.test(rawVid)) {
        video_type = "facebook";
        video_embed_url = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(rawVid)}&show_text=false&t=0`;
      } else {
        const ytId = extractYouTubeId(rawVid);
        if (ytId) {
          video_type = "youtube";
          video_embed_url = `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1`;
        }
      }
    }
    return { ...a, image_url: normalizeImg(a.image_url), video_url: rawVid, video_type, video_embed_url };
  });

  const channels = queryAll(db, `
    SELECT ch.*, c.name AS category, COUNT(v.id) AS video_count
    FROM youtube_channels ch
    LEFT JOIN categories c ON ch.category_id = c.id
    LEFT JOIN youtube_videos v ON v.channel_id = ch.id
    WHERE ch.is_active = 1
    GROUP BY ch.id
    ORDER BY ch.id DESC
  `);

  const videos = queryAll(db, `
    SELECT v.*, ch.channel_name, ch.channel_url, c.name AS category
    FROM youtube_videos v
    LEFT JOIN youtube_channels ch ON v.channel_id = ch.id
    LEFT JOIN categories c ON v.category_id = c.id
    WHERE (ch.is_active = 1 OR v.channel_id IS NULL)
    ORDER BY v.display_order ASC, v.id DESC
  `).map(v => {
    const raw = String(v.youtube_video_id || "").trim();
    const isMp4 = raw.startsWith("images/videos/") || raw.endsWith(".mp4") || raw.endsWith(".webm");
    const isFb = /(facebook\.com|fb\.watch)/i.test(raw);
    if (isMp4) {
      return {
        ...v,
        video_type: "mp4",
        video_src: normalizeImg(raw),
        thumbnail_url: v.thumbnail_url ? normalizeImg(v.thumbnail_url) : "images/capital_news_logo.jpg",
        embed_url: normalizeImg(raw)
      };
    }
    if (isFb) {
      return {
        ...v,
        video_type: "facebook",
        original_url: raw,
        thumbnail_url: v.thumbnail_url ? normalizeImg(v.thumbnail_url) : "images/capital_news_logo.jpg",
        embed_url: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(raw)}&show_text=false&t=0`
      };
    }
    const ytId = extractYouTubeId(raw);
    return {
      ...v,
      youtube_video_id: ytId,
      video_type: "youtube",
      thumbnail_url: v.thumbnail_url || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      embed_url: `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1`
    };
  });

  let comments = [];
  try { comments = queryAll(db, "SELECT * FROM comments ORDER BY id DESC"); } catch (e) {}

  fs.writeFileSync(OUT_FILE, JSON.stringify({
    generated_at: new Date().toISOString(),
    categories, articles, channels, videos, comments
  }, null, 2), "utf8");

  console.log(`SUCCESS! data.json exported (${articles.length} articles, ${videos.length} videos, ${categories.length} categories).`);
})();
