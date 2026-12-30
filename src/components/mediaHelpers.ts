/**
 * Everything the Gallery page shows. Real photos and videos only: no renders, collages or stock.
 * Covers and frames in /images/gallery are cut by scripts/film/gallery.sh.
 * Texts are [English, Hindi, Marathi, Telugu].
 */
export type Text = readonly [string, string, string, string];
export type Category = "haulage" | "loading" | "field" | "autonxt";

const LANGS = ["en", "hi", "mr", "te"];
export const pick = (text: Text, lang: string) => text[Math.max(0, LANGS.indexOf(lang))];

export const CATEGORY_NAMES: Record<"all" | Category, Text> = {
  all: ["All", "सभी", "सर्व", "అన్నీ"],
  haulage: ["Haulage", "ढुलाई", "वाहतूक", "రవాణా"],
  loading: ["Loading and biomass", "लोडिंग और बायोमास", "लोडिंग आणि बायोमास", "లోడింగ్ మరియు బయోమాస్"],
  field: ["Farm work", "खेती का काम", "शेतीची कामे", "వ్యవసాయ పనులు"],
  autonxt: ["Tractors and people", "ट्रैक्टर और लोग", "ट्रॅक्टर आणि लोक", "ట్రాక్టర్లు మరియు ప్రజలు"],
};

export const GALLERY_UI = {
  photosDesc: ["Tap any photo to see it full size", "बड़ा देखने के लिए किसी भी फोटो पर टैप करें", "मोठे पाहण्यासाठी कोणत्याही फोटोवर टॅप करा", "పెద్దగా చూడటానికి ఏదైనా ఫోటోపై ట్యాప్ చేయండి"],
  videosDesc: ["Full videos of our tractors at work, with sound", "काम करते हमारे ट्रैक्टरों के पूरे वीडियो, आवाज़ के साथ", "काम करणाऱ्या आमच्या ट्रॅक्टरचे पूर्ण व्हिडिओ, आवाजासह", "పని చేస్తున్న మా ట్రాక్టర్ల పూర్తి వీడియోలు, ధ్వనితో"],
  eventsDesc: ["Handovers, exhibitions and awards", "हैंडओवर, प्रदर्शनियां और पुरस्कार", "हस्तांतरण, प्रदर्शने आणि पुरस्कार", "అప్పగింతలు, ప్రదర్శనలు మరియు అవార్డులు"],
  play: ["Play video", "वीडियो चलाएं", "व्हिडिओ प्ले करा", "వీడియో ప్లే చేయండి"],
  showAll: ["Show all videos", "सभी वीडियो दिखाएं", "सर्व व्हिडिओ दाखवा", "అన్ని వీడియోలు చూపించు"],
  close: ["Close", "बंद करें", "बंद करा", "మూసివేయండి"],
  previous: ["Previous", "पिछला", "मागील", "మునుపటి"],
  next: ["Next", "अगला", "पुढील", "తదుపరి"],
} satisfies Record<string, Text>;

export type Photo = { src: string; w: number; h: number; category?: Category; text: Text };

const G = "/images/gallery";
const X = "/images/products/x45h2";
const C = "/images/products/c-series";
const F = "/images/film/real";

export const PHOTOS: Photo[] = [
  { src: `${X}/x45h2Image.webp`, w: 1143, h: 643, category: "haulage", text: ["X45H2 with a full load of sugarcane", "गन्ने से पूरी भरी ट्रॉली के साथ X45H2", "उसाने भरलेल्या ट्रॉलीसह X45H2", "నిండా చెరకు లోడుతో X45H2"] },
  { src: "/images/grabber.webp", w: 1141, h: 647, category: "loading", text: ["Grabber lifting loose straw in a biomass shed", "बायोमास शेड में खुला पुआल उठाता ग्रैबर", "बायोमास शेडमध्ये सुटा पेंढा उचलणारा ग्रॅबर", "బయోమాస్ షెడ్‌లో గడ్డి ఎత్తుతున్న గ్రాబర్"] },
  { src: `${G}/pumping.webp`, w: 1280, h: 720, category: "field", text: ["At sunset after a day of pumping water", "दिन भर पानी पंप करने के बाद शाम को", "दिवसभर पाणी उपसल्यानंतर संध्याकाळी", "రోజంతా నీరు తోడిన తర్వాత సాయంత్రం"] },
  { src: `${G}/container.webp`, w: 1280, h: 720, category: "haulage", text: ["X45H2 pulling a container trailer", "कंटेनर ट्रेलर खींचता X45H2", "कंटेनर ट्रेलर ओढणारा X45H2", "కంటైనర్ ట్రైలర్‌ను లాగుతున్న X45H2"] },
  { src: "/images/linkedin/consignment-transit.jpg", w: 1024, h: 768, category: "autonxt", text: ["X45H2 tractors lined up for delivery", "डिलीवरी के लिए कतार में खड़े X45H2 ट्रैक्टर", "डिलिव्हरीसाठी रांगेत उभे X45H2 ट्रॅक्टर", "డెలివరీ కోసం వరుసలో ఉన్న X45H2 ట్రాక్టర్లు"] },
  { src: `${G}/sugarcane-road.webp`, w: 1143, h: 470, category: "haulage", text: ["Two sugarcane trolleys behind one tractor", "एक ट्रैक्टर के पीछे गन्ने की दो ट्रॉलियां", "एका ट्रॅक्टरमागे उसाच्या दोन ट्रॉली", "ఒకే ట్రాక్టర్ వెనుక రెండు చెరకు ట్రాలీలు"] },
  { src: `${C}/image1.webp`, w: 1140, h: 643, category: "loading", text: ["Front loader moving biomass briquettes", "बायोमास ब्रिकेट उठाता फ्रंट लोडर", "बायोमास ब्रिकेट उचलणारा फ्रंट लोडर", "బయోమాస్ బ్రికెట్లను తరలిస్తున్న ఫ్రంట్ లోడర్"] },
  { src: `${G}/tow.webp`, w: 1280, h: 720, category: "haulage", text: ["70 HP tractor towing a 57-tonne truck", "57 टन का ट्रक खींचता 70 HP ट्रैक्टर", "57 टन ट्रक ओढणारा 70 HP ट्रॅक्टर", "57 టన్నుల ట్రక్కును లాగుతున్న 70 HP ట్రాక్టర్"] },
  { src: `${G}/round-bales.webp`, w: 1280, h: 720, category: "loading", text: ["Telescopic loader stacking round bales", "गोल गांठें जमाता टेलिस्कोपिक लोडर", "गोल गाठी रचणारा टेलिस्कोपिक लोडर", "గుండ్రని బేళ్లను పేరుస్తున్న టెలిస్కోపిక్ లోడర్"] },
  { src: `${X}/x45h2withironringrim.webp`, w: 1142, h: 643, category: "field", text: ["X45H2 on cage wheels", "केज व्हील के साथ X45H2", "केज व्हीलसह X45H2", "కేజ్ వీల్స్‌తో X45H2"] },
  { src: `${F}/film-h55c2.webp`, w: 1600, h: 900, category: "autonxt", text: ["The H55C2", "H55C2 ट्रैक्टर", "H55C2 ट्रॅक्टर", "H55C2 ట్రాక్టర్"] },
  { src: `${X}/doubletrolleycollection.webp`, w: 1145, h: 645, category: "haulage", text: ["Loaded sugarcane trolleys, seen from above", "ऊपर से दिखतीं गन्ने से भरी ट्रॉलियां", "वरून दिसणाऱ्या उसाने भरलेल्या ट्रॉली", "పై నుండి కనిపిస్తున్న చెరకు ట్రాలీలు"] },
  { src: "/images/grabber1.webp", w: 1146, h: 640, category: "loading", text: ["Grabber filling a trailer with straw", "ट्रेलर में पुआल भरता ग्रैबर", "ट्रेलरमध्ये पेंढा भरणारा ग्रॅबर", "ట్రైలర్‌లో గడ్డి నింపుతున్న గ్రాబర్"] },
  { src: "/images/x45h2Image1.webp", w: 1141, h: 641, category: "field", text: ["Running a silage baler", "साइलेज बेलर चलाते हुए", "सायलेज बेलर चालवताना", "సైలేజ్ బేలర్‌ను నడుపుతూ"] },
  { src: `${C}/doubletrolleysideview.webp`, w: 1145, h: 639, category: "haulage", text: ["Two trolleys of straw bales on the road", "सड़क पर पुआल की गांठों से भरी दो ट्रॉलियां", "रस्त्यावर पेंढ्याच्या गाठींच्या दोन ट्रॉली", "రోడ్డుపై గడ్డి బేళ్లతో రెండు ట్రాలీలు"] },
  { src: `${G}/arena.webp`, w: 1280, h: 720, category: "field", text: ["Preparing a wrestling arena in Haryana", "हरियाणा में दंगल का अखाड़ा तैयार करते हुए", "हरियाणात कुस्तीचा आखाडा तयार करताना", "హర్యానాలో కుస్తీ బరిని సిద్ధం చేస్తూ"] },
  { src: "/images/implements.webp", w: 1141, h: 646, category: "loading", text: ["Loader tractor carrying bags", "बोरियां ले जाता लोडर ट्रैक्टर", "पोती वाहून नेणारा लोडर ट्रॅक्टर", "సంచులు తీసుకెళ్తున్న లోడర్ ట్రాక్టర్"] },
  { src: "/images/linkedin/consignment-dispatch.jpg", w: 1024, h: 768, category: "autonxt", text: ["Tractors on a truck, on the way to a customer", "ग्राहक के पास जाते ट्रक पर लदे ट्रैक्टर", "ग्राहकाकडे जाणाऱ्या ट्रकवरील ट्रॅक्टर", "కస్టమర్ వద్దకు ట్రక్కుపై వెళ్తున్న ట్రాక్టర్లు"] },
  { src: `${G}/climb.webp`, w: 1280, h: 720, category: "haulage", text: ["X45H2 climbing with a 10-tonne payload", "10 टन भार के साथ चढ़ाई चढ़ता X45H2", "10 टन भारासह चढ चढणारा X45H2", "10 టన్నుల బరువుతో ఎత్తు ఎక్కుతున్న X45H2"] },
  { src: `${G}/farmer-seat.webp`, w: 1144, h: 545, category: "field", text: ["A farmer beside the X45H2", "X45H2 के पास बैठे एक किसान", "X45H2 जवळ बसलेले शेतकरी", "X45H2 పక్కన ఒక రైతు"] },
  { src: "/images/grabber4.webp", w: 1145, h: 648, category: "loading", text: ["Bucket unloading loose biomass", "खुला बायोमास उतारती बकेट", "सुटा बायोमास उतरवणारी बकेट", "బయోమాస్‌ను దించుతున్న బకెట్"] },
  { src: `${F}/film-x45c2.webp`, w: 1600, h: 900, category: "autonxt", text: ["X45C2 aero tiller", "X45C2 एयरो टिलर", "X45C2 एअरो टिलर", "X45C2 ఏరో టిల్లర్"] },
  { src: `${X}/doubletrolleysideangleview.webp`, w: 1142, h: 679, category: "haulage", text: ["Sugarcane haulage with the X45H2", "X45H2 से गन्ने की ढुलाई", "X45H2 ने उसाची वाहतूक", "X45H2తో చెరకు రవాణా"] },
  { src: `${C}/tractorInground.webp`, w: 1143, h: 645, category: "loading", text: ["Working through straw in a biomass yard", "बायोमास यार्ड में पुआल पर काम", "बायोमास यार्डमध्ये पेंढ्यावर काम", "బయోమాస్ యార్డ్‌లో గడ్డిపై పని"] },
  { src: `${C}/tractorImage.webp`, w: 1131, h: 641, category: "field", text: ["Rotavator work in thick grass", "घनी घास में रोटावेटर का काम", "दाट गवतात रोटाव्हेटरचे काम", "దట్టమైన గడ్డిలో రోటవేటర్ పని"] },
  { src: `${G}/flag.webp`, w: 1280, h: 720, category: "autonxt", text: ["Flying the flag on Independence Day", "स्वतंत्रता दिवस पर तिरंगे के साथ", "स्वातंत्र्यदिनी तिरंग्यासह", "స్వాతంత్ర్య దినోత్సవాన త్రివర్ణ పతాకంతో"] },
  { src: `${G}/sugarcane-drone.webp`, w: 1100, h: 440, category: "haulage", text: ["Sugarcane on its way to the mill", "मिल की ओर जाता गन्ना", "कारखान्याकडे जाणारा ऊस", "మిల్లుకు వెళ్తున్న చెరకు"] },
];

export type GalleryEvent = { title: Text; date: Text; desc?: Text; photos: Photo[] };

const E = "/images/events";
export const EVENTS: GalleryEvent[] = [
  {
    title: ["Government handover ceremony", "सरकारी हैंडओवर समारोह", "सरकारी हस्तांतरण समारंभ", "ప్రభుత్వ అప్పగింత వేడుక"],
    date: ["29 June 2025", "29 जून 2025", "29 जून 2025", "29 జూన్ 2025"],
    desc: [
      "An AutoNxt electric tractor handed over in front of government officials, police representatives and media",
      "सरकारी अधिकारियों, पुलिस प्रतिनिधियों और मीडिया की मौजूदगी में AutoNxt इलेक्ट्रिक ट्रैक्टर सौंपा गया",
      "सरकारी अधिकारी, पोलीस प्रतिनिधी आणि माध्यमांच्या उपस्थितीत AutoNxt इलेक्ट्रिक ट्रॅक्टर सुपूर्द",
      "ప్రభుత్వ అధికారులు, పోలీసు ప్రతినిధులు, మీడియా సమక్షంలో AutoNxt ఎలక్ట్రిక్ ట్రాక్టర్ అప్పగింత",
    ],
    photos: [
      { src: `${E}/event-3.webp`, w: 900, h: 506, text: ["Officials around the tractor", "ट्रैक्टर के पास अधिकारी", "ट्रॅक्टरजवळ अधिकारी", "ట్రాక్టర్ వద్ద అధికారులు"] },
      { src: `${E}/event-6.webp`, w: 900, h: 506, text: ["Guests and media at the ceremony", "समारोह में मेहमान और मीडिया", "समारंभात पाहुणे आणि माध्यमे", "వేడుకలో అతిథులు, మీడియా"] },
      { src: `${E}/event-2.webp`, w: 600, h: 337, text: ["Handing over the documents", "दस्तावेज़ सौंपते हुए", "कागदपत्रे सुपूर्द करताना", "పత్రాలు అందజేస్తూ"] },
      { src: `${E}/event-7.webp`, w: 600, h: 337, text: ["The X45C2 up close", "करीब से X45C2", "जवळून X45C2", "దగ్గరగా X45C2"] },
    ],
  },
  {
    title: ["Electric Tractor of the Year", "इलेक्ट्रिक ट्रैक्टर ऑफ द ईयर", "इलेक्ट्रिक ट्रॅक्टर ऑफ द इयर", "ఎలక్ట్రిక్ ట్రాక్టర్ ఆఫ్ ది ఇయర్"],
    date: ["ITOTY Awards 2026", "ITOTY अवॉर्ड्स 2026", "ITOTY अवॉर्ड्स 2026", "ITOTY అవార్డ్స్ 2026"],
    photos: [
      { src: "/images/linkedin/linkedin-post-1.webp", w: 1147, h: 1536, text: ["X45H2 wins at the Indian Tractor of the Year awards", "इंडियन ट्रैक्टर ऑफ द ईयर अवॉर्ड्स में X45H2 की जीत", "इंडियन ट्रॅक्टर ऑफ द इयर पुरस्कारांत X45H2 विजयी", "ఇండియన్ ట్రాక్టర్ ఆఫ్ ది ఇయర్ అవార్డుల్లో X45H2 విజయం"] },
    ],
  },
  {
    title: ["BREATHE EV rally", "BREATHE ईवी रैली", "BREATHE ईव्ही रॅली", "BREATHE ఈవీ ర్యాలీ"],
    date: ["Delhi, November 2024", "दिल्ली, नवंबर 2024", "दिल्ली, नोव्हेंबर 2024", "ఢిల్లీ, నవంబర్ 2024"],
    photos: [
      { src: "/images/linkedin/breathe-event-minister.jpg", w: 1024, h: 768, text: ["Showing the tractor to visitors at BREATHE", "BREATHE में मेहमानों को ट्रैक्टर दिखाते हुए", "BREATHE मध्ये पाहुण्यांना ट्रॅक्टर दाखवताना", "BREATHEలో అతిథులకు ట్రాక్టర్ చూపిస్తూ"] },
    ],
  },
  {
    title: ["Launches and exhibitions", "लॉन्च और प्रदर्शनियां", "लाँच आणि प्रदर्शने", "ఆవిష్కరణలు మరియు ప్రదర్శనలు"],
    date: ["Including Krishithon 2023, Nashik", "कृषितॉन 2023, नासिक सहित", "कृषीथॉन 2023, नाशिकसह", "కృషితాన్ 2023, నాసిక్‌తో సహా"],
    photos: [
      { src: `${E}/AutoNxt-Launch-3.webp`, w: 900, h: 506, text: ["The crowd at an AutoNxt launch", "AutoNxt लॉन्च पर जुटी भीड़", "AutoNxt लाँचवेळी जमलेली गर्दी", "AutoNxt ఆవిష్కరణలో జనం"] },
      { src: "/images/linkedin/krishithon-exhibition.jpg", w: 1024, h: 576, text: ["AutoNxt stall at Krishithon 2023, Nashik", "कृषितॉन 2023, नासिक में AutoNxt का स्टॉल", "कृषीथॉन 2023, नाशिक येथे AutoNxt चा स्टॉल", "కృషితాన్ 2023, నాసిక్‌లో AutoNxt స్టాల్"] },
      { src: `${E}/event-launch-2023.webp`, w: 878, h: 680, text: ["Showing the front loader to visitors", "मेहमानों को फ्रंट लोडर दिखाते हुए", "पाहुण्यांना फ्रंट लोडर दाखवताना", "అతిథులకు ఫ్రంట్ లోడర్ చూపిస్తూ"] },
    ],
  },
];

export type Video = {
  /** YouTube id, or the Google Drive file id when `drive` is set. */
  id: string;
  drive?: boolean;
  cover: string;
  category: Category;
  date: string;
  seconds?: number;
  text: Text;
};

export const VIDEOS: Video[] = [
  { id: "-ke2qicRxOM", cover: `${G}/across-india.webp`, category: "haulage", date: "2026-06-05", seconds: 180, text: ["AutoNxt electric tractors across India", "पूरे भारत में AutoNxt इलेक्ट्रिक ट्रैक्टर", "संपूर्ण भारतात AutoNxt इलेक्ट्रिक ट्रॅक्टर", "భారతదేశమంతటా AutoNxt ఎలక్ట్రిక్ ట్రాక్టర్లు"] },
  { id: "e_EoIdlBdsk", cover: `${G}/tow.webp`, category: "haulage", date: "2026-09-11", seconds: 46, text: ["Can an electric tractor tow 57 tonnes?", "क्या इलेक्ट्रिक ट्रैक्टर 57 टन खींच सकता है?", "इलेक्ट्रिक ट्रॅक्टर 57 टन ओढू शकतो का?", "ఎలక్ట్రిక్ ట్రాక్టర్ 57 టన్నులు లాగగలదా?"] },
  { id: "we5u_QjR63o", cover: `${G}/round-bales.webp`, category: "loading", date: "2024-11-01", seconds: 40, text: ["21 ft telescopic loader with round bales", "गोल गांठों के साथ 21 फुट टेलिस्कोपिक लोडर", "गोल गाठींसह 21 फूट टेलिस्कोपिक लोडर", "గుండ్రని బేళ్లతో 21 అడుగుల టెలిస్కోపిక్ లోడర్"] },
  { id: "UHtiUSmO27I", cover: `${G}/container.webp`, category: "haulage", date: "2024-06-06", seconds: 85, text: ["X45H2: haulage, tiller, reaper and water jet wash", "X45H2: ढुलाई, टिलर, रीपर और वॉटर जेट धुलाई", "X45H2: वाहतूक, टिलर, रीपर आणि वॉटर जेट धुलाई", "X45H2: రవాణా, టిల్లర్, రీపర్, వాటర్ జెట్ వాష్"] },
  { id: "9Px1KnfeBdY", cover: `${G}/puddling.webp`, category: "field", date: "2024-09-06", seconds: 85, text: ["X45H2 puddling in heavy rain and flooded farms", "भारी बारिश और पानी भरे खेतों में X45H2 की पडलिंग", "मुसळधार पाऊस आणि पाणी भरलेल्या शेतात X45H2 ची चिखलणी", "భారీ వర్షంలో, నీటి పొలాల్లో X45H2 దమ్ము"] },
  { id: "-B81fpYZZqg", cover: `${F}/film-x45c2.webp`, category: "loading", date: "2026-05-29", seconds: 55, text: ["Electric and autonomous aero tiller", "इलेक्ट्रिक और ऑटोनॉमस एयरो टिलर", "इलेक्ट्रिक आणि स्वायत्त एअरो टिलर", "ఎలక్ట్రిక్, స్వయంచాలక ఏరో టిల్లర్"] },
  { id: "e1iwC60gzqw", cover: `${G}/climb.webp`, category: "haulage", date: "2024-11-10", seconds: 50, text: ["X45H2 climbing a 16-degree slope with 10 tonnes", "10 टन के साथ 16 डिग्री चढ़ाई चढ़ता X45H2", "10 टनांसह 16 अंश चढ चढणारा X45H2", "10 టన్నులతో 16 డిగ్రీల ఎత్తు ఎక్కుతున్న X45H2"] },
  { id: "kia8cxkaUJc", cover: `${G}/jaywant-delivery.webp`, category: "autonxt", date: "2024-11-01", seconds: 46, text: ["Delivery to Jaywant Sugar Mill, Karad", "जयवंत शुगर मिल, कराड को डिलीवरी", "जयवंत शुगर मिल, कराड येथे डिलिव्हरी", "జయవంత్ షుగర్ మిల్, కరాడ్‌కు డెలివరీ"] },
  { id: "3PVEHTybb_o", cover: `${X}/x45h2withironringrim.webp`, category: "autonxt", date: "2024-12-02", seconds: 127, text: ["X45H2 product description (English)", "X45H2 का परिचय (अंग्रेज़ी)", "X45H2 ची ओळख (इंग्रजी)", "X45H2 పరిచయం (ఇంగ్లీష్)"] },
  { id: "1w1j_aRJ-vH9Kc67RdsYUfN5YrpLQb71D", drive: true, cover: "/images/grabber.webp", category: "loading", date: "2025-09-04", text: ["9 hours of work with a 20 ft grabber", "20 फुट ग्रैबर के साथ 9 घंटे काम", "20 फूट ग्रॅबरसह 9 तास काम", "20 అడుగుల గ్రాబర్‌తో 9 గంటల పని"] },
  { id: "ba5zCMSQ-B8", cover: `${G}/tonnes-35.webp`, category: "haulage", date: "2024-02-05", seconds: 60, text: ["45 HP electric tractor pulling 35 tonnes", "35 टन खींचता 45 HP इलेक्ट्रिक ट्रैक्टर", "35 टन ओढणारा 45 HP इलेक्ट्रिक ट्रॅक्टर", "35 టన్నులు లాగుతున్న 45 HP ఎలక్ట్రిక్ ట్రాక్టర్"] },
  { id: "SfTdjd0yn6U", cover: `${G}/dairy.webp`, category: "field", date: "2024-10-04", seconds: 40, text: ["Quiet work at a dairy farm", "गौशाला में बिना शोर का काम", "गोशाळेत आवाजाविना काम", "గోశాలలో నిశ్శబ్దంగా పని"] },
  { id: "1-igS6bThfp5QkyQazySNAT5cFiTBcNq9", drive: true, cover: "/images/videos/jaywant-thumbnail.webp", category: "haulage", date: "2025-01-10", text: ["25 tonnes of sugarcane at Jaywant Sugar Mill", "जयवंत शुगर मिल में 25 टन गन्ना", "जयवंत शुगर मिलमध्ये 25 टन ऊस", "జయవంత్ షుగర్ మిల్‌లో 25 టన్నుల చెరకు"] },
  { id: "1ME3xv2SoMQpszSSbE_aVwtATBOCU9Vv3", drive: true, cover: `${F}/film-catcher.webp`, category: "loading", date: "2025-09-20", text: ["Round bale catcher at work", "काम करता राउंड बेल कैचर", "काम करणारा राउंड बेल कॅचर", "పని చేస్తున్న రౌండ్ బేల్ క్యాచర్"] },
  { id: "xY3O6NbLW98", cover: `${G}/bridge.webp`, category: "haulage", date: "2022-11-09", seconds: 178, text: ["Heavy load over farmland, slopes and roads", "खेत, चढ़ाई और सड़क पर भारी भार", "शेत, चढ आणि रस्त्यावर जड भार", "పొలం, ఎత్తు, రోడ్డుపై భారీ బరువు"] },
  { id: "5zs9u3kO3Ws", cover: `${G}/pumping.webp`, category: "field", date: "2023-06-01", seconds: 29, text: ["Pumping water for 8.5 hours without a break", "लगातार 8.5 घंटे पानी पंप करते हुए", "सलग 8.5 तास पाणी उपसताना", "ఆగకుండా 8.5 గంటలు నీరు తోడుతూ"] },
  { id: "gTJTeoHxGgo", cover: `${G}/tug.webp`, category: "field", date: "2024-01-04", seconds: 46, text: ["Tug of war: electric 45 HP against diesel 47 HP", "रस्साकशी: इलेक्ट्रिक 45 HP बनाम डीज़ल 47 HP", "रस्सीखेच: इलेक्ट्रिक 45 HP विरुद्ध डिझेल 47 HP", "టగ్ ఆఫ్ వార్: ఎలక్ట్రిక్ 45 HP, డీజిల్ 47 HP"] },
  { id: "1rdQul58zuTqyNdrthhxXOf7CuGTewKRS", drive: true, cover: `${G}/backhoe.webp`, category: "loading", date: "2026-06-25", text: ["Loader and backhoe attachment", "लोडर और बैकहो अटैचमेंट", "लोडर आणि बॅकहो अटॅचमेंट", "లోడర్ మరియు బ్యాక్‌హో అటాచ్‌మెంట్"] },
  { id: "15jgNuusRuhcH1nm5SVmzc8Z3y4_vRrQ2", drive: true, cover: `${G}/biomass-loader.webp`, category: "loading", date: "2024-02-15", text: ["45 HP tractor with loader in biomass work", "बायोमास के काम में लोडर के साथ 45 HP ट्रैक्टर", "बायोमास कामात लोडरसह 45 HP ट्रॅक्टर", "బయోమాస్ పనిలో లోడర్‌తో 45 HP ట్రాక్టర్"] },
  { id: "1YHX1ceFbJihyYAACplhSM5GdoDom6XWA", drive: true, cover: `${F}/film-loader.webp`, category: "loading", date: "2024-11-23", text: ["Loaders and grabbers", "लोडर और ग्रैबर", "लोडर आणि ग्रॅबर", "లోడర్లు మరియు గ్రాబర్లు"] },
  { id: "De6GILDqbEI", cover: `${G}/arena.webp`, category: "field", date: "2023-09-04", seconds: 34, text: ["Preparing a wrestling arena in Haryana", "हरियाणा में दंगल का अखाड़ा तैयार करते हुए", "हरियाणात कुस्तीचा आखाडा तयार करताना", "హర్యానాలో కుస్తీ బరిని సిద్ధం చేస్తూ"] },
  { id: "iCzCNzaD6K0", cover: `${G}/farmer.webp`, category: "field", date: "2023-06-05", seconds: 54, text: ["A farmer tills his land and shares feedback", "किसान ने खेत जोतकर अपनी राय बताई", "शेतकऱ्याने शेत नांगरून आपले मत सांगितले", "పొలం దున్ని తన అభిప్రాయం చెప్పిన రైతు"] },
  { id: "vtemcJLL54k", cover: `${G}/farmers.webp`, category: "autonxt", date: "2023-02-20", seconds: 106, text: ["Farmers on using our 45 HP and 20 HP tractors", "हमारे 45 HP और 20 HP ट्रैक्टरों पर किसानों की राय", "आमच्या 45 HP आणि 20 HP ट्रॅक्टरबद्दल शेतकऱ्यांचे मत", "మా 45 HP, 20 HP ట్రాక్టర్లపై రైతుల అభిప్రాయం"] },
  { id: "1Dzb_F1EVGKpud98QYfPs-nXuKneyb3nx", drive: true, cover: "/images/linkedin/breathe-event-minister.jpg", category: "autonxt", date: "2024-11-11", text: ["BREATHE EV rally, New Delhi", "BREATHE ईवी रैली, नई दिल्ली", "BREATHE ईव्ही रॅली, नवी दिल्ली", "BREATHE ఈవీ ర్యాలీ, న్యూఢిల్లీ"] },
  { id: "_Kb_Q-A--vI", cover: `${G}/self-driving.webp`, category: "autonxt", date: "2023-04-05", seconds: 101, text: ["Self-driving tests with obstacle avoidance", "बाधा से बचाव के साथ सेल्फ-ड्राइविंग परीक्षण", "अडथळे टाळणारी सेल्फ-ड्रायव्हिंग चाचणी", "అడ్డంకులను తప్పించుకునే సెల్ఫ్ డ్రైవింగ్ పరీక్షలు"] },
  { id: "1hRkVRJ9hE8TijabwJyv4j1YOI6MAaL1X", drive: true, cover: "/images/videos/driverless-tractor-thumbnail.webp", category: "autonxt", date: "2024-11-21", text: ["Driverless tractor", "ड्राइवरलेस ट्रैक्टर", "ड्रायव्हरलेस ट्रॅक्टर", "డ్రైవర్‌లెస్ ట్రాక్టర్"] },
  { id: "IcpLfqWgpCY", cover: `${G}/tough.webp`, category: "autonxt", date: "2026-08-26", seconds: 45, text: ["How much beating can an electric tractor take?", "इलेक्ट्रिक ट्रैक्टर कितनी मार झेल सकता है?", "इलेक्ट्रिक ट्रॅक्टर किती मार सहन करू शकतो?", "ఎలక్ట్రిక్ ట్రాక్టర్ ఎంత కఠినతను తట్టుకోగలదు?"] },
  { id: "mzFtIbtUPRw", cover: `${G}/tamil-review.webp`, category: "field", date: "2023-06-21", seconds: 579, text: ["45 HP electric tractor review in Tamil", "45 HP इलेक्ट्रिक ट्रैक्टर की तमिल समीक्षा", "45 HP इलेक्ट्रिक ट्रॅक्टरचे तमिळ परीक्षण", "45 HP ఎలక్ట్రిక్ ట్రాక్టర్ తమిళ సమీక్ష"] },
  { id: "1_7h4GtC9_6LxUp1ZhbrRQLwgqJSZwqt6", drive: true, cover: `${G}/expo-loader.webp`, category: "loading", date: "2023-11-25", text: ["Tractor and loader at an exhibition", "प्रदर्शनी में ट्रैक्टर और लोडर", "प्रदर्शनात ट्रॅक्टर आणि लोडर", "ప్రదర్శనలో ట్రాక్టర్ మరియు లోడర్"] },
  { id: "u2a1EoXayrk", cover: `${G}/road.webp`, category: "field", date: "2023-05-30", seconds: 60, text: ["45 HP electric tractor shows its strength", "45 HP इलेक्ट्रिक ट्रैक्टर की ताकत", "45 HP इलेक्ट्रिक ट्रॅक्टरची ताकद", "45 HP ఎలక్ట్రిక్ ట్రాక్టర్ బలం"] },
  { id: "P0BaIDY3roY", cover: `${G}/flag.webp`, category: "autonxt", date: "2023-09-04", seconds: 41, text: ["Waving the flag on Independence Day", "स्वतंत्रता दिवस पर लहराता तिरंगा", "स्वातंत्र्यदिनी फडकणारा तिरंगा", "స్వాతంత్ర్య దినోత్సవాన రెపరెపలాడే జెండా"] },
  { id: "1jIvrGstyHt07ZRvz58XtVFOl0nYFUsSK", drive: true, cover: `${X}/x45h2Image.webp`, category: "autonxt", date: "2026-03-30", text: ["AutoNxt exhibition film", "AutoNxt प्रदर्शनी फिल्म", "AutoNxt प्रदर्शन फिल्म", "AutoNxt ప్రదర్శన చిత్రం"] },
  { id: "oCO6Wqxv0yQ", cover: `${G}/teaser.webp`, category: "autonxt", date: "2023-10-31", seconds: 19, text: ["Sneak peek of the AutoNxt tractor", "AutoNxt ट्रैक्टर की झलक", "AutoNxt ट्रॅक्टरची झलक", "AutoNxt ట్రాక్టర్ తొలి చూపు"] },
  { id: "49l-9nTQ13Q", cover: `${G}/demo.webp`, category: "field", date: "2018-06-06", seconds: 126, text: ["2018 demo with farm implements", "2018 में खेती के उपकरणों के साथ डेमो", "2018 मधील शेती अवजारांसह डेमो", "2018లో వ్యవసాయ పరికరాలతో డెమో"] },
];

export const videoEmbed = (v: Video) =>
  v.drive ? `https://drive.google.com/file/d/${v.id}/preview` : `https://www.youtube.com/embed/${v.id}`;
export const videoPage = (v: Video) =>
  v.drive ? `https://drive.google.com/file/d/${v.id}/view` : `https://www.youtube.com/watch?v=${v.id}`;
export const videoLength = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
