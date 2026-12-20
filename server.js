const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "capital_news_washington_bbc_secret_2026";
const DB_PATH = path.join(__dirname, "database.sqlite");
const UPLOADS_DIR = path.join(__dirname, "images", "uploads");
const VIDEOS_DIR = path.join(__dirname, "images", "videos");
const FB_POSTS_DIR = path.join(__dirname, "images", "fb_posts");

fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(VIDEOS_DIR, { recursive: true });
fs.mkdirSync(FB_POSTS_DIR, { recursive: true });

app.use(cors());
app.use(express.json({ limit: "60mb" }));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(__dirname));
app.use("/images", express.static(path.join(__dirname, "images")));
app.use("/images", express.static(path.join(__dirname, "public", "images")));

let db = null;

function saveDb() {
  fs.writeFileSync(DB_PATH, Buffer.from(db.export()));
}

function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

function runSql(sql, params = []) {
  db.run(sql, params);
  saveDb();
  const row = queryOne("SELECT last_insert_rowid() AS id");
  return row ? row.id : null;
}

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
  return null;
}

function makeSlug(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function saveBase64File(base64Data, originalName, targetDir, urlPrefix, allowedPrefix) {
  if (!base64Data || !base64Data.startsWith(allowedPrefix)) return null;
  const m = base64Data.match(/^data:[a-z0-9]+\/([a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!m) return null;
  let ext = m[1].toLowerCase();
  if (ext === "jpeg") ext = "jpg";
  if (ext === "svg+xml") ext = "svg";
  if (ext === "quicktime") ext = "mp4";
  const baseName = makeSlug(path.basename(originalName || "media", path.extname(originalName || ""))) || "file";
  const filename = `${Date.now()}_${baseName}.${ext}`;
  const fullPath = path.join(targetDir, filename);
  fs.writeFileSync(fullPath, Buffer.from(m[2], "base64"));
  return `${urlPrefix}/${filename}`;
}

function isFacebookUrl(input) {
  if (!input) return false;
  return /(facebook\.com|fb\.watch)/i.test(String(input).trim());
}

function formatVideoRow(v) {
  const raw = String(v.youtube_video_id || "").trim();
  const isLocalMp4 = raw.startsWith("images/videos/") ||
                     raw.endsWith(".mp4") ||
                     raw.endsWith(".webm");
  if (isLocalMp4) {
    return {
      ...v,
      video_type: "mp4",
      video_src: normalizeImg(raw),
      thumbnail_url: v.thumbnail_url ? normalizeImg(v.thumbnail_url) : "images/capital_news_logo.jpg",
      embed_url: normalizeImg(raw)
    };
  }
  if (isFacebookUrl(raw)) {
    return {
      ...v,
      video_type: "facebook",
      original_url: raw,
      thumbnail_url: v.thumbnail_url ? normalizeImg(v.thumbnail_url) : "images/capital_news_logo.jpg",
      embed_url: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(raw)}&show_text=false&t=0`
    };
  }
  const ytId = extractYouTubeId(raw) || raw;
  return {
    ...v,
    youtube_video_id: ytId,
    video_type: "youtube",
    thumbnail_url: v.thumbnail_url || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
    embed_url: `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1`
  };
}


function formatArticleRow(a) {
  const rawVid = String(a.video_url || "").trim();
  let video_type = "";
  let video_embed_url = "";
  if (rawVid) {
    if (rawVid.startsWith("images/videos/") || rawVid.endsWith(".mp4") || rawVid.endsWith(".webm")) {
      video_type = "mp4";
      video_embed_url = normalizeImg(rawVid);
    } else if (isFacebookUrl(rawVid)) {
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
  return {
    ...a,
    image_url: normalizeImg(a.image_url),
    video_url: rawVid,
    video_type,
    video_embed_url
  };
}

function buildStaticExportPayload() {
  const categories = queryAll(`
    SELECT c.id, c.name, c.slug, COUNT(a.id) AS article_count
    FROM categories c
    LEFT JOIN articles a ON a.category_id = c.id AND a.status = 'published'
    GROUP BY c.id
    ORDER BY c.display_order ASC, c.name ASC
  `);
  const articles = queryAll(`
    SELECT a.*, c.name AS category
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.id
    WHERE a.status = 'published'
    ORDER BY a.is_featured DESC, a.id DESC
  `).map(formatArticleRow);

  const channels = queryAll(`
    SELECT ch.*, c.name AS category, COUNT(v.id) AS video_count
    FROM youtube_channels ch
    LEFT JOIN categories c ON ch.category_id = c.id
    LEFT JOIN youtube_videos v ON v.channel_id = ch.id
    WHERE ch.is_active = 1
    GROUP BY ch.id
    ORDER BY ch.id DESC
  `);

  const videos = queryAll(`
    SELECT v.*, ch.channel_name, ch.channel_url, c.name AS category
    FROM youtube_videos v
    LEFT JOIN youtube_channels ch ON v.channel_id = ch.id
    LEFT JOIN categories c ON v.category_id = c.id
    WHERE (ch.is_active = 1 OR v.channel_id IS NULL)
    ORDER BY v.display_order ASC, v.id DESC
  `).map(formatVideoRow);

  let comments = [];
  try {
    comments = queryAll("SELECT * FROM comments ORDER BY id DESC");
  } catch (e) {}

  return {
    generated_at: new Date().toISOString(),
    categories,
    articles,
    channels,
    videos,
    comments
  };
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

async function initDb() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    db = new SQL.Database(fs.readFileSync(DB_PATH));
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT DEFAULT 'Admin'
    );
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      display_order INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT,
      excerpt TEXT,
      body TEXT,
      image_url TEXT,
      category_id INTEGER,
      author_name TEXT DEFAULT '',
      is_featured INTEGER DEFAULT 0,
      is_trending INTEGER DEFAULT 0,
      views INTEGER DEFAULT 0,
      status TEXT DEFAULT 'published',
      published_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS youtube_channels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      channel_name TEXT NOT NULL,
      channel_url TEXT,
      category_id INTEGER,
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS youtube_videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      youtube_video_id TEXT NOT NULL,
      channel_id INTEGER,
      category_id INTEGER,
      thumbnail_url TEXT,
      is_featured INTEGER DEFAULT 0,
      display_order INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      article_id INTEGER NOT NULL,
      user_name TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  try {
    db.run("ALTER TABLE articles ADD COLUMN video_url TEXT DEFAULT ''");
    saveDb();
  } catch (e) {}

  const existingAdmin = queryOne("SELECT * FROM admins LIMIT 1");
  if (!existingAdmin) {
    const hash = bcrypt.hashSync("admin123", 10);
    runSql("INSERT INTO admins (email, password_hash, name) VALUES (?, ?, ?)", [
      "admin@viewsnewsnow.com",
      hash,
      "Capital News Editor"
    ]);
  }

  const catCount = queryOne("SELECT COUNT(*) AS c FROM categories").c;
  if (catCount === 0) {
    const defaultCats = ["US & Washington", "World", "Politics", "Business", "Technology", "South Asia", "Community", "Culture"];
    defaultCats.forEach((name, idx) => {
      db.run("INSERT OR IGNORE INTO categories (name, slug, display_order) VALUES (?, ?, ?)", [name, makeSlug(name), idx + 1]);
    });
    saveDb();
  }
}

// ==================== PUBLIC BBC-STYLE API ====================

app.get("/api/homepage", (req, res) => {
  const payload = buildStaticExportPayload();
  res.json(payload);
});

app.get("/api/categories", (req, res) => {
  res.json(queryAll(`
    SELECT c.id, c.name, c.slug, COUNT(a.id) AS article_count
    FROM categories c
    LEFT JOIN articles a ON a.category_id = c.id AND a.status = 'published'
    GROUP BY c.id
    ORDER BY c.display_order ASC, c.name ASC
  `));
});

app.get("/api/articles", (req, res) => {
  const { category, q } = req.query;
  let sql = `
    SELECT a.*, c.name AS category
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.id
    WHERE a.status = 'published'
  `;
  const params = [];
  if (category && category !== "All") {
    sql += " AND c.name = ?";
    params.push(category);
  }
  if (q && q.trim()) {
    sql += " AND (a.title LIKE ? OR a.excerpt LIKE ? OR a.body LIKE ?)";
    const like = `%${q.trim()}%`;
    params.push(like, like, like);
  }
  sql += " ORDER BY a.is_featured DESC, a.id DESC";
  res.json(queryAll(sql, params).map(formatArticleRow));
});

app.get("/api/articles/:id", (req, res) => {
  const id = Number(req.params.id);
  const article = queryOne(`
    SELECT a.*, c.name AS category FROM articles a
    LEFT JOIN categories c ON a.category_id = c.id WHERE a.id = ?
  `, [id]);
  if (!article) return res.status(404).json({ error: "Article not found" });
  const comments = queryAll("SELECT * FROM comments WHERE article_id = ? ORDER BY id DESC", [id]);
  res.json({ ...formatArticleRow(article), comments });
});

app.post("/api/articles/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const { user_name, content } = req.body || {};
  if (!user_name || !content) return res.status(400).json({ error: "Name and comment are required" });
  const cid = runSql("INSERT INTO comments (article_id, user_name, content) VALUES (?, ?, ?)", [id, user_name.trim(), content.trim()]);
  res.json({ id: cid, ok: true });
});

app.get("/api/channels", (req, res) => {
  const filter = req.query.all === "1" ? "" : "WHERE ch.is_active = 1";
  res.json(queryAll(`
    SELECT ch.*, c.name AS category, COUNT(v.id) AS video_count
    FROM youtube_channels ch
    LEFT JOIN categories c ON ch.category_id = c.id
    LEFT JOIN youtube_videos v ON v.channel_id = ch.id
    ${filter}
    GROUP BY ch.id
    ORDER BY ch.id DESC
  `));
});

app.get("/api/videos", (req, res) => {
  const { channel_id } = req.query;
  let sql = `
    SELECT v.*, ch.channel_name, ch.channel_url, c.name AS category
    FROM youtube_videos v
    LEFT JOIN youtube_channels ch ON v.channel_id = ch.id
    LEFT JOIN categories c ON v.category_id = c.id
    WHERE (ch.is_active = 1 OR v.channel_id IS NULL)
  `;
  const params = [];
  if (channel_id && channel_id !== "all") {
    sql += " AND v.channel_id = ?";
    params.push(Number(channel_id));
  }
  sql += " ORDER BY v.display_order ASC, v.id DESC";
  res.json(queryAll(sql, params).map(formatVideoRow));
});

// ==================== ADMIN CMS API ====================

app.post("/api/admin/login", (req, res) => {
  const { email, password } = req.body || {};
  const admin = queryOne("SELECT * FROM admins WHERE email = ?", [String(email || "").trim().toLowerCase()]);
  if (!admin || !bcrypt.compareSync(String(password || ""), admin.password_hash)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  const token = jwt.sign({ id: admin.id, email: admin.email, name: admin.name }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, admin: { id: admin.id, email: admin.email, name: admin.name } });
});

app.get("/api/admin/stats", requireAdmin, (req, res) => {
  res.json({
    articles: queryOne("SELECT COUNT(*) AS c FROM articles").c,
    channels: queryOne("SELECT COUNT(*) AS c FROM youtube_channels").c,
    videos: queryOne("SELECT COUNT(*) AS c FROM youtube_videos").c,
    categories: queryOne("SELECT COUNT(*) AS c FROM categories").c
  });
});

app.post("/api/admin/upload", requireAdmin, (req, res) => {
  const { image_data, filename } = req.body || {};
  const saved = saveBase64File(image_data, filename, UPLOADS_DIR, "images/uploads", "data:image/");
  if (!saved) return res.status(400).json({ error: "Invalid image data" });
  res.json({ url: saved });
});

app.post("/api/admin/upload-video", requireAdmin, (req, res) => {
  const { video_data, filename } = req.body || {};
  const saved = saveBase64File(video_data, filename, VIDEOS_DIR, "images/videos", "data:video/");
  if (!saved) return res.status(400).json({ error: "Invalid video data (MP4/WebM supported)" });
  res.json({ url: saved });
});

app.post("/api/admin/export-static", requireAdmin, (req, res) => {
  const payload = buildStaticExportPayload();
  fs.writeFileSync(path.join(__dirname, "data.json"), JSON.stringify(payload, null, 2), "utf8");
  res.json({
    ok: true,
    articles: payload.articles.length,
    videos: payload.videos.length,
    categories: payload.categories.length
  });
});

app.get("/api/admin/articles", requireAdmin, (req, res) => {
  res.json(queryAll(`
    SELECT a.*, c.name AS category
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.id
    ORDER BY a.id DESC
  `).map(formatArticleRow));
});

app.post("/api/admin/articles", requireAdmin, (req, res) => {
  const { title, excerpt, body, image_url, video_url, category_id, is_featured, is_trending, status } = req.body || {};
  if (!title) return res.status(400).json({ error: "Title is required" });
  const id = runSql(
    `INSERT INTO articles (title, slug, excerpt, body, image_url, video_url, category_id, author_name, is_featured, is_trending, status, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, CURRENT_TIMESTAMP)`,
    [
      title.trim(),
      makeSlug(title),
      excerpt || "",
      body || "",
      normalizeImg(image_url || "images/world.jpg"),
      String(video_url || "").trim(),
      category_id ? Number(category_id) : null,
      is_featured ? 1 : 0,
      is_trending ? 1 : 0,
      status || "published"
    ]
  );
  res.json({ id, ok: true });
});

app.put("/api/admin/articles/:id", requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { title, excerpt, body, image_url, video_url, category_id, is_featured, is_trending, status } = req.body || {};
  runSql(
    `UPDATE articles SET title=?, slug=?, excerpt=?, body=?, image_url=?, video_url=?, category_id=?, is_featured=?, is_trending=?, status=? WHERE id=?`,
    [
      title,
      makeSlug(title),
      excerpt || "",
      body || "",
      normalizeImg(image_url || "images/world.jpg"),
      String(video_url || "").trim(),
      category_id ? Number(category_id) : null,
      is_featured ? 1 : 0,
      is_trending ? 1 : 0,
      status || "published",
      id
    ]
  );
  res.json({ ok: true });
});

app.delete("/api/admin/articles/:id", requireAdmin, (req, res) => {
  runSql("DELETE FROM articles WHERE id = ?", [Number(req.params.id)]);
  res.json({ ok: true });
});

app.post("/api/admin/channels", requireAdmin, (req, res) => {
  const { channel_name, channel_url, category_id } = req.body || {};
  if (!channel_name) return res.status(400).json({ error: "Channel name required" });
  const id = runSql(
    "INSERT INTO youtube_channels (channel_name, channel_url, category_id, is_active) VALUES (?, ?, ?, 1)",
    [channel_name.trim(), channel_url || "", category_id ? Number(category_id) : null]
  );
  res.json({ id, ok: true });
});

app.delete("/api/admin/channels/:id", requireAdmin, (req, res) => {
  runSql("DELETE FROM youtube_channels WHERE id = ?", [Number(req.params.id)]);
  res.json({ ok: true });
});

app.post("/api/admin/videos", requireAdmin, (req, res) => {
  const { title, youtube_url, youtube_video_id, channel_id, category_id, thumbnail_url, is_featured } = req.body || {};
  const rawRef = String(youtube_video_id || youtube_url || "").trim();
  const isMp4 = rawRef.startsWith("images/videos/") || rawRef.endsWith(".mp4") || rawRef.endsWith(".webm");
  const isFb = isFacebookUrl(rawRef);
  const finalRef = isMp4 ? normalizeImg(rawRef) : (isFb ? rawRef : extractYouTubeId(rawRef));
  if (!title || !finalRef) {
    return res.status(400).json({ error: "Valid video title and YouTube, Facebook, or MP4 link required" });
  }
  const thumb = thumbnail_url
    ? normalizeImg(thumbnail_url)
    : ((isMp4 || isFb) ? "images/capital_news_logo.jpg" : `https://img.youtube.com/vi/${finalRef}/hqdefault.jpg`);
  const id = runSql(
    `INSERT INTO youtube_videos (title, youtube_video_id, channel_id, category_id, thumbnail_url, is_featured, display_order)
     VALUES (?, ?, ?, ?, ?, ?, 0)`,
    [
      title.trim(),
      finalRef,
      channel_id ? Number(channel_id) : null,
      category_id ? Number(category_id) : null,
      thumb,
      is_featured ? 1 : 0
    ]
  );
  res.json({ id, ok: true });
});

app.delete("/api/admin/videos/:id", requireAdmin, (req, res) => {
  runSql("DELETE FROM youtube_videos WHERE id = ?", [Number(req.params.id)]);
  res.json({ ok: true });
});

app.post("/api/admin/categories", requireAdmin, (req, res) => {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ error: "Category name required" });
  const id = runSql("INSERT INTO categories (name, slug, display_order) VALUES (?, ?, 99)", [name.trim(), makeSlug(name)]);
  res.json({ id, ok: true });
});

app.delete("/api/admin/categories/:id", requireAdmin, (req, res) => {
  runSql("DELETE FROM categories WHERE id = ?", [Number(req.params.id)]);
  res.json({ ok: true });
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`\n================================================`);
    console.log(` Capital News Washington (BBC Editorial Engine)`);
    console.log(` Live Portal: http://localhost:${PORT}`);
    console.log(` Admin CMS  : http://localhost:${PORT}/admin.html`);
    console.log(`================================================\n`);
  });
}).catch(err => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
