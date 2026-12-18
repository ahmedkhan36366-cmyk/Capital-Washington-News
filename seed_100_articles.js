// =========================================================================
// Capital TV Washington — 100 Articles + Real YouTube Videos Bulk Seeder
// Isko apne viewsnewsnow-complete folder mein rakh kar Terminal mein chalayein:
//   node seed_100_articles.js
// =========================================================================
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "database.sqlite");

const ARTICLES = [
  [
    "SABCVA Empowers Next-Generation South Asian Entrepreneurs in Virginia",
    "Business",
    "Asim Siddiqui",
    "/images/business.jpg",
    1,
    1,
    "Capital TV Washington exclusive coverage of the South Asian Business Council of Virginia highlights youth mentorship, internships, and entrepreneurship programs.",
    "The South Asian Business Council of Virginia (SABCVA) is expanding opportunities for young professionals and aspiring entrepreneurs across Northern Virginia through structured mentorship, internships, and business networking.\n\nCommunity leaders and business owners emphasized that empowering small enterprises and student innovators strengthens both regional economic growth and diaspora leadership."
  ],
  [
    "Sindhi Cultural Day 2026 Celebrated With Ajrak and Folk Music in Virginia",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    1,
    1,
    "The Sindhi community in Virginia gathered in traditional Ajrak and Sindhi Topi to celebrate heritage, music, and cross-cultural unity.",
    "Vibrant colors of Sindh came alive in Virginia as families and community organizations celebrated Sindhi Cultural Day 2026 with traditional Ajrak, Sindhi Topi, folk performances, and speeches honoring centuries of cultural heritage.\n\nOrganizers noted that the gathering brought together South Asian and American neighbors around messages of peace, unity, and cultural preservation."
  ],
  [
    "Inside the Quaid-i-Azam Foundation in Houston: Preserving Pakistan's Founding Legacy",
    "South Asia",
    "Asim Siddiqui",
    "/images/world.jpg",
    1,
    1,
    "Dr. Asaf Riyaz Qadeer shares how the Houston-based foundation curates rare historical books, photographs, and memorabilia of Muhammad Ali Jinnah.",
    "In an exclusive Capital TV Washington interview in Houston, Texas, Quaid-i-Azam Foundation Chairman Dr. Asaf Riyaz Qadeer walked viewers through the foundation's archive of rare historical documents, books, and photographs.\n\nThe discussion also highlighted the foundation's donation of a 9-foot statue of Quaid-e-Azam Muhammad Ali Jinnah to the Embassy of Pakistan in Washington, D.C."
  ],
  [
    "Pakistan-Saudi Defense Ties and Shifting Geopolitics Analyzed on Pakistan to America",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    1,
    1,
    "Geopolitical analyst Dr. Umar Murad joins Shehla Khan on Capital TV Washington to examine Middle East security, Islamabad politics, and regional alliances.",
    "On Capital TV Washington's flagship discussion program Pakistan to America, host Shehla Khan and analyst Dr. Umar Murad examined major developments reshaping regional diplomacy, including defense cooperation with Saudi Arabia and evolving ties with Russia.\n\nThe panel explored how shifting global alliances could influence economic stability and foreign policy priorities heading into 2027."
  ],
  [
    "Straight Talk: U.S. Court Sentencing in High-Profile Transnational Plot Case",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    1,
    "Anees Farooqui breaks down the legal and diplomatic implications following federal sentencing in the U.S. court case involving Nikhil Gupta.",
    "On Straight Talk with Anees Farooqui, Capital TV Washington examined the diplomatic fallout and legal precedent set by U.S. federal sentencing in the high-profile case involving Nikhil Gupta.\n\nLegal observers discussed how Washington balances bilateral strategic partnerships with strict enforcement of domestic sovereignty and rule of law."
  ],
  [
    "Lexington Kentucky Community Raises Funds for 312-Bed Karachi Memorial Hospital",
    "Health",
    "Asim Siddiqui",
    "/images/health.jpg",
    0,
    1,
    "Pakistani-American donors in Lexington, Kentucky rallied to support the 312-bed Hasan Suleman Memorial Hospital project in Karachi.",
    "Philanthropists, physicians, and community families gathered in Lexington, Kentucky for a fundraising evening supporting the 312-bed Hasan Suleman Memorial Hospital in Karachi.\n\nSpeakers underscored how diaspora healthcare initiatives deliver critical subsidized medical care, modern diagnostics, and emergency services to underserved families."
  ],
  [
    "Congressman Suhas Subramanyam Discusses Northern Virginia Priorities and Congress",
    "U.S.",
    "Asim Siddiqui",
    "/images/world.jpg",
    0,
    1,
    "In an exclusive Capital TV Washington interview, Congressman Suhas Subramanyam reflects on constituent services, tech growth, and bipartisan priorities.",
    "Speaking exclusively with Asim Siddiqui on Capital TV Washington, Congressman Suhas Subramanyam outlined legislative priorities for Northern Virginia families, including infrastructure investment, small business support, and educational access.\n\nHe praised the growing civic participation of South Asian Americans across the Washington metropolitan corridor."
  ],
  [
    "U.S. Midterm Elections 2026: What Changing Voter Coalitions Mean for Washington",
    "U.S.",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Analysts on Pakistan to America examine voter turnout, economic concerns, and foreign policy debates shaping the U.S. political landscape.",
    "Following the 2026 U.S. midterm cycle, political analysts on Capital TV Washington assessed how inflation, healthcare costs, and international crises shaped suburban and diaspora voter preferences across Virginia, Maryland, and key swing districts."
  ],
  [
    "Middle East Tensions and AI Market Volatility: Key Takeaways From Dr. Umar Murad",
    "World",
    "Dr. Umar Murad",
    "/images/tech.jpg",
    0,
    0,
    "Geopolitical risk in the Middle East intersects with global technology market swings as investors weigh energy prices and AI valuations.",
    "In a wide-ranging Capital TV Washington briefing, Dr. Umar Murad analyzed how escalating regional tensions in the Middle East are colliding with sharp fluctuations in global AI and semiconductor stocks.\n\nMarket watchers emphasized diversification and disciplined risk management amid geopolitical uncertainty."
  ],
  [
    "New Provinces Debate and Constitutional Reform Spark Intense Political Discussion",
    "South Asia",
    "Capital TV Desk",
    "/images/southasia.jpg",
    0,
    0,
    "Political leaders and constitutional experts debate administrative governance, provincial autonomy, and public consensus in Pakistan.",
    "Fresh debates over administrative divisions and provincial governance in Pakistan drew sharp reactions from political parties and legal scholars.\n\nObservers on Capital TV Washington noted that any structural reform requires broad parliamentary dialogue and public trust."
  ],
  [
    "Washington D.C. Metro Transit Unveils Expanded Evening Commuter Schedule for 2027",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Washington D.C. Metro Transit Unveils Expanded Evening Commuter Schedule for 2027 draws strong attention from readers and analysts.",
    "Washington D.C. Metro Transit Unveils Expanded Evening Commuter Schedule for 2027.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Northern Virginia Tech Corridor Attracts Record Small Business Grants This Quarter",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Northern Virginia Tech Corridor Attracts Record Small Business Grants This Quarter draws strong attention from readers and analysts.",
    "Northern Virginia Tech Corridor Attracts Record Small Business Grants This Quarter.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Maryland State Lawmakers Review New Property Tax Relief Package for Working Families",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Maryland State Lawmakers Review New Property Tax Relief Package for Working Families draws strong attention from readers and analysts.",
    "Maryland State Lawmakers Review New Property Tax Relief Package for Working Families.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Capitol Hill Bipartisan Caucus Hosts South Asian Heritage Policy Roundtable",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Capitol Hill Bipartisan Caucus Hosts South Asian Heritage Policy Roundtable draws strong attention from readers and analysts.",
    "Capitol Hill Bipartisan Caucus Hosts South Asian Heritage Policy Roundtable.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Federal Small Business Administration Expands Low-Interest Loans for Minority Founders",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Federal Small Business Administration Expands Low-Interest Loans for Minority Founders draws strong attention from readers and analysts.",
    "Federal Small Business Administration Expands Low-Interest Loans for Minority Founders.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Virginia Public Schools Introduce Expanded AI Literacy and Coding Electives",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Virginia Public Schools Introduce Expanded AI Literacy and Coding Electives draws strong attention from readers and analysts.",
    "Virginia Public Schools Introduce Expanded AI Literacy and Coding Electives.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "U.S. Immigration Processing Centers Announce Digital Case-Tracking Upgrades",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: U.S. Immigration Processing Centers Announce Digital Case-Tracking Upgrades draws strong attention from readers and analysts.",
    "U.S. Immigration Processing Centers Announce Digital Case-Tracking Upgrades.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "D.C. Chamber of Commerce Reports Strong Growth in Hospitality and International Tourism",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: D.C. Chamber of Commerce Reports Strong Growth in Hospitality and International Tourism draws strong attention from readers and analysts.",
    "D.C. Chamber of Commerce Reports Strong Growth in Hospitality and International Tourism.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Bipartisan Infrastructure Funds Target Bridge Repairs Across Potomac Commuter Routes",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Bipartisan Infrastructure Funds Target Bridge Repairs Across Potomac Commuter Routes draws strong attention from readers and analysts.",
    "Bipartisan Infrastructure Funds Target Bridge Repairs Across Potomac Commuter Routes.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "American Universities in the DMV Area Expand Merit Scholarships for STEM Students",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: American Universities in the DMV Area Expand Merit Scholarships for STEM Students draws strong attention from readers and analysts.",
    "American Universities in the DMV Area Expand Merit Scholarships for STEM Students.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Federal Energy Regulators Outline Grid Reliability Plan Ahead of Winter Peak Demand",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Federal Energy Regulators Outline Grid Reliability Plan Ahead of Winter Peak Demand draws strong attention from readers and analysts.",
    "Federal Energy Regulators Outline Grid Reliability Plan Ahead of Winter Peak Demand.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Northern Virginia Real Estate Market Shows Steady Inventory Recovery for First-Time Buyers",
    "U.S.",
    "Anees Farooqui",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on u.s. developments: Northern Virginia Real Estate Market Shows Steady Inventory Recovery for First-Time Buyers draws strong attention from readers and analysts.",
    "Northern Virginia Real Estate Market Shows Steady Inventory Recovery for First-Time Buyers.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping U.S. news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Karachi IT Exporters Post Double-Digit Growth in North American Software Contracts",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Karachi IT Exporters Post Double-Digit Growth in North American Software Contracts draws strong attention from readers and analysts.",
    "Karachi IT Exporters Post Double-Digit Growth in North American Software Contracts.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Lahore Heritage Restoration Project Opens Renovated Walled City Cultural Walkways",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Lahore Heritage Restoration Project Opens Renovated Walled City Cultural Walkways draws strong attention from readers and analysts.",
    "Lahore Heritage Restoration Project Opens Renovated Walled City Cultural Walkways.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Islamabad Startups Pitch FinTech and AgriTech Solutions to Overseas Pakistani Investors",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Islamabad Startups Pitch FinTech and AgriTech Solutions to Overseas Pakistani Investors draws strong attention from readers and analysts.",
    "Islamabad Startups Pitch FinTech and AgriTech Solutions to Overseas Pakistani Investors.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Pakistan Solar Energy Adoption Surges as Commercial Markets Shift to Clean Power",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Pakistan Solar Energy Adoption Surges as Commercial Markets Shift to Clean Power draws strong attention from readers and analysts.",
    "Pakistan Solar Energy Adoption Surges as Commercial Markets Shift to Clean Power.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Direct Air Cargo Corridors Boost Fresh Mango and Textile Exports From South Asia",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Direct Air Cargo Corridors Boost Fresh Mango and Textile Exports From South Asia draws strong attention from readers and analysts.",
    "Direct Air Cargo Corridors Boost Fresh Mango and Textile Exports From South Asia.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Overseas Pakistani Remittances Reach New Monthly High Supporting Foreign Reserves",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Overseas Pakistani Remittances Reach New Monthly High Supporting Foreign Reserves draws strong attention from readers and analysts.",
    "Overseas Pakistani Remittances Reach New Monthly High Supporting Foreign Reserves.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "South Asian Literary Festival Brings Authors and Poets Together in Washington D.C.",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: South Asian Literary Festival Brings Authors and Poets Together in Washington D.C. draws strong attention from readers and analysts.",
    "South Asian Literary Festival Brings Authors and Poets Together in Washington D.C..\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Karachi Port Trust Accelerates Automated Container Clearance to Cut Shipping Delays",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Karachi Port Trust Accelerates Automated Container Clearance to Cut Shipping Delays draws strong attention from readers and analysts.",
    "Karachi Port Trust Accelerates Automated Container Clearance to Cut Shipping Delays.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Regional Universities Launch Joint Climate Resilience Research Fellowship",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Regional Universities Launch Joint Climate Resilience Research Fellowship draws strong attention from readers and analysts.",
    "Regional Universities Launch Joint Climate Resilience Research Fellowship.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Peshawar and Quetta Tech Incubators Train Thousands of Young Freelance Developers",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Peshawar and Quetta Tech Incubators Train Thousands of Young Freelance Developers draws strong attention from readers and analysts.",
    "Peshawar and Quetta Tech Incubators Train Thousands of Young Freelance Developers.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Gwadar Maritime Trade Forums Highlight Regional Logistics and Coastal Tourism",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: Gwadar Maritime Trade Forums Highlight Regional Logistics and Coastal Tourism draws strong attention from readers and analysts.",
    "Gwadar Maritime Trade Forums Highlight Regional Logistics and Coastal Tourism.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "South Asian Classical Music Evening Draws Full House in Fairfax, Virginia",
    "South Asia",
    "Asim Siddiqui",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on south asia developments: South Asian Classical Music Evening Draws Full House in Fairfax, Virginia draws strong attention from readers and analysts.",
    "South Asian Classical Music Evening Draws Full House in Fairfax, Virginia.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping South Asia news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "United Nations Climate Delegates Push for Faster Clean-Energy Financing in Developing Nations",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: United Nations Climate Delegates Push for Faster Clean-Energy Financing in Developing Nations draws strong attention from readers and analysts.",
    "United Nations Climate Delegates Push for Faster Clean-Energy Financing in Developing Nations.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Gulf Cooperation Council Nations Expand Joint Digital Trade and Visa Initiatives",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: Gulf Cooperation Council Nations Expand Joint Digital Trade and Visa Initiatives draws strong attention from readers and analysts.",
    "Gulf Cooperation Council Nations Expand Joint Digital Trade and Visa Initiatives.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "European Central Bank Signals Cautious Path on Interest Rates Heading Into 2027",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: European Central Bank Signals Cautious Path on Interest Rates Heading Into 2027 draws strong attention from readers and analysts.",
    "European Central Bank Signals Cautious Path on Interest Rates Heading Into 2027.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Global Maritime Insurers Update Red Sea and Indian Ocean Shipping Risk Advisories",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: Global Maritime Insurers Update Red Sea and Indian Ocean Shipping Risk Advisories draws strong attention from readers and analysts.",
    "Global Maritime Insurers Update Red Sea and Indian Ocean Shipping Risk Advisories.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "G20 Finance Ministers Meet to Coordinate Cross-Border Tax and Digital Payment Rules",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: G20 Finance Ministers Meet to Coordinate Cross-Border Tax and Digital Payment Rules draws strong attention from readers and analysts.",
    "G20 Finance Ministers Meet to Coordinate Cross-Border Tax and Digital Payment Rules.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Middle East Renewable Mega-Projects Attract International Sovereign Wealth Backing",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: Middle East Renewable Mega-Projects Attract International Sovereign Wealth Backing draws strong attention from readers and analysts.",
    "Middle East Renewable Mega-Projects Attract International Sovereign Wealth Backing.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "ASEAN Trade Bloc Finalizes Upgraded E-Commerce and Customs Interoperability Pact",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: ASEAN Trade Bloc Finalizes Upgraded E-Commerce and Customs Interoperability Pact draws strong attention from readers and analysts.",
    "ASEAN Trade Bloc Finalizes Upgraded E-Commerce and Customs Interoperability Pact.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "London Diplomatic Forum Examines Commonwealth Trade Opportunities for Emerging Markets",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: London Diplomatic Forum Examines Commonwealth Trade Opportunities for Emerging Markets draws strong attention from readers and analysts.",
    "London Diplomatic Forum Examines Commonwealth Trade Opportunities for Emerging Markets.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Global Grain and Fertilizer Markets Stabilize Following Strong Northern Hemisphere Harvests",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: Global Grain and Fertilizer Markets Stabilize Following Strong Northern Hemisphere Harvests draws strong attention from readers and analysts.",
    "Global Grain and Fertilizer Markets Stabilize Following Strong Northern Hemisphere Harvests.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "International Aviation Regulators Approve Next-Generation Sustainable Jet Fuel Targets",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: International Aviation Regulators Approve Next-Generation Sustainable Jet Fuel Targets draws strong attention from readers and analysts.",
    "International Aviation Regulators Approve Next-Generation Sustainable Jet Fuel Targets.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "African Continental Free Trade Area Launches Pan-Regional Settlement Pilot",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: African Continental Free Trade Area Launches Pan-Regional Settlement Pilot draws strong attention from readers and analysts.",
    "African Continental Free Trade Area Launches Pan-Regional Settlement Pilot.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Global Think Tanks Urge Stronger Diplomatic Channels on Water Security in Asia",
    "World",
    "Shehla Khan",
    "/images/world.jpg",
    0,
    0,
    "Capital TV Washington coverage on world developments: Global Think Tanks Urge Stronger Diplomatic Channels on Water Security in Asia draws strong attention from readers and analysts.",
    "Global Think Tanks Urge Stronger Diplomatic Channels on Water Security in Asia.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping World news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "U.S. Retail Sales Beat Forecasts as Holiday Online Shopping Hits Record Mobile Share",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: U.S. Retail Sales Beat Forecasts as Holiday Online Shopping Hits Record Mobile Share draws strong attention from readers and analysts.",
    "U.S. Retail Sales Beat Forecasts as Holiday Online Shopping Hits Record Mobile Share.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Pakistani-American Entrepreneurs Launch Venture Network Supporting DMV Startups",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Pakistani-American Entrepreneurs Launch Venture Network Supporting DMV Startups draws strong attention from readers and analysts.",
    "Pakistani-American Entrepreneurs Launch Venture Network Supporting DMV Startups.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Global Supply Chains Shift Toward Dual-Sourcing Across South and Southeast Asia",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Global Supply Chains Shift Toward Dual-Sourcing Across South and Southeast Asia draws strong attention from readers and analysts.",
    "Global Supply Chains Shift Toward Dual-Sourcing Across South and Southeast Asia.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Small Business Owners Turn to WhatsApp Automation to Boost Customer Conversion",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Small Business Owners Turn to WhatsApp Automation to Boost Customer Conversion draws strong attention from readers and analysts.",
    "Small Business Owners Turn to WhatsApp Automation to Boost Customer Conversion.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Commercial Real Estate Developers Convert Aging Office Towers Into Mixed-Use Housing",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Commercial Real Estate Developers Convert Aging Office Towers Into Mixed-Use Housing draws strong attention from readers and analysts.",
    "Commercial Real Estate Developers Convert Aging Office Towers Into Mixed-Use Housing.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Freelance Economy Report Shows Rapid Rise in Cross-Border Web and Video Agencies",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Freelance Economy Report Shows Rapid Rise in Cross-Border Web and Video Agencies draws strong attention from readers and analysts.",
    "Freelance Economy Report Shows Rapid Rise in Cross-Border Web and Video Agencies.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Gold and Treasury Yields Fluctuate as Investors Await Fresh U.S. Inflation Data",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Gold and Treasury Yields Fluctuate as Investors Await Fresh U.S. Inflation Data draws strong attention from readers and analysts.",
    "Gold and Treasury Yields Fluctuate as Investors Await Fresh U.S. Inflation Data.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Halal Food and Specialty Grocery Chains Expand Footprint Across Virginia and Maryland",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Halal Food and Specialty Grocery Chains Expand Footprint Across Virginia and Maryland draws strong attention from readers and analysts.",
    "Halal Food and Specialty Grocery Chains Expand Footprint Across Virginia and Maryland.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Logistics Firms Adopt Predictive Route Software to Lower Last-Mile Fuel Costs",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Logistics Firms Adopt Predictive Route Software to Lower Last-Mile Fuel Costs draws strong attention from readers and analysts.",
    "Logistics Firms Adopt Predictive Route Software to Lower Last-Mile Fuel Costs.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Women-Led Small Businesses Record Fastest Post-2025 Revenue Growth in Mid-Atlantic",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Women-Led Small Businesses Record Fastest Post-2025 Revenue Growth in Mid-Atlantic draws strong attention from readers and analysts.",
    "Women-Led Small Businesses Record Fastest Post-2025 Revenue Growth in Mid-Atlantic.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Cross-Border Remittance Apps Cut Transfer Fees Through Instant Rail Partnerships",
    "Business",
    "Iftikhar Ali",
    "/images/business.jpg",
    0,
    0,
    "Capital TV Washington coverage on business developments: Cross-Border Remittance Apps Cut Transfer Fees Through Instant Rail Partnerships draws strong attention from readers and analysts.",
    "Cross-Border Remittance Apps Cut Transfer Fees Through Instant Rail Partnerships.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Business news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "AI Video Editing Tools Transform Independent Newsrooms and Short-Form Creators",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: AI Video Editing Tools Transform Independent Newsrooms and Short-Form Creators draws strong attention from readers and analysts.",
    "AI Video Editing Tools Transform Independent Newsrooms and Short-Form Creators.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Next-Generation Solid-State Batteries Promise 10-Minute Fast Charging for EVs",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Next-Generation Solid-State Batteries Promise 10-Minute Fast Charging for EVs draws strong attention from readers and analysts.",
    "Next-Generation Solid-State Batteries Promise 10-Minute Fast Charging for EVs.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Cybersecurity Experts Warn Small Businesses to Enable Passkeys and Zero-Trust Logins",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Cybersecurity Experts Warn Small Businesses to Enable Passkeys and Zero-Trust Logins draws strong attention from readers and analysts.",
    "Cybersecurity Experts Warn Small Businesses to Enable Passkeys and Zero-Trust Logins.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Open-Source Web Frameworks Simplify Full-Stack Deployment for Solo Developers",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Open-Source Web Frameworks Simplify Full-Stack Deployment for Solo Developers draws strong attention from readers and analysts.",
    "Open-Source Web Frameworks Simplify Full-Stack Deployment for Solo Developers.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Satellite Broadband Providers Expand High-Speed Rural Coverage Across South Asia",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Satellite Broadband Providers Expand High-Speed Rural Coverage Across South Asia draws strong attention from readers and analysts.",
    "Satellite Broadband Providers Expand High-Speed Rural Coverage Across South Asia.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Cloud Computing Giants Invest Billions in Geothermal and Solar Data Centers",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Cloud Computing Giants Invest Billions in Geothermal and Solar Data Centers draws strong attention from readers and analysts.",
    "Cloud Computing Giants Invest Billions in Geothermal and Solar Data Centers.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Humanoid Warehouse Robots Begin Commercial Pilots at Major Logistics Hubs",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Humanoid Warehouse Robots Begin Commercial Pilots at Major Logistics Hubs draws strong attention from readers and analysts.",
    "Humanoid Warehouse Robots Begin Commercial Pilots at Major Logistics Hubs.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Smartphone Makers Roll Out On-Device Real-Time Urdu and English Translation",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Smartphone Makers Roll Out On-Device Real-Time Urdu and English Translation draws strong attention from readers and analysts.",
    "Smartphone Makers Roll Out On-Device Real-Time Urdu and English Translation.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Digital Journalism Platforms Adopt Content Credentials to Verify Authentic Photos",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Digital Journalism Platforms Adopt Content Credentials to Verify Authentic Photos draws strong attention from readers and analysts.",
    "Digital Journalism Platforms Adopt Content Credentials to Verify Authentic Photos.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Quantum Computing Labs Report Breakthrough in Error-Correction Stability",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Quantum Computing Labs Report Breakthrough in Error-Correction Stability draws strong attention from readers and analysts.",
    "Quantum Computing Labs Report Breakthrough in Error-Correction Stability.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Low-Code Admin Dashboards Empower Local Media Outlets to Publish Faster",
    "Technology",
    "Muhammad Luqman",
    "/images/tech.jpg",
    0,
    0,
    "Capital TV Washington coverage on technology developments: Low-Code Admin Dashboards Empower Local Media Outlets to Publish Faster draws strong attention from readers and analysts.",
    "Low-Code Admin Dashboards Empower Local Media Outlets to Publish Faster.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Technology news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Cardiologists Highlight Daily Brisk Walking as Most Effective Preventive Heart Habit",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Cardiologists Highlight Daily Brisk Walking as Most Effective Preventive Heart Habit draws strong attention from readers and analysts.",
    "Cardiologists Highlight Daily Brisk Walking as Most Effective Preventive Heart Habit.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Telemedicine Clinics Bridge Specialist Care Gaps Between U.S. Doctors and Rural Clinics",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Telemedicine Clinics Bridge Specialist Care Gaps Between U.S. Doctors and Rural Clinics draws strong attention from readers and analysts.",
    "Telemedicine Clinics Bridge Specialist Care Gaps Between U.S. Doctors and Rural Clinics.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Nutrition Study Links Traditional Lentils, Greens, and Yogurt to Stronger Gut Health",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Nutrition Study Links Traditional Lentils, Greens, and Yogurt to Stronger Gut Health draws strong attention from readers and analysts.",
    "Nutrition Study Links Traditional Lentils, Greens, and Yogurt to Stronger Gut Health.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Sleep Specialists Warn Late-Night Phone Scrolling Disrupts Deep Memory Recovery",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Sleep Specialists Warn Late-Night Phone Scrolling Disrupts Deep Memory Recovery draws strong attention from readers and analysts.",
    "Sleep Specialists Warn Late-Night Phone Scrolling Disrupts Deep Memory Recovery.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Community Health Fairs in Northern Virginia Offer Free Diabetes and Blood Pressure Checks",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Community Health Fairs in Northern Virginia Offer Free Diabetes and Blood Pressure Checks draws strong attention from readers and analysts.",
    "Community Health Fairs in Northern Virginia Offer Free Diabetes and Blood Pressure Checks.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Pediatricians Share Practical Screen-Time Guidelines for School-Age Children",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Pediatricians Share Practical Screen-Time Guidelines for School-Age Children draws strong attention from readers and analysts.",
    "Pediatricians Share Practical Screen-Time Guidelines for School-Age Children.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Mental Wellness Advocates Encourage Open Workplace Conversations About Burnout",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Mental Wellness Advocates Encourage Open Workplace Conversations About Burnout draws strong attention from readers and analysts.",
    "Mental Wellness Advocates Encourage Open Workplace Conversations About Burnout.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Medical Researchers Advance Early Non-Invasive Screening Tests for Metabolic Disorders",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Medical Researchers Advance Early Non-Invasive Screening Tests for Metabolic Disorders draws strong attention from readers and analysts.",
    "Medical Researchers Advance Early Non-Invasive Screening Tests for Metabolic Disorders.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Winter Immunity Guide: Hydration, Vitamin D, and Balanced Whole-Food Meals",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Winter Immunity Guide draws strong attention from readers and analysts.",
    "Winter Immunity Guide: Hydration, Vitamin D, and Balanced Whole-Food Meals.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Hospital Networks Deploy AI Triage Assistants to Reduce Emergency Room Wait Times",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Hospital Networks Deploy AI Triage Assistants to Reduce Emergency Room Wait Times draws strong attention from readers and analysts.",
    "Hospital Networks Deploy AI Triage Assistants to Reduce Emergency Room Wait Times.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Outdoor Running and Walking Clubs Double Membership Across Suburban Communities",
    "Health",
    "Sahrish Mahmood",
    "/images/health.jpg",
    0,
    0,
    "Capital TV Washington coverage on health developments: Outdoor Running and Walking Clubs Double Membership Across Suburban Communities draws strong attention from readers and analysts.",
    "Outdoor Running and Walking Clubs Double Membership Across Suburban Communities.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Health news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Pakistan Cricket Selectors Back Fearless Young Top-Order Batters Ahead of 2027 Tour",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Pakistan Cricket Selectors Back Fearless Young Top-Order Batters Ahead of 2027 Tour draws strong attention from readers and analysts.",
    "Pakistan Cricket Selectors Back Fearless Young Top-Order Batters Ahead of 2027 Tour.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Major League Cricket Announces Expanded Youth Academies Across Virginia and Texas",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Major League Cricket Announces Expanded Youth Academies Across Virginia and Texas draws strong attention from readers and analysts.",
    "Major League Cricket Announces Expanded Youth Academies Across Virginia and Texas.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Under-23 Football Stars Deliver Thrilling Knockout Finishes Under Stadium Floodlights",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Under-23 Football Stars Deliver Thrilling Knockout Finishes Under Stadium Floodlights draws strong attention from readers and analysts.",
    "Under-23 Football Stars Deliver Thrilling Knockout Finishes Under Stadium Floodlights.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "South Asian Squash Players Climb World Rankings With Aggressive Fitness Regimens",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: South Asian Squash Players Climb World Rankings With Aggressive Fitness Regimens draws strong attention from readers and analysts.",
    "South Asian Squash Players Climb World Rankings With Aggressive Fitness Regimens.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Women's International Cricket Draws Record Television and Digital Streaming Audiences",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Women's International Cricket Draws Record Television and Digital Streaming Audiences draws strong attention from readers and analysts.",
    "Women's International Cricket Draws Record Television and Digital Streaming Audiences.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "D.C. Regional Community Cricket League Crowns Champions in Packed Weekend Final",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: D.C. Regional Community Cricket League Crowns Champions in Packed Weekend Final draws strong attention from readers and analysts.",
    "D.C. Regional Community Cricket League Crowns Champions in Packed Weekend Final.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Olympic Track Coaches Embrace Biomechanical Sensors to Prevent Athlete Injuries",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Olympic Track Coaches Embrace Biomechanical Sensors to Prevent Athlete Injuries draws strong attention from readers and analysts.",
    "Olympic Track Coaches Embrace Biomechanical Sensors to Prevent Athlete Injuries.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Global Tennis Tour Introduces Shorter Recovery Windows and Smarter Heat Rules",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Global Tennis Tour Introduces Shorter Recovery Windows and Smarter Heat Rules draws strong attention from readers and analysts.",
    "Global Tennis Tour Introduces Shorter Recovery Windows and Smarter Heat Rules.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Domestic T20 Leagues Showcase Emerging Express Pacers From Karachi and Lahore",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Domestic T20 Leagues Showcase Emerging Express Pacers From Karachi and Lahore draws strong attention from readers and analysts.",
    "Domestic T20 Leagues Showcase Emerging Express Pacers From Karachi and Lahore.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Youth Sports Nonprofits Expand Free Weekend Coaching Clinics in Maryland and Virginia",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Youth Sports Nonprofits Expand Free Weekend Coaching Clinics in Maryland and Virginia draws strong attention from readers and analysts.",
    "Youth Sports Nonprofits Expand Free Weekend Coaching Clinics in Maryland and Virginia.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Esports Tournaments Join Major Collegiate Athletic Programs Across North America",
    "Sports",
    "Kiran Asim",
    "/images/sports.jpg",
    0,
    0,
    "Capital TV Washington coverage on sports developments: Esports Tournaments Join Major Collegiate Athletic Programs Across North America draws strong attention from readers and analysts.",
    "Esports Tournaments Join Major Collegiate Athletic Programs Across North America.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Sports news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Opinion: Why Diaspora Media Voices Matter More Than Ever in Modern Journalism",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Opinion draws strong attention from readers and analysts.",
    "Opinion: Why Diaspora Media Voices Matter More Than Ever in Modern Journalism.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Editorial: Investing in Youth Digital Skills Is South Asia's Fastest Economic Lever",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Editorial draws strong attention from readers and analysts.",
    "Editorial: Investing in Youth Digital Skills Is South Asia's Fastest Economic Lever.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Commentary: Building Bridges Between Generations in Immigrant Households",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Commentary draws strong attention from readers and analysts.",
    "Commentary: Building Bridges Between Generations in Immigrant Households.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Perspective: Moving From Social Media Noise Back to Verified Community Reporting",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Perspective draws strong attention from readers and analysts.",
    "Perspective: Moving From Social Media Noise Back to Verified Community Reporting.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Opinion: How Small Local Businesses Anchor Neighborhood Resilience",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Opinion draws strong attention from readers and analysts.",
    "Opinion: How Small Local Businesses Anchor Neighborhood Resilience.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Editorial: Climate Adaptation Must Start at the Municipal and Neighborhood Level",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Editorial draws strong attention from readers and analysts.",
    "Editorial: Climate Adaptation Must Start at the Municipal and Neighborhood Level.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Commentary: Why Mentorship Matters More Than Degrees in the Modern Tech Economy",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Commentary draws strong attention from readers and analysts.",
    "Commentary: Why Mentorship Matters More Than Degrees in the Modern Tech Economy.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Perspective: Preserving Mother Tongues and Cultural Heritage in the Digital Age",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Perspective draws strong attention from readers and analysts.",
    "Perspective: Preserving Mother Tongues and Cultural Heritage in the Digital Age.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Opinion: Constructive Civic Dialogue Starts With Listening Across Differences",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Opinion draws strong attention from readers and analysts.",
    "Opinion: Constructive Civic Dialogue Starts With Listening Across Differences.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ],
  [
    "Editorial: The Future of News Belongs to Independent, Reader-Focused Portals",
    "Opinion",
    "Huma Nisar",
    "/images/southasia.jpg",
    0,
    0,
    "Capital TV Washington coverage on opinion developments: Editorial draws strong attention from readers and analysts.",
    "Editorial: The Future of News Belongs to Independent, Reader-Focused Portals.\n\nCorrespondents and analysts speaking with Capital TV Washington noted that this development reflects broader shifts shaping Opinion news and community priorities in late 2026.\n\nCommunity leaders, industry specialists, and readers continue to follow the story closely as new updates emerge from Washington, D.C. and South Asia."
  ]
];

const CTV_VIDEOS = [
  [
    "SABCVA: Empowering Future Leaders & Entrepreneurs | Capital TV Washington",
    "TdlwhMZ_X4c",
    "Business",
    1
  ],
  [
    "Sindhi Cultural Day 2026 in Virginia, USA | Special Report",
    "WmITq8PvI7U",
    "South Asia",
    2
  ],
  [
    "Exclusive Interview: Quaid-i-Azam Foundation Houston | Asim Siddiqui",
    "C4mGKTQzy6g",
    "South Asia",
    3
  ],
  [
    "Pakistan-Saudi Defense Alliance & Regional Geopolitics | Shehla Khan",
    "_crvlJTCMW8",
    "World",
    4
  ],
  [
    "Straight Talk with Anees Farooqui | U.S. Court Sentencing Analysis",
    "pMrjpn2Mc8U",
    "U.S.",
    5
  ]
];

function makeSlug(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

(async () => {
  const SQL = await initSqlJs();
  if (!fs.existsSync(DB_PATH)) {
    console.error("ERROR: database.sqlite nahi mili! Pehle ek baar 'npm start' chala kar server start karein.");
    process.exit(1);
  }

  const db = new SQL.Database(fs.readFileSync(DB_PATH));

  function queryOne(sql, params = []) {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const row = stmt.step() ? stmt.getAsObject() : null;
    stmt.free();
    return row;
  }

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

  let addedArticles = 0;
  for (const [title, cat, author, img, feat, trend, excerpt, body] of ARTICLES) {
    const exists = queryOne("SELECT id FROM articles WHERE title = ?", [title]);
    if (!exists) {
      db.run(
        `INSERT INTO articles (title, slug, excerpt, body, image_url, category_id, author_name, is_featured, is_trending)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [title, makeSlug(title), excerpt, body, img, getCatId(cat), author, feat, trend]
      );
      addedArticles++;
    }
  }

  let ch = queryOne("SELECT id FROM youtube_channels WHERE channel_name LIKE '%Capital%'");
  if (!ch) {
    db.run(
      "INSERT INTO youtube_channels (channel_name, channel_url, category_id, is_active) VALUES (?, ?, ?, 1)",
      ["Capital TV Washington", "https://www.youtube.com/@CapitalTVWashington", getCatId("U.S.")]
    );
    ch = queryOne("SELECT id FROM youtube_channels WHERE channel_name = 'Capital TV Washington'");
  }

  // Remove old dummy demo videos
  db.run("DELETE FROM youtube_videos WHERE youtube_video_id IN ('M7lc1UVf-VE', 'aqz-KE-bpKQ', 'ysz5S6PUM-U')");

  let addedVideos = 0;
  for (const [title, vid, cat, order] of CTV_VIDEOS) {
    const exists = queryOne("SELECT id FROM youtube_videos WHERE youtube_video_id = ?", [vid]);
    if (!exists) {
      db.run(
        `INSERT INTO youtube_videos (title, youtube_video_id, channel_id, category_id, thumbnail_url, is_featured, display_order)
         VALUES (?, ?, ?, ?, ?, 1, ?)`,
        [title, vid, ch.id, getCatId(cat), `https://img.youtube.com/vi/${vid}/hqdefault.jpg`, order]
      );
      addedVideos++;
    }
  }

  fs.writeFileSync(DB_PATH, Buffer.from(db.export()));
  const totalArts = queryOne("SELECT COUNT(*) AS c FROM articles").c;
  const totalVids = queryOne("SELECT COUNT(*) AS c FROM youtube_videos").c;
  console.log("==================================================");
  console.log(`SUCCESS! ${addedArticles} naye articles aur ${addedVideos} Capital TV videos add ho gaye!`);
  console.log(`Total Articles in Database: ${totalArts}`);
  console.log(`Total Videos in Database:   ${totalVids}`);
  console.log("Ab 'npm start' chalayein aur http://localhost:3000 refresh karein!");
  console.log("==================================================");
})();