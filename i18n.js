/*
  ROAM — bilingual UI copy and localization helpers
  English + Bangla. Country names in Bangla use Intl.DisplayNames where
  available, with manual fallbacks for special ISO codes.
*/
(() => {
  const DICT = {
    en: {
      "brand.sub": "THE FIELD ATLAS",
      "brand.aria": "ROAM — return to the atlas",
      "explore.aria": "Discover destinations",
      "nav.aria": "Main navigation",
      "dock.aria": "Quick navigation",
      "nav.explore": "Explore",
      "nav.itinerary": "Itinerary",
      "nav.guide": "How it works",
      "nav.guideShort": "Guide",
      "nav.appearance": "Appearance",
      "nav.appearanceShort": "Look",
      "header.surprise": "Surprise me",
      "header.edition": "VOL. 01 / 2026",
      "lang.aria": "Choose language",
      "lang.english": "English",
      "lang.bangla": "Bangla",

      "appearance.eyebrow": "PERSONALISE / 03",
      "appearance.title": "Make it yours.",
      "appearance.subtitle": "Pick a mood, choose a text size and tune the colors. Changes apply instantly and save on this device.",
      "appearance.closeAria": "Close appearance",
      "appearance.presetLabel": "Preset themes",
      "appearance.fontLabel": "Text size",
      "appearance.fontSmall": "Small",
      "appearance.fontDefault": "Default",
      "appearance.fontLarge": "Large",
      "appearance.fontXlarge": "Extra large",
      "appearance.customLabel": "Custom colors",
      "appearance.customHint": "Tune any color",
      "appearance.background": "Background",
      "appearance.text": "Font color",
      "appearance.sidebar": "Sidebar",
      "appearance.accent": "Accent",
      "appearance.globe": "Globe color",
      "appearance.land": "Country map",
      "appearance.resetCustom": "Reset colors",
      "appearance.reset": "Reset everything",
      "appearance.note": "Colors and text size are saved automatically in this browser.",
      "appearance.preset.field": "Field",
      "appearance.preset.fieldNote": "Green, generous",
      "appearance.preset.abyss": "Abyss",
      "appearance.preset.abyssNote": "Ocean blues",
      "appearance.preset.ember": "Ember",
      "appearance.preset.emberNote": "Warm dusk",
      "appearance.preset.paper": "Paper",
      "appearance.preset.paperNote": "Light & bright",
      "appearance.preset.custom": "Custom",

      "hero.eyebrow": "The world, within reach",
      "hero.title1": "Find your",
      "hero.title2": "next latitude.",
      "hero.lede": "A living atlas of 197 countries. Spin the globe, follow a hunch, and turn one small dot into a trip worth taking.",

      "guide.promptTitle": "New here?",
      "guide.promptBody": "See how it works in three simple steps.",
      "guide.eyebrow": "FIELD GUIDE / 01",
      "guide.title": "How to use the atlas.",
      "guide.subtitle": "Three small moves and you are on your way.",
      "guide.step1Title": "Spin the globe",
      "guide.step1Body": "Drag with your mouse or swipe with a finger. Scroll or pinch to zoom. Pause the rotation from the top-right of the map.",
      "guide.step2Title": "Choose a country",
      "guide.step2Body": "Tap any glowing country dot or a country on the map. You can also search by country, capital or two-letter code.",
      "guide.step3Title": "Build your route",
      "guide.step3Body": "Add a country to your itinerary, set the number of nights, and see a rough budget, distance and day-by-day outline.",
      "guide.tip": "Your itinerary saves automatically in this browser. Switch between English and Bangla at any time.",
      "guide.start": "Got it — start exploring",
      "guide.closeAria": "Close guide",

      "search.label": "Find a country",
      "search.hint": "Try “Japan”, “Dhaka” or “BD”.",
      "search.placeholder": "Country, capital or code…",
      "search.clearAria": "Clear search",
      "search.resultsAria": "Country search results",
      "search.noMatch": "No country matches “{query}”.",
      "search.noMatchHint": "Try a country, capital, region or a two-letter code.",

      "filters.label": "Filter the globe",
      "rail.curated": "Curated departures",
      "stats.countries": "countries",
      "stats.regions": "regions",
      "stats.carryon": "carry-on",

      "stage.live": "LIVE ATLAS",
      "stage.auto": "AUTO SPIN",
      "stage.paused": "SPIN PAUSED",
      "stage.toggleSpin": "Toggle globe rotation",
      "stage.hintSpin": "DRAG TO SPIN",
      "stage.hintZoom": "SCROLL TO ZOOM",
      "stage.hintTap": "CLICK A COUNTRY",
      "stage.zoomOut": "Zoom out",
      "stage.zoomIn": "Zoom in",
      "stage.reset": "Reset globe view",
      "stage.globeAria": "Drag to rotate the globe. Select a country to view its travel guide.",
      "stage.aria": "Interactive 3D world globe",
      "stage.loadingTitle": "Charting the atlas",
      "stage.loadingSub": "Drawing 197 countries",
      "stage.nudge": "Tap any country to start",
      "stage.stamp": "BORDERS / NATURAL EARTH · WGS 84",
      "stage.markersOnly": "MARKERS ONLY",
      "route.pillLabel": "YOUR ROUTE",
      "tooltip.region": "{region} · click to explore",
      "globe.needsWebgl": "The globe needs WebGL.",
      "globe.failed": "The globe could not start.",
      "globe.stillWorks": "Country search and the itinerary still work.",

      "country.back": "Back to discoveries",
      "country.count": "Country {number}",
      "country.guideAria": "{name} travel guide",
      "fact.capital": "Capital",
      "fact.best": "Best time",
      "fact.currency": "Currency",
      "fact.language": "Language",
      "country.reasons": "Three reasons to go",
      "country.fieldNotes": "Field notes",
      "country.perDay": "per person / day",
      "country.planningEstimate": "planning estimate",
      "country.add": "Add to itinerary",
      "country.openTrip": "Open itinerary",
      "country.closeAria": "Close country guide",
      "country.footnote": "Estimate covers a mid-range room, meals and local transport for one traveller. International flights are not included.",
      "country.vibeBn": "{name}: a journey shaped by {one}, {two} and {three}.",

      "tier.premium": "Premium",
      "tier.mid": "Mid-range",
      "tier.approachable": "Easy on the wallet",
      "tier.budget": "Budget-friendly",

      "trip.eyebrow": "THE PLAN",
      "trip.title": "Your itinerary",
      "trip.closeAria": "Close itinerary",
      "trip.emptyTitle1": "A route starts",
      "trip.emptyTitle2": "with one pin.",
      "trip.emptyCopy": "Pick a country on the globe and add it here. We will keep the days, stops and budget in one place.",
      "trip.browse": "Browse the atlas",
      "trip.spend": "est. spend",
      "trip.shorten": "Shorten route",
      "trip.craft": "Craft itinerary",
      "trip.refresh": "Refresh itinerary",
      "trip.clear": "Clear itinerary",
      "trip.disclaimer": "Estimates only. Always check your government’s current travel advice before booking.",
      "trip.itineraryTitle1": "A route,",
      "trip.itineraryTitle2": "loosely drawn.",
      "trip.itineraryMeta": "{nights} nights · {stops} stops",
      "trip.arrive": "Arrive in {capital}. Drop the bags, take an orientation walk, and let the first meal set the tone for {country}.",
      "trip.highlightDay": "Make a day of {highlight}. Leave room for a long lunch and at least one wrong turn.",
      "trip.lastLook": "Last look at {capital}. Keep the morning loose, revisit a favorite corner, then make the onward journey.",
      "trip.itineraryFoot": "A starting point, not a schedule. Check opening times, seasonal access and current travel advice before booking anything.",
      "trip.nightsAria": "Nights in {name}",
      "trip.fewerNights": "One fewer night in {name}",
      "trip.moreNights": "One more night in {name}",
      "trip.removeAria": "Remove {name} from itinerary",

      "common.stop": "stop",
      "common.stops": "stops",
      "common.night": "night",
      "common.nights": "nights",
      "common.nightShort": "N",
      "common.day": "day",
      "common.days": "days",
      "common.km": "km",
      "common.perDayShort": "/day",

      "toast.added": "{name} added to your route. Three nights, for now.",
      "toast.removed": "{name} removed from the route.",
      "toast.cleared": "Itinerary cleared. The world is wide open again.",
      "toast.holdStill": "The globe will hold still while you explore.",
      "toast.routeTightened": "Route tightened by {km} km.",
      "toast.routeTight": "Your route is already about as tight as it gets.",
      "toast.needThree": "Add three or more stops to tighten the route.",
      "toast.tooMany": "That is a big voyage. Keep route shortening to 20 stops or fewer.",
      "toast.itineraryDrafted": "Itinerary drafted. Scroll to explore the days.",
      "toast.wildcard": "A wildcard: {name}. Follow the hunch.",
      "toast.mapFallback": "Map outlines could not load. Markers and search still work."
    },

    bn: {
      "brand.sub": "দ্য ফিল্ড অ্যাটলাস",
      "brand.aria": "ROAM — অ্যাটলাসে ফিরে যান",
      "explore.aria": "গন্তব্য আবিষ্কার করুন",
      "nav.aria": "প্রধান নেভিগেশন",
      "dock.aria": "দ্রুত নেভিগেশন",
      "nav.explore": "ঘুরুন",
      "nav.itinerary": "পরিকল্পনা",
      "nav.guide": "গাইড",
      "nav.guideShort": "গাইড",
      "nav.appearance": "চেহারা",
      "nav.appearanceShort": "রূপ",
      "header.surprise": "চমক দিন",
      "header.edition": "খণ্ড ০১ / ২০২৬",
      "lang.aria": "ভাষা বেছে নিন",
      "lang.english": "ইংরেজি",
      "lang.bangla": "বাংলা",

      "appearance.eyebrow": "নিজের পছন্দ / ০৩",
      "appearance.title": "আপনার পছন্দে সাজান।",
      "appearance.subtitle": "একটি মুড বাছুন, লেখার আকার ঠিক করুন আর রঙ নিজের মতো সাজান। পরিবর্তন সঙ্গে সঙ্গে দেখা যাবে, আর এই ডিভাইসেই সেভ থাকবে।",
      "appearance.closeAria": "চেহারা সেটিংস বন্ধ করুন",
      "appearance.presetLabel": "রেডিমেড থিম",
      "appearance.fontLabel": "লেখার আকার",
      "appearance.fontSmall": "ছোট",
      "appearance.fontDefault": "স্বাভাবিক",
      "appearance.fontLarge": "বড়",
      "appearance.fontXlarge": "অতি বড়",
      "appearance.customLabel": "নিজের রঙ",
      "appearance.customHint": "যেকোনো রঙ বদলান",
      "appearance.background": "পটভূমি",
      "appearance.text": "লেখার রঙ",
      "appearance.sidebar": "সাইডবার",
      "appearance.accent": "জোরালো রঙ",
      "appearance.globe": "গ্লোবের রঙ",
      "appearance.land": "দেশের মানচিত্র",
      "appearance.resetCustom": "রঙ রিসেট",
      "appearance.reset": "সব রিসেট",
      "appearance.note": "রঙ ও লেখার আকার এই ব্রাউজারেই স্বয়ংক্রিয়ভাবে সেভ থাকে।",
      "appearance.preset.field": "মাঠ",
      "appearance.preset.fieldNote": "সবুজ, প্রশস্ত",
      "appearance.preset.abyss": "গভীরতা",
      "appearance.preset.abyssNote": "সমুদ্র-নীল",
      "appearance.preset.ember": "অঙ্গার",
      "appearance.preset.emberNote": "উষ্ণ সন্ধ্যা",
      "appearance.preset.paper": "কাগজ",
      "appearance.preset.paperNote": "হালকা ও উজ্জ্বল",
      "appearance.preset.custom": "নিজের রঙ",

      "hero.eyebrow": "বিশ্ব, আপনার হাতের মুঠোয়",
      "hero.title1": "পৃথিবী ঘুরে",
      "hero.title2": "গন্তব্য বাছুন।",
      "hero.lede": "১৯৭টি দেশের জীবন্ত অ্যাটলাস। গ্লোব ঘোরান, পছন্দের দেশ বেছে নিন, আর কয়েকটি ধাপে আপনার ভ্রমণপরিকল্পনা সাজিয়ে ফেলুন।",

      "guide.promptTitle": "নতুন এসেছেন?",
      "guide.promptBody": "তিনটি সহজ ধাপে জেনে নিন কীভাবে কাজ করে।",
      "guide.eyebrow": "ফিল্ড গাইড / ০১",
      "guide.title": "অ্যাটলাসটি যেভাবে ব্যবহার করবেন",
      "guide.subtitle": "তিনটি ছোট ধাপেই আপনার যাত্রা শুরু।",
      "guide.step1Title": "গ্লোব ঘোরান",
      "guide.step1Body": "মাউস দিয়ে টানুন বা আঙুল দিয়ে সোয়াইপ করুন। স্ক্রল বা পিন্চ করে জুম করুন। ম্যাপের উপরে ডান দিক থেকে ঘূর্ণন থামাতে পারবেন।",
      "guide.step2Title": "একটি দেশ বাছুন",
      "guide.step2Body": "গ্লোবের উজ্জ্বল ডট বা যেকোনো দেশে ট্যাপ/ক্লিক করুন। চাইলে দেশ, রাজধানী বা দুই অক্ষরের কোড দিয়েও খুঁজুন।",
      "guide.step3Title": "নিজের রুট সাজান",
      "guide.step3Body": "‘ভ্রমণে যোগ করুন’ চাপুন, কত রাত থাকবেন ঠিক করুন—আর দেখুন আনুমানিক বাজেট, দূরত্ব ও দিনভিত্তিক পরিকল্পনা।",
      "guide.tip": "আপনার ভ্রমণপরিকল্পনা এই ব্রাউজারেই স্বয়ংক্রিয়ভাবে সেভ থাকে। যেকোনো সময় ইংরেজি ও বাংলার মধ্যে বদলাতে পারবেন।",
      "guide.start": "বুঝেছি — ঘুরতে শুরু করি",
      "guide.closeAria": "গাইড বন্ধ করুন",

      "search.label": "দেশ খুঁজুন",
      "search.hint": "যেমন “জাপান”, “ঢাকা” বা “BD”।",
      "search.placeholder": "দেশ, রাজধানী বা কোড…",
      "search.clearAria": "সার্চ মুছুন",
      "search.resultsAria": "দেশ খোঁজার ফলাফল",
      "search.noMatch": "“{query}” নামে কোনো দেশ পাওয়া যায়নি।",
      "search.noMatchHint": "দেশ, রাজধানী, অঞ্চল বা দুই অক্ষরের কোড দিয়ে চেষ্টা করুন।",

      "filters.label": "গ্লোব ফিল্টার করুন",
      "rail.curated": "বাছাই করা গন্তব্য",
      "stats.countries": "দেশ",
      "stats.regions": "অঞ্চল",
      "stats.carryon": "হাতব্যাগ",

      "stage.live": "লাইভ অ্যাটলাস",
      "stage.auto": "অটো ঘূর্ণন",
      "stage.paused": "ঘূর্ণন বন্ধ",
      "stage.toggleSpin": "গ্লোবের ঘূর্ণন চালু বা বন্ধ করুন",
      "stage.hintSpin": "ঘোরাতে টানুন",
      "stage.hintZoom": "জুম করতে স্ক্রল",
      "stage.hintTap": "দেশে ক্লিক করুন",
      "stage.zoomOut": "দূরে দেখুন",
      "stage.zoomIn": "কাছে দেখুন",
      "stage.reset": "গ্লোবের ভিউ রিসেট",
      "stage.globeAria": "গ্লোব ঘোরাতে টানুন। দেশ বেছে নিলে ভ্রমণতথ্য দেখা যাবে।",
      "stage.aria": "ইন্টারঅ্যাকটিভ থ্রিডি বিশ্ব গ্লোব",
      "stage.loadingTitle": "অ্যাটলাস তৈরি হচ্ছে",
      "stage.loadingSub": "১৯৭টি দেশ আঁকা হচ্ছে",
      "stage.nudge": "শুরু করতে যেকোনো দেশে ট্যাপ করুন",
      "stage.stamp": "সীমানা / ন্যাচারাল আর্থ · WGS 84",
      "stage.markersOnly": "শুধু মার্কার",
      "route.pillLabel": "আপনার রুট",
      "tooltip.region": "{region} · দেখতে ক্লিক করুন",
      "globe.needsWebgl": "গ্লোব দেখতে WebGL দরকার।",
      "globe.failed": "গ্লোব চালু করা যায়নি।",
      "globe.stillWorks": "দেশ খোঁজা ও ভ্রমণপরিকল্পনা এখনো কাজ করবে।",

      "country.back": "গন্তব্যে ফিরে যান",
      "country.count": "দেশ {number}",
      "country.guideAria": "{name} ভ্রমণগাইড",
      "fact.capital": "রাজধানী",
      "fact.best": "ভ্রমণের সময়",
      "fact.currency": "মুদ্রা",
      "fact.language": "ভাষা",
      "country.reasons": "যাওয়ার তিনটি কারণ",
      "country.fieldNotes": "ভ্রমণ নোট",
      "country.perDay": "জনপ্রতি / দিন",
      "country.planningEstimate": "আনুমানিক খরচ",
      "country.add": "ভ্রমণে যোগ করুন",
      "country.openTrip": "পরিকল্পনা দেখুন",
      "country.closeAria": "দেশের গাইড বন্ধ করুন",
      "country.footnote": "একজন ভ্রমণকারীর জন্য মাঝারি মানের থাকা, খাবার ও স্থানীয় যাতায়াতের আনুমানিক খরচ। আন্তর্জাতিক বিমানভাড়া এর মধ্যে নেই।",
      "country.vibeBn": "{name} ঘুরে দেখুন—{one}, {two} আর {three} আপনার অপেক্ষায়।",

      "tier.premium": "প্রিমিয়াম",
      "tier.mid": "মাঝারি খরচ",
      "tier.approachable": "সাশ্রয়ী",
      "tier.budget": "কম খরচ",

      "trip.eyebrow": "আপনার পরিকল্পনা",
      "trip.title": "ভ্রমণপরিকল্পনা",
      "trip.closeAria": "ভ্রমণপরিকল্পনা বন্ধ করুন",
      "trip.emptyTitle1": "একটি পিন থেকেই",
      "trip.emptyTitle2": "শুরু হয় পুরো রুট।",
      "trip.emptyCopy": "গ্লোব থেকে একটি দেশ বেছে এখানে যোগ করুন। দিন, গন্তব্য আর বাজেট—সব এক জায়গায় থাকবে।",
      "trip.browse": "গ্লোব দেখুন",
      "trip.spend": "আনুমানিক খরচ",
      "trip.shorten": "রুট ছোট করুন",
      "trip.craft": "পরিকল্পনা তৈরি করুন",
      "trip.refresh": "পরিকল্পনা আপডেট",
      "trip.clear": "পরিকল্পনা মুছুন",
      "trip.disclaimer": "এগুলো কেবল আনুমানিক হিসাব। বুকিং করার আগে নিজের দেশের সরকারি ভ্রমণ নির্দেশনা দেখে নিন।",
      "trip.itineraryTitle1": "একটি রুট,",
      "trip.itineraryTitle2": "ঢিলেঢালা পরিকল্পনায়।",
      "trip.itineraryMeta": "{nights} রাত · {stops} গন্তব্য",
      "trip.arrive": "{capital} শহরে পৌঁছান। ব্যাগ রেখে একটু ঘুরে আসুন, আর প্রথম খাবারেই {country}-এর স্বাদ নিন।",
      "trip.highlightDay": "{highlight} দেখে দিনটি কাটান। লম্বা দুপুরের খাবারের জন্য সময় রাখুন, আর অন্তত একটা ভুল পথের আনন্দও।",
      "trip.lastLook": "{capital} শহরকে শেষবারের মতো দেখুন। সকালটা হালকা রাখুন, প্রিয় কোণে ফিরে যান, তারপর পরের গন্তব্যে।",
      "trip.itineraryFoot": "এটি একটি সূচনা, কোনো বাঁধাধরা সময়সূচি নয়। বুকিংয়ের আগে খোলার সময়, মৌসুমি সুবিধা ও বর্তমান ভ্রমণ নির্দেশনা যাচাই করুন।",
      "trip.nightsAria": "{name} গন্তব্যে কত রাত",
      "trip.fewerNights": "{name} গন্তব্যে এক রাত কম",
      "trip.moreNights": "{name} গন্তব্যে এক রাত বেশি",
      "trip.removeAria": "{name} ভ্রমণপরিকল্পনা থেকে সরান",

      "common.stop": "গন্তব্য",
      "common.stops": "গন্তব্য",
      "common.night": "রাত",
      "common.nights": "রাত",
      "common.nightShort": "রা",
      "common.day": "দিন",
      "common.days": "দিন",
      "common.km": "কিমি",
      "common.perDayShort": "/দিন",

      "toast.added": "{name} আপনার রুটে যোগ হয়েছে। আপাতত তিন রাতের জন্য।",
      "toast.removed": "{name} রুট থেকে সরানো হয়েছে।",
      "toast.cleared": "ভ্রমণপরিকল্পনা মুছে ফেলা হয়েছে। বিশ্ব আবার খোলা।",
      "toast.holdStill": "আপনি ঘুরে দেখার সময় গ্লোব স্থির থাকবে।",
      "toast.routeTightened": "রুটটি {km} কিমি ছোট করা হয়েছে।",
      "toast.routeTight": "আপনার রুট এখন প্রায় সবচেয়ে ছোট।",
      "toast.needThree": "রুট ছোট করতে অন্তত তিনটি গন্তব্য যোগ করুন।",
      "toast.tooMany": "এটা বেশ বড় যাত্রা! ২০টির বেশি গন্তব্য নিয়ে রুট ছোট করার দরকার নেই।",
      "toast.itineraryDrafted": "পরিকল্পনা তৈরি হয়েছে। দিনগুলো দেখতে স্ক্রল করুন।",
      "toast.wildcard": "চমক: {name}। মন চাইলে এগিয়ে যান।",
      "toast.mapFallback": "মানচিত্রের সীমানা লোড হয়নি। ডট ও সার্চ এখনো কাজ করছে।"
    }
  };

  const REGIONS = {
    en: {
      All: "Worldwide",
      Europe: "Europe",
      Asia: "Asia",
      Africa: "Africa",
      "North America": "North America",
      "South America": "South America",
      Oceania: "Oceania"
    },
    bn: {
      All: "বিশ্বজুড়ে",
      Europe: "ইউরোপ",
      Asia: "এশিয়া",
      Africa: "আফ্রিকা",
      "North America": "উত্তর আমেরিকা",
      "South America": "দক্ষিণ আমেরিকা",
      Oceania: "ওশেনিয়া"
    }
  };

  const BN_MONTHS = {
    Jan: "জানুয়ারি",
    Feb: "ফেব্রুয়ারি",
    Mar: "মার্চ",
    Apr: "এপ্রিল",
    May: "মে",
    Jun: "জুন",
    Jul: "জুলাই",
    Aug: "আগস্ট",
    Sep: "সেপ্টেম্বর",
    Oct: "অক্টোবর",
    Nov: "নভেম্বর",
    Dec: "ডিসেম্বর"
  };

  const BN_FALLBACK_COUNTRIES = {
    XK: "কসোভো",
    TW: "তাইওয়ান",
    PS: "ফিলিস্তিন",
    VA: "ভ্যাটিকান সিটি",
    CD: "ডিআর কঙ্গো",
    CG: "কঙ্গো",
    CI: "কোত দিভোয়ার",
    CV: "কেপ ভার্দে",
    SZ: "এসওয়াতিনি",
    TL: "তিমুর-লেস্তে",
    ST: "সাও টোমে ও প্রিন্সিপি",
    GB: "যুক্তরাজ্য",
    US: "মার্কিন যুক্তরাষ্ট্র",
    AE: "সংযুক্ত আরব আমিরাত",
    KR: "দক্ষিণ কোরিয়া",
    KP: "উত্তর কোরিয়া",
    MM: "মিয়ানমার",
    LA: "লাওস",
    RU: "রাশিয়া"
  };

  const BN_LANGUAGES = {
    English: "ইংরেজি",
    Irish: "আইরিশ",
    French: "ফরাসি",
    German: "জার্মান",
    Dutch: "ওলন্দাজ",
    Spanish: "স্পেনীয়",
    Portuguese: "পর্তুগিজ",
    Italian: "ইতালীয়",
    Greek: "গ্রিক",
    Albanian: "আলবেনীয়",
    Serbian: "সার্বীয়",
    Bosnian: "বসনীয়",
    Croatian: "ক্রোয়েশীয়",
    Slovene: "স্লোভেনীয়",
    Slovak: "স্লোভাক",
    Czech: "চেক",
    Polish: "পোলিশ",
    Hungarian: "হাঙ্গেরীয়",
    Romanian: "রোমানীয়",
    Bulgarian: "বুলগেরীয়",
    Macedonian: "ম্যাসেডোনীয়",
    Ukrainian: "ইউক্রেনীয়",
    Russian: "রুশ",
    Belarusian: "বেলারুশীয়",
    Lithuanian: "লিথুয়ানীয়",
    Latvian: "লাটভীয়",
    Estonian: "এস্তোনীয়",
    Finnish: "ফিনিশ",
    Swedish: "সুইডিশ",
    Norwegian: "নরওয়েজীয়",
    Danish: "ড্যানিশ",
    Icelandic: "আইসল্যান্ডীয়",
    Maltese: "মাল্টীয়",
    Catalan: "কাতালান",
    Luxembourgish: "লুক্সেমবার্গীয়",
    Romansh: "রোমান্স",
    Turkish: "তুর্কি",
    Azerbaijani: "আজারবাইজানি",
    Armenian: "আর্মেনীয়",
    Georgian: "জর্জীয়",
    Arabic: "আরবি",
    Hebrew: "হিব্রু",
    Persian: "ফারসি",
    Kurdish: "কুর্দি",
    Dari: "দারি",
    Pashto: "পশতু",
    Urdu: "উর্দু",
    Hindi: "হিন্দি",
    Bengali: "বাংলা",
    Nepali: "নেপালি",
    Sinhala: "সিংহলি",
    Tamil: "তামিল",
    Dzongkha: "জোংখা",
    Malay: "মালয়",
    Indonesian: "ইন্দোনেশীয়",
    Thai: "থাই",
    Vietnamese: "ভিয়েতনামি",
    Khmer: "খমের",
    Lao: "লাও",
    Burmese: "বার্মিজ",
    Filipino: "ফিলিপিনো",
    Mandarin: "ম্যান্ডারিন",
    Chinese: "চীনা",
    Japanese: "জাপানি",
    Korean: "কোরীয়",
    Mongolian: "মঙ্গোলীয়",
    Kazakh: "কাজাখ",
    Kyrgyz: "কিরগিজ",
    Tajik: "তাজিক",
    Turkmen: "তুর্কমেন",
    Uzbek: "উজবেক",
    Tetum: "তেতুম",
    Swahili: "সোয়াহিলি",
    Amharic: "আমহারিক",
    Somali: "সোমালি",
    Hausa: "হাউসা",
    Yoruba: "ইওরুবা",
    Igbo: "ইগবো",
    Zulu: "জুলু",
    Xhosa: "খোসা",
    Afrikaans: "আফ্রিকান্স",
    Sesotho: "সেসোথো",
    Setswana: "সেতসোয়ানা",
    Swati: "স্বাতি",
    Ndebele: "এনডেবেলে",
    Shona: "শোনা",
    Bemba: "বেম্বা",
    Chichewa: "চিচেবা",
    Kinyarwanda: "কিনিয়ারোয়ান্ডা",
    Kirundi: "কিরুন্ডি",
    Malagasy: "মালাগাসি",
    Comorian: "কমোরীয়",
    Tigrinya: "তিগ্রিনিয়া",
    Wolof: "উলফ",
    Bambara: "বাম্বারা",
    Fulani: "ফুলানি",
    Fon: "ফন",
    Ewe: "এওয়ে",
    Sango: "সাঙ্গো",
    Lingala: "লিঙ্গালা",
    Krio: "ক্রিও",
    "Haitian Creole": "হাইতিয়ান ক্রেওল",
    "French Creole": "ফরাসি ক্রেওল",
    "Seychellois Creole": "সেশেলোয়া ক্রেওল",
    Kriolu: "ক্রিউলু",
    Patois: "পাটোয়া",
    "Sranan Tongo": "স্রানান টোঙ্গো",
    Pijin: "পিজিন",
    "Tok Pisin": "টোক পিসিন",
    "Hiri Motu": "হিরি মোটু",
    Bislama: "বিসলামা",
    Samoan: "সামোয়ান",
    Tongan: "টোঙ্গান",
    Fijian: "ফিজিয়ান",
    Marshallese: "মার্শালিজ",
    Gilbertese: "গিলবার্টিজ",
    Nauruan: "নাউরুয়ান",
    Palauan: "পালাউয়ান",
    Tuvaluan: "টুভালুয়ান",
    Chuukese: "চুকিজ",
    Pohnpeian: "পনপেইয়ান",
    "Mayan languages": "মায়া ভাষা",
    "Indigenous languages": "আদিবাসী ভাষা",
    "Māori": "মাওরি",
    "Albanian; Serbian": "আলবেনীয়; সার্বীয়",
    "Bosnian": "বসনীয়"
  };

  const BN_SEARCH_ALIASES = {
    BD: "ঢাকা",
    IN: "নয়াদিল্লি",
    JP: "টোকিও",
    TH: "ব্যাংকক",
    NP: "কাঠমান্ডু",
    LK: "কলম্বো",
    MV: "মালে",
    BT: "থিম্পু",
    MY: "কুয়ালালামপুর",
    SG: "সিঙ্গাপুর",
    ID: "জাকার্তা",
    VN: "হ্যানয়",
    AE: "আবুধাবি দুবাই",
    SA: "রিয়াদ",
    QA: "দোহা",
    TR: "আঙ্কারা ইস্তানবুল",
    GB: "লন্ডন",
    FR: "প্যারিস",
    IT: "রোম",
    ES: "মাদ্রিদ",
    DE: "বার্লিন",
    CH: "বার্ন",
    US: "ওয়াশিংটন নিউ ইয়র্ক",
    CA: "অটোয়া",
    AU: "ক্যানবেরা সিডনি",
    NZ: "ওয়েলিংটন",
    EG: "কায়রো",
    ZA: "প্রিটোরিয়া কেপটাউন",
    BR: "ব্রাসিলিয়া",
    AR: "বুয়েনস আইরেস",
    MX: "মেক্সিকো সিটি",
    CN: "বেইজিং",
    KR: "সিউল",
    KE: "নাইরোবি",
    TZ: "দোদোমা",
    MA: "রাবাত",
    RU: "মস্কো"
  };

  let current = "en";
  let bnRegionNames = null;
  let bnCurrencyNames = null;
  const bnCountryCache = new Map();

  try {
    if (typeof Intl !== "undefined" && Intl.DisplayNames) {
      bnRegionNames = new Intl.DisplayNames(["bn"], { type: "region" });
      bnCurrencyNames = new Intl.DisplayNames(["bn"], { type: "currency" });
    }
  } catch (error) {
    bnRegionNames = null;
    bnCurrencyNames = null;
  }

  function setLanguage(lang) {
    current = lang === "bn" ? "bn" : "en";
  }

  function getLanguage() {
    return current;
  }

  function t(key, params = {}) {
    const dictionary = DICT[current] || DICT.en;
    let value = dictionary[key];
    if (value === undefined) value = DICT.en[key];
    if (value === undefined) return key;
    return String(value).replace(/\{(\w+)\}/g, (match, token) => (
      Object.prototype.hasOwnProperty.call(params, token) ? String(params[token]) : ""
    ));
  }

  function regionName(region) {
    return (REGIONS[current] && REGIONS[current][region]) || REGIONS.en[region] || region;
  }

  function countryName(country, languageOverride) {
    if (!country) return "";
    const targetLanguage = languageOverride || current;
    if (targetLanguage !== "bn") return country.name;
    if (bnCountryCache.has(country.code)) return bnCountryCache.get(country.code);

    let result = "";
    if (bnRegionNames) {
      try {
        result = bnRegionNames.of(country.code) || "";
      } catch (error) {
        result = "";
      }
    }
    if (!result || result === country.code) {
      result = BN_FALLBACK_COUNTRIES[country.code] || country.name;
    }
    bnCountryCache.set(country.code, result);
    return result;
  }

  function bestTime(value) {
    if (current !== "bn" || !value) return value;
    return String(value)
      .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (month) => BN_MONTHS[month] || month)
      .replace(/\s*&\s*/g, " ও ");
  }

  function currencyLabel(value) {
    if (current !== "bn" || !value) return value;
    return String(value).split(";").map((part) => {
      const trimmed = part.trim();
      const code = (trimmed.match(/\(([A-Z]{3})\)/) || [])[1];
      if (!code) return trimmed;
      let name = "";
      if (bnCurrencyNames) {
        try {
          name = bnCurrencyNames.of(code) || "";
        } catch (error) {
          name = "";
        }
      }
      if (!name || name === code) return trimmed;
      return `${name} (${code})`;
    }).join(" · ");
  }

  function languageLabel(value) {
    if (current !== "bn" || !value) return value;
    return String(value).split(";").map((part) => {
      const trimmed = part.trim();
      return BN_LANGUAGES[trimmed] || trimmed;
    }).join(" · ");
  }

  function priceTier(cost) {
    if (cost >= 170) return t("tier.premium");
    if (cost >= 110) return t("tier.mid");
    if (cost >= 70) return t("tier.approachable");
    return t("tier.budget");
  }

  function searchText(country) {
    return [
      country.name,
      countryName(country, "bn"),
      country.capital,
      BN_SEARCH_ALIASES[country.code] || "",
      country.region,
      REGIONS.bn[country.region] || "",
      regionName(country.region),
      country.language,
      country.currency,
      country.highlights.join(" ")
    ].join(" ");
  }

  function tripCountText(count, nights) {
    const stopWord = t(count === 1 ? "common.stop" : "common.stops");
    const nightWord = t(nights === 1 ? "common.night" : "common.nights");
    return `${count} ${stopWord} · ${nights} ${nightWord}`;
  }

  function detectInitialLanguage() {
    try {
      const saved = window.localStorage.getItem("roam.lang");
      if (saved === "en" || saved === "bn") return saved;
    } catch (error) {
      /* ignore */
    }
    const browserLanguage = (navigator.language || "").toLowerCase();
    return browserLanguage.startsWith("bn") ? "bn" : "en";
  }

  window.ROAM_I18N = {
    setLanguage,
    getLanguage,
    detectInitialLanguage,
    t,
    regionName,
    countryName,
    bestTime,
    currencyLabel,
    languageLabel,
    priceTier,
    searchText,
    tripCountText,
    translateCountryName: (country) => (current === "bn" ? countryName(country) : country.name)
  };
})();
