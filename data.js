/*
  ROAM — travel atlas data
  A compact, editorial country dataset. Costs are rough mid-range estimates
  in USD per traveller per day (stay, food, local transport).
*/
(() => {
  const RAW = `
Albania|AL|Tirana|Europe|41.33|19.82|55|Apr–Jun & Sep–Oct|Albanian|Albanian lek (ALL)|Tirana; Albanian Riviera; Berat|Ottoman lanes and a wild, quiet coast.
Andorra|AD|Andorra la Vella|Europe|42.51|1.52|110|Jun–Sep & Dec–Mar|Catalan|Euro (EUR)|Pyrenean trails; Caldea spa; Romanesque churches|A tiny country built for mountain air.
Austria|AT|Vienna|Europe|48.21|16.37|140|May–Sep & Dec|German|Euro (EUR)|Vienna; Hallstatt; Salzburg|Imperial cafés and alpine drama.
Belarus|BY|Minsk|Europe|53.90|27.57|60|May–Sep|Belarusian; Russian|Belarusian ruble (BYN)|Minsk; Mir Castle; Białowieża Forest|Soviet-scale squares and deep forests.
Belgium|BE|Brussels|Europe|50.85|4.35|130|Apr–Jun & Sep–Oct|Dutch; French; German|Euro (EUR)|Brussels; Bruges; Ghent|Waffles, art nouveau and perfect detours.
Bosnia and Herzegovina|BA|Sarajevo|Europe|43.86|18.41|55|May–Sep|Bosnian|Convertible mark (BAM)|Sarajevo; Mostar; Una National Park|Mountain roads and bridges that hold history.
Bulgaria|BG|Sofia|Europe|42.70|23.32|65|May–Sep|Bulgarian|Bulgarian lev (BGN)|Sofia; Plovdiv; Black Sea coast|Roman ruins, rose valleys and a slow Black Sea.
Croatia|HR|Zagreb|Europe|45.81|15.98|120|May–Jun & Sep|Croatian|Euro (EUR)|Dubrovnik; Hvar; Plitvice Lakes|Limestone coast and island-hopping rhythm.
Czechia|CZ|Prague|Europe|50.08|14.44|105|Apr–Jun & Sep|Czech|Czech koruna (CZK)|Prague; Český Krumlov; Bohemian Switzerland|Fairytale skylines and very good beer.
Denmark|DK|Copenhagen|Europe|55.68|12.57|165|May–Sep|Danish|Danish krone (DKK)|Copenhagen; Bornholm; Aarhus|Bikes, design and hygge by the sea.
Estonia|EE|Tallinn|Europe|59.44|24.75|85|May–Sep|Estonian|Euro (EUR)|Tallinn; Lahemaa; Tartu|Medieval walls and digital-age calm.
Finland|FI|Helsinki|Europe|60.17|24.94|155|Jun–Aug & Dec–Mar|Finnish; Swedish|Euro (EUR)|Helsinki; Lapland; Lakeland|Sauna steam, silent forests and northern lights.
France|FR|Paris|Europe|48.86|2.35|170|Apr–Jun & Sep–Oct|French|Euro (EUR)|Paris; Provence; French Riviera|Grand cities, long lunches and landscape.
Germany|DE|Berlin|Europe|52.52|13.40|140|May–Sep|German|Euro (EUR)|Berlin; Bavaria; Cologne|Big ideas, deep forests and beer gardens.
Greece|GR|Athens|Europe|37.98|23.73|115|Apr–Jun & Sep–Oct|Greek|Euro (EUR)|Athens; Santorini; Peloponnese|White chapels, olive groves and ancient light.
Hungary|HU|Budapest|Europe|47.50|19.04|85|Apr–Jun & Sep–Oct|Hungarian|Hungarian forint (HUF)|Budapest; Lake Balaton; Eger|Thermal baths and grand café culture.
Iceland|IS|Reykjavík|Europe|64.15|-21.94|210|Jun–Aug & Sep–Mar|Icelandic|Icelandic króna (ISK)|Reykjavík; Golden Circle; Westfjords|Fire, ice and roads that feel like another planet.
Ireland|IE|Dublin|Europe|53.35|-6.26|150|May–Sep|English; Irish|Euro (EUR)|Dublin; Wild Atlantic Way; Galway|Green cliffs, warm pubs and endless stories.
Italy|IT|Rome|Europe|41.90|12.50|145|Apr–Jun & Sep–Oct|Italian|Euro (EUR)|Rome; Florence; Amalfi Coast|Masterpieces, espresso and la dolce vita.
Kosovo|XK|Pristina|Europe|42.66|21.17|50|May–Sep|Albanian; Serbian|Euro (EUR)|Pristina; Prizren; Rugova Valley|Young energy and old mountain paths.
Latvia|LV|Riga|Europe|56.95|24.11|80|May–Sep|Latvian|Euro (EUR)|Riga; Gauja National Park; Jūrmala|Art nouveau streets and Baltic forest.
Liechtenstein|LI|Vaduz|Europe|47.14|9.52|170|May–Sep & Dec–Mar|German|Swiss franc (CHF)|Vaduz Castle; Rhine Valley; Malbun|A pocket-size alpine principality.
Lithuania|LT|Vilnius|Europe|54.69|25.28|75|May–Sep|Lithuanian|Euro (EUR)|Vilnius; Curonian Spit; Trakai|Baroque old towns and drifting dunes.
Luxembourg|LU|Luxembourg|Europe|49.61|6.13|160|May–Sep|Luxembourgish; French; German|Euro (EUR)|Luxembourg City; Mullerthal; Vianden|Fortress walls above a very green valley.
Malta|MT|Valletta|Europe|35.90|14.51|120|Apr–Jun & Sep–Oct|Maltese; English|Euro (EUR)|Valletta; Mdina; Blue Lagoon|Honey-colored stone and clear Mediterranean water.
Moldova|MD|Chișinău|Europe|47.01|28.86|50|May–Sep|Romanian|Moldovan leu (MDL)|Chișinău; Orheiul Vechi; Cricova|Cellar wine and countryside that moves slowly.
Monaco|MC|Monaco|Europe|43.74|7.42|260|May–Sep|French|Euro (EUR)|Monte Carlo; Old Town; Larvotto|A tiny Riviera stage set with big views.
Montenegro|ME|Podgorica|Europe|42.44|19.26|70|May–Sep|Montenegrin|Euro (EUR)|Kotor; Durmitor; Budva|Fjord-like bays and rugged mountain roads.
Netherlands|NL|Amsterdam|Europe|52.37|4.90|150|Apr–May & Sep|Dutch|Euro (EUR)|Amsterdam; Utrecht; Wadden Islands|Canals, cycling and design at eye level.
North Macedonia|MK|Skopje|Europe|42.00|21.43|55|May–Sep|Macedonian; Albanian|Macedonian denar (MKD)|Skopje; Lake Ohrid; Mavrovo|Byzantine churches and a lake made for lingering.
Norway|NO|Oslo|Europe|59.91|10.75|190|May–Sep & Dec–Mar|Norwegian|Norwegian krone (NOK)|Oslo; Lofoten; Bergen|Deep fjords and a slower northern light.
Poland|PL|Warsaw|Europe|52.23|21.01|90|May–Sep|Polish|Polish złoty (PLN)|Kraków; Warsaw; Gdańsk|Rebuilt cities, hearty tables and big forests.
Portugal|PT|Lisbon|Europe|38.72|-9.14|120|Apr–Jun & Sep–Oct|Portuguese|Euro (EUR)|Lisbon; Porto; Algarve|Tiled streets, Atlantic surf and custard tarts.
Romania|RO|Bucharest|Europe|44.43|26.10|70|May–Sep|Romanian|Romanian leu (RON)|Bucharest; Transylvania; Danube Delta|Carpathian villages and wild delta wetlands.
Russia|RU|Moscow|Europe|55.76|37.62|85|May–Sep|Russian|Russian ruble (RUB)|Moscow; St Petersburg; Lake Baikal|Grand squares, ballet and enormous distances.
San Marino|SM|San Marino|Europe|43.94|12.46|110|Apr–Jun & Sep|Italian|Euro (EUR)|Guaita Tower; Old Town; Monte Titano|A medieval republic above the Adriatic.
Serbia|RS|Belgrade|Europe|44.79|20.45|60|Apr–Jun & Sep–Oct|Serbian|Serbian dinar (RSD)|Belgrade; Novi Sad; Tara National Park|Nightlife, river fortresses and mountain air.
Slovakia|SK|Bratislava|Europe|48.15|17.11|85|May–Sep|Slovak|Euro (EUR)|Bratislava; High Tatras; Košice|Castles, caves and a compact alpine edge.
Slovenia|SI|Ljubljana|Europe|46.06|14.51|110|May–Sep|Slovene|Euro (EUR)|Ljubljana; Lake Bled; Triglav|Fairytale lakes and green, walkable cities.
Spain|ES|Madrid|Europe|40.42|-3.70|120|Apr–Jun & Sep–Oct|Spanish|Euro (EUR)|Madrid; Barcelona; Andalusia|Late dinners, Gaudí curves and high-plains light.
Sweden|SE|Stockholm|Europe|59.33|18.07|160|Jun–Aug & Dec–Mar|Swedish|Swedish krona (SEK)|Stockholm; Lapland; Gotland|Archipelago summers and design-led calm.
Switzerland|CH|Bern|Europe|46.95|7.45|220|Jun–Sep & Dec–Mar|German; French; Italian; Romansh|Swiss franc (CHF)|Bern; Interlaken; Zermatt|Precise trains into unreasonable beauty.
Ukraine|UA|Kyiv|Europe|50.45|30.52|50|May–Sep|Ukrainian|Ukrainian hryvnia (UAH)|Kyiv; Lviv; Carpathians|Gold domes, café culture and brave resilience.
United Kingdom|GB|London|Europe|51.51|-0.13|180|May–Sep|English|Pound sterling (GBP)|London; Edinburgh; Lake District|Castles, coast paths and a proper cup of tea.
Vatican City|VA|Vatican City|Europe|41.90|12.45|150|Apr–Jun & Sep–Oct|Italian; Latin|Euro (EUR)|St Peter's Basilica; Vatican Museums; Sistine Chapel|The world's smallest state, in one breathtaking square.
Afghanistan|AF|Kabul|Asia|34.56|69.21|40|Apr–Jun & Sep–Oct|Dari; Pashto|Afghan afghani (AFN)|Band-e-Amir; Bamiyan Valley; Herat|High passes, blue lakes and long memory.
Armenia|AM|Yerevan|Asia|40.18|44.51|55|May–Jun & Sep–Oct|Armenian|Armenian dram (AMD)|Yerevan; Geghard; Lake Sevan|Stone monasteries and apricot-colored cities.
Azerbaijan|AZ|Baku|Asia|40.41|49.87|60|Apr–Jun & Sep–Oct|Azerbaijani|Azerbaijani manat (AZN)|Baku; Gobustan; Sheki|Caspian boulevards and fire-country geology.
Bahrain|BH|Manama|Asia|26.23|50.59|130|Nov–Mar|Arabic|Bahraini dinar (BHD)|Manama; Muharraq; Bahrain Fort|Pearl-diving history and Gulf ease.
Bangladesh|BD|Dhaka|Asia|23.81|90.41|40|Nov–Feb|Bengali|Bangladeshi taka (BDT)|Dhaka; Sundarbans; Cox's Bazar|Riverine energy and the world's longest beach.
Bhutan|BT|Thimphu|Asia|27.47|89.64|95|Mar–May & Sep–Nov|Dzongkha|Bhutanese ngultrum (BTN)|Thimphu; Tiger's Nest; Punakha|Himalayan calm measured in happiness.
Brunei|BN|Bandar Seri Begawan|Asia|4.90|114.94|90|Feb–Apr|Malay|Brunei dollar (BND)|Bandar Seri Begawan; Ulu Temburong; Kampong Ayer|Rainforest and water villages.
Cambodia|KH|Phnom Penh|Asia|11.56|104.92|45|Nov–Mar|Khmer|Cambodian riel (KHR)|Angkor Wat; Phnom Penh; Koh Rong|Temple dawns and river-town nights.
China|CN|Beijing|Asia|39.90|116.40|90|Apr–May & Sep–Oct|Mandarin|Chinese yuan (CNY)|Beijing; Xi'an; Shanghai|Imperial scale and future-facing cities.
Cyprus|CY|Nicosia|Asia|35.19|33.38|100|Mar–May & Sep–Nov|Greek; Turkish|Euro (EUR)|Nicosia; Paphos; Troodos|Mediterranean layers from myth to meze.
Georgia|GE|Tbilisi|Asia|41.72|44.79|55|May–Jun & Sep–Oct|Georgian|Georgian lari (GEL)|Tbilisi; Kazbegi; Svaneti|Wine, stone towers and Caucasus drama.
India|IN|New Delhi|Asia|28.61|77.21|45|Oct–Mar|Hindi; English|Indian rupee (INR)|Delhi; Rajasthan; Kerala|Color, chaos and a hundred ways to travel.
Indonesia|ID|Jakarta|Asia|-6.21|106.85|50|May–Sep|Indonesian|Indonesian rupiah (IDR)|Bali; Yogyakarta; Komodo|Volcanoes, reefs and temple mornings.
Iran|IR|Tehran|Asia|35.69|51.39|45|Apr–May & Oct–Nov|Persian|Iranian rial (IRR)|Isfahan; Persepolis; Yazd|Tiled domes and poetry in the bazaar.
Iraq|IQ|Baghdad|Asia|33.31|44.37|55|Mar–May & Oct–Nov|Arabic; Kurdish|Iraqi dinar (IQD)|Baghdad; Erbil; Babylon|Cradle-of-civilization scale, slowly reopening.
Israel|IL|Jerusalem|Asia|31.77|35.21|160|Mar–May & Oct–Nov|Hebrew; Arabic|Israeli new shekel (ILS)|Jerusalem; Tel Aviv; Dead Sea|Ancient stones and a restless modern edge.
Japan|JP|Tokyo|Asia|35.68|139.69|130|Mar–May & Oct–Nov|Japanese|Japanese yen (JPY)|Tokyo; Kyoto; Mt. Fuji|Precision, ritual and neon after dark.
Jordan|JO|Amman|Asia|31.95|35.93|80|Mar–May & Sep–Nov|Arabic|Jordanian dinar (JOD)|Petra; Wadi Rum; Dead Sea|Rose-red ruins and desert silence.
Kazakhstan|KZ|Astana|Asia|51.17|71.45|55|May–Sep|Kazakh; Russian|Kazakhstani tenge (KZT)|Almaty; Charyn Canyon; Astana|Steppe horizons and canyon light.
Kuwait|KW|Kuwait City|Asia|29.38|47.98|130|Nov–Mar|Arabic|Kuwaiti dinar (KWD)|Kuwait City; Failaka Island; Al Ahmadi|Gulf modernism and desert evenings.
Kyrgyzstan|KG|Bishkek|Asia|42.87|74.59|45|Jun–Sep|Kyrgyz; Russian|Kyrgyzstani som (KGS)|Lake Issyk-Kul; Song-Kul; Osh|Nomad trails under enormous skies.
Laos|LA|Vientiane|Asia|17.97|102.63|35|Nov–Feb|Lao|Lao kip (LAK)|Luang Prabang; Vang Vieng; Bolaven Plateau|Slow rivers and gilded temples.
Lebanon|LB|Beirut|Asia|33.89|35.50|80|Apr–Jun & Sep–Nov|Arabic; French|Lebanese pound (LBP)|Beirut; Byblos; Baalbek|Mountain air and a table made for sharing.
Malaysia|MY|Kuala Lumpur|Asia|3.14|101.69|55|Mar–Sep|Malay; English|Malaysian ringgit (MYR)|Kuala Lumpur; Penang; Borneo|Street food and rainforest in one trip.
Maldives|MV|Malé|Asia|4.18|73.51|200|Nov–Apr|Dhivehi|Maldivian rufiyaa (MVR)|Malé; Ari Atoll; Baa Atoll|Turquoise water and nothing to rush.
Mongolia|MN|Ulaanbaatar|Asia|47.89|106.91|55|Jun–Sep|Mongolian|Mongolian tögrög (MNT)|Gobi; Lake Khövsgöl; Ulaanbaatar|Big sky, nomad hospitality and the open steppe.
Myanmar|MM|Naypyidaw|Asia|19.76|96.08|40|Nov–Feb|Burmese|Burmese kyat (MMK)|Bagan; Inle Lake; Yangon|Thousand temples and slow river light.
Nepal|NP|Kathmandu|Asia|27.72|85.32|40|Mar–May & Oct–Nov|Nepali|Nepalese rupee (NPR)|Kathmandu; Everest region; Pokhara|Himalayan trails and temple bells.
North Korea|KP|Pyongyang|Asia|39.04|125.76|70|Apr–Jun & Sep–Oct|Korean|North Korean won (KPW)|Pyongyang; Paektu Mountain; Kaesong|Travel is tightly controlled; go with expert guidance.
Oman|OM|Muscat|Asia|23.59|58.41|100|Nov–Mar|Arabic|Omani rial (OMR)|Muscat; Wahiba Sands; Nizwa|Fort towns and dunes beside the sea.
Pakistan|PK|Islamabad|Asia|33.68|73.05|40|Apr–Jun & Sep–Oct|Urdu; English|Pakistani rupee (PKR)|Hunza; Lahore; Karakoram|Mountain roads and Mughal gardens.
Palestine|PS|Ramallah|Asia|31.90|35.20|60|Mar–May & Sep–Nov|Arabic|Israeli new shekel (ILS)|Bethlehem; Jericho; Nablus|Deep history and warm hospitality; check current guidance.
Philippines|PH|Manila|Asia|14.60|120.98|50|Dec–Apr|Filipino; English|Philippine peso (PHP)|Palawan; Siargao; Manila|Seven thousand islands and a smiley nation.
Qatar|QA|Doha|Asia|25.29|51.53|150|Nov–Mar|Arabic|Qatari riyal (QAR)|Doha; Souq Waqif; Thakira mangroves|Gulf ambition and a preserved old souq.
Saudi Arabia|SA|Riyadh|Asia|24.71|46.68|130|Nov–Mar|Arabic|Saudi riyal (SAR)|AlUla; Riyadh; Jeddah|Desert monuments and a country in fast motion.
Singapore|SG|Singapore|Asia|1.35|103.82|160|Feb–Apr|English; Malay; Mandarin; Tamil|Singapore dollar (SGD)|Marina Bay; Hawker centres; Gardens by the Bay|A city-state that runs like a beautiful machine.
South Korea|KR|Seoul|Asia|37.57|126.98|115|Apr–May & Sep–Oct|Korean|South Korean won (KRW)|Seoul; Jeju; Gyeongju|Palaces, karaoke and 24-hour energy.
Sri Lanka|LK|Sri Jayawardenepura Kotte|Asia|6.89|79.90|55|Dec–Apr|Sinhala; Tamil|Sri Lankan rupee (LKR)|Ella; Galle; Kandy|Tea hills, surf and train windows left open.
Syria|SY|Damascus|Asia|33.51|36.29|50|Mar–May & Sep–Nov|Arabic|Syrian pound (SYP)|Damascus; Palmyra; Aleppo|Extraordinary heritage; travel only with current guidance.
Taiwan|TW|Taipei|Asia|25.03|121.56|95|Mar–May & Oct–Dec|Mandarin|New Taiwan dollar (TWD)|Taipei; Taroko Gorge; Tainan|Night markets and mountain railways.
Tajikistan|TJ|Dushanbe|Asia|38.56|68.79|40|Jun–Sep|Tajik; Russian|Tajikistani somoni (TJS)|Fann Mountains; Pamir Highway; Dushanbe|High-altitude roads and turquoise lakes.
Thailand|TH|Bangkok|Asia|13.76|100.50|50|Nov–Mar|Thai|Thai baht (THB)|Bangkok; Chiang Mai; Andaman coast|Temples, islands and food you'll plan around.
Timor-Leste|TL|Dili|Asia|-8.56|125.56|55|May–Nov|Tetum; Portuguese|US dollar (USD)|Dili; Atauro Island; Maubisse|Unhurried beaches and mountain coffee.
Turkey|TR|Ankara|Asia|39.93|32.86|75|Apr–Jun & Sep–Oct|Turkish|Turkish lira (TRY)|Istanbul; Cappadocia; Ephesus|Where continents, and dinner, meet.
Turkmenistan|TM|Ashgabat|Asia|37.96|58.33|55|Apr–Jun & Sep–Oct|Turkmen|Turkmenistani manat (TMT)|Ashgabat; Darvaza Crater; Merv|White marble and a burning desert crater.
United Arab Emirates|AE|Abu Dhabi|Asia|24.45|54.38|170|Nov–Mar|Arabic|UAE dirham (AED)|Dubai; Abu Dhabi; Liwa Oasis|Skyline theatre and quiet dune camps.
Uzbekistan|UZ|Tashkent|Asia|41.30|69.24|45|Apr–Jun & Sep–Oct|Uzbek|Uzbekistani som (UZS)|Samarkand; Bukhara; Khiva|Silk Road cities in cobalt blue.
Vietnam|VN|Hanoi|Asia|21.03|105.85|45|Oct–Apr|Vietnamese|Vietnamese đồng (VND)|Hanoi; Ha Long Bay; Hoi An|Street food, motorbikes and a long, lovely coast.
Yemen|YE|Sana'a|Asia|15.37|44.19|45|Mar–May & Sep–Nov|Arabic|Yemeni rial (YER)|Sana'a; Socotra; Shibam|Remarkable architecture; check safety guidance.
Algeria|DZ|Algiers|Africa|36.75|3.06|50|Mar–May & Oct–Nov|Arabic; Tamazight; French|Algerian dinar (DZD)|Algiers; Sahara; Constantine|Whitewashed coast and vast desert.
Angola|AO|Luanda|Africa|-8.84|13.23|75|Jun–Sep|Portuguese|Angolan kwanza (AOA)|Luanda; Tundavala; Kalandula Falls|Atlantic edge and big waterfall country.
Benin|BJ|Porto-Novo|Africa|6.50|2.60|50|Nov–Feb|French; Fon|West African CFA franc (XOF)|Ganvié; Abomey; Pendjari|Stilt villages and powerful royal history.
Botswana|BW|Gaborone|Africa|-24.65|25.91|95|May–Oct|English; Setswana|Botswana pula (BWP)|Okavango Delta; Chobe; Kalahari|Delta water and elephant country.
Burkina Faso|BF|Ouagadougou|Africa|12.37|-1.52|45|Nov–Feb|French; Mossi|West African CFA franc (XOF)|Ouagadougou; Bobo-Dioulasso; Sindou Peaks|Music, masks and warm Sahel evenings.
Burundi|BI|Gitega|Africa|-3.43|29.92|40|Jun–Sep|Kirundi; French|Burundian franc (BIF)|Bujumbura; Kibira; Lake Tanganyika|Hills, drums and a quiet lake shore.
Cabo Verde|CV|Praia|Africa|14.93|-23.51|80|Nov–Jun|Portuguese; Kriolu|Cape Verdean escudo (CVE)|Praia; Santo Antão; Sal|Creole rhythms and volcanic islands.
Cameroon|CM|Yaoundé|Africa|3.87|11.52|55|Nov–Feb|French; English|Central African CFA franc (XAF)|Douala; Mount Cameroon; Bafut|Rainforest, highlands and real football fever.
Central African Republic|CF|Bangui|Africa|4.39|18.56|50|Nov–Feb|French; Sango|Central African CFA franc (XAF)|Bangui; Dzanga-Sangha; Boali Falls|Wild forest; travel with expert local guidance.
Chad|TD|N'Djamena|Africa|12.13|15.06|50|Nov–Feb|French; Arabic|Central African CFA franc (XAF)|Ennedi; Lake Chad; Zakouma|Saharan rock art and huge skies.
Comoros|KM|Moroni|Africa|-11.72|43.25|55|May–Oct|Comorian; Arabic; French|Comorian franc (KMF)|Grande Comore; Mohéli; Anjouan|Volcanic islands and slow perfume air.
Congo|CG|Brazzaville|Africa|-4.27|15.28|65|Jun–Aug|French; Lingala|Central African CFA franc (XAF)|Brazzaville; Odzala; Pointe-Noire|River life and deep Congo basin.
DR Congo|CD|Kinshasa|Africa|-4.44|15.27|60|Jun–Aug|French; Lingala|Congolese franc (CDF)|Kinshasa; Virunga; Lola ya Bonobo|Vast river, forest and rare wildlife.
Côte d'Ivoire|CI|Yamoussoukro|Africa|6.83|-5.29|55|Nov–Mar|French|West African CFA franc (XOF)|Abidjan; Yamoussoukro; Comoé|Modern cities and cocoa-country roads.
Djibouti|DJ|Djibouti|Africa|11.59|43.15|70|Nov–Mar|French; Arabic|Djiboutian franc (DJF)|Djibouti City; Lake Assal; Day Forest|Salt lakes and a raw volcanic edge.
Egypt|EG|Cairo|Africa|30.04|31.24|55|Oct–Apr|Arabic|Egyptian pound (EGP)|Cairo; Pyramids of Giza; Luxor|Pyramids, Nile light and city noise.
Equatorial Guinea|GQ|Malabo|Africa|3.75|8.78|80|Nov–Feb|Spanish; French; Portuguese|Central African CFA franc (XAF)|Malabo; Bioko; Monte Alén|Volcanic island forests and Spanish rhythm.
Eritrea|ER|Asmara|Africa|15.32|38.93|50|Oct–Mar|Tigrinya; Arabic|Eritrean nakfa (ERN)|Asmara; Massawa; Dahlak Islands|Modernist streets and Red Sea reefs.
Eswatini|SZ|Mbabane|Africa|-26.31|31.14|55|May–Sep|Swati; English|Swazi lilangeni (SZL)|Mlilwane; Ezulwini Valley; Mbabane|Small country, big craft culture.
Ethiopia|ET|Addis Ababa|Africa|9.03|38.74|45|Oct–Mar|Amharic|Ethiopian birr (ETB)|Lalibela; Simien Mountains; Addis Ababa|Rock churches, coffee ceremony and highlands.
Gabon|GA|Libreville|Africa|0.42|9.47|85|Jun–Sep|French|Central African CFA franc (XAF)|Libreville; Ivindo; Loango|Rainforest and empty Atlantic beaches.
Gambia|GM|Banjul|Africa|13.45|-16.58|45|Nov–Apr|English; Mandinka|Gambian dalasi (GMD)|Banjul; Makasutu; River Gambia|River mangroves and birdlife.
Ghana|GH|Accra|Africa|5.60|-0.19|55|Nov–Mar|English; Akan|Ghanaian cedi (GHS)|Accra; Cape Coast; Mole|Highlife music and Atlantic forts.
Guinea|GN|Conakry|Africa|9.64|-13.58|45|Nov–Apr|French; Fulani|Guinean franc (GNF)|Conakry; Fouta Djallon; Îles de Los|Waterfalls and highland trails.
Guinea-Bissau|GW|Bissau|Africa|11.88|-15.60|40|Nov–Apr|Portuguese; Crioulo|West African CFA franc (XOF)|Bissau; Bijagós; Cacheu|Island archipelagos off the usual map.
Kenya|KE|Nairobi|Africa|-1.29|36.82|75|Jun–Oct & Jan–Feb|Swahili; English|Kenyan shilling (KES)|Nairobi; Maasai Mara; Diani|Safari dawns and Indian Ocean ease.
Lesotho|LS|Maseru|Africa|-29.31|27.48|50|Nov–Mar|Sesotho; English|Lesotho loti (LSL)|Maseru; Maloti Mountains; Sani Pass|High-altitude kingdom above the clouds.
Liberia|LR|Monrovia|Africa|6.29|-10.76|45|Nov–Mar|English|Liberian dollar (LRD)|Monrovia; Sapo; Robertsport|Surf towns and rainforest edges.
Libya|LY|Tripoli|Africa|32.89|13.19|50|Mar–May & Oct–Nov|Arabic|Libyan dinar (LYD)|Tripoli; Leptis Magna; Ghadames|Roman cities and desert oases; check guidance.
Madagascar|MG|Antananarivo|Africa|-18.88|47.51|50|Apr–Nov|Malagasy; French|Malagasy ariary (MGA)|Tsingy; Nosy Be; Andasibe|Baobabs, lemurs and a world apart.
Malawi|MW|Lilongwe|Africa|-13.96|33.77|45|May–Oct|English; Chichewa|Malawian kwacha (MWK)|Lake Malawi; Liwonde; Zomba|Freshwater lake and unhurried safari.
Mali|ML|Bamako|Africa|12.64|-8.00|45|Nov–Feb|French; Bambara|West African CFA franc (XOF)|Djenné; Bamako; Dogon Country|Mud mosques and Niger River music.
Mauritania|MR|Nouakchott|Africa|18.08|-15.98|50|Nov–Mar|Arabic|Mauritanian ouguiya (MRU)|Nouakchott; Chinguetti; Banc d'Arguin|Desert libraries and Atlantic birdlife.
Mauritius|MU|Port Louis|Africa|-20.16|57.50|110|May–Dec|English; French; Creole|Mauritian rupee (MUR)|Port Louis; Le Morne; Black River Gorges|Reefs, rum and green volcanic interior.
Morocco|MA|Rabat|Africa|34.02|-6.84|70|Mar–May & Sep–Nov|Arabic; Berber; French|Moroccan dirham (MAD)|Marrakech; Fes; Atlas Mountains|Medina mazes and mountain passes.
Mozambique|MZ|Maputo|Africa|-25.97|32.58|55|May–Nov|Portuguese|Mozambican metical (MZN)|Maputo; Bazaruto; Gorongosa|Indian Ocean dhow country.
Namibia|NA|Windhoek|Africa|-22.56|17.08|80|May–Oct|English; Afrikaans|Namibian dollar (NAD)|Sossusvlei; Etosha; Swakopmund|Dunes, stars and desert-adapted wildlife.
Niger|NE|Niamey|Africa|13.51|2.11|40|Nov–Feb|French; Hausa|West African CFA franc (XOF)|Niamey; Agadez; W National Park|Sahel crossroads and dramatic desert.
Nigeria|NG|Abuja|Africa|9.08|7.40|50|Nov–Mar|English; Hausa; Yoruba; Igbo|Nigerian naira (NGN)|Lagos; Abuja; Cross River|Creative energy at continental scale.
Rwanda|RW|Kigali|Africa|-1.94|30.06|75|Jun–Sep|Kinyarwanda; French; English|Rwandan franc (RWF)|Kigali; Volcanoes National Park; Lake Kivu|Gorilla country and remarkable renewal.
São Tomé and Príncipe|ST|São Tomé|Africa|0.34|6.73|70|Jun–Sep|Portuguese|São Tomé and Príncipe dobra (STN)|São Tomé; Príncipe; Pico Cão Grande|Chocolate, rainforest and sleepy beaches.
Senegal|SN|Dakar|Africa|14.72|-17.47|55|Nov–May|French; Wolof|West African CFA franc (XOF)|Dakar; Saint-Louis; Saloum Delta|Music, markets and Atlantic light.
Seychelles|SC|Victoria|Africa|-4.62|55.45|190|Apr–May & Oct–Nov|Seychellois Creole; English; French|Seychellois rupee (SCR)|Mahé; Praslin; La Digue|Granite coves and warm turquoise water.
Sierra Leone|SL|Freetown|Africa|8.48|-13.23|45|Nov–Apr|English; Krio|Sierra Leonean leone (SLE)|Freetown; Banana Islands; Tiwai|Warm beaches and resilient rhythm.
Somalia|SO|Mogadishu|Africa|2.05|45.32|45|Jun–Sep|Somali; Arabic|Somali shilling (SOS)|Mogadishu; Berbera; Laas Geel|Rich coast and rock art; check safety guidance.
South Africa|ZA|Pretoria|Africa|-25.75|28.19|75|May–Sep & Nov–Feb|English; Afrikaans; Zulu; Xhosa|South African rand (ZAR)|Cape Town; Kruger; Garden Route|Cities, safari and a coast made for road trips.
South Sudan|SS|Juba|Africa|4.86|31.57|50|Nov–Mar|English; Arabic|South Sudanese pound (SSP)|Juba; Boma; Nimule|Wild Nile landscapes; expert guidance essential.
Sudan|SD|Khartoum|Africa|15.50|32.56|45|Nov–Mar|Arabic; English|Sudanese pound (SDG)|Khartoum; Meroë; Nubian Desert|Pyramids without the crowds; check guidance.
Tanzania|TZ|Dodoma|Africa|-6.16|35.75|65|Jun–Oct|Swahili; English|Tanzanian shilling (TZS)|Serengeti; Zanzibar; Kilimanjaro|Migration drama and island slow time.
Togo|TG|Lomé|Africa|6.13|1.22|45|Nov–Mar|French; Ewe|West African CFA franc (XOF)|Lomé; Kpalimé; Togoville|Coastal markets and green highlands.
Tunisia|TN|Tunis|Africa|36.81|10.18|50|Apr–Jun & Sep–Oct|Arabic; French|Tunisian dinar (TND)|Tunis; Carthage; Sidi Bou Said|Mediterranean blue and Roman ruins.
Uganda|UG|Kampala|Africa|0.35|32.58|55|Jun–Sep & Dec–Feb|English; Swahili|Ugandan shilling (UGX)|Kampala; Bwindi; Jinja|Gorillas, Nile source and green roads.
Zambia|ZM|Lusaka|Africa|-15.39|28.32|55|May–Oct|English; Bemba|Zambian kwacha (ZMW)|Victoria Falls; South Luangwa; Lower Zambezi|Walking safaris and huge river light.
Zimbabwe|ZW|Harare|Africa|-17.83|31.05|50|Apr–Oct|English; Shona; Ndebele|Zimbabwean dollar (ZWL)|Victoria Falls; Hwange; Great Zimbabwe|Stone ruins and big-game plains.
Antigua and Barbuda|AG|St. John's|North America|17.12|-61.85|140|Nov–Apr|English|East Caribbean dollar (XCD)|St. John's; Nelson's Dockyard; Half Moon Bay|365 beaches and a sailing culture.
Bahamas|BS|Nassau|North America|25.04|-77.40|170|Nov–Apr|English|Bahamian dollar (BSD)|Nassau; Exuma; Harbour Island|Clear water and island time.
Barbados|BB|Bridgetown|North America|13.10|-59.62|150|Dec–Apr|English|Barbadian dollar (BBD)|Bridgetown; Bathsheba; Oistins|Rum, reefs and a proper Friday fish fry.
Belize|BZ|Belmopan|North America|17.25|-88.77|90|Nov–Apr|English; Spanish|Belize dollar (BZD)|Ambergris Caye; Cayo; Placencia|Reef and jungle in one small country.
Canada|CA|Ottawa|North America|45.42|-75.70|150|Jun–Sep|English; French|Canadian dollar (CAD)|Vancouver; Banff; Quebec City|Big landscapes and effortlessly polite cities.
Costa Rica|CR|San José|North America|9.93|-84.09|85|Dec–Apr|Spanish|Costa Rican colón (CRC)|Arenal; Monteverde; Manuel Antonio|Pura vida, cloud forest and two coasts.
Cuba|CU|Havana|North America|23.11|-82.37|60|Nov–Apr|Spanish|Cuban peso (CUP)|Havana; Viñales; Trinidad|Faded glamour, music and 1950s chrome.
Dominica|DM|Roseau|North America|15.30|-61.39|100|Jan–May|English; French Creole|East Caribbean dollar (XCD)|Morne Trois Pitons; Roseau; Indian River|The Caribbean's green, volcanic secret.
Dominican Republic|DO|Santo Domingo|North America|18.49|-69.93|100|Dec–Apr|Spanish|Dominican peso (DOP)|Santo Domingo; Samaná; Punta Cana|Colonial streets and long resort beaches.
El Salvador|SV|San Salvador|North America|13.69|-89.22|60|Nov–Apr|Spanish|US dollar (USD)|San Salvador; Ruta de las Flores; El Tunco|Volcano views and surf-town ease.
Grenada|GD|St. George's|North America|12.06|-61.75|120|Dec–Apr|English|East Caribbean dollar (XCD)|St. George's; Grand Anse; Carriacou|Spice island, unhurried and green.
Guatemala|GT|Guatemala City|North America|14.63|-90.51|55|Nov–Apr|Spanish; Mayan languages|Guatemalan quetzal (GTQ)|Antigua; Lake Atitlán; Tikal|Volcano-ringed lake and Maya temples.
Haiti|HT|Port-au-Prince|North America|18.59|-72.34|55|Nov–Mar|French; Haitian Creole|Haitian gourde (HTG)|Port-au-Prince; Jacmel; Cap-Haïtien|Art, resilience and Caribbean history; check guidance.
Honduras|HN|Tegucigalpa|North America|14.07|-87.19|60|Nov–Apr|Spanish|Honduran lempira (HNL)|Copán; Roatán; Tegucigalpa|Maya ruins and easy reef diving.
Jamaica|JM|Kingston|North America|17.97|-76.79|120|Nov–Apr|English; Patois|Jamaican dollar (JMD)|Kingston; Negril; Blue Mountains|Reggae, jerk pits and green mountain roads.
Mexico|MX|Mexico City|North America|19.43|-99.13|75|Nov–Apr|Spanish; Indigenous languages|Mexican peso (MXN)|Mexico City; Oaxaca; Yucatán|Food, color and ancient cities at every turn.
Nicaragua|NI|Managua|North America|12.11|-86.24|55|Nov–Apr|Spanish|Nicaraguan córdoba (NIO)|Granada; Ometepe; León|Volcanoes, colonial towns and lake light.
Panama|PA|Panama City|North America|8.98|-79.52|85|Dec–Apr|Spanish|Panamanian balboa (PAB); US dollar (USD)|Panama City; San Blas; Boquete|A canal, cloud forest and island sailing.
Saint Kitts and Nevis|KN|Basseterre|North America|17.30|-62.73|150|Nov–Apr|English|East Caribbean dollar (XCD)|Basseterre; Nevis Peak; South Frigate Bay|Two islands, one slow rhythm.
Saint Lucia|LC|Castries|North America|14.01|-60.99|130|Dec–Apr|English; French Creole|East Caribbean dollar (XCD)|Castries; Pitons; Soufrière|Volcanic peaks above a warm sea.
Saint Vincent and the Grenadines|VC|Kingstown|North America|13.16|-61.22|120|Dec–Apr|English|East Caribbean dollar (XCD)|Kingstown; Tobago Cays; Bequia|Sailing between small green islands.
Trinidad and Tobago|TT|Port of Spain|North America|10.65|-61.50|110|Nov–May|English|Trinidad and Tobago dollar (TTD)|Port of Spain; Maracas; Tobago|Carnival energy and quiet reef days.
United States|US|Washington, D.C.|North America|38.91|-77.04|190|Apr–Jun & Sep–Oct|English|US dollar (USD)|New York; Grand Canyon; California coast|Every landscape, and a road trip for each.
Argentina|AR|Buenos Aires|South America|-34.60|-58.38|70|Oct–Apr|Spanish|Argentine peso (ARS)|Buenos Aires; Patagonia; Mendoza|Tango nights and landscapes that go on forever.
Bolivia|BO|La Paz|South America|-16.50|-68.15|50|May–Oct|Spanish; Aymara; Quechua|Bolivian boliviano (BOB)|La Paz; Salar de Uyuni; Sucre|High-altitude markets and mirror-flat salt.
Brazil|BR|Brasília|South America|-15.79|-47.88|85|May–Sep|Portuguese|Brazilian real (BRL)|Rio de Janeiro; Amazon; Bahia|Beach, forest and a rhythm all its own.
Chile|CL|Santiago|South America|-33.45|-70.67|90|Oct–Mar|Spanish|Chilean peso (CLP)|Atacama; Patagonia; Santiago|Desert to glacier in one long country.
Colombia|CO|Bogotá|South America|4.71|-74.07|60|Dec–Mar & Jul–Aug|Spanish|Colombian peso (COP)|Cartagena; Medellín; Coffee Axis|Caribbean color and green mountain coffee.
Ecuador|EC|Quito|South America|-0.18|-78.47|55|Jun–Sep & Dec–Jan|Spanish; Quechua|US dollar (USD)|Galápagos; Quito; Cotopaxi|Wildlife, volcanoes and the middle of the world.
Guyana|GY|Georgetown|South America|6.80|-58.16|70|Sep–Nov|English|Guyanese dollar (GYD)|Georgetown; Kaieteur Falls; Iwokrama|Rainforest and one of Earth's great waterfalls.
Paraguay|PY|Asunción|South America|-25.28|-57.64|55|May–Sep|Spanish; Guaraní|Paraguayan guaraní (PYG)|Asunción; Chaco; Trinidad|A quieter South America, with river light.
Peru|PE|Lima|South America|-12.05|-77.04|65|May–Sep|Spanish; Quechua|Peruvian sol (PEN)|Machu Picchu; Cusco; Lima|Inca stone, Pacific fog and extraordinary food.
Suriname|SR|Paramaribo|South America|5.85|-55.20|65|Feb–Apr|Dutch; Sranan Tongo|Surinamese dollar (SRD)|Paramaribo; Brownsberg; Galibi|Rainforest and a distinctly Dutch-Caribbean capital.
Uruguay|UY|Montevideo|South America|-34.90|-56.16|80|Nov–Mar|Spanish|Uruguayan peso (UYU)|Montevideo; Colonia; Punta del Este|Mate, long beaches and a calm capital.
Venezuela|VE|Caracas|South America|10.48|-66.90|55|Dec–Apr|Spanish|Venezuelan bolívar (VES)|Caracas; Canaima; Los Roques|Angel Falls and Caribbean coast; check guidance.
Australia|AU|Canberra|Oceania|-35.28|149.13|150|Sep–Nov & Mar–May|English|Australian dollar (AUD)|Sydney; Great Barrier Reef; Uluru|Big skies, good coffee and ancient country.
Fiji|FJ|Suva|Oceania|-18.14|178.44|130|May–Oct|English; Fijian; Hindi|Fijian dollar (FJD)|Suva; Yasawa Islands; Nadi|Reefs, villages and a generous welcome.
Kiribati|KI|South Tarawa|Oceania|1.45|173.03|70|May–Oct|Gilbertese; English|Australian dollar (AUD)|Tarawa; Kiritimati; Abaiang|Atolls at the edge of the map.
Marshall Islands|MH|Majuro|Oceania|7.12|171.18|115|May–Oct|Marshallese; English|US dollar (USD)|Majuro; Arno; Bikini Atoll|Lagoon blue and living Pacific history.
Micronesia|FM|Palikir|Oceania|6.92|158.16|110|Nov–May|English; Chuukese; Pohnpeian|US dollar (USD)|Pohnpei; Chuuk Lagoon; Nan Madol|Stone cities and world-class diving.
Nauru|NR|Yaren|Oceania|-0.55|166.92|90|Jun–Sep|Nauruan; English|Australian dollar (AUD)|Yaren; Anibare Bay; Buada Lagoon|A tiny island with a big phosphate story.
New Zealand|NZ|Wellington|Oceania|-41.29|174.78|140|Dec–Mar|English; Māori|New Zealand dollar (NZD)|Queenstown; Milford Sound; Wellington|Adventure and quiet in the same day.
Palau|PW|Ngerulmud|Oceania|7.50|134.62|170|Nov–Apr|Palauan; English|US dollar (USD)|Rock Islands; Koror; Jellyfish Lake|Limestone islands and luminous water.
Papua New Guinea|PG|Port Moresby|Oceania|-9.44|147.18|80|May–Oct|English; Tok Pisin; Hiri Motu|Papua New Guinean kina (PGK)|Port Moresby; Kokoda; Sepik River|Cultural depth and wild reef.
Samoa|WS|Apia|Oceania|-13.83|-171.76|90|May–Oct|Samoan; English|Samoan tālā (WST)|Apia; Lalomanu; Savai'i|Village life, waterfalls and open ocean.
Solomon Islands|SB|Honiara|Oceania|-9.45|159.97|100|Apr–Nov|English; Pijin|Solomon Islands dollar (SBD)|Honiara; Marovo Lagoon; Guadalcanal|Wreck dives and lagoon villages.
Tonga|TO|Nuku'alofa|Oceania|-21.14|-175.20|90|May–Oct|Tongan; English|Tongan paʻanga (TOP)|Nuku'alofa; Vava'u; Ha'apai|Humpback whales and friendly islands.
Tuvalu|TV|Funafuti|Oceania|-8.52|179.20|80|May–Oct|Tuvaluan; English|Australian dollar (AUD)|Funafuti; Nanumea; Nui|A low-lying nation with a huge ocean story.
Vanuatu|VU|Port Vila|Oceania|-17.73|168.32|100|Apr–Oct|Bislama; English; French|Vanuatuan vatu (VUV)|Port Vila; Tanna; Espiritu Santo|Volcanoes, blue holes and island time.
`;

  const regionOrder = ["Europe", "Asia", "Africa", "North America", "South America", "Oceania"];

  const countries = RAW.trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const parts = line.split("|");
      const [name, code, capital, region, lat, lon, cost, best, language, currency, highlights, vibe] = parts;
      return {
        id: index + 1,
        name: name.trim(),
        code: code.trim(),
        capital: capital.trim(),
        region: region.trim(),
        lat: Number.parseFloat(lat),
        lon: Number.parseFloat(lon),
        cost: Number.parseInt(cost, 10),
        best: best.trim(),
        language: language.trim(),
        currency: currency.trim(),
        highlights: highlights.split(";").map((v) => v.trim()).filter(Boolean),
        vibe: vibe.trim()
      };
    });

  const regions = [
    { name: "All", label: "Worldwide" },
    ...regionOrder.map((name) => ({
      name,
      label: name === "North America" ? "North America" : name === "South America" ? "South America" : name,
      count: countries.filter((country) => country.region === name).length
    }))
  ];

  window.ROAM_DATA = { countries, regions, regionOrder };
})();
