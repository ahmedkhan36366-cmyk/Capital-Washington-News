// =========================================================================
// Capital News Washington — 1080p HD Images & Facebook Page News Updater
// Isko apne viewsnewsnow-complete folder mein rakh kar Terminal mein chalayein:
//   taskkill /F /IM node.exe
//   node update_hd_news.js
//   npm start
// =========================================================================
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "database.sqlite");

function makeSlug(text) {
  return (
    String(text || "news")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 75) +
    "-" +
    Math.floor(Math.random() * 9000 + 1000)
  );
}

// 15 Featured Capital News Washington Facebook Page Articles
const FB_PAGE_ARTICLES = [
  [
    "Milwaukee Islamic Center Attack: New Details Emerge as 150 Worshippers Were Inside Mosque",
    "U.S.",
    "/images/fb_milwaukee_details.jpg",
    ,
    ,
    "Approximately 150 men, women, and children were inside the Milwaukee Islamic Center during the deadly attack; security increased at mosques in New York.",
    "New details have emerged following the deadly attack outside the Milwaukee Islamic Center, where approximately 150 men, women, and children were gathered inside the mosque.\n\nAuthorities credited 21-year-old security volunteer David Alston with a courageous intervention that prevented further loss of life. The 19-year-old suspected attacker also died, and the FBI alongside Milwaukee Police continue a joint investigation into possible extremist motivations and hate-related evidence.\n\nMeanwhile, New York police have increased security patrols around mosques as a precautionary measure."
  ],
  [
    "Winternational 2026 Draws Global Crowds: Pakistan Showcases Its Culture in Washington, D.C.",
    "South Asia",
    "/images/fb_winternational_2026.jpg",
    ,
    ,
    "The 13th Annual Winternational 2026 Embassy Showcase at the Ronald Reagan Building brought together 66 countries and nearly 13,000 visitors in Washington, D.C.",
    "The 13th Annual Winternational 2026, organized by the World Trade Center Washington at the Ronald Reagan Building and International Trade Center, drew nearly 13,000 visitors and featured participation from 66 countries.\n\nPakistan participated with a vibrant pavilion highlighting the country's rich cultural heritage, traditional crafts, art, textiles, and cuisine. Officials from the Embassy of Pakistan in Washington joined a large gathering of Pakistani-American community members celebrating cultural diplomacy and people-to-people ties."
  ],
  [
    "Milwaukee Islamic Center Attack: Victim Identified as 21-Year-Old Volunteer David Alston",
    "U.S.",
    "/images/fb_david_alston.jpg",
    ,
    ,
    "Family members and authorities identified 21-year-old security volunteer David Alston as the victim killed while protecting worshippers outside the Islamic Center.",
    "The victim killed in the deadly shooting outside the Islamic Center in Milwaukee, Wisconsin, has been identified as 21-year-old David Alston.\n\nFamily members said Alston was serving as a dedicated security volunteer helping keep the Islamic Center safe when a 19-year-old gunman opened fire, killing him and wounding another person. The FBI and local authorities continue their joint investigation into the targeted attack on the Muslim community."
  ],
  [
    "Breaking News: Cyber Breach Reported at CIA — No Classified Data Exposed, Source Says",
    "Technology",
    "/images/hd_cyber_ai.jpg",
    ,
    ,
    "Federal cybersecurity teams are reviewing a reported cyber breach at the Central Intelligence Agency, though sources indicate no classified intelligence data was exposed.",
    "Cybersecurity investigators in Washington are examining a reported breach affecting auxiliary network systems connected to the Central Intelligence Agency.\n\nSources familiar with the inquiry stated that no classified operational data was compromised during the incident, while federal cyber defense units work to determine who was behind the intrusion and reinforce perimeter security."
  ],
  [
    "FBI Says 29 Overseas Scam Compounds Dismantled Across Global Enforcement Operations",
    "World",
    "/images/hd_federal_fbi.jpg",
    ,
    ,
    "The Department of Justice and FBI report major international action in more than 400 cases targeting transnational online fraud networks.",
    "Federal investigators announced that coordinated international law enforcement operations have dismantled 29 overseas scam compounds linked to large-scale financial fraud targeting American citizens.\n\nAccording to Department of Justice filings, authorities have taken enforcement action across more than 400 active cases to recover stolen funds and disrupt transnational cyber-fraud syndicates."
  ],
  [
    "TSA Expects 17.6 Million Thanksgiving Air Travelers as FAA Warns of Storm Disruptions",
    "U.S.",
    "/images/hd_airport_travel.jpg",
    0,
    1,
    "U.S. airports prepare for record holiday passenger volume as federal aviation officials advise travelers to monitor severe weather alerts.",
    "The Transportation Security Administration projects approximately 17.6 million air travelers will pass through U.S. airport checkpoints during the busy Thanksgiving travel period.\n\nThe Federal Aviation Administration warned that winter weather systems moving across major hub corridors could cause flight delays, urging passengers to arrive early and check airline schedules before heading to terminals."
  ],
  [
    "Sultan Azlan Shah Cup 2026: Australia, Malaysia and Pakistan Set Up Three-Way Title Race",
    "Sports",
    "/images/hd_hockey_sports.jpg",
    0,
    1,
    "Pakistan remains firmly in contention after strong early performances alongside Australia and hosts Malaysia in the international hockey tournament.",
    "Competition has heated up at the Sultan Azlan Shah Cup 2026 as Australia, Malaysia, and Pakistan each notched key victories to set up an intense early three-way race at the top of the standings.\n\nHockey fans across South Asia and the diaspora are closely following Pakistan's crucial upcoming matches as the green shirts push for a spot in the championship final."
  ],
  [
    "Pakistani Twin Sisters Make History With Three Gold Medals at Asian MMA Championships 2026",
    "Sports",
    "/images/hd_mma_arena.jpg",
    0,
    1,
    "Historic breakthrough for Pakistani women's combat sports as twin sisters capture three gold medals on the international Asian MMA stage.",
    "Pakistani twin sisters have made sporting history by winning three gold medals at the Asian MMA Championships 2026, earning widespread acclaim across Pakistan and the international sports community.\n\nCoaches and supporters praised their discipline and breakthrough achievement as a milestone moment inspiring a new generation of female athletes."
  ],
  [
    "26 Masterpieces of Islamic Art From the Louvre Go on Display in Washington, D.C.",
    "World",
    "/images/hd_islamic_art.jpg",
    0,
    0,
    "Rare ceramics, illuminated manuscripts, and metalwork spanning centuries of Islamic civilization are now featured in a landmark Washington exhibition.",
    "Twenty-six historic masterpieces of Islamic art on loan from the Louvre Museum have opened to the public in Washington, D.C., offering visitors a rare look at intricate calligraphy, gilded metalwork, and glazed ceramics.\n\nCurators highlighted the exhibition as an extraordinary bridge of cultural history attracting art enthusiasts, scholars, and families from across the capital region."
  ],
  [
    "Northern Virginia's Top Dining Destinations Spotlight South Asian Culinary Excellence",
    "Business",
    "/images/hd_virginia_dining.jpg",
    0,
    0,
    "Local food guides celebrate Northern Virginia's booming hospitality scene, spotlighting family-owned Pakistani and South Asian restaurants.",
    "Northern Virginia continues to earn regional acclaim as one of the East Coast's most dynamic culinary corridors, with Pakistani and South Asian restaurants drawing diners from across the D.C. metro area.\n\nFrom charcoal-grilled kebabs to traditional slow-cooked biryani, local restaurateurs are blending heritage recipes with modern hospitality to build thriving community hubs."
  ],
  [
    "U.S. Government Shutdown Risk Remains as Senate Action Pending on Federal Funding Bill",
    "U.S.",
    "/images/hd_capitol_dc.jpg",
    0,
    1,
    "Lawmakers on Capitol Hill face a tight legislative deadline as Senate negotiations continue over short-term federal funding measures.",
    "The risk of a partial U.S. government shutdown remains on the table as Senate leaders negotiate over a short-term funding package to keep federal agencies operating.\n\nKey developments on Capitol Hill center on bipartisan spending priorities and agency allocations ahead of the funding deadline, with federal workers across Washington, D.C., Maryland, and Virginia watching closely."
  ],
  [
    "U.S. Navy Mental Health Report Highlights 14 Suicide Deaths Across Nine Carrier Strike Groups",
    "Health",
    "/images/hd_navy_defense.jpg",
    0,
    0,
    "Defense health officials review expanded mental health resources and support programs for sailors deployed across major naval strike groups.",
    "A new review of U.S. Navy mental health trends has renewed calls for expanded counseling, onboard wellness teams, and rapid crisis support across deployed carrier strike groups.\n\nMilitary health leaders emphasized that reducing stigma and improving access to confidential care remain urgent priorities for service members and their families."
  ],
  [
    "CAIR Hosts National Security Webinar Following Threats Against Mosques and Communities",
    "U.S.",
    "/images/hd_mosque_community.jpg",
    0,
    0,
    "Community safety experts and civil rights leaders share practical security protocols and coordination tips for mosques across the United States.",
    "The Council on American-Islamic Relations (CAIR) hosted a nationwide security preparedness webinar to help mosque administrators and community centers strengthen safety protocols.\n\nSpeakers covered volunteer training, emergency coordination with local law enforcement, and grant resources available for upgrading facility security."
  ],
  [
    "FIA Details 16-Member Pakistan Hockey Visa Scandal as Federal Investigation Expands",
    "South Asia",
    "/images/hd_diplomacy_world.jpg",
    0,
    0,
    "Authorities in Pakistan are investigating irregular travel documentation connected to a 16-member sports delegation.",
    "Pakistan's Federal Investigation Agency (FIA) has released new details in its ongoing probe into an alleged 16-member hockey visa scandal, examining how unauthorized individuals were included in official travel rosters.\n\nSports administrators and legal officials called for strict vetting reforms to protect the credibility of national athletic delegations traveling abroad."
  ],
  [
    "FBI Hacked Again: Cyber Breach Reportedly Targeted Federal Crime Database Systems",
    "Technology",
    "/images/hd_wallstreet_biz.jpg",
    0,
    0,
    "Federal cybersecurity specialists investigate unauthorized access attempts targeting law enforcement records infrastructure.",
    "Cybersecurity officials are assessing the scope of a reported breach targeting federal crime database systems linked to the FBI.\n\nTechnology analysts note that sophisticated threat actors are increasingly probing government and critical infrastructure networks, underscoring the need for zero-trust security modernization."
  ]
];

// Category-matched 1080p HD image pools so every article gets a crisp, diverse photo
const HD_POOLS = {
  "U.S.": [
    "/images/hd_capitol_dc.jpg",
    "/images/hd_federal_fbi.jpg",
    "/images/hd_airport_travel.jpg",
    "/images/hd_mosque_community.jpg",
    "/images/hd_navy_defense.jpg",
    "/images/hd_culture_dc.jpg"
  ],
  "World": [
    "/images/hd_diplomacy_world.jpg",
    "/images/hd_islamic_art.jpg",
    "/images/hd_navy_defense.jpg",
    "/images/hd_airport_travel.jpg",
    "/images/hd_capitol_dc.jpg"
  ],
  "Business": [
    "/images/hd_wallstreet_biz.jpg",
    "/images/hd_virginia_dining.jpg",
    "/images/hd_airport_travel.jpg",
    "/images/hd_cyber_ai.jpg",
    "/images/hd_culture_dc.jpg"
  ],
  "Technology": [
    "/images/hd_cyber_ai.jpg",
    "/images/hd_wallstreet_biz.jpg",
    "/images/hd_federal_fbi.jpg",
    "/images/hd_medical_health.jpg"
  ],
  "Health": [
    "/images/hd_medical_health.jpg",
    "/images/hd_culture_dc.jpg",
    "/images/hd_mosque_community.jpg",
    "/images/hd_virginia_dining.jpg"
  ],
  "Opinion": [
    "/images/hd_capitol_dc.jpg",
    "/images/hd_diplomacy_world.jpg",
    "/images/hd_islamic_art.jpg",
    "/images/hd_mosque_community.jpg",
    "/images/hd_wallstreet_biz.jpg"
  ],
  "Sports": [
    "/images/hd_hockey_sports.jpg",
    "/images/hd_mma_arena.jpg",
    "/images/hd_culture_dc.jpg"
  ],
  "South Asia": [
    "/images/hd_culture_dc.jpg",
    "/images/hd_virginia_dining.jpg",
    "/images/hd_islamic_art.jpg",
    "/images/hd_diplomacy_world.jpg",
    "/images/hd_hockey_sports.jpg",
    "/images/hd_mosque_community.jpg"
  ]
};

const ALL_HD_IMAGES = [
  "/images/hd_capitol_dc.jpg",
  "/images/hd_wallstreet_biz.jpg",
  "/images/hd_cyber_ai.jpg",
  "/images/hd_hockey_sports.jpg",
  "/images/hd_diplomacy_world.jpg",
  "/images/hd_culture_dc.jpg",
  "/images/hd_navy_defense.jpg",
  "/images/hd_medical_health.jpg",
  "/images/hd_airport_travel.jpg",
  "/images/hd_federal_fbi.jpg",
  "/images/hd_mosque_community.jpg",
  "/images/hd_islamic_art.jpg",
  "/images/hd_virginia_dining.jpg",
  "/images/hd_mma_arena.jpg"
];

(async () => {
  if (!fs.existsSync(DB_PATH)) {
    console.error("ERROR: database.sqlite nahi mili! Pehle 'npm start' ek baar chalayein.");
    process.exit(1);
  }

  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(DB_PATH));

  const queryOne = (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const res = stmt.step() ? stmt.getAsObject() : null;
    stmt.free();
    return res;
  };

  const queryAll = (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  };

  // Ensure categories exist
  const catNames = ["U.S.", "World", "Business", "Technology", "Health", "Opinion", "Sports", "South Asia"];
  catNames.forEach((name, idx) => {
    if (!queryOne("SELECT id FROM categories WHERE name = ?", [name])) {
      db.run("INSERT INTO categories (name, slug, display_order) VALUES (?, ?, ?)", [name, makeSlug(name), idx + 1]);
    }
  });

  const getCatId = (name) => {
    const r = queryOne("SELECT id FROM categories WHERE name = ?", [name]);
    return r ? r.id : 1;
  };

  // 1. Update ALL existing articles with diverse 1080p HD images & clear author names
  const existingArticles = queryAll(`
    SELECT a.id, a.image_url, c.name AS category_name
    FROM articles a
    LEFT JOIN categories c ON a.category_id = c.id
    ORDER BY a.id ASC
  `);

  const catCounters = {};
  let updatedCount = 0;
  for (const row of existingArticles) {
    // Keep custom uploaded or Facebook E-Paper images intact
    if (
      row.image_url &&
      (row.image_url.startsWith("/images/uploads/") ||
        row.image_url.startsWith("/images/fb_posts/") ||
        row.image_url.startsWith("/images/fb_"))
    ) {
      db.run("UPDATE articles SET author_name = '' WHERE id = ?", [row.id]);
      continue;
    }

    const cat = row.category_name || "U.S.";
    const pool = HD_POOLS[cat] || ALL_HD_IMAGES;
    const idx = catCounters[cat] || 0;
    catCounters[cat] = idx + 1;
    const newImg = pool[idx % pool.length];

    db.run("UPDATE articles SET image_url = ?, author_name = '' WHERE id = ?", [newImg, row.id]);
    updatedCount++;
  }

  // 2. Un-feature older articles so the fresh Facebook Page stories shine at the top
  db.run("UPDATE articles SET is_featured = 0");

  // 3. Insert or update the 15 Capital News Washington Facebook Page featured articles
  let fbAdded = 0;
  const nowSec = Math.floor(Date.now() / 1000);
  FB_PAGE_ARTICLES.forEach(([title, cat, img, feat, trend, excerpt, body], i) => {
    const ts = new Date((nowSec + (FB_PAGE_ARTICLES.length - i) * 60) * 1000)
      .toISOString()
      .replace("T", " ")
      .slice(0, 19);
    const exists = queryOne("SELECT id FROM articles WHERE title = ?", [title]);
    if (exists) {
      db.run(
        `UPDATE articles SET image_url = ?, category_id = ?, author_name = '', is_featured = ?, is_trending = ?, created_at = ? WHERE id = ?`,
        [img, getCatId(cat), feat, trend, ts, exists.id]
      );
    } else {
      db.run(
        `INSERT INTO articles (title, slug, excerpt, body, image_url, category_id, author_name, is_featured, is_trending, created_at)
         VALUES (?, ?, ?, ?, ?, ?, '', ?, ?, ?)`,
        [title, makeSlug(title), excerpt, body, img, getCatId(cat), feat, trend, ts]
      );
      fbAdded++;
    }
  });

  fs.writeFileSync(DB_PATH, Buffer.from(db.export()));
  const totalArts = queryOne("SELECT COUNT(*) AS c FROM articles").c;
  console.log("============================================================");
  console.log(`SUCCESS! ${updatedCount} purane articles ki images 1080p HD mein change ho gayi!`);
  console.log(`Capital News Washington Facebook Page ki ${fbAdded} nayi news add ho gayi!`);
  console.log(`Total Articles in Database: ${totalArts}`);
  console.log("Ab 'npm start' chalayein aur http://localhost:3000 refresh karein!");
  console.log("============================================================");
})();
