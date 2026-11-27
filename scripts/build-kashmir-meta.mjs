import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, createWriteStream } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "meta", "himachal_special");
const dest = join(root, "meta", "kashmir");
const LANDING_URL = "https://unotrips.com/meta/kashmir/";

const REMOTE_IMG = {
  hero: "https://ptwholidays.in/Kashmir-hero-image.jpg",
  classic: "https://ptwholidays.in/Kashmir-Classic.jpg",
  sonamarg: "https://ptwholidays.in/Kashmir-Sonamarg.jpg",
  ladakh: "https://ptwholidays.in/Kashmir-Ladakh-Combo.jpg",
  honeymoon: "https://ptwholidays.in/Kashmir-Honeymoon-Package-1.jpg",
  family: "https://ptwholidays.in/Kashmir-Family-Package.jpg",
  luxury: "https://ptwholidays.in/Kashmir-Luxury-Experience.jpg",
};

const IMG = {
  hero: "img/kashmir-hero.jpg",
  classic: "img/kashmir-classic.jpg",
  sonamarg: "img/kashmir-sonamarg.jpg",
  ladakh: "img/kashmir-ladakh.jpg",
  honeymoon: "img/kashmir-honeymoon.jpg",
  family: "img/kashmir-family.jpg",
  luxury: "img/kashmir-luxury.jpg",
};

async function download(url, outPath) {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 UnoTripsMetaBuilder/1.0" },
  });
  if (!res.ok) throw new Error("download failed " + res.status + " " + url);
  await pipeline(Readable.fromWeb(res.body), createWriteStream(outPath));
  console.log("downloaded", outPath);
}

function routeHtml(stops) {
  return stops
    .map((s, i) => (i === 0 ? "<span>" + s + "</span>" : ' <i class="fas fa-arrow-right mx-1"></i> <span>' + s + "</span>"))
    .join("");
}

function li(icon, cls, text) {
  return '<li><i class="fas fa-' + icon + " " + cls + '"></i><span>' + text + "</span></li>";
}

function card(pkg) {
  const trending = pkg.trending
    ? '<div class="trending-tag absolute top-4 left-4 z-10 bg-yellow-400 px-3 py-1 rounded flex items-center gap-2 text-xs font-bold text-gray-800"><i class="fas fa-arrow-trend-up"></i><span>TRENDING NOW</span></div>'
    : "";
  const badge = pkg.badge ? '<div class="scarcity-tag">' + pkg.badge + "</div>" : "";
  const itin = pkg.itinerary.map((d) => li("calendar-day", "text-blue-500", d)).join("\n                  ");
  const attr = pkg.attractions.map((a) => li("star", "text-yellow-500", a)).join("\n                  ");
  return (
    '      <div id="' + pkg.id + '" class="package-card bg-white rounded-2xl shadow-card mb-6 overflow-hidden border border-gray-100' +
    (pkg.trending || pkg.badge ? " relative" : "") +
    '">\n        ' + badge + "\n        " + trending +
    '\n        <div class="flex flex-col md:flex-row">\n          <div class="package-image md:w-1/2 h-64 md:h-auto relative">\n            <img src="' +
    pkg.image + '" alt="' + pkg.alt + '" class="w-full h-full object-cover" width="600" height="400" loading="lazy" decoding="async" fetchpriority="low" />\n          </div>\n          <div class="package-details md:w-1/2 p-6">\n            <div class="mb-2"><span class="text-sm font-semibold text-gray-600">' +
    pkg.nights + '</span></div>\n            <div class="mb-3 text-sm text-gray-600">' + routeHtml(pkg.route) +
    '</div>\n            <h3 class="package-title font-bold text-gray-800 mb-4">' + pkg.title + "</h3>\n            " +
    (pkg.subtitle ? '<p class="text-sm text-gray-500 mb-3">' + pkg.subtitle + "</p>" : "") +
    '\n            <div class="mb-4">\n              <div class="flex flex-wrap gap-3 inclusions-text">\n                <div class="flex items-center gap-1"><i class="fas fa-check-circle text-green-600"></i><span>Stay</span></div>\n                <div class="flex items-center gap-1"><i class="fas fa-check-circle text-green-600"></i><span>Breakfast</span></div>\n                <div class="flex items-center gap-1"><i class="fas fa-check-circle text-green-600"></i><span>Sightseeing</span></div>\n                <div class="flex items-center gap-1"><i class="fas fa-check-circle text-green-600"></i><span>Transfers</span></div>\n                <div class="flex items-center gap-1"><i class="fas fa-check-circle text-green-600"></i><span>Trip Assistance</span></div>\n                <div class="flex items-center gap-1"><i class="fas fa-times-circle text-red-500"></i><span>Flights</span><span class="ml-1 px-2 py-0.5 bg-orange-500 text-white text-xs rounded">Additional</span></div>\n              </div>\n            </div>\n            <div class="mb-4 space-y-2">\n              <button class="collapsible-btn w-full text-left flex items-center justify-between py-2 text-sm font-semibold text-gray-700" onclick="toggleCollapsible(this)"><span>BRIEF ITINERARY</span><i class="fas fa-chevron-down transition-transform"></i></button>\n              <div class="collapsible-content hidden text-sm text-gray-600 pl-4"><ul class="itinerary-list">' +
    itin +
    '</ul></div>\n              <button class="collapsible-btn w-full text-left flex items-center justify-between py-2 text-sm font-semibold text-gray-700" onclick="toggleCollapsible(this)"><span>KEY ATTRACTIONS</span><i class="fas fa-chevron-down transition-transform"></i></button>\n              <div class="collapsible-content hidden text-sm text-gray-600 pl-4"><ul class="attractions-list">' +
    attr +
    '</ul></div>\n            </div>\n            <div class="package-card-actions mt-4 flex flex-wrap items-center gap-3">\n              <a href="https://wa.me/917876505119" target="_blank" rel="noopener" class="package-card-btn package-card-btn-whatsapp"><i class="fab fa-whatsapp"></i><span>WhatsApp</span></a>\n              <a href="tel:+917876505119" class="package-card-btn package-card-btn-call"><i class="fas fa-phone"></i><span>Call Now</span></a>\n              <button type="button" class="package-card-btn package-card-btn-enquire package-enquire-btn" data-package-title="' +
    pkg.title + '"><i class="fas fa-paper-plane"></i><span>Enquire Now</span></button>\n            </div>\n          </div>\n        </div>\n      </div>'
  );
}

const packages = [
  { id: "kashmir-classic", nights: "5 NIGHTS 6 DAYS", route: ["Srinagar", "Gulmarg", "Pahalgam"], title: "Kashmir Classic", subtitle: "Dal Lake, Gulmarg &amp; Pahalgam", image: IMG.classic, alt: "Kashmir Classic Tour Package", trending: true, itinerary: ["Day 1: Arrival in Srinagar &amp; Shikara ride on Dal Lake", "Day 2: Srinagar sightseeing - Mughal Gardens &amp; Old City", "Day 3: Day trip to Gulmarg Gondola", "Day 4: Transfer to Pahalgam &amp; valley walk", "Day 5: Pahalgam leisure / Betaab Valley", "Day 6: Return to Srinagar &amp; departure"], attractions: ["Dal Lake Shikara Ride", "Gulmarg Gondola Ride", "Pahalgam Valley Walk", "Mughal Garden Visit"] },
  { id: "kashmir-sonamarg", nights: "6 NIGHTS 7 DAYS", route: ["Srinagar", "Sonamarg", "Pahalgam"], title: "Kashmir + Sonamarg", subtitle: "The Complete Valley Experience", image: IMG.sonamarg, alt: "Kashmir Sonamarg Tour Package", itinerary: ["Day 1: Arrival in Srinagar &amp; houseboat / hotel check-in", "Day 2: Shikara sunrise on Dal Lake &amp; Mughal Gardens", "Day 3: Full day Sonamarg &amp; Thajiwas Glacier", "Day 4: Gulmarg Gondola experience", "Day 5: Transfer to Pahalgam - Betaab Valley", "Day 6: Pahalgam leisure &amp; Srinagar Old City walk", "Day 7: Departure"], attractions: ["Sonamarg Thajiwas Glacier", "Shikara Sunrise on Dal", "Betaab Valley Pahalgam", "Srinagar Old City Walk"] },
  { id: "kashmir-ladakh-combo", nights: "9 NIGHTS 10 DAYS", route: ["Srinagar", "Leh", "Nubra Valley", "Pangong Lake"], title: "Kashmir + Ladakh Combo", subtitle: "Two Himalayan Paradises", image: IMG.ladakh, alt: "Kashmir Ladakh Combo Tour", itinerary: ["Day 1: Arrival Srinagar &amp; Dal Lake houseboat stay", "Day 2: Srinagar sightseeing", "Day 3: Srinagar to Leh highway drive", "Day 4: Leh acclimatization &amp; local monasteries", "Day 5: Nubra Valley safari via Khardung La", "Day 6: Nubra leisure / Diskit", "Day 7: Pangong Lake overnight", "Day 8: Return to Leh", "Day 9: Leh free day / shopping", "Day 10: Departure"], attractions: ["Srinagar to Leh Highway", "Pangong Lake Visit", "Dal Lake Houseboat Stay", "Nubra Valley Safari"] },
  { id: "kashmir-honeymoon-package", nights: "5 NIGHTS 6 DAYS", route: ["Srinagar", "Dal Lake", "Gulmarg"], title: "Kashmir Honeymoon Package", subtitle: "Romance in Paradise", image: IMG.honeymoon, alt: "Kashmir Honeymoon Package", badge: "Romantic", itinerary: ["Day 1: Arrival &amp; luxury houseboat welcome on Dal Lake", "Day 2: Private sunset Shikara &amp; Mughal Gardens", "Day 3: Couple gondola experience at Gulmarg", "Day 4: Tulip Garden / local Srinagar romance day", "Day 5: Leisure &amp; couple photoshoot points", "Day 6: Departure"], attractions: ["Luxury Houseboat on Dal Lake", "Private Shikara at Sunset", "Tulip Garden Visit", "Couple Gondola at Gulmarg"] },
  { id: "kashmir-family-package", nights: "6 NIGHTS 7 DAYS", route: ["Srinagar", "Gulmarg", "Pahalgam"], title: "Kashmir Family Package", subtitle: "Memories in the Valley", image: IMG.family, alt: "Kashmir Family Package", badge: "Family Special", itinerary: ["Day 1: Arrival Srinagar &amp; family houseboat / hotel stay", "Day 2: Dal Lake Shikara &amp; floating market", "Day 3: Gulmarg snow / meadow activities", "Day 4: Transfer to Pahalgam", "Day 5: Pahalgam pony ride &amp; family picnic spots", "Day 6: Srinagar street food tour &amp; shopping", "Day 7: Departure"], attractions: ["Houseboat Stay for Family", "Gulmarg Snow Activities", "Pahalgam Pony Ride", "Srinagar Street Food Tour"] },
  { id: "kashmir-luxury-experience", nights: "6 NIGHTS 7 DAYS", route: ["Srinagar", "Dal Lake", "Mughal Gardens"], title: "Kashmir Luxury Experience", subtitle: "Exclusive Valley Indulgence", image: IMG.luxury, alt: "Kashmir Luxury Experience", badge: "Premium", itinerary: ["Day 1: Arrival &amp; 5-star / heritage hotel check-in", "Day 2: Private Dal Lake cruise &amp; butler service", "Day 3: Exclusive Mughal Gardens private tour", "Day 4: Gulmarg premium gondola experience", "Day 5: Leisure spa / curated Srinagar experiences", "Day 6: Free day with personal assistance", "Day 7: Departure"], attractions: ["5-Star Heritage Hotel Stay", "Private Dal Lake Cruise", "Exclusive Mughal Garden Tour", "Personal Butler Service"] },
];

if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true, filter: (p) => !p.endsWith("img.zip") });
mkdirSync(join(dest, "img"), { recursive: true });

await download(REMOTE_IMG.hero, join(dest, IMG.hero));
await download(REMOTE_IMG.classic, join(dest, IMG.classic));
await download(REMOTE_IMG.sonamarg, join(dest, IMG.sonamarg));
await download(REMOTE_IMG.ladakh, join(dest, IMG.ladakh));
await download(REMOTE_IMG.honeymoon, join(dest, IMG.honeymoon));
await download(REMOTE_IMG.family, join(dest, IMG.family));
await download(REMOTE_IMG.luxury, join(dest, IMG.luxury));
writeFileSync(join(dest, "img", "kashmir-hero.webp"), readFileSync(join(dest, IMG.hero)));

let index = readFileSync(join(dest, "index.php"), "utf8");

const introHtml = `
      <div id="about-kashmir-tours" class="my-8 py-8 px-4 md:px-6 bg-gray-50 rounded-2xl border border-gray-100">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-3">Book Kashmir Tour Packages with Uno Trips</h2>
          <p class="text-gray-600 text-sm md:text-base leading-relaxed">
            Plan your Kashmir trip with expert-curated packages covering Dal Lake houseboats, Gulmarg Gondola,
            Pahalgam meadows, Sonamarg glaciers, and romantic Srinagar stays. Get a free customised quote with clear inclusions
            and dedicated travel assistance — perfect for honeymoon couples, families, and Kashmir + Ladakh adventures.
          </p>
          <p class="text-gray-500 text-sm mt-3">Customised to your dates &amp; budget • Transparent pricing • No spam • Best price guarantee</p>
        </div>
      </div>`;

const mainCardsHtml = packages.map((pkg, i) => (i === 2 ? card(pkg) + introHtml : card(pkg))).join("\n\n");
const packagesHtml = `  <!-- Kashmir Packages Section -->
  <section id="packages" class="packages-section py-10 px-4 md:px-6">
    <div class="container mx-auto">
      <h2 class="section-heading text-2xl md:text-3xl font-bold text-gray-800 mb-2">Kashmir Tour Packages 2026</h2>
      <p class="text-gray-500 mb-8 text-sm md:text-base">Dal Lake · Gulmarg · Pahalgam · Sonamarg — handpicked valley itineraries</p>

${mainCardsHtml}
    </div>
  </section>`;

index = index.replace(
  /<!-- Himachal Packages Section -->[\s\S]*?<!-- Mid-page CTA: WhatsApp primary -->/,
  packagesHtml + "\n\n  <!-- Mid-page CTA: WhatsApp primary -->",
);

const BEST_TIME = "The best time to visit Kashmir is April to June for tulips and pleasant weather, July to August for lush valleys, September to October for clear autumn skies, and December to February for snow experiences in Gulmarg.";

const replacements = [
  ["Himachal Pradesh - Shimla Manali Dharamshala", "Kashmir - Srinagar Gulmarg Pahalgam"],
  ["Himachal Pradesh, India", "Jammu & Kashmir, India"],
  ["The best time to visit Himachal is from March to June and September to November for pleasant weather. December to February is ideal for snow and winter activities in Manali and Shimla.", BEST_TIME],
  ["Himachal Tour Query", "Kashmir Tour Query"],
  ["Himachal Tour Packages | Shimla Manali Dharamshala Tour - Uno Trips", "Kashmir Tour Packages | Gulmarg Pahalgam Srinagar Tour - Uno Trips"],
  ["Book best Himachal tour packages - Shimla, Manali, Dharamshala, Kullu. Himachal honeymoon & group tours. Get free quote. Best price guaranteed.", "Book best Kashmir tour packages - Dal Lake, Gulmarg, Pahalgam, Sonamarg. Kashmir honeymoon & family tours. Get free quote. Best price guaranteed."],
  ["himachal tour packages, himachal trip, himachal travel package, shimla manali tour, himachal holiday packages, himachal honeymoon package, himachal group tour, himachal tour price, book himachal tour, himachal vacation package, himachal trip cost, best himachal packages", "kashmir tour packages, kashmir trip, kashmir travel package, srinagar gulmarg pahalgam tour, kashmir holiday packages, kashmir honeymoon package, kashmir family tour, dal lake houseboat, book kashmir tour, best kashmir packages"],
  ["Himachal Tour Packages | Shimla Manali Dharamshala - Uno Trips", "Kashmir Tour Packages | Gulmarg Pahalgam Srinagar - Uno Trips"],
  ["Book best Himachal tour packages - Shimla, Manali, Dharamshala. Get free quote. Best price guaranteed.", "Book best Kashmir tour packages - Gulmarg, Pahalgam, Dal Lake. Get free quote. Best price guaranteed."],
  ['href="img/full_himachal.webp"', 'href="' + IMG.hero + '"'],
  ['href="img/hero.webp"', 'href="' + IMG.hero + '"'],
  ["Uno Trips - Himachal Tour Packages", "Uno Trips - Kashmir Tour Packages"],
  ["Book Himachal tour packages - Shimla, Manali, Dharamshala, Kullu. Himachal honeymoon packages, group tours, custom itineraries.", "Book Kashmir tour packages - Srinagar, Gulmarg, Pahalgam, Sonamarg. Kashmir honeymoon packages, houseboat stays, custom itineraries."],
  ["Himachal Landing Page", "Kashmir Landing Page"],
  ["Himachal Tour Packages", "Kashmir Tour Packages"],
  ["Himachal Honeymoon Specials", "Kashmir Honeymoon Specials"],
  ["Himachal Family Tour Packages", "Kashmir Family Tour Packages"],
  ["Himachal Family Packages", "Kashmir Family Packages"],
  ["Himachal Honeymoon Packages", "Kashmir Honeymoon Packages"],
  ["Himachal Trip", "Kashmir Trip"],
  ["Himachal Tour", "Kashmir Tour"],
  ["Shimla Manali Tour", "Srinagar Gulmarg Tour"],
  ["Himachal Honeymoon Package", "Kashmir Honeymoon Package"],
  ["Himachal Group Tour", "Kashmir Group Tour"],
  ["Himachal tour", "Kashmir tour"],
  ["a Himachal tour package", "a Kashmir tour package"],
  ["Our Himachal tour packages are fully customizable", "Our Kashmir tour packages are fully customizable"],
  ["Our Himachal tour packages", "Our Kashmir tour packages"],
  ["the Himachal tour package", "the Kashmir tour package"],
  ["Yes, Himachal tour packages", "Yes, Kashmir tour packages"],
  ["Are Himachal tour packages", "Are Kashmir tour packages"],
  ["a Himachal tour", "a Kashmir tour"],
  ["visit Himachal", "visit Kashmir"],
  ["Shimla, Manali, Dharamshala, Kullu", "Srinagar, Gulmarg, Pahalgam, Sonamarg"],
  ["Shimla • Manali • Dharamshala • Kullu", "Dal Lake • Gulmarg • Pahalgam • Sonamarg"],
  ["Romantic Shimla • Manali getaways for couples", "Romantic Dal Lake • Gulmarg getaways for couples"],
  ["Safe, kid-friendly Shimla • Manali • Dharamshala trips", "Safe, kid-friendly Srinagar • Gulmarg • Pahalgam trips"],
  ['src="img/full_himachal.webp"', 'src="' + IMG.hero + '"'],
  ['src="img/hero.webp"', 'src="' + IMG.hero + '"'],
  ['src="img/hero-sm.webp"', 'src="' + IMG.hero + '"'],
  ["Best Himachal Tour Packages", "Best Kashmir Tour Packages"],
  ["Explore the Mountains", "Explore Paradise on Earth"],
  ["Explore the land of snow-clad peaks and valleys", "Explore Dal Lake, Gulmarg meadows and Himalayan valleys"],
  ["Loading your journey to the mountains", "Loading your journey to Kashmir"],
  ["amazing Himachal tours. Experience the beauty of snow-clad peaks and valleys", "amazing Kashmir tours. Experience Dal Lake houseboats, Gulmarg and Pahalgam"],
  ["Experience the beauty of snow-clad peaks and valleys with our curated packages.", "Experience Dal Lake houseboats, Gulmarg Gondola and Pahalgam valleys with our curated packages."],
  ["Book Your Himachal Tour", "Book Your Kashmir Tour"],
  ["Book Your Himachal Honeymoon", "Book Your Kashmir Honeymoon"],
  ['name="subjecty" value="Himachal Tour Query "', 'name="subjecty" value="Kashmir Tour Query "'],
  ['name="destinationy" value="Himachal"', 'name="destinationy" value="Kashmir"'],
  ["'destination' => $destination !== '' ? $destination : 'Himachal'", "'destination' => $destination !== '' ? $destination : 'Kashmir'"],
  ["get your Himachal quote in minutes", "get your Kashmir quote in minutes"],
  ["Hi Uno Trips, I want a free quote for Himachal Honeymoon package", "Hi Uno Trips, I want a free quote for Kashmir Honeymoon package"],
  ["Hi Uno Trips, I want a free quote for Himachal", "Hi Uno Trips, I want a free quote for Kashmir"],
  ["Himachal Pradesh", "Kashmir"],
];

for (const [from, to] of replacements) index = index.split(from).join(to);

writeFileSync(join(dest, "index.php"), index, "utf8");

writeFileSync(join(dest, "privacy.html"), `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><meta name="robots" content="noindex, follow" /><title>Privacy Policy - Uno Trips Kashmir Tours</title><link rel="stylesheet" href="style.critical.min.css" /><link rel="stylesheet" href="style.deferred.min.css" /></head>
<body class="bg-white page-body"><header class="site-header text-white py-3 px-4 md:px-6 shadow-lg"><div class="container mx-auto flex items-center justify-between"><a href="index.php"><img src="img/logo.png" alt="Uno Trips" class="h-8 md:h-10 w-auto" width="120" height="40" /></a><a href="tel:+917876505119" class="header-call-btn px-4 py-2 rounded-xl text-white font-semibold text-sm">+91-7876505119</a></div></header>
<main class="container mx-auto max-w-3xl px-4 py-10 text-gray-700 text-sm leading-relaxed"><h1 class="text-2xl font-bold text-gray-900 mb-4">Privacy Policy</h1><p class="mb-4">Uno Trips operates this Kashmir tour packages landing page at ${LANDING_URL}. We use your enquiry details only to contact you about Kashmir tour packages.</p><p class="mt-8"><a href="index.php" class="text-blue-600 underline font-semibold">&larr; Back to Kashmir Tour Packages</a></p></main>
<footer class="bg-gray-800 text-white py-6 px-4 text-center text-sm text-gray-300">&copy; 2026 Uno Trips. All rights reserved.</footer></body></html>`, "utf8");

let chatbot = readFileSync(join(dest, "chatbot.js"), "utf8");
chatbot = chatbot.replace(/Himachal Pradesh Tour Chatbot/g, "Kashmir Tour Chatbot").replace(/Himachal Pradesh Tour Services/g, "Kashmir Tour Services").replace(/Which Himachal trip are you looking for\?/g, "Which Kashmir trip are you looking for?").replace(/\['Manali', 'Shimla', 'Spiti', 'Dharamshala', 'Suggest best package'\]/g, "['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonamarg', 'Suggest best package']").replace(/Himachal/g, "Kashmir");
writeFileSync(join(dest, "chatbot.js"), chatbot, "utf8");

let sendChat = readFileSync(join(dest, "send_chat.php"), "utf8");
sendChat = sendChat.split("Himachal Tour").join("Kashmir Tour").split("Himachal Pradesh Tour").join("Kashmir Tour").split("Himachal").join("Kashmir");
writeFileSync(join(dest, "send_chat.php"), sendChat, "utf8");

let thankyou = readFileSync(join(dest, "thankyou.html"), "utf8");
thankyou = thankyou.split("Himachal").join("Kashmir").replace("Experience the beauty of snow-clad peaks and valleys with our curated packages.", "Experience Dal Lake houseboats, Gulmarg and Pahalgam with our curated packages.");
writeFileSync(join(dest, "thankyou.html"), thankyou, "utf8");

console.log("Kashmir meta landing page built at meta/kashmir/");
