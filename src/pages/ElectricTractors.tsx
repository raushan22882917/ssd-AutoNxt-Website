import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import {
  getOrgSchema,
  getWebSiteSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getFAQSchema,
  getProductSchema
} from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  Zap, BatteryCharging, Shield, Activity, Clock, Weight, Wrench,
  Thermometer, Settings, CheckCircle2, ArrowRight, ChevronDown,
  Info, Leaf, Sparkles, ShieldAlert, Award, HelpCircle, Calculator, Check
} from "lucide-react";

// Localized strings dictionary to keep all translation logic clean and local
const CONTENT: Record<string, any> = {
  en: {
    metaTitle: "Complete Guide to Electric Tractors in India (2026)",
    metaDesc: "The authoritative guide to electric tractors in India: cost savings, battery technology, charging time, and standard farm implements compatibility.",
    metaKeywords: "electric tractor India, electric tractor guide, LFP battery tractor, diesel vs electric tractor, AutoNxt X45H2",
    heroTitle: "Complete Guide to Electric Tractors in India",
    heroSubtitle: "Explore how electric tractors are transforming agriculture with advanced technology, lower operating costs, reduced maintenance, and sustainable performance. Learn everything you need to know to make informed decisions about the future of farming.",
    bookDemo: "Book a Demo",
    viewModels: "Explore Models",

    sectionIntroLabel: "Introduction",
    sectionAdvantagesLabel: "Key Advantages",
    sectionCertLabel: "Certification & Excellence",
    heroBadge: "Zero Emissions · High Power",

    whatIsTitle: "What is an Electric Tractor?",
    whatIsP1: "An electric tractor is a battery-powered agricultural and industrial vehicle that functions without a conventional diesel internal combustion engine. Powered by advanced high-torque electric motors (such as Permanent Magnet Synchronous Motors) and high-density rechargeable battery packs, it delivers instant maximum torque at zero RPM. This design ensures highly responsive and precise operation, near-silent performance, and zero direct tailpipe emissions.",
    whatIsP2: "Built on high-voltage architectures, AutoNXT electric tractors achieve high efficiency with zero exhaust fumes, minimal moving parts, and whisper-quiet operation. This transition doesn't just protect the environment — it drastically improves driver comfort and lowers running costs to a fraction of a diesel equivalent.",

    benefitsTitle: "Benefits of Electric Tractors over Diesel",
    benefits: [
      {
        title: "Zero Direct Emissions",
        desc: "Protect your crops, soil, and operators from toxic diesel fumes. Ideal for greenhouses, indoor industrial plants, and sustainable organic farming."
      },
      {
        title: "Up to 80% Cost Savings",
        desc: "Say goodbye to rising diesel prices. Electric charging costs up to 5x less per hour, combined with virtually zero drivetrain maintenance."
      },
      {
        title: "Instant Drivetrain Torque",
        desc: "Electric motors deliver full torque instantly from 0 RPM, providing superior pulling power and control in heavy soil and steep terrains."
      },
      {
        title: "Enhanced Operator Health",
        desc: "Reduced engine noise and low vibration levels significantly lower driver fatigue, preventing long-term physical strain and hearing damage."
      }
    ],

    whyChooseTitle: "Why Choose AutoNXT Electric Tractors?",
    whyChoosePoints: [
      {
        title: "iCAT Certified",
        desc: "World's first high-voltage electric tractor certified for commercial deployment."
      },
      {
        title: "45 HP Equivalent",
        desc: "Instant electric torque with heavy-duty agricultural performance."
      },
      {
        title: "1500+ Charge Cycles",
        desc: "Long-life LFP battery engineered for Indian operating conditions."
      },
      {
        title: "Up to 80% Lower Running Cost",
        desc: "Lower fuel and maintenance costs compared to diesel tractors."
      }
    ],

    ourModelsTitle: "Our Electric Tractor Lineup",
    ourModelsSubtitle: "Choose the perfect electric tractor for your farm or industrial operations.",
    modelSpecsLabel: "Key Specifications:",
    learnMore: "Learn More",
    reserveNow: "Reserve Now",

    specTableTitle: "Charging Time & Range of Electric Tractors",
    specTableTag: "Comparison",
    priceLabel: "Available on Request",
    fastCharging: "Fast",
    hours: "Hours",
    minutes: "Minutes",
    labelPower: "Power",
    labelBattery: "Battery Capacity",
    labelRange: "Range",
    labelTransmission: "Transmission",
    labelLifting: "Lifting Capacity",

    techTitle: "Cutting-Edge Drivetrain & Battery Technology",
    techBatteryTitle: "Active-Liquid Cooled LFP Battery",
    techBatteryDesc: "We use Lithium Iron Phosphate (LFP) chemistry which is globally recognized as the safest and longest-lasting option for heavy-duty machinery. Our active thermal management prevents overheating and ensures a lifespan of 1500+ charge cycles.",
    techMotorTitle: "Permanent Magnet Synchronous Motors",
    techMotorDesc: "NXT-Drive PMSM motors deliver instant pulling power. Unlike diesel engines that require high RPMs to reach max torque, our electric tractors pull with maximum power from the very moment you start.",

    appsTitle: "Agricultural & Industrial Applications",
    apps: [
      { title: "Commercial Farming", desc: "Ploughing, tilling, spraying, and seeding with absolute precision and low soil compaction." },
      { title: "Sugarcane Haulage", desc: "Heavy-duty load pulling with instant torque, ideal for sugar mills and transport." },
      { title: "Biomass Processing", desc: "Safe indoor operations inside processing facilities due to zero carbon emissions." },
      { title: "Airports & Logistics", desc: "Zero-emission ground support towing and internal logistics for plants and ports." }
    ],

    dieselTitle: "Operating Costs — Electric vs. Diesel",
    dieselTableSpec: "Feature / Specification",
    dieselTableElectric: "AutoNXT Electric",
    dieselTableDiesel: "Traditional Diesel",
    dieselRows: [
      {
        name: "Fuel / Energy Cost",
        electricMain: "₹1.2 – 2 Lakhs/year",
        electricSub: "(Highly economical electricity consumption)",
        dieselMain: "₹8 – 12 Lakhs/year",
        dieselSub: "(High and volatile diesel prices)"
      },
      {
        name: "Drivetrain Maintenance",
        electricMain: "Very Low",
        electricSub: "(No engine oil, air/fuel filters, or pistons)",
        dieselMain: "High",
        dieselSub: "(Frequent servicing, oil changes, and tune-ups)"
      },
      {
        name: "Carbon Emissions",
        electricMain: "Zero (100% Clean)",
        electricSub: "(Eco-friendly tailpipe, zero local footprint)",
        dieselMain: "High",
        dieselSub: "(Heavy CO₂, particulate matter, and smoke)"
      },
      {
        name: "Torque Delivery",
        electricMain: "Instantaneous",
        electricSub: "(Peak torque available right from 0 RPM)",
        dieselMain: "Delayed",
        dieselSub: "(Requires high RPM build-up to reach peak power)"
      },
      {
        name: "Operational Lifespan",
        electricMain: "Significantly Longer",
        electricSub: "(Fewer moving parts, minimal friction wear)",
        dieselMain: "Shorter",
        dieselSub: "(Continuous engine wear, tear, and mechanical heat)"
      },
      {
        name: "Vibration & Noise",
        electricMain: "Near-Silent",
        electricSub: "(Zero engine noise, minimal operator fatigue)",
        dieselMain: "Very High",
        dieselSub: "(Loud diesel engine clatter and heavy vibrations)"
      }
    ],

    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "What is an electric tractor and how does it work?",
        a: "An electric tractor is a battery-powered agricultural and industrial vehicle that functions without a conventional diesel internal combustion engine. Powered by advanced high-torque electric motors (such as Permanent Magnet Synchronous Motors) and high-density rechargeable LFP battery packs, it delivers instant maximum torque at zero RPM. The battery energy flows through an electronic controller to the motor, which drives the wheels via a simplified gearbox, eliminating the need to build up engine RPM. Auxiliary systems like hydraulics and the Power Take-Off (PTO) shaft are driven by dedicated electric motors for precise control and minimal energy loss."
      },
      {
        q: "How does the battery lifespan of an electric tractor compare to diesel engines?",
        a: "AutoNXT electric tractors utilize premium Lithium Ferro Phosphate (LFP) battery technology, known for its extreme thermal stability and long lifecycle in demanding tropical conditions. The battery packs are rated for 1500+ full charge-discharge cycles, translating to a service life of 6 to 8 years before capacity naturally degrades to 80%. Unlike diesel engines which experience continuous wear, friction, and heat damage, the LFP battery system requires zero drivetrain maintenance and is backed by a robust 6-year, 6000-hour warranty."
      },
      {
        q: "How long does it take to charge an AutoNXT electric tractor and what is its range?",
        a: "Charging time depends on the charger configuration: using a standard 6.6 kW AC charger or a typical 15 Ampere farm socket takes approximately 4 to 6 hours for a full charge. Equipped with liquid-cooled LFP batteries, AutoNXT tractors support DC fast charging up to 60 kW, which replenishes the battery up to 80% in 45 minutes to 2 hours. A single charge provides up to 8–10 hours of runtime or 50–90 km of road range depending on load and terrain."
      },
      {
        q: "Are electric tractors compatible with standard Indian farm implements?",
        a: "Yes. AutoNXT electric tractors are fully compatible with standard Category-1 and Category-2 three-point linkage systems and conventional Power Take-Off (PTO) shafts. This allows farmers to use all standard Indian farm implements including reversible ploughs, rotavators, disc harrows, seed drills, boom sprayers, square balers, and hauling trolleys without needing specialized tools."
      },
      {
        q: "How much can a farmer save by switching from a diesel to an electric tractor?",
        a: "The savings are massive. Running a diesel tractor costs ₹250 to ₹400 per hour in fuel, while an AutoNXT electric tractor consumes ₹12 to ₹44 of electricity per hour. Additionally, because electric drivetrains have 70% fewer moving parts, routine maintenance expenses (oil filters, pistons, gaskets) are slashed by 80%. An average farmer saves ₹1.5 Lakhs to ₹2.5 Lakhs annually, leading to a rapid return on investment."
      },
      {
        q: "Can electric tractors handle heavy agricultural haulage and industrial tasks?",
        a: "Yes. Because electric motors deliver peak torque instantly at 0 RPM, AutoNXT electric tractors provide superior pulling and towing power compared to diesel engines that require high RPM build-up. Our flagship X45H2 model easily handles heavy haulage of up to 10 tons (sugarcane trolleys, construction materials) and is highly effective for industrial operations like airport ground support, port towing, and biomass hauling."
      },
      {
        q: "What maintenance is required for a battery-powered tractor?",
        a: "Electric tractors require minimal maintenance compared to diesel equivalents. There are no engine oil changes, air/fuel filters, spark plugs, or exhaust system repairs. The main maintenance involves periodic checkups of the liquid cooling system, hydraulic fluid levels for the 3-point linkage, brakes, and tyre pressure. The sealed drivetrain comes with a 1000-hour service interval and features advanced onboard diagnostics via live telematics."
      },
      {
        q: "How do I choose the correct AutoNXT model for my specific land size and crop type?",
        a: "Choose based on your farm size and crop type: the high-performance H55C2 (55HP equivalent) is ideal for heavy-duty operations, large farms, and industrial use; the mid-range X45C2 (45HP equivalent) is ideal for medium-to-heavy commercial vegetable and grain farms; and our flagship X45H2 (45HP equivalent) is built for heavy-duty primary tillage, sugarcane haulage, and industrial hauling."
      }
    ],

    ctaTitle: "Experience the Power in Person",
    ctaDesc: "Book a live test drive or schedule a demo at your farm to see how much you can save with AutoNxt.",
    ctaButton: "Book Test Drive Now",

    // Savings Calculator & Pricing Section (CHANGE 3 & 4)
    calculatorTitle: "Electric Tractor Running Cost Calculator",
    calculatorSubtitle: "See how much you can save by switching from a traditional diesel tractor to an AutoNXT electric tractor.",
    modelLabel: "Select Tractor Model / HP Class",
    dieselCostLabel: "Current Diesel Price (₹/litre)",
    electricityCostLabel: "Electricity Cost (₹/kWh unit)",
    usageHoursLabel: "Usage Hours per Day",
    usageDaysLabel: "Working Days per Year",
    dieselTractorCost: "Diesel Tractor Cost",
    autoNxtElectricCost: "AutoNXT Electric Cost",
    annualSavings: "Estimated Annual Savings",
    perYear: "/year",
    savingsDisclaimer: "*Calculations are based on estimated fuel consumption, charging efficiencies, and standard wear-and-tear maintenance rates. Individual results may vary depending on operational load, soil condition, and implement usage.",
    assumptionsTitle: "Calculation Assumptions",
    dieselConsumptionRate: "Diesel consumption rate",
    electricConsumptionRate: "Electricity consumption rate",
    dieselMaintRate: "Diesel maintenance rate",
    electricMaintRate: "Electric maintenance rate",
    hr: "hr",
    ltr: "L",
    unit: "unit",
    bookDemoBtn: "Book Free Consultation",

    priceTitle: "Electric Tractor Price in India",
    priceDescP1: "The price of an electric tractor depends on several factors including horsepower, battery capacity, operating hours, charging configuration, and the attachments required for your farming or operations.",
    priceDescP2: "AutoNXT offers multiple electric tractor platforms for commercial agriculture, biomass handling, airports, logistics, and industrial applications. Because every deployment has different operational requirements, pricing is provided based on your use case.",
    priceDescP3: "Book a free consultation to receive model recommendations, estimated operating costs, financing options, and the latest pricing.",
    priceDependsTitle: "Price depends on:",
    priceDependsItems: [
      "Model & HP Equivalent",
      "Battery Capacity",
      "Horsepower & Torque Requirements",
      "Application (Agri / Industrial)",
      "Required Attachments"
    ],
    requestPriceBtn: "Request Price",
    bookFreeDemoBtn: "Book Free Demo"
  },
  hi: {
    metaTitle: "भारत में इलेक्ट्रिक ट्रैक्टरों की पूरी गाइड (2026)",
    metaDesc: "भारत में इलेक्ट्रिक ट्रैक्टरों के बारे में पूरी जानकारी: लागत बचत, बैटरी तकनीक, चार्जिंग समय और कृषि उपकरणों की अनुकूलता।",
    metaKeywords: "इलेक्ट्रिक ट्रैक्टर, इलेक्ट्रिक ट्रैक्टर भारत, ऑटोनेक्स्ट, शून्य उत्सर्जन खेती, इलेक्ट्रिक ट्रैक्टर की कीमत",
    heroTitle: "भारत में इलेक्ट्रिक ट्रैक्टरों की पूरी गाइड",
    heroSubtitle: "जानें कि कैसे इलेक्ट्रिक ट्रैक्टर उन्नत प्रौद्योगिकी, कम परिचालन लागत, कम रखरखाव और टिकाऊ प्रदर्शन के साथ कृषि को बदल रहे हैं। खेती के भविष्य के बारे में सूचित निर्णय लेने के लिए वह सब कुछ सीखें जो आपको जानना आवश्यक है।",
    bookDemo: "डेमो बुक करें",
    viewModels: "मॉडल देखें",

    sectionIntroLabel: "परिचय",
    sectionAdvantagesLabel: "प्रमुख लाभ",
    sectionCertLabel: "प्रमाणीकरण और उत्कृष्टता",
    heroBadge: "शून्य उत्सर्जन · उच्च शक्ति",

    whatIsTitle: "इलेक्ट्रिक ट्रैक्टर क्या है?",
    whatIsP1: "एक इलेक्ट्रिक ट्रैक्टर एक आधुनिक उपयोगिता वाहन है जो पारंपरिक आंतरिक दहन (डीजल) इंजन को एक उन्नत बैटरी-संचालित इलेक्ट्रिक motor ड्राइवट्रेन से बदल देता है। जीवाश्म ईंधन जलाने के बजाय, यह उच्च प्रदर्शन वाले लिथियम-आयन सेल में संग्रहीत स्वच्छ ऊर्जा का उपयोग करता है।",
    whatIsP2: "उच्च-वोल्टेज आर्किटेक्चर पर निर्मित, ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टर शून्य निकास धुएं, न्यूनतम गतिशील भागों और बेहद शांत संचालन के साथ उच्च दक्षता प्राप्त करते हैं। यह बदलाव न केवल पर्यावरण की रक्षा करता है बल्कि चालक के स्वास्थ्य में भी सुधार करता है।",

    benefitsTitle: "डीजल की तुलना में इलेक्ट्रिक ट्रैक्टर के लाभ",
    benefits: [
      {
        title: "शून्य प्रत्यक्ष उत्सर्जन",
        desc: "अपनी फसलों, मिट्टी और ऑपरेटरों को जहरीले डीजल धुएं से बचाएं। ग्रीनहाउस और जैविक खेती के लिए आदर्श।"
      },
      {
        title: "80% तक परिचालन बचत",
        desc: "डीजल की बढ़ती कीमतों को अलविदा कहें। बिजली से चार्ज करने की लागत प्रति घंटे 5 गुना तक कम होती है।"
      },
      {
        title: "तत्काल टॉर्क डिलीवरी",
        desc: "इलेक्ट्रिक मोटरें 0 आरपीएम से तुरंत पूर्ण टॉर्क प्रदान करती हैं, जिससे भारी मिट्टी में बेहतर खींचने की शक्ति मिलती है।"
      },
      {
        title: "ऑपरेटर का बेहतर स्वास्थ्य",
        desc: "कम इंजन शोर और कम कंपन स्तर ड्राइवर की थकान को काफी कम करते हैं, जिससे शरीर पर शारीरिक खिंचाव नहीं पड़ता।"
      }
    ],

    whyChooseTitle: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टर क्यों चुनें?",
    whyChoosePoints: [
      {
        title: "iCAT प्रमाणित",
        desc: "व्यावसायिक उपयोग के लिए प्रमाणित दुनिया का पहला हाई-वोल्टेज इलेक्ट्रिक ट्रैक्टर।"
      },
      {
        title: "45 HP के समकक्ष",
        desc: "भारी कृषि कार्यों के लिए तत्काल इलेक्ट्रिक टॉर्क और उच्च प्रदर्शन।"
      },
      {
        title: "1500+ चार्ज साइकिल",
        desc: "भारतीय कृषि परिस्थितियों के अनुकूल लंबे जीवन वाली LFP बैटरी तकनीक।"
      },
      {
        title: "80% तक कम रनिंग कॉस्ट",
        desc: "डीजल ट्रैक्टरों की तुलना में ईंधन और रखरखाव लागत में भारी बचत।"
      }
    ],

    ourModelsTitle: "हमारे इलेक्ट्रिक ट्रैक्टर मॉडल",
    ourModelsSubtitle: "अपने खेत या औद्योगिक कार्यों के लिए सही इलेक्ट्रिक ट्रैक्टर चुनें।",
    modelSpecsLabel: "मुख्य विनिर्देश:",
    learnMore: "अधिक जानें",
    reserveNow: "अभी रिजर्व करें",
    specTableTitle: "इलेक्ट्रिक ट्रैक्टरों का चार्जिंग समय और रेंज",
    specTableTag: "तुलना",
    priceLabel: "अनुरोध पर उपलब्ध",
    fastCharging: "फास्ट",
    hours: "घंटे",
    minutes: "मिनट",
    labelPower: "शक्ति",
    labelBattery: "बैटरी क्षमता",
    labelRange: "रेंज",
    labelTransmission: "ट्रांसमिशन",
    labelLifting: "उठाने की क्षमता",
    techTitle: "अत्याधुनिक ड्राइवट्रेन और बैटरी तकनीक",
    techBatteryTitle: "एक्टिव-लिक्विड कूल्ड एलएफपी बैटरी",
    techBatteryDesc: "हम लिथियम आयरन फॉस्फेट (LFP) रसायन शास्त्र का उपयोग करते हैं जो भारी-भरकम मशीनरी के लिए सबसे सुरक्षित और सबसे लंबे समय तक चलने वाले विकल्प के रूप में विश्व स्तर पर मान्यता प्राप्त है। हमारा सक्रिय थर्मल प्रबंधन ओवरहीटिंग को रोकता है और 1500+ चार्ज चक्रों का जीवनकाल सुनिश्चित करता है।",
    techMotorTitle: "स्थायी चुंबक तुल्यकालिक मोटर्स (PMSM)",
    techMotorDesc: "NXT-Drive PMSM मोटरें तुरंत खींचने की शक्ति प्रदान करती हैं। डीजल इंजनों के विपरीत, हमारे इलेक्ट्रिक ट्रैक्टर आपके शुरू करने के क्षण से ही अधिकतम शक्ति के साथ खींचते हैं।",
    dieselTitle: "ऑटोनेक्स्ट इलेक्ट्रिक बनाम पारंपरिक डीजल ट्रैक्टर",
    dieselTableSpec: "विशेषता / विनिर्देश",
    dieselTableElectric: "ऑटोनेक्स्ट इलेक्ट्रिक",
    dieselTableDiesel: "पारंपरिक डीजल",
    dieselRows: [
      {
        name: "ईंधन / ऊर्जा लागत",
        electricMain: "₹1.2 – 2 लाख/वर्ष",
        electricSub: "₹7-9/यूनिट बिजली के आधार पर",
        dieselMain: "₹8 – 12 लाख/वर्ष",
        dieselSub: "₹90-100/लीटर डीजल के आधार पर",
      },
      {
        name: "ड्राइवट्रेन रखरखाव",
        electricMain: "अत्यंत कम",
        electricSub: "कोई इंजन तेल, फिल्टर या पिस्टन नहीं",
        dieselMain: "उच्च",
        dieselSub: "नियमित तेल, फिल्टर और इंजन रखरखाव की आवश्यकता",
      },
      {
        name: "कार्बन उत्सर्जन",
        electricMain: "शून्य (100% स्वच्छ)",
        electricSub: "हरितगृहों और इनडोर उपयोग के लिए आदर्श",
        dieselMain: "उच्च (जहरीली गैसें)",
        dieselSub: "सल्फर, कालिख और carbon dioxide का उत्सर्जन",
      },
      {
        name: "टॉर्क डिलीवरी",
        electricMain: "तत्काल",
        electricSub: "0 RPM से पूरी शक्ति उपलब्ध",
        dieselMain: "देरी से",
        dieselSub: "पीक टार्क प्राप्त करने के लिए उच्च RPM की आवश्यकता",
      },
      {
        name: "परिचालन जीवनकाल",
        electricMain: "काफी लंबा",
        electricSub: "(कम गतिशील हिस्से, न्यूनतम घर्षण घिसाव)",
        dieselMain: "छोटा",
        dieselSub: "(लगातार इंजन का घिसाव और यांत्रिक गर्मी)",
      },
      {
        name: "कंपन और शोर",
        electricMain: "लगभग शांत",
        electricSub: "(शून्य इंजन शोर, न्यूनतम ऑपरेटर थकान)",
        dieselMain: "बहुत उच्च",
        dieselSub: "(तेज डीजल इंजन की खड़खड़ाहट और भारी कंपन)",
      },
    ],

    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    faqs: [
      {
        q: "इलेक्ट्रिक ट्रैक्टर क्या है और यह कैसे काम करता है?",
        a: "इलेक्ट्रिक ट्रैक्टर एक बैटरी-चालित कृषि और औद्योगिक वाहन है जो पारंपरिक डीजल दहन इंजन के बिना काम करता है। यह उन्नत इलेक्ट्रिक मोटर (जैसे स्थायी चुंबक सिंक्रोनस मोटर्स) और उच्च-घनत्व वाली रिचार्जेबल बैटरी पैक द्वारा संचालित होता है, जो शून्य आरपीएम पर भी तत्काल अधिकतम टॉर्क प्रदान करता है। यह डिज़ाइन शांत संचालन, न्यूनतम कंपन और शून्य प्रत्यक्ष टेलपाइप उत्सर्जन सुनिश्चित करता है। ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टरों को जुताई, ढुलाई, छिड़काव और अन्य कृषि कार्यों के लिए डिज़ाइन किया गया है, जो ईंधन और रखरखाव की लागत को काफी कम करते हैं। यह आधुनिक टिकाऊ खेती के लिए एक स्मार्ट समाधान है।"
      },
      {
        q: "डीजल ट्रैक्टरों की तुलना में इलेक्ट्रिक ट्रैक्टरों के क्या लाभ हैं?",
        a: "इलेक्ट्रिक ट्रैक्टर कई बड़े लाभ प्रदान करते हैं: वे कोई प्रदूषण नहीं फैलाते हैं (शून्य उत्सर्जन), जिससे पर्यावरण सुरक्षित रहता है; वे बहुत शांत चलते हैं और कंपन नहीं करते हैं, जिससे ऑपरेटर को थकान नहीं होती है; उनके चलने का खर्च डीजल की तुलना में 80% तक कम होता है; और उनमें इंजन ऑयल, फिल्टर या जटिल गियरबॉक्स नहीं होने के कारण रखरखाव का खर्च भी 70-80% तक कम हो जाता है। इसके अलावा, इनमें लाइव जीपीएस ट्रैकिंग और स्मार्ट टेलीमैटिक्स जैसी डिजिटल सुविधाएं भी होती हैं।"
      },
      {
        q: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टर को चार्ज करने में कितना समय लगता है और इसकी रेंज क्या है?",
        a: "चार्जिंग समय चार्जर के प्रकार पर निर्भर करता है। मानक 6.6 kW AC चार्जर का उपयोग करके चार्ज करने में 4 से 6 घंटे का समय लगता है। हालांकि, DC फास्ट चार्जर के माध्यम से केवल 45 मिनट से 2 घंटे में बैटरी को 80% तक चार्ज किया जा सकता है। एक बार फुल चार्ज होने पर यह उपयोग और लोड के आधार पर 8 से 10 घंटे का रनटाइम प्रदान करता है।"
      },
      {
        q: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टर की बैटरी लाइफ क्या है?",
        a: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टर उच्च गुणवत्ता वाली लिथियम फेरो फॉस्फेट (LFP) बैटरी का उपयोग करते हैं, जो भारतीय कृषि परिस्थितियों के लिए सबसे सुरक्षित और टिकाऊ मानी जाती हैं। ये बैटरी पैक 1500 से अधिक पूर्ण चार्ज-डिस्चार्ज चक्रों के लिए रेटेड हैं, जिसका अर्थ है कि सामान्य उपयोग में इनका जीवनकाल लगभग 6 से 8 वर्ष होता है। ऑटोनेक्स्ट अपने प्रमुख मॉडल जैसे X45H2 पर 6 वर्ष, 6000 घंटे या 1500 चार्जिंग चक्र (जो भी पहले हो) की बैटरी वारंटी प्रदान करता है।"
      },
      {
        q: "क्या इलेक्ट्रिक ट्रैक्टर मानक भारतीय कृषि उपकरणों के साथ संगत हैं?",
        a: "हाँ, ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टरों में मानक थ्री-पॉइंट लिंकेज और पारंपरिक पीटीओ (PTO) शाफ्ट दिया गया है, जो रोटवेटर, कल्टीवेटर, हल, डिस्क हैरो, बीज बोने की मशीन और ट्रेलरों जैसे सभी मानक कृषि उपकरणों के साथ 100% संगत हैं। आप बिना किसी बदलाव के अपने मौजूदा उपकरणों का उपयोग कर सकते हैं।"
      },
      {
        q: "क्या इलेक्ट्रिक ट्रैक्टर भारी कृषि ढुलाई और औद्योगिक कार्य संभाल सकते हैं?",
        a: "बिल्कुल। इलेक्ट्रिक मोटर 0 RPM से ही अधिकतम टॉर्क प्रदान करती है, जिससे इन्हें भारी वजन खींचने की अद्भुत क्षमता मिलती है। हमारा X45H2 मॉडल 10 टन तक की ढुलाई आसानी से कर सकता है, जो इसे खेतों के साथ-साथ ईंट भट्टों, कारखानों और हवाई अड्डों जैसे औद्योगिक अनुप्रयोगों के लिए बेहद शक्तिशाली बनाता है।"
      },
      {
        q: "क्या ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टर के लिए लोन/फाइनेंस की सुविधा उपलब्ध है?",
        a: "हाँ, ऑटोनेक्स्ट देश के प्रमुख सार्वजनिक और निजी बैंकों तथा गैर-बैंकिंग वित्तीय कंपनियों (NBFCs) के साथ मिलकर आसान फाइनेंसिंग और लोन विकल्प प्रदान करता है। किसान फसल कटाई के सीजन के अनुसार लचीली ईएमआई (EMI) योजनाएं चुन सकते हैं। इसके अलावा, कुछ राज्य इलेक्ट्रिक वाहनों पर सब्सिडी या रोड टैक्स और रजिस्ट्रेशन में छूट देते हैं।"
      },
      {
        q: "मैं अपने खेत के लिए सही ऑटोनेक्स्ट मॉडल कैसे चुनूं?",
        a: "सही मॉडल का चुनाव आपकी अश्वशक्ति (HP) की आवश्यकता और उपयोग पर निर्भर करता है। भारी कृषि और औद्योगिक कार्यों के लिए H55C2 (55 HP equivalent) सबसे उपयुक्त है। मध्यम-से-भारी कृषि कार्यों के लिए X45C2 (45 HP equivalent) और भारी कृषि तथा औद्योगिक ढुलाई के लिए X45H2 (45 HP equivalent) सबसे अच्छा विकल्प है। आप हमारी वेबसाइट पर निःशुल्क परामर्श या डेमो बुक कर सकते हैं, जहां हमारी टीम आपके लिए सही ट्रैक्टर चुनने में मदद करेगी।"
      }
    ],

    ctaTitle: "शक्ति का साक्षात अनुभव करें",
    ctaDesc: "अपने खेत पर लाइव टेस्ट ड्राइव बुक करें और देखें कि आप ऑटोनेक्स्ट से कितनी बचत कर सकते हैं।",
    ctaButton: "अभी टेस्ट ड्राइव बुक करें",

    // Savings Calculator & Pricing Section (CHANGE 3 & 4)
    calculatorTitle: "इलेक्ट्रिक ट्रैक्टर रनिंग कॉस्ट कैलकुलेटर",
    calculatorSubtitle: "पारंपरिक डीजल ट्रैक्टर से ऑटोनेक्स्ट इलेक्ट्रिक ट्रैक्टर पर स्विच करके होने वाली अपनी बचत की गणना करें।",
    modelLabel: "ट्रैक्टर मॉडल / एचपी श्रेणी चुनें",
    dieselCostLabel: "डीजल की कीमत (₹/लीटर)",
    electricityCostLabel: "बिजली की दर (₹/यूनिट)",
    usageHoursLabel: "दैनिक उपयोग (घंटे/दिन)",
    usageDaysLabel: "वार्षिक कार्य दिवस (दिन/वर्ष)",
    dieselTractorCost: "डीजल ट्रैक्टर लागत",
    autoNxtElectricCost: "ऑटोनेक्स्ट इलेक्ट्रिक लागत",
    annualSavings: "अनुमानित वार्षिक बचत",
    perYear: "/वर्ष",
    savingsDisclaimer: "*यह गणना अनुमानित ईंधन खपत, चार्जिंग दक्षता और सामान्य रखरखाव दरों पर आधारित है। वास्तविक परिणाम काम के बोझ, मिट्टी की स्थिति और उपकरणों के आधार पर भिन्न हो सकते हैं।",
    assumptionsTitle: "गणना के लिए मानी गई दरें",
    dieselConsumptionRate: "डीजल खपत दर",
    electricConsumptionRate: "बिजली खपत दर",
    dieselMaintRate: "डीजल रखरखाव दर",
    electricMaintRate: "इलेक्ट्रिक रखरखाव दर",
    hr: "घंटा",
    ltr: "लीटर",
    unit: "यूनिट",
    bookDemoBtn: "निःशुल्क परामर्श बुक करें",

    priceTitle: "भारत में इलेक्ट्रिक ट्रैक्टर की कीमत",
    priceDescP1: "एक इलेक्ट्रिक ट्रैक्टर की कीमत अश्वशक्ति (horsepower), बैटरी क्षमता, परिचालन घंटे, चार्जिंग कॉन्फ़िगरेशन और आपकी खेती या औद्योगिक गतिविधियों के लिए आवश्यक उपकरणों जैसे कई कारकों पर निर्भर करती है।",
    priceDescP2: "ऑटोनेक्स्ट वाणिज्यिक कृषि, बायोमास हैंडलिंग, हवाई अड्डों, रसद और औद्योगिक अनुप्रयोगों के लिए कई इलेक्ट्रिक ट्रैक्टर प्लेटफॉर्म प्रदान करता है। चूंकि प्रत्येक उपयोग के लिए परिचालन आवश्यकताएं अलग होती हैं, इसलिए कीमत आपके उपयोग के मामले के आधार पर प्रदान की जाती है।",
    priceDescP3: "मॉडल की सिफारिशों, अनुमानित परिचालन लागत, वित्तपोषण (financing) विकल्पों और नवीनतम कीमतों को प्राप्त करने के लिए एक निःशुल्क परामर्श बुक करें।",
    priceDependsTitle: "कीमत इन कारकों पर निर्भर करती है:",
    priceDependsItems: [
      "मॉडल और एचपी श्रेणी",
      "बैटरी क्षमता",
      "अश्वशक्ति और टॉर्क आवश्यकताएं",
      "अनुप्रयोग (कृषि / औद्योगिक)",
      "आवश्यक उपकरण और अटैचमेंट्स"
    ],
    requestPriceBtn: "कीमत का अनुरोध करें",
    bookFreeDemoBtn: "निःशुल्क डेमो बुक करें"
  },
  mr: {
    metaTitle: "आधुनिक शेतीसाठी इलेक्ट्रिक ट्रॅक्टर — AutoNxt",
    metaDesc: "ऑटोनेक्स्टच्या उच्च कार्यक्षम इलेक्ट्रिक ट्रॅक्टरची श्रेणी पहा. शून्य उत्सर्जन, 10 तासांपर्यंतचा रनटाइम आणि डिझेल ट्रॅक्टरच्या तुलनेत मोठी बचत.",
    metaKeywords: "इलेक्ट्रिक ट्रॅक्टर, इलेक्ट्रिक ट्रॅक्टर भारत, ऑटोनेक्स्ट, शून्य उत्सर्जन शेती, इलेक्ट्रिक ट्रॅक्टर किंमत",
    heroTitle: "आधुनिक शेतीसाठी इलेक्ट्रिक ट्रॅक्टर",
    heroSubtitle: "प्रगत तंत्रज्ञान, कमी ऑपरेटिंग खर्च, कमी देखभाल आणि शाश्वत कामगिरीसह इलेक्ट्रिक ट्रॅक्टर शेतीमध्ये कशी क्रांती घडवत आहेत ते जाणून घ्या. शेतीच्या भविष्याबद्दल माहितीपूर्ण निर्णय घेण्यासाठी आवश्यक असलेली प्रत्येक गोष्ट शिका.",
    bookDemo: "डेमो बुक करा",
    viewModels: "मॉडेल पहा",

    sectionIntroLabel: "परिचय",
    sectionAdvantagesLabel: "मुख्य फायदे",
    sectionCertLabel: "प्रमाणीकरण आणि उत्कृष्टता",
    heroBadge: "शून्य उत्सर्जन · उच्च शक्ती",

    whatIsTitle: "इलेक्ट्रिक ट्रॅक्टर म्हणजे काय?",
    whatIsP1: "इलेक्ट्रिक ट्रॅक्टर हे एक आधुनिक उपयुक्तता वाहन आहे जे पारंपारिक अंतर्गत ज्वलन (डिझेल) इंजिनला प्रगत बॅटरी-चालित इलेक्ट्रिक मोटर ड्राइव्हट्रेनसह बदलते. जीवाश्म इंधन जाळण्याऐवजी, ते स्वच्छ उर्जेचा वापर करते.",
    whatIsP2: "हाय-व्होल्टेज आर्किटेक्चरवर तयार केलेले, ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टर शून्य एक्झॉस्ट धूर, किमान हलणारे भाग आणि अत्यंत शांत ऑपरेशनसह उच्च कार्यक्षमता प्राप्त करतात. यामुळे धावण्याचा खर्चही मोठ्या प्रमाणात कमी होतो.",

    benefitsTitle: "इलेक्ट्रिक ट्रॅक्टरचे फायदे",
    benefits: [
      {
        title: "शून्य थेट उत्सर्जन",
        desc: "तुमची पिके, माती आणि चालकांना विषारी डिझेलच्या धुरापासून वाचवा. ग्रीनहाऊस आणि सेंद्रिय शेतीसाठी आदर्श."
      },
      {
        title: "80% पर्यंत operation बचत",
        desc: "डिझेलच्या वाढत्या किमतींना निरोप द्या. चार्जिंगचा खर्च ताशी 5 पटीने कमी असतो, आणि देखभाल खर्च शून्य असतो."
      },
      {
        title: "झटपट टॉर्क डिलिव्हरी",
        desc: "इलेक्ट्रिक मोटर 0 आरपीएम पासून त्वरित संपूर्ण टॉर्क प्रदान करतात, ज्यामुळे जड मातीमध्ये खेचण्याची उत्तम शक्ती मिळते."
      },
      {
        title: "चालकाचे चांगले आरोग्य",
        desc: "कमी इंजिनचा आवाज आणि कमी कंपनाचे प्रमाण चालकाचा थकवा कमी करतात, ज्यामुळे शारीरिक त्रास उद्भवत नाही."
      }
    ],

    whyChooseTitle: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टर का निवडावा?",
    whyChoosePoints: [
      {
        title: "iCAT प्रमाणित",
        desc: "व्यावसायिक वापरासाठी प्रमाणित जगातील पहिला हाय-व्होल्टेज इलेक्ट्रिक ट्रॅक्टर."
      },
      {
        title: "45 HP च्या समतुल्य",
        desc: "मोठ्या शेतीकामांसाठी झटपट इलेक्ट्रिक टॉर्क आणि उत्कृष्ट कार्यक्षमता."
      },
      {
        title: "1500+ चार्ज सायकल्स",
        desc: "भारतीय शेतीच्या वातावरणासाठी डिझाइन केलेली दीर्घायुष्य देणारी LFP बॅटरी."
      },
      {
        title: "रनिंग कॉस्टमध्ये 80% पर्यंत बचत",
        desc: "डिझेल ट्रॅक्टरच्या तुलनेत इंधन आणि देखभालीचा खर्च अत्यंत कमी."
      }
    ],

    ourModelsTitle: "आमचे इलेक्ट्रिक ट्रॅक्टर मॉडेल",
    ourModelsSubtitle: "तुमच्या शेतीसाठी किंवा औद्योगिक कामांसाठी योग्य इलेक्ट्रिक ट्रॅक्टर निवडा.",
    modelSpecsLabel: "मुख्य तपशील:",
    learnMore: "अधिक जाणून घ्या",
    reserveNow: "आता आरक्षित करा",

    specTableTitle: "इलेक्ट्रिक ट्रॅक्टर वैशिष्ट्ये",
    specTableTag: "तुलना",
    priceLabel: "विनंतीवर उपलब्ध",
    fastCharging: "फास्ट",
    hours: "तास",
    minutes: "मिनिटे",
    labelPower: "पॉवर",
    labelBattery: "बॅटरी क्षमता",
    labelRange: "रेंज",
    labelTransmission: "ट्रांसमिशन",
    labelLifting: "उचलण्याची क्षमता",

    techTitle: "प्रगत तंत्रज्ञान",
    techBatteryTitle: "अॅक्टिव्ह-लिक्विड कूल्ड एलएफपी बॅटरी",
    techBatteryDesc: "आम्ही लिथियम आयर्न फॉस्फेट (LFP) केमिस्ट्री वापरतो जी जड यंत्रसामग्रीसाठी सर्वात सुरक्षित मानली जाते. आमचे सक्रिय कूलिंग बॅटरी खराब होण्यापासून वाचवते.",
    techMotorTitle: "कायमस्वरूपी चुंबक सिंक्रोनस मोटर्स",
    techMotorDesc: "NXT-Drive PMSM मोटर्स त्वरित ओढण्याची शक्ती देतात. डिझेल इंजिनच्या विपरीत, आमचे ट्रॅक्टर पहिल्या सेकंदापासून कमाल पॉवर देतात.",

    appsTitle: "कृषी आणि औद्योगिक उपक्रम",
    apps: [
      { title: "व्यावसायिक शेती", desc: "उत्कृष्ट अचूकतेसह आणि कमी मातीच्या कडकपणासह नांगरणी, पेरणी आणि फवारणी." },
      { title: "बायोमास प्रक्रिया", desc: "शून्य कार्बन उत्सर्जनामुळे प्रक्रिया केंद्रांच्या आत सुरक्षित ऑपरेशन्स." },
      { title: "साखर कारखाना वाहतूक", desc: "ऊस वाहतूक आणि जड वजन ओढण्यासाठी आदर्श ट्रॅक्टर." },
      { title: "विमानतळ आणि लॉजिस्टिक्स", desc: "कारखाने आणि बंदरांसाठी शून्य-उत्सर्जन ग्राउंड सपोर्ट टोईंग." }
    ],

    dieselTitle: "ऑटोनेक्स्ट इलेक्ट्रिक विरुद्ध पारंपारिक डिझेल ट्रॅक्टर",
    dieselTableSpec: "वैशिष्ट्य / तपशील",
    dieselTableElectric: "ऑटोनेक्स्ट इलेक्ट्रिक",
    dieselTableDiesel: "पारंपारिक डिझेल",
    dieselRows: [
      {
        name: "इंधन / ऊर्जा खर्च",
        electricMain: "₹१.२ – २ लाख/वर्ष",
        electricSub: "(अत्यंत किफायतशीर विजेचा वापर)",
        dieselMain: "₹८ – १२ लाख/वर्ष",
        dieselSub: "(उच्च आणि अस्थिर डिझेलचे दर)"
      },
      {
        name: "देखभाल खर्च",
        electricMain: "अतिशय कमी",
        electricSub: "(इंजिन ऑइल, एअर/इंधन फिल्टर किंवा पिस्टन नाही)",
        dieselMain: "उच्च",
        dieselSub: "(वारंवार सर्व्हिसिंग, ऑइल बदल आणि ट्यून-अप)"
      },
      {
        name: "कार्बन उत्सर्जन",
        electricMain: "शून्य (१००% स्वच्छ)",
        electricSub: "(पर्यावरणपूरक एक्झॉस्ट, शून्य स्थानिक पाऊलखुणा)",
        dieselMain: "उच्च",
        dieselSub: "(मोठ्या प्रमाणात CO₂, धूलिकण आणि धूर)"
      },
      {
        name: "टॉर्क डिलिव्हरी",
        electricMain: "झटपट",
        electricSub: "(० आरपीएम पासूनच कमाल टॉर्क उपलब्ध)",
        dieselMain: "उशिरा",
        dieselSub: "(कमाल पॉवर मिळवण्यासाठी उच्च आरपीएम आवश्यक)"
      },
      {
        name: "वापरण्याचा कालावधी",
        electricMain: "खूप जास्त",
        electricSub: "(कमी हलणारे भाग, किमान घर्षण झीज)",
        dieselMain: "कमी",
        dieselSub: "(सतत इंजिनची झीज आणि यांत्रिक उष्णता)"
      },
      {
        name: "कंपन आणि आवाज",
        electricMain: "शांत",
        electricSub: "(शून्य इंजिन आवाज, ऑपरेटरचा कमी थकवा)",
        dieselMain: "खूप जास्त",
        dieselSub: "(मोठा डिझेल इंजिनचा आवाज आणि जड कंपन)"
      }
    ],

    faqTitle: "सतत विचारले जाणारे प्रश्न",
    faqs: [
      {
        q: "इलेक्ट्रिक ट्रॅक्टर म्हणजे काय?",
        a: "इलेक्ट्रिक ट्रॅक्टर हे बॅटरीवर चालणारे कृषी आणि औद्योगिक वाहन आहे जे पारंपारिक डिझेल इंजिनशिवाय चालते. हे प्रगत इलेक्ट्रिक मोटर्स (जसे की परमनंट मॅग्नेट सिंक्रोनस मोटर्स) आणि रिचार्ज करण्यायोग्य बॅटरी पॅकद्वारे समर्थित आहे, जे शून्य आरपीएमवर त्वरित कमाल टॉर्क देते. हे शांत काम, कमी कंपन आणि शून्य थेट उत्सर्जन सुनिश्चित करते. ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टर शेती आणि जड कामांसाठी डिझाइन केलेले आहेत, जे इंधनावरील अवलंबित्व आणि देखभाल खर्च कमी करतात. हे आधुनिक शाश्वत शेतीसाठी एक स्मार्ट पाऊल आहे."
      },
      {
        q: "इलेक्ट्रिक ट्रॅक्टर कसे काम करतो?",
        a: "डिझेल ट्रॅक्टरच्या तुलनेत, इलेक्ट्रिक ट्रॅक्टरमध्ये अत्यंत सोपी रचना असते. यामध्ये लिथियम फेरो फॉस्फेट (LFP) बॅटरी पॅकमध्ये साठवलेली ऊर्जा थेट इलेक्ट्रिक मोटरला (PMSM) दिली जाते. जेव्हा ऑपरेटर प्रवेगक (accelerator) दाबतो, तेव्हा कंट्रोलर ऊर्जेचा प्रवाह नियंत्रित करतो आणि मोटर चाकांना त्वरित फिरवण्यास सुरवात करते. त्यामुळे गिअर बदलण्याची आणि इंजिन आरपीएम वाढवण्याची गरज नसते. हे डिझाइन अत्यंत ऊर्जा-कार्यक्षम ठरते."
      },
      {
        q: "डिझेल ट्रॅक्टरपेक्षा इलेक्ट्रिक ट्रॅक्टरचे काय फायदे आहेत?",
        a: "इलेक्ट्रिक ट्रॅक्टरचे अनेक फायदे आहेत: ते कोणत्याही प्रकारचे प्रदूषण करत नाहीत (शून्य उत्सर्जन); त्यांचा आवाज आणि कंपन अत्यंत कमी असते ज्यामुळे ड्रायव्हरला थकवा जाणवत नाही; डिझेलच्या तुलनेत विजेचा खर्च कमी असल्याने चालवण्याचा खर्च सुमारे ८०% कमी होतो; आणि इंजिन ऑईल, फिल्टर किंवा क्लिष्ट गिअरबॉक्स नसल्यामुळे देखभालीचा खर्च ७०-८०% वाचतो. यात जीपीएस ट्रॅकिंग सारखे स्मार्ट फीचर्स देखील मिळतात."
      },
      {
        q: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टर charge करण्यासाठी किती वेळ लागतो?",
        a: "चार्जिंगचा वेळ हा चार्जर आणि बॅटरीच्या क्षमतेवर अवलंबून असतो. ६.६ kW AC चार्जर किंवा घरगुती १५A सॉकेट वापरल्यास साधारणपणे ४ ते ६ तास लागतात. ऑटोनेक्स्टच्या लिक्विड-कूल्ड बॅटरी मॉडेलमध्ये ६० kW डीसी फास्ट चार्जरचा पर्याय मिळतो, ज्यामुळे ट्रॅक्टर केवळ ४५ मिनिटे ते २ तासांच्या आत ८०% पर्यंत चार्ज केला जाऊ शकतो."
      },
      {
        q: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टरच्या बॅटरीचे आयुष्य किती आहे?",
        a: "ऑटोनेक्स्ट ट्रॅक्टरमध्ये अत्यंत सुरक्षित मानली जाणारी लिथियम फेरो फॉस्फेट (LFP) बॅटरी वापरली जाते. या बॅटऱ्या १५००+ charge-discharge सायकलसाठी डिझाइन केलेल्या आहेत, ज्या सामान्यतः ६ ते ८ वर्षांपर्यंत उत्तम सेवा देतात. ऑटोनेक्स्ट X45H2 मॉडेलवर ६ वर्षे, ६००० तास किंवा १५०० चार्जिंग सायकल (जे आधी घडेल ते) ची भक्कम वॉरंटी देते."
      },
      {
        q: "कोणते शेतीचे अवजार या ट्रॅक्टरला जोडता येतात?",
        a: "ऑटोनेक्स्ट ट्रॅक्टर हे पानांनुसार श्रेणी-१ आणि श्रेणी-२ च्या थ्री-पॉइंट लिंकेज आणि पारंपारिक पीटीओ (PTO) शाफ्टसह येतात. त्यामुळे तुम्ही तुमचे सध्याचे रोटाव्हेटर, कल्टीव्हेटर, नांगर, पेरणी यंत्र, आणि स्प्रेयर सहज वापरू शकता. व्यावसायिक वापरासाठी, लोडर बकेट आणि ग्रॅबर सारखे हायड्रॉलिक अटॅचमेंट देखील सुसंगत आहेत."
      },
      {
        q: "इलेक्ट्रिक ट्रॅक्टर चालवण्याचा खर्च किती येतो?",
        a: "डिझेल ट्रॅक्टरचा प्रति तास खर्च ₹२५० ते ₹४०० दरम्यान येतो. याउलट, विजेच्या दरांनुसार ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टरचा प्रति तास वीज खर्च केवळ ₹१२ ते ₹४४ पर्यंत येतो. तसेच इंजिन ऑईल आणि इतर मेंटेनन्सचा खर्च कमी असल्याने, वर्षाला साधारणपणे ₹१.५ लाख ते ₹२.५ लाखांपर्यंत बचत होते."
      },
      {
        q: "लोन किंवा फायनान्सची सुविधा उपलब्ध आहे का?",
        a: "होय, ऑटोनेक्स्टने अग्रगण्य बँका आणि कृषी कर्ज पुरवणाऱ्या NBFCs सोबत भागीदारी केली आहे. ग्राहक ३ ते ५ वर्षांच्या मुदतीवर कमी व्याजदरात कर्ज मिळवू शकतात. तसेच, काही राज्ये इलेक्ट्रिक वाहनांवर अनुदान किंवा रोड टॅक्स आणि नोंदणी शुल्कात सूट देतात."
      },
      {
        q: "यासाठी कोणत्या प्रकारच्या देखभालीची (maintenance) गरज असते?",
        a: "डिझेल इंजिन नसल्यामुळे मेंटेनन्स अतिशय मर्यादित असतो. ऑइल बदलणे, पिस्टन किंवा इंजिन बेल्ट दुरुस्तीची गरज नसते. केवळ टायर्स, ब्रेक ऑइल, हायड्रॉलिक ऑइल आणि बॅटरीच्या कूलिंग सिस्टमची अधूनमधून तपासणी करावी लागते. १००० तासांच्या मोठ्या सर्व्हिस इंटरव्हलमुळे देखभालीचा त्रास संपतो."
      },
      {
        q: "ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टरच का निवडावा?",
        a: "ऑटोनेक्स्ट हा भारतातील पहिला स्वदेशी तंत्रज्ञानाने बनवलेला इलेक्ट्रिक ट्रॅक्टर आहे. यात उत्तम कार्यक्षमतेची PMSM मोटर, लिक्विड-कूल्ड LFP बॅटरी आणि ६ वर्षांपर्यंतची दीर्घ वॉरंटी मिळते. जीपीएस ट्रॅकिंग, जिओ-फेन्सिंग आणि मोबाईल ॲप कनेक्टिव्हिटीमुळे हा एक स्मार्ट ट्रॅक्टर ठरतो. तसेच याला अधिकृत iCAT प्रमाणपत्र देखील मिळाले आहे."
      }
    ],

    ctaTitle: "शांत शक्तीचा अनुभव घ्या",
    ctaDesc: "तुमच्या शेतात लाईव्ह टेस्ट ड्राइव्ह बुक करा आणि बघा तुम्ही ऑटोनेक्स्टच्या साहाय्याने किती बचत करू शकता.",
    ctaButton: "आता टेस्ट ड्राइव्ह बुक करा",

    // Savings Calculator & Pricing Section (CHANGE 3 & 4)
    calculatorTitle: "इलेक्ट्रिक ट्रॅक्टर रनिंग कॉस्ट कॅल्क्युलेटर",
    calculatorSubtitle: "पारंपारिक डिझेल ट्रॅक्टरऐवजी ऑटोनेक्स्ट इलेक्ट्रिक ट्रॅक्टर वापरून होणाऱ्या तुमच्या बचतीची गणना करा.",
    modelLabel: "ट्रॅक्टर मॉडेल / एचपी श्रेणी निवडा",
    dieselCostLabel: "डिझेलचा दर (₹/लिटर)",
    electricityCostLabel: "विजेचा दर (₹/युनिट)",
    usageHoursLabel: "दैनिक वापर (तास/दिवस)",
    usageDaysLabel: "वर्षातील कामाचे दिवस (दिवस/वर्ष)",
    dieselTractorCost: "डिझेल ट्रॅक्टरचा खर्च",
    autoNxtElectricCost: "ऑटोनेक्स्ट इलेक्ट्रिकचा खर्च",
    annualSavings: "अंदाजे वार्षिक बचत",
    perYear: "/वर्ष",
    savingsDisclaimer: "*गणना अंदाजे इंधन वापर, चार्जिंग कार्यक्षमता आणि सामान्य देखभाल दरांवर आधारित आहे. जमिनीचा प्रकार आणि वापरलेल्या उपकरणांनुसार प्रत्यक्ष बचतीमध्ये बदल होऊ शकतो.",
    assumptionsTitle: "गणनेची गृहीतके",
    dieselConsumptionRate: "डिझेल वापर दर",
    electricConsumptionRate: "वीज वापर दर",
    dieselMaintRate: "डिझेल देखभाल दर",
    electricMaintRate: "इलेक्ट्रिक देखभाल दर",
    hr: "तास",
    ltr: "लिटर",
    unit: "युनिट",
    bookDemoBtn: "मोफत सल्लामसलत बुक करा",

    priceTitle: "भारतात इलेक्ट्रिक ट्रॅक्टरची किंमत",
    priceDescP1: "इलेक्ट्रिक ट्रॅक्टरची किंमत हॉर्सपॉवर, बॅटरी क्षमता, कामाचे तास, चार्जिंग कॉन्फिगरेशन आणि तुमच्या शेती किंवा औद्योगिक कामांसाठी लागणाऱ्या उपकरणांसह अनेक घटकांवर अवलंबून असते.",
    priceDescP2: "ऑटोनेक्स्ट व्यावसायिक शेती, बायोमास प्रक्रिया, विमानतळ, लॉजिस्टिक्स आणि औद्योगिक वापरासाठी विविध इलेक्ट्रिक ट्रॅक्टर प्लॅटफॉर्म ऑफर करते. प्रत्येक कामाची गरज वेगळी असल्याने, किंमत तुमच्या गरजेनुसार ठरवली जाते.",
    priceDescP3: "मॉडेल शिफारसी, अंदाजे ऑपरेटिंग खर्च, फायनान्सचे पर्याय आणि नवीनतम किंमती मिळवण्यासाठी मोफत सल्लामसलत बुक करा.",
    priceDependsTitle: "किंमत या घटकांवर अवलंबून असते:",
    priceDependsItems: [
      "मॉडेल आणि एचपी श्रेणी",
      "बॅटरी क्षमता",
      "हॉर्सपॉवर आणि टॉर्क आवश्यकता",
      "उपयोग (शेती / औद्योगिक)",
      "आवश्यक उपकरणे (अटॅचमेंट्स)"
    ],
    requestPriceBtn: "किंमत विचारा",
    bookFreeDemoBtn: "मोफत डेमो बुक करा"
  },
  te: {
    metaTitle: "ఆధునిక వ్యవసాయం కోసం ఎలక్ట్రిక్ ట్రాక్టర్లు — AutoNxt",
    metaDesc: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్ల శ్రేణిని కనుగొనండి. సున్నా ఉద్గారాలు, 10 గంటల వరకు రన్‌టైమ్ మరియు డీజిల్ ట్రాక్టర్లతో పోలిస్తే భారీ పొదుపు.",
    metaKeywords: "ఎలక్ట్రిక్ ట్రాక్టర్, ఎలక్ట్రిక్ ట్రాక్టర్ ఇండియా, ఆటోనెక్స్ట్, సున్నా ఉద్గారాల వ్యవసాయం, ఎలక్ట్రిక్ ట్రాక్టర్ ధర",
    heroTitle: "భారతదేశంలో ఎలక్ట్రిక్ ట్రాక్టర్లకు సంపూర్ణ గైడ్",
    heroSubtitle: "అధునాతన సాంకేతికత, తక్కువ నిర్వహణ ఖర్చులు, తక్కువ మెయింటెనెన్స్ మరియు స్థిరమైన పనితీరుతో ఎలక్ట్రిక్ ట్రాక్టర్లు వ్యవసాయాన్ని ఎలా మారుస్తున్నాయో తెలుసుకోండి. వ్యవసాయం భవిష్యత్తు గురించి సమాచారంతో కూడిన నిర్ణయాలు తీసుకోవడానికి మీకు తెలుసుకోవలసిన ప్రతిదీ నేర్చుకోండి.",
    bookDemo: "డెమో బుక్ చేయండి",
    viewModels: "మోడల్స్ చూడండి",

    sectionIntroLabel: "పరిచయం",
    sectionAdvantagesLabel: "ముఖ్య ప్రయోజనాలు",
    sectionCertLabel: "సర్టిఫికేషన్ & శ్రేష్ఠత",
    heroBadge: "సున్నా ఉద్గారాలు · అధిక శక్తి",

    whatIsTitle: "ఎలక్ట్రిక్ ట్రాక్టర్ అంటే ఏమిటి?",
    whatIsP1: "ఎలక్ట్రిక్ ట్రాక్టర్ అనేది సంప్రదాయ డీజిల్ ఇంజిన్‌ను అధునాతన బ్యాటరీ-ఆధారిత ఎలక్ట్రిక్ మోటార్ డ్రైవ్‌ట్రెయిన్‌తో భర్తీ చేసే ఒక ఆధునిక వాహనం. ఇది శిలాజ ఇంధనాలను ఉపయోగించకుండా, బ్యాటరీలో నిల్వ చేయబడిన స్వచ్ఛమైన విద్యుత్ శక్తిని ఉపయోగిస్తుంది.",
    whatIsP2: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్లు సున్నా పొగలు, కనీస కదిలే భాగాలు మరియు నిశ్శబ్ద ఆపరేషన్‌తో అధిక సామర్థ్యాన్ని సాధిస్తాయి. ఇది పర్యావరణాన్ని రక్షించడమే కాకుండా, రన్నింగ్ ఖర్చులను భారీగా తగ్గిస్తుంది.",

    benefitsTitle: "ఎలక్ట్రిక్ ట్రాక్టర్ల ప్రయోజనాలు",
    benefits: [
      {
        title: "సున్నా ప్రత్యక్ష ఉద్గారాలు",
        desc: "మీ పంటలను, నేలను మరియు డ్రైవర్లను హానికరమైన డీజిల్ పొగల నుండి రక్షించండి. గ్రీన్‌హౌస్‌లు మరియు సేంద్రీయ వ్యవసాయానికి అనువైనది."
      },
      {
        title: "80% వరకు రన్నింగ్ ఖర్చుల పొదుపు",
        desc: "పెరుగుతున్న డీజిల్ ధరలకు గుడ్‌బై చెప్పండి. ఎలక్ట్రిక్ ఛార్జింగ్ ఖర్చు గంటకు 5 రెట్లు తక్కువగా ఉంటుంది మరియు మెయింటెనెన్స్ ఉండదు."
      },
      {
        title: "తక్షణ టార్క్ డెలివరీ",
        desc: "ఎలక్ట్రిక్ మోటార్లు 0 ఆర్‌పిఎమ్ నుండి తక్షణమే పూర్తి టార్క్‌ను అందిస్తాయి, ఇది నేలలో అత్యుత్తమ లాగే శక్తిని ఇస్తుంది."
      },
      {
        title: "డ్రైవర్ మెరుగైన ఆరోగ్యం",
        desc: "తక్కువ ఇంజన్ శబ్దం మరియు తక్కువ కంపనాలు డ్రైవర్ అలసటను తగ్గిస్తాయి, దీర్ఘకాలిక శారీరక ఒత్తిడి నుండి కాపాడతాయి."
      }
    ],

    whyChooseTitle: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్లను ఎందుకు ఎంచుకోవాలి?",
    whyChoosePoints: [
      {
        title: "iCAT సర్టిఫైడ్",
        desc: "కమర్షియల్ వినియోగం కోసం ధృవీకరించబడిన ప్రపంచంలోనే మొట్టమొదటి హై-వోల్టేజ్ ఎలక్ట్రిక్ ట్రాక్టర్."
      },
      {
        title: "45 HP తో సమానం",
        desc: "భారీ వ్యవసాయ పనుల కోసం తక్షణ ఎలక్ట్రిక్ టార్క్ మరియు అధిక పనితీరు."
      },
      {
        title: "1500+ ఛార్జ్ సైకిల్స్",
        desc: "భారతీయ వాతావరణ పరిస్థితులకు అనుగుణంగా రూపొందించబడిన లాంగ్-లైఫ్ LFP బ్యాటరీ."
      },
      {
        title: "రన్నింగ్ ఖర్చుల్లో 80% వరకు పొదుపు",
        desc: "డీజిల్ ట్రాక్టర్లతో పోలిస్తే చాలా తక్కువ ఇంధనం మరియు మెయింటెనెన్స్ ఖర్చులు."
      }
    ],

    ourModelsTitle: "మా ఎలక్ట్రిక్ ట్రాక్టర్ మోడల్స్",
    ourModelsSubtitle: "మీ వ్యవసాయ లేదా పారిశ్రామిక పనుల కోసం సరైన ఎలక్ట్రిక్ ట్రాక్టర్‌ను ఎంచుకోండి.",
    modelSpecsLabel: "ముఖ్యమైన వివరాలు:",
    learnMore: "మరింత తెలుసుకోండి",
    reserveNow: "ఇప్పుడే బుక్ చేయండి",

    specTableTitle: "ఎలక్ట్రిక్ ట్రాక్టర్ స్పెసిఫికేషన్లు",
    specTableTag: "పోలిక",
    priceLabel: "అభ్యర్థనపై అందుబాటులో ఉంది",
    fastCharging: "ఫాస్ట్",
    hours: "గంటలు",
    minutes: "నిమిషాలు",
    labelPower: "పవర్",
    labelBattery: "బ్యాటరీ సామర్థ్యం",
    labelRange: "పరిధి (రేంజ్)",
    labelTransmission: "ట్రాన్స్మిషన్",
    labelLifting: "లిఫ్టింగ్ సామర్థ్యం",

    techTitle: "అధునాతన సాంకేతికత",
    techBatteryTitle: "యాక్టివ్-లిక్విడ్ కూల్డ్ LFP బ్యాటరీ",
    techBatteryDesc: "మేము లిథియం ఐరన్ ఫాస్ఫేట్ (LFP) బ్యాటరీలను ఉపయోగిస్తాము, ఇవి అత్యంత సురక్షితమైనవిగా గుర్తింపు పొందాయి. మా కూలింగ్ సిస్టమ్ ఓవర్ హీటింగ్‌ను అడ్డుకుంటుంది.",
    techMotorTitle: "పర్మనెంట్ మాగ్నెట్ సింక్రోనస్ మోటార్లు",
    techMotorDesc: "NXT-Drive PMSM మోటార్లు తక్షణ లాగే శక్తిని ఇస్తాయి. డీజిల్ ఇంజిన్‌లలా కాకుండా, ఇవి ప్రారంభం నుండే గరిష్ట శక్తిని అందిస్తాయి.",

    appsTitle: "వ్యవసాయ & పారిశ్రామిక అప్లికేషన్లు",
    apps: [
      { title: "వాణిజ్య వ్యవసాయం", desc: "నాగలి దున్నడం, విత్తనాలు చల్లడం మరియు మందులు పిచికారీ చేయడం వంటి పనులు ఖచ్చితత్వంతో చేయవచ్చు." },
      { title: "బయోమాస్ ప్రాసెసింగ్", desc: "సున్నా కార్బన్ ఉద్గారాల కారణంగా ప్రాసెసింగ్ ఫెసిలిటీల లోపల సురక్షితంగా ఉపయోగించవచ్చు." },
      { title: "చక్కెర మిల్లుల రవాణా", desc: "తక్షణ టార్క్‌తో చెరుకు రవాణా మరియు బరువైన లోడ్లను లాగడానికి అనువైనది." },
      { title: "విమానాశ్రయాలు & లాజిస్టిక్స్", desc: "ప్లాంట్లు మరియు పోర్టుల కోసం సున్నా-ఉద్గార గ్రౌండ్ సపోర్ట్ టోయింగ్ పనులు." }
    ],

    dieselTitle: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ వర్సెస్ సాధారణ డీజిల్ ట్రాక్టర్",
    dieselTableSpec: "లక్షణాలు / వివరాలు",
    dieselTableElectric: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్",
    dieselTableDiesel: "సాధారణ డీజిల్",
    dieselRows: [
      {
        name: "ఇంధన / శక్తి ఖర్చు",
        electricMain: "₹1.2 – 2 లక్షలు/సంవత్సరానికి",
        electricSub: "(అత్యంత పొదుపైన విద్యుత్ వినియోగం)",
        dieselMain: "₹8 – 12 లక్షలు/సంవత్సరానికి",
        dieselSub: "(ఎక్కువ మరియు హెచ్చుతగ్గులుండే డీజిల్ ధరలు)"
      },
      {
        name: "మెయింటెనెన్స్ ఖర్చు",
        electricMain: "చాలా తక్కువ",
        electricSub: "(ఇంజన్ ఆయిల్, ఎయిర్/ఫ్యూయల్ ఫిల్టర్లు లేదా పిస్టన్లు అవసరం లేదు)",
        dieselMain: "ఎక్కువ",
        dieselSub: "(తరచుగా సర్వీసింగ్, ఆయిల్ చేంజ్ మరియు ట్యూన్-అప్స్)"
      },
      {
        name: "కార్బన్ ఉద్గారాలు",
        electricMain: "సున్నా (100% స్వచ్ఛమైనది)",
        electricSub: "(పర్యావరణ హితమైన టైల్‌పైప్, స్థానిక కాలుష్యం సున్నా)",
        dieselMain: "ఎక్కువ",
        dieselSub: "(భారీగా CO₂, కాలుష్య కణాలు మరియు పొగ)"
      },
      {
        name: "టార్క్ డెలివరీ",
        electricMain: "తక్షణం",
        electricSub: "(0 ఆర్‌పిఎమ్ నుండే గరిష్ట టార్క్ అందుబాటులో ఉంటుంది)",
        dieselMain: "ఆలస్యం",
        dieselSub: "(గరిష్ట శక్తిని అందుకోవడానికి ఎక్కువ ఆర్‌పిఎమ్ అవసరం)"
      },
      {
        name: "ఆపరేటింగ్ లైఫ్‌స్పాన్",
        electricMain: "చాలా ఎక్కువ కాలం",
        electricSub: "(తక్కువ కదిలే భాగాలు, కనీస ఘర్షణ అరుగుదల)",
        dieselMain: "తక్కువ కాలం",
        dieselSub: "(నిరంతరం ఇంజన్ అరుగుదల మరియు యాంత్రిక వేడి)"
      },
      {
        name: "కంపనాలు & శబ్దం",
        electricMain: "నిశ్శబ్దం",
        electricSub: "(ఇంజన్ శబ్దం సున్నా, కనీస డ్రైవర్ అలసట)",
        dieselMain: "సాధారణం కంటే ఎక్కువ",
        dieselSub: "(భారీ డీజిల్ ఇంజన్ శబ్దం మరియు ఎక్కువ కంపనాలు)"
      }
    ],

    faqTitle: "తరచుగా అడిగే ప్రశ్నలు",
    faqs: [
      {
        q: "ఎలక్ట్రిక్ ట్రాక్టర్ అంటే ఏమిటి?",
        a: "ఎలక్ట్రిక్ ట్రాక్టర్ అనేది సాంప్రదాయ డీజిల్ ఇంజన్‌తో కాకుండా బ్యాటరీతో నడిచే వ్యవసాయ మరియు పారిశ్రామిక వాహనం. ఇది అధునాతన ఎలక్ట్రిక్ మోటార్స్ (PMSM వంటివి) మరియు రీఛార్జ్ చేయగల బ్యాటరీ ప్యాక్‌ల ద్వారా శక్తిని పొందుతుంది. ఇది తక్షణ టార్క్, నిశ్శబ్ద ఆపరేషన్ మరియు శూన్య ఉద్గారాలను అందిస్తుంది. ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్లు వ్యవసాయ అవసరాలకు మరియు పారిశ్రామిక రవాణాకు అనుకూలంగా రూపొందించబడ్డాయి. ఇది పర్యావరణ రక్షణతో పాటు ఖర్చులను కూడా తగ్గిస్తుంది."
      },
      {
        q: "ఎలక్ట్రిక్ ట్రాక్టర్ ఎలా పనిచేస్తుంది?",
        a: "డీజిల్ ట్రాక్టర్లలా కాకుండా, ఎలక్ట్రిక్ ట్రాక్టర్ చాలా సరళమైన డ్రైవ్‌ట్రెయిన్‌ను కలిగి ఉంటుంది. ఇది లిథియం ఫెర్రో ఫాస్ఫేట్ (LFP) బ్యాటరీ ప్యాక్‌లో నిల్వ చేయబడిన విద్యుత్తుతో పనిచేస్తుంది. ఆపరేటర్ యాక్సిలరేటర్‌ను నొక్కినప్పుడు, కంట్రోలర్ బ్యాటరీ నుండి ఎలక్ట్రిక్ మోటార్‌కు విద్యుత్తును పంపిస్తుంది. మోటార్ చక్రాలకు తక్షణమే టార్క్ అందించి ట్రాక్టర్‌ను ముందుకు నడిపిస్తుంది."
      },
      {
        q: "డీజిల్ ట్రాక్టర్ల కంటే ఎలక్ట్రిక్ ట్రాక్టర్ల వల్ల కలిగే ప్రయోజనాలు ఏమిటి?",
        a: "ఎలక్ట్రిక్ ట్రాక్టర్లు అనేక ప్రయోజనాలను అందిస్తాయి: ఇవి శూన్య ఉద్గారాలతో పర్యావరణ అనుకూలమైనవి; నిశ్శబ్దంగా మరియు కంపనాలు లేకుండా నడుస్తాయి కాబట్టి డ్రైవర్‌కు అలసట ఉండదు; రన్నింగ్ ఖర్చు డీజిల్ కంటే 80% తక్కువగా ఉంటుంది; మరియు మోటార్ ఆయిల్, ఫిల్టర్లు లేకపోవడం వల్ల మెయింటెనెన్స్ ఖర్చు చాలా తక్కువ. ఇందులో లైవ్ జీపీఎస్ మరియు టెలిమాటిక్స్ ఫీచర్లు కూడా ఉన్నాయి."
      },
      {
        q: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్ ఛార్జ్ కావడానికి ఎంత సమయం పడుతుంది?",
        a: "ఛార్జింగ్ సమయం అనేది ఉపయోగించే ఛార్జర్ మరియు బ్యాటరీ సామర్థ్యంపై ఆధారపడి ఉంటుంది. సాధారణ 6.6 kW AC ఛార్జర్ లేదా 15A సాకెట్ ద్వారా పూర్తిగా ఛార్జ్ చేయడానికి 4 నుండి 6 గంటల సమయం పడుతుంది. అదే 60 kW DC ఫాస్ట్ ఛార్జర్ ద్వారా కేవలం 45 నిమిషాల నుండి 2 గంటల్లోనే బ్యాటరీని 80% వరకు ఛార్జ్ చేయవచ్చు."
      },
      {
        q: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్ బ్యాటరీ జీవితకాలం ఎంత?",
        a: "ఆటోనెక్స్ట్ ట్రాక్టర్లు అత్యంత సురక్షితమైన లిథియం ఫెర్రో ఫాస్ఫేట్ (LFP) బ్యాటరీ టెక్నాలజీని ఉపయోగిస్తాయి. ఇవి 1500+ పూర్తి ఛార్జింగ్ సైకిళ్లకు రేట్ చేయబడ్డాయి, అంటే ఇవి సుమారుగా 6 నుండి 8 సంవత్సరాల వరకు మన్నుతాయి. మోడల్ X45H2 పై ఆటోనెక్స్ట్ 6 సంవత్సరాలు లేదా 6000 గంటల బ్యాటరీ వారంటీని అందిస్తుంది."
      },
      {
        q: "ఏ వ్యవసాయ పరికరాలు దీనికి సరిపోతాయి?",
        a: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్లు ప్రామాణిక త్రీ-పాయింట్ లింకేజ్ మరియు సాంప్రదాయ PTO షాఫ్ట్‌తో వస్తాయి. దీనివల్ల రొటవేటర్, నాగలి, సీడ్ డ్రిల్, బూమ్ స్ప్రేయర్ మరియు బేలర్ వంటి సాధారణ వ్యవసాయ పరికరాలను సులభంగా వాడుకోవచ్చు. ఇండస్ట్రియల్ అటాచ్‌మెంట్‌లయిన లోడర్ బకెట్, గ్రాబర్ వంటి వాటికి కూడా ఇది అనుకూలంగా ఉంటుంది."
      },
      {
        q: "ఎలక్ట్రిక్ ట్రాక్టర్ రన్నింగ్ ఖర్చు ఎంత ఉంటుంది?",
        a: "సాధారణ డీజిల్ ట్రాక్టర్ల రన్నింగ్ ఖర్చు గంటకు ₹250 నుండి ₹400 వరకు ఉంటే, ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్ కేవలం ₹12 నుండి ₹44 విద్యుత్ ఖర్చుతో నడుస్తుంది. అలాగే ఇందులో మోటార్ ఆయిల్, ఫిల్టర్లు మార్చాల్సిన అవసరం లేదు కాబట్టి మెయింటెనెన్స్ ఖర్చు కూడా కలిసివచ్చి, సంవత్సరానికి ₹1.5 లక్షల నుండి ₹2.5 లక్షల వరకు ఆదా అవుతుంది."
      },
      {
        q: "ఫైనాన్స్ సదుపాయం ఉందా?",
        a: "అవును, ప్రముఖ ప్రభుత్వ మరియు ప్రైవేట్ బ్యాంకులు, అలాగే NBFCల భాగస్వామ్యంతో ఆటోనెక్స్ట్ ఫైనాన్స్ సదుపాయాలను అందిస్తోంది. పంట కోత సమయాలకు అనుగుణంగా సులభమైన ఈఎంఐ (EMI) ఆప్షన్లను ఎంచుకోవచ్చు. కొన్ని రాష్ట్రాలు ఎలక్ట్రిక్ వాహనాలపై సబ్సిడీ లేదా రోడ్డు పన్ను, రిజిస్ట్రేషన్ మినహాయింపులు ఇస్తాయి."
      },
      {
        q: "దీనికి ఎలాంటి మెయింటెనెన్స్ అవసరం?",
        a: "ఎలక్ట్రిక్ ట్రాక్టర్‌కు చాలా తక్కువ మెయింటెనెన్స్ అవసరం. ఇంజన్ ఆయిల్ మార్చడం, స్పార్క్ ప్లగ్స్ వంటివి ఇందులో ఉండవు. కేవలం బ్రేకులు, టైర్ల ప్రెజర్ మరియు హైడ్రాలిక్ ద్రవాల స్థాయిలను క్రమం తప్పకుండా తనిఖీ చేసుకుంటే సరిపోతుంది. దీని సర్వీస్ ఇంటర్వెల్ 1000 గంటలు."
      },
      {
        q: "ఆటోనెక్స్ట్‌నే ఎందుకు ఎంచుకోవాలి?",
        a: "ఆటోనెక్స్ట్ భారతదేశంలోనే పూర్తిగా అభివృద్ధి చేయబడిన సరికొత్త సాంకేతికతతో కూడిన ఎలక్ట్రిక్ ట్రాక్టర్. అధిక సామర్థ్యంగల PMSM మోటార్, లిక్విడ్ కూల్డ్ LFP బ్యాటరీ, మరియు 6 సంవత్సరాల బ్యాటరీ వారంటీ దీని ప్రత్యేకత. లైవ్ జీపీఎస్, మొబైల్ యాప్ కనెక్టివిటీ, మరియు iCAT సర్టిఫికేషన్ దీనిని నమ్మకమైన మరియు స్మార్ట్ ట్రాక్టర్‌గా మార్చాయి."
      }
    ],

    ctaTitle: "నిజమైన శక్తిని అనుభవించండి",
    ctaDesc: "మీ పొలంలో ఉచిత టెస్ట్ డ్రైవ్ బుక్ చేసుకోండి మరియు ఆటోనెక్స్ట్‌తో ఎంత ఆదా అవుతుందో మీరే చూడండి.",
    ctaButton: "ఇప్పుడే టెస్ట్ డ్రైవ్ బుక్ చేయండి",

    // Savings Calculator & Pricing Section (CHANGE 3 & 4)
    calculatorTitle: "ఎలక్ట్రిక్ ట్రాక్టర్ రన్నింగ్ కాస్ట్ కాలిక్యులేటర్",
    calculatorSubtitle: "సాధారణ డీజిల్ ట్రాక్టర్ నుండి ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ట్రాక్టర్‌కు మారడం ద్వారా మీరు ఎంత పొదుపు చేయవచ్చో లెక్కించండి.",
    modelLabel: "ట్రాక్టర్ మోడల్ / హెచ్‌పి క్లాస్ ఎంచుకోండి",
    dieselCostLabel: "ప్రస్తుత డీజిల్ ధర (₹/లీటర్)",
    electricityCostLabel: "విద్యుత్ ఖర్చు (₹/kWh యూనిట్)",
    usageHoursLabel: "రోజువారీ వినియోగ గంటలు",
    usageDaysLabel: "సంవత్సరానికి పని దినాలు",
    dieselTractorCost: "డీజిల్ ట్రాక్టర్ ఖర్చు",
    autoNxtElectricCost: "ఆటోనెక్స్ట్ ఎలక్ట్రిక్ ఖర్చు",
    annualSavings: "అంచనా వేసిన వార్షిక పొదుపు",
    perYear: "/సంవత్సరానికి",
    savingsDisclaimer: "*గణనలు అంచనా వేసిన ఇంధన వినియోగం, ఛార్జింగ్ సామర్థ్యాలు మరియు ప్రామాణిక మెయింటెనెన్స్ రేట్లపై ఆధారపడి ఉంటాయి. పని భారం మరియు మట్టి స్వభావాన్ని బట్టి ఫలితాలు మారవచ్చు.",
    assumptionsTitle: "గణన అంచనాలు",
    dieselConsumptionRate: "డీజిల్ వినియోగ రేటు",
    electricConsumptionRate: "విద్యుత్ వినియోగ రేటు",
    dieselMaintRate: "డీజిల్ మెయింటెనెన్స్ రేటు",
    electricMaintRate: "ఎలక్ట్రిక్ మెయింటెనెన్స్ రేటు",
    hr: "గంట",
    ltr: "లీటరు",
    unit: "యూనిట్",
    bookDemoBtn: "ఉచిత సంప్రదింపు బుక్ చేయండి",

    priceTitle: "భారతదేశంలో ఎలక్ట్రిక్ ట్రాక్టర్ ధర",
    priceDescP1: "ఎలక్ట్రిక్ ట్రాక్టర్ ధర హార్స్‌పవర్, బ్యాటరీ సామర్థ్యం, ఆపరేటింగ్ గంటలు, ఛార్జింగ్ కాన్ఫిగరేషన్ మరియు మీ వ్యవసాయ లేదా పారిశ్రామిక పనులకు అవసరమైన పరికరాలపై ఆధారపడి ఉంటుంది.",
    priceDescP2: "ఆటోనెక్స్ట్ వాణిజ్య వ్యవసాయం, బయోమాస్ హ్యాండ్లింగ్, విమానాశ్రయాలు, లాజిస్టిక్స్ మరియు పారిశ్రామిక అనువర్తనాల కోసం బహుళ ఎలక్ట్రిక్ ట్రాక్టర్ ప్లాట్‌ఫారమ్‌లను అందిస్తుంది. ప్రతి పనికీ వేర్వేరు అవసరాలు ఉన్నందున, ధర మీ వినియోగం ఆధారంగా అందించబడుతుంది.",
    priceDescP3: "మోడల్ సిఫార్సులు, అంచనా వేసిన రన్నింగ్ ఖర్చులు, ఫైనాన్సింగ్ ఎంపికలు మరియు తాజా ధరలను పొందడానికి ఉచిత సంప్రదింపులను బుక్ చేసుకోండి.",
    priceDependsTitle: "ధర వీటిపై ఆధారపడి ఉంటుంది:",
    priceDependsItems: [
      "మోడల్ & హెచ్‌పి కేటగిరీ",
      "బ్యాటరీ సామర్థ్యం",
      "హార్స్‌పవర్ & టార్క్ అవసరాలు",
      "అప్లికేషన్ (వ్యవసాయ / పారిశ్రామిక)",
      "అవసరమైన పరికరాలు & అటాచ్‌మెంట్‌లు"
    ],
    requestPriceBtn: "ధర అభ్యర్థించండి",
    bookFreeDemoBtn: "ఉచిత డెమో బుక్ చేయండి"
  }
};

/** Card beside the introduction: [title, text]. */
const CLEAN: Record<string, [string, string]> = {
  en: ["100% Clean Energy", "Replacing old internal combustion diesel engines with premium silent lithium cells and high-voltage PMSM drivetrains."],
  hi: ["100% स्वच्छ ऊर्जा", "पुराने डीजल इंजनों की जगह बेहतरीन, शांत लिथियम सेल और हाई-वोल्टेज PMSM ड्राइवट्रेन।"],
  mr: ["100% स्वच्छ ऊर्जा", "जुन्या डिझेल इंजिनांच्या जागी उत्तम, शांत लिथियम सेल आणि हाय-व्होल्टेज PMSM ड्राइव्हट्रेन."],
  te: ["100% స్వచ్ఛ శక్తి", "పాత డీజిల్ ఇంజిన్ల స్థానంలో మేలైన, నిశ్శబ్ద లిథియం సెల్స్, హై-వోల్టేజ్ PMSM డ్రైవ్‌ట్రెయిన్లు."],
};

export default function ElectricTractors() {
  const { lang, t } = useLang();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Fallback to English if language content is missing
  const content = CONTENT[lang] || CONTENT["en"];
  const tractorPage = t.tractorDetailPage || ({} as typeof t.tractorDetailPage);
  const texts = tractorPage.texts;

  // Calculator state variables
  const [selectedModel, setSelectedModel] = useState<string>("x45h2");
  const [dieselPrice, setDieselPrice] = useState<number>(100);
  const [electricityPrice, setElectricityPrice] = useState<number>(8);
  const [usageHours, setUsageHours] = useState<number>(8);
  const [usageDays, setUsageDays] = useState<number>(250);
  const [showAssumptions, setShowAssumptions] = useState<boolean>(false);

  // Calculator presets based on real business numbers
  const modelPresets: Record<string, {
    name: string;
    dieselConsumption: number; // Litres/hour
    electricConsumption: number; // kWh/hour
    dieselMaint: number; // ₹/hour
    electricMaint: number; // ₹/hour
  }> = {
    x45h2: {
      name: "AutoNxt X45H2 (45 HP Equivalent)",
      dieselConsumption: 3.5,
      electricConsumption: 5.5,
      dieselMaint: 50,
      electricMaint: 10,
    },
    x45c2: {
      name: "AutoNxt X45C2 (45 HP Equivalent)",
      dieselConsumption: 3.5,
      electricConsumption: 5.5,
      dieselMaint: 50,
      electricMaint: 10,
    },
    h55c2: {
      name: "AutoNxt H55C2 (55 HP Equivalent)",
      dieselConsumption: 5.0,
      electricConsumption: 7.0,
      dieselMaint: 45,
      electricMaint: 9,
    },
  };

  const preset = modelPresets[selectedModel] || modelPresets.x45h2;
  const totalHoursYear = usageHours * usageDays;

  const dieselYearlyCost = totalHoursYear * (preset.dieselConsumption * dieselPrice + preset.dieselMaint);
  const electricYearlyCost = totalHoursYear * (preset.electricConsumption * electricityPrice + preset.electricMaint);
  const yearlySavings = Math.max(0, dieselYearlyCost - electricYearlyCost);

  // Static definition of tractor models for this landing page (no implements/attachments)
  // All parameters matched strictly to user spreadsheet documents
  const tractorModels = [
    {
      slug: "x45h2",
      name: "AutoNxt X45H2",
      fullName: "AutoNxt X45H2 Electric Tractor",
      badge: t.tractorDetailPage?.tractors?.x45h2?.badge || "Flagship",
      badgeColor: "bg-primary text-white",
      image: "/images/products/x45h2.webp",
      desc: t.tractorDetailPage?.tractors?.x45h2?.desc,
      specs: [
        { label: content.labelPower || "Power", value: "32 kW (45HP Equiv)" },
        { label: content.labelBattery || "Battery Capacity", value: "38.4 kWh" },
        { label: content.labelRange || "Range", value: "50 km" }
      ],
      glowColor: "rgba(168,0,0,0.15)",
      borderHover: "hover:border-primary/50"
    },
    {
      slug: "x45c2",
      name: "AutoNxt X45C2",
      fullName: "AutoNxt X45C2 Commercial Tractor",
      badge: t.tractorDetailPage?.tractors?.x45c2?.badge || "High Efficiency",
      badgeColor: "bg-emerald-700 text-white",
      image: "/images/products/models/x45c2.webp",
      desc: t.tractorDetailPage?.tractors?.x45c2?.desc,
      specs: [
        { label: content.labelPower || "Power", value: "32 kW (45HP Equiv)" },
        { label: content.labelBattery || "Battery Capacity", value: "38.4 kWh" },
        { label: content.labelRange || "Range", value: "60 km" }
      ],
      glowColor: "rgba(5,150,105,0.15)",
      borderHover: "hover:border-emerald-500/50"
    },
    {
      slug: "h55c2",
      name: "AutoNxt H55C2",
      fullName: "AutoNxt H55C2 Electric Tractor",
      badge: t.tractorDetailPage?.tractors?.h55c2?.badge || "High Performance",
      badgeColor: "bg-accent text-white",
      image: "/images/products/models/h55c2.webp",
      desc: t.tractorDetailPage?.tractors?.h55c2?.desc,
      specs: [
        { label: content.labelPower || "Power", value: "45 kW (55HP Equiv)" },
        { label: content.labelBattery || "Battery Capacity", value: "63.89 kwh" },
        { label: content.labelRange || "Range", value: "80 km" }
      ],
      glowColor: "rgba(30,64,175,0.15)",
      borderHover: "hover:border-accent/50"
    }
  ];

  // Specifications Comparison Table Data - strictly matched to user's spreadsheet screenshots
  const specTableData = [
    {
      model: "H55C2",
      power: "45 kW (55 HP Equivalent)",
      battery: "63.89 kwh (LFP Liquid Cooled)",
      range: "80 km (with Rated Load)",
      transmission: "Constant Mesh (Carraro) (8F + 2R)",
      charging: "AC Fast 13.2 kW / DC Fast 40kW",
      lifting: "2800 kg",
      price: content.priceLabel || "Available on Request"
    },
    {
      model: "X45C2",
      power: "32 kW (45 HP Equivalent)",
      battery: "38.4 kWh (LFP04 Prismatic)",
      range: "60 km (with Rated Load)",
      transmission: "Constant Mesh (Carraro) (8F + 2R)",
      charging: "AC Slow 6.6 kW / AC Fast 13.2 kW",
      lifting: "1800 kg",
      price: content.priceLabel || "Available on Request"
    },
    {
      model: "X45H2",
      power: "32 kW (45 HP Equivalent)",
      battery: "38.4 kWh",
      range: "50 km",
      transmission: "Sliding Mesh (8F + 2R)",
      charging: `45 ${content.minutes || "Minutes"} (DC Fast)`,
      lifting: "1800 kg",
      price: content.priceLabel || "Available on Request"
    }
  ];

  const pageSchemas = [
    getOrgSchema(),
    getWebSiteSchema(),
    getWebPageSchema("/electric-tractors", content.metaTitle, content.metaDesc, "WebPage", "https://www.autonxt.in/electric-tractors#product-list", lang),
    getFAQSchema(content.faqs || [], lang),
    getBreadcrumbSchema("/electric-tractors", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.product || "Products", path: "/electric-tractors" }
    ]),
    {
      "@type": "ItemList",
      "@id": "https://www.autonxt.in/electric-tractors#product-list",
      "name": "AutoNXT Electric Tractors",
      "description": "Explore AutoNXT's line of high-performance electric and autonomous tractors built for smart farming.",
      "url": "https://www.autonxt.in/electric-tractors",
      "itemListElement": tractorModels.map((model, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": getProductSchema(
          model.slug,
          model.name,
          model.desc,
          model.image,
          model.specs.map((spec: any) => ({ label: spec.label, value: spec.value })),
          undefined,
          undefined,
          undefined,
          lang
        )
      }))
    }
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground pt-16">
      <SEO
        title={content.metaTitle}
        description={content.metaDesc}
        keywords={content.metaKeywords}
        url="/electric-tractors"
        schema={pageSchemas}
      />

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden bg-background text-foreground pt-4 pb-12 sm:pt-6 sm:pb-28 lg:pt-12 lg:pb-44">
        {/* Mobile Heading + Subheading (top) */}
        <div className="block sm:hidden px-4 pb-4">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-3 py-1 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-primary text-[10px] font-bold uppercase tracking-widest">
              {content.heroBadge}
            </span>
          </div>
          {/* Mobile copy of the hero title; the desktop block holds the page's single <h1> */}
          <p role="heading" aria-level={1} className="font-display text-2xl font-bold leading-tight text-foreground mb-3">
            {content.heroTitle}
          </p>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {content.heroSubtitle}
          </p>
        </div>

        {/* Image Block: Absolute on desktop, block with rounded corners on mobile */}
        <div className="relative w-full aspect-[1675/939] px-4 sm:px-0 sm:absolute sm:inset-0 sm:aspect-auto sm:h-full z-0">
          {/* Top gradient for desktop */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-background to-transparent pointer-events-none z-10 rounded-t-xl sm:rounded-t-none" />
          <img
            src="/images/hero/image2.webp"
            alt="AutoNxt Electric Tractors"
            className="w-full h-full object-cover object-center rounded-2xl sm:rounded-none"
            {...{ fetchpriority: "high" }}
            decoding="async"
          />
        </div>

        {/* Text and buttons wrapper: Overlaid on desktop, below image on mobile */}
        <div className="relative z-10 w-full max-w-[1500px] ml-0 mr-auto pl-3 pr-4 md:pl-10 md:pr-16 lg:pl-16 lg:pr-24 text-left pointer-events-none">
          <div className="max-w-3xl pt-6 sm:pt-0 pointer-events-auto">
            {/* Desktop-only Text content */}
            <div className="hidden sm:block">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-primary text-xs font-bold uppercase tracking-widest">
                  {content.heroBadge}
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-foreground mb-6">
                {content.heroTitle}
              </h1>
              <p className="text-foreground/90 text-base md:text-lg leading-relaxed mb-10 max-w-2xl font-medium">
                {content.heroSubtitle}
              </p>
            </div>

            {/* CTAs / Buttons: shown for both but styled with margins for mobile flow */}
            <div className="flex flex-wrap justify-start gap-3 mt-4 sm:mt-0 px-1 sm:px-0">
              <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-semibold px-6 sm:px-8 h-11 sm:h-13 rounded-xl shadow-lg shadow-primary/25 text-xs sm:text-sm flex-1 sm:flex-initial">
                <a href="#book-demo">{content.bookDemo}</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border hover:bg-muted text-foreground bg-background/50 backdrop-blur-sm sm:bg-transparent font-semibold px-6 sm:px-8 h-11 sm:h-13 rounded-xl text-xs sm:text-sm flex-1 sm:flex-initial">
                <a href="#models">{content.viewModels}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS AN ELECTRIC TRACTOR ── */}
      <section className="py-20 border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-primary rounded-full" />
                <p className="text-primary font-bold text-xs uppercase tracking-widest">
                  {content.sectionIntroLabel || "Introduction"}
                </p>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                {content.whatIsTitle}
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                {content.whatIsP1}
              </p>
              <p className="text-muted-foreground text-base leading-relaxed">
                {content.whatIsP2}
              </p>
            </div>
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative border border-border bg-card rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center max-w-sm">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-foreground">{CLEAN[lang]?.[0] ?? CLEAN.en[0]}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {CLEAN[lang]?.[1] ?? CLEAN.en[1]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS OF ELECTRIC TRACTORS ── */}
      <section className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">
                {content.sectionAdvantagesLabel || "Key Advantages"}
              </p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              {content.benefitsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(content.benefits || []).map((b: any, i: number) => (
              <div key={i} className="flex gap-5 items-start p-6 bg-card border border-border rounded-2xl hover:border-primary/20 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  {i === 0 && <Leaf className="w-6 h-6 text-primary" />}
                  {i === 1 && <Zap className="w-6 h-6 text-primary" />}
                  {i === 2 && <Activity className="w-6 h-6 text-primary" />}
                  {i === 3 && <Shield className="w-6 h-6 text-primary" />}
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE AUTONXT ── */}
      <section className="py-20 border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-primary" />
                <p className="text-primary font-bold text-xs uppercase tracking-widest">
                  {content.sectionCertLabel || "Certification & Excellence"}
                </p>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                {content.whyChooseTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                {(content.whyChoosePoints || []).map((pt: any, i: number) => (
                  <div key={i} className="flex gap-4 items-start bg-muted/10 border border-border/40 p-5 rounded-2xl">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
                    <div className="text-left">
                      <h3 className="font-bold text-foreground text-base mb-1">{pt.title}</h3>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR MODELS SECTION ── */}
      <section id="models" className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Drivetrains</p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              {content.ourModelsTitle}
            </h2>
            <p className="text-muted-foreground">
              {content.ourModelsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {tractorModels.map((tractor) => (
              <div
                key={tractor.slug}
                className={`group flex flex-col justify-between bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 ${tractor.borderHover}`}
                style={{ boxShadow: `0 10px 30px -10px ${tractor.glowColor}` }}
              >
                <div>
                  {/* Image area */}
                  <div className="relative bg-muted/30 flex items-center justify-center px-4 py-6 md:py-8 overflow-hidden border-b border-border">
                    <span className={`absolute top-4 left-4 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${tractor.badgeColor}`}>
                      {tractor.badge}
                    </span>
                    <img
                      src={tractor.image}
                      alt={tractor.fullName}
                      className="h-32 sm:h-36 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5 space-y-3.5">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-foreground group-hover:text-primary transition-colors">
                      {tractor.name}
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                      {tractor.desc}
                    </p>

                    {/* Quick Specs */}
                    <div className="pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-foreground/80 mb-1.5">
                        {content.modelSpecsLabel}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {tractor.specs.map((sp, idx) => (
                          <div key={idx} className="bg-muted/50 rounded-lg p-1.5 text-center border border-border/60">
                            <p className="text-[9px] text-muted-foreground font-semibold uppercase">{sp.label}</p>
                            <p className="text-[11px] text-foreground font-bold truncate mt-0.5">{sp.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-4 sm:p-5 pt-0 flex gap-2.5">
                  <Button asChild variant="outline" className="flex-1 rounded-xl h-9.5 text-xs">
                    <Link href={`/product/${tractor.slug}`} aria-label={`${content.learnMore} about ${tractor.name}`}>
                      {content.learnMore} <span className="sr-only"> about {tractor.name}</span> <ArrowRight className="ml-1 w-3 h-3" />
                    </Link>
                  </Button>
                  <Button asChild className="flex-1 rounded-xl h-9.5 text-xs bg-primary text-white hover:bg-primary/90">
                    <Link href="/book">
                      {content.reserveNow}
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ELECTRIC TRACTOR SPECIFICATIONS (COMPARISON TABLE) ── */}
      <section className="py-20 border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">{content.specTableTag}</p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              {content.specTableTitle}
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/60">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Model</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.labelPower}</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.labelBattery}</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.labelRange}</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.labelTransmission}</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Charging</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.labelLifting}</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-primary">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {specTableData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-muted/10 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">{row.model}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{row.power}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{row.battery}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{row.range}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{row.transmission}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{row.charging}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{row.lifting}</td>
                      <td className="px-6 py-4 text-sm text-primary font-bold">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY SECTION ── */}
      <section className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Engineering</p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              {content.techTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card border-border overflow-hidden">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <BatteryCharging className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground">{content.techBatteryTitle}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {content.techBatteryDesc}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border overflow-hidden">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground">{content.techMotorTitle}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {content.techMotorDesc}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── APPLICATIONS ── */}
      <section className="py-20 border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Utility</p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              {content.appsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(content.apps || []).map((app: any, idx: number) => (
              <div key={idx} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/20 transition-all duration-300">
                <h3 className="font-bold text-foreground text-lg mb-2">{app.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIESEL COMPARISON TABLE ── */}
      <section className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Performance comparison</p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              {content.dieselTitle}
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/60">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.dieselTableSpec}</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-primary">{content.dieselTableElectric}</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.dieselTableDiesel}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(content.dieselRows || []).map((row: any, i: number) => (
                    <tr key={i} className="hover:bg-muted/10 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">{row.name}</td>
                      <td className="px-6 py-4 text-sm text-primary font-medium">
                        <div className="font-bold">{row.electricMain}</div>
                        <div className="text-xs text-muted-foreground italic mt-0.5">{row.electricSub}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        <div className="font-semibold text-foreground/90">{row.dieselMain}</div>
                        <div className="text-xs text-muted-foreground/75 italic mt-0.5">{row.dieselSub}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── RUNNING COST CALCULATOR ── */}
      <section className="py-20 border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">Savings Calculator</p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {content.calculatorTitle}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {content.calculatorSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* INPUT PANEL */}
            <div className="lg:col-span-7 bg-card border border-border rounded-3xl p-6 md:p-8 space-y-6 flex flex-col justify-between shadow-lg">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    {content.modelLabel}
                  </label>
                  <CustomSelect
                    value={selectedModel}
                    onChange={(val) => setSelectedModel(val)}
                    options={[
                      { value: "x45h2", label: modelPresets.x45h2.name },
                      { value: "x45c2", label: modelPresets.x45c2.name },
                      { value: "h55c2", label: modelPresets.h55c2.name },
                    ]}
                    className="w-full"
                  />
                </div>

                {/* DIESEL PRICE SLIDER */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-muted-foreground">{content.dieselCostLabel}</span>
                    <span className="text-primary font-bold">₹{dieselPrice}/{content.ltr}</span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="150"
                    value={dieselPrice}
                    onChange={(e) => setDieselPrice(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground font-semibold">
                    <span>₹80</span>
                    <span>₹115</span>
                    <span>₹150</span>
                  </div>
                </div>

                {/* ELECTRICITY PRICE SLIDER */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-muted-foreground">{content.electricityCostLabel}</span>
                    <span className="text-primary font-bold">₹{electricityPrice}/{content.unit}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="15"
                    value={electricityPrice}
                    onChange={(e) => setElectricityPrice(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground font-semibold">
                    <span>₹5</span>
                    <span>₹10</span>
                    <span>₹15</span>
                  </div>
                </div>

                {/* RUNNING HOURS SLIDER */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-muted-foreground">{content.usageHoursLabel}</span>
                    <span className="text-primary font-bold">{usageHours} {content.hr}s/day</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="12"
                    value={usageHours}
                    onChange={(e) => setUsageHours(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground font-semibold">
                    <span>2 {content.hr}s</span>
                    <span>7 {content.hr}s</span>
                    <span>12 {content.hr}s</span>
                  </div>
                </div>

                {/* RUNNING DAYS SLIDER */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-muted-foreground">{content.usageDaysLabel}</span>
                    <span className="text-primary font-bold">{usageDays} days/year</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="365"
                    value={usageDays}
                    onChange={(e) => setUsageDays(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground font-semibold">
                    <span>50 days</span>
                    <span>200 days</span>
                    <span>365 days</span>
                  </div>
                </div>
              </div>

              {/* Collapsible Assumptions */}
              <div className="mt-8 border-t border-border pt-4">
                <button
                  onClick={() => setShowAssumptions(!showAssumptions)}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors cursor-pointer select-none"
                >
                  <Info className="w-4 h-4" />
                  <span>{content.assumptionsTitle}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showAssumptions ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {showAssumptions && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-4 text-xs text-muted-foreground space-y-3"
                    >
                      <div className="grid grid-cols-2 gap-4 bg-muted/30 p-4 rounded-2xl border border-border/50">
                        <div>
                          <p className="font-bold text-foreground mb-1">Diesel Tractor Specs:</p>
                          <ul className="space-y-1 font-medium">
                            <li>• {content.dieselConsumptionRate}: <span className="text-foreground font-bold">{preset.dieselConsumption} L/{content.hr}</span></li>
                            <li>• {content.dieselMaintRate}: <span className="text-foreground font-bold">₹{preset.dieselMaint}/{content.hr}</span></li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-bold text-foreground mb-1">AutoNXT Electric Specs:</p>
                          <ul className="space-y-1 font-medium">
                            <li>• {content.electricConsumptionRate}: <span className="text-foreground font-bold">{preset.electricConsumption} {content.unit}s/{content.hr}</span></li>
                            <li>• {content.electricMaintRate}: <span className="text-foreground font-bold">₹{preset.electricMaint}/{content.hr}</span></li>
                          </ul>
                        </div>
                      </div>
                      <p className="italic leading-normal text-[11px]">
                        {content.savingsDisclaimer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* RESULTS PANEL */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-card border border-border rounded-3xl p-6 md:p-8 flex flex-col justify-between flex-1 relative overflow-hidden shadow-xl">
                {/* Radial glow background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="space-y-6">
                  {/* Diesel Cost Summary */}
                  <div className="flex justify-between items-center border-b border-border/60 pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{content.dieselTractorCost}</p>
                      <p className="text-sm font-semibold text-foreground/80 mt-1">{preset.name}</p>
                    </div>
                    <p className="text-lg font-bold text-foreground/90 shrink-0">
                      ₹{Math.round(dieselYearlyCost).toLocaleString("en-IN")}
                      <span className="text-xs text-muted-foreground font-normal">{content.perYear}</span>
                    </p>
                  </div>

                  {/* Electric Cost Summary */}
                  <div className="flex justify-between items-center border-b border-border/60 pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 ">AutoNXT Electric Cost</p>
                      <p className="text-sm font-semibold text-foreground/80 mt-1">{preset.name}</p>
                    </div>
                    <p className="text-lg font-bold text-emerald-600 shrink-0">
                      ₹{Math.round(electricYearlyCost).toLocaleString("en-IN")}
                      <span className="text-xs text-muted-foreground font-normal">{content.perYear}</span>
                    </p>
                  </div>

                  {/* Savings Calculation Output */}
                  <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6 text-center shadow-inner relative overflow-hidden group">
                    {/* Pulsing light */}
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">
                      {content.annualSavings}
                    </p>
                    <p className="text-3xl md:text-4xl font-extrabold text-emerald-600 tracking-tight">
                      ₹{Math.round(yearlySavings).toLocaleString("en-IN")}
                      <span className="text-sm text-muted-foreground font-bold tracking-normal">{content.perYear}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-8">
                  <Button asChild size="lg" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-13 rounded-xl shadow-xl shadow-emerald-600/10">
                    <Link href={`/book?subject=Demo%20Inquiry%20from%20Savings%20Calculator&message=I%20used%20the%20savings%20calculator%20for%20the%20${preset.name}%20and%20calculated%20annual%20savings%20of%20about%20%E2%82%B9%20${Math.round(yearlySavings).toLocaleString("en-IN")}%2Fyear.%20I%20would%20like%20to%20schedule%20a%20free%20consultation%20and%20demo.`}>
                      {content.bookDemoBtn} <ArrowRight className="ml-2 w-4.5 h-4.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ELECTRIC TRACTOR PRICE SECTION ── */}
      <section className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* CONTENT COLUMN */}
            <div className="md:col-span-7 space-y-6 text-left">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-primary rounded-full" />
                <p className="text-primary font-bold text-xs uppercase tracking-widest">Pricing</p>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                {content.priceTitle}
              </h2>
              <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed font-medium">
                <p>{content.priceDescP1}</p>
                <p>{content.priceDescP2}</p>
                <p>{content.priceDescP3}</p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold px-8 h-13 rounded-xl shadow-lg shadow-primary/25">
                  <Link href={`/book?subject=Price%20Quote%20Request%3A%20${preset.name}&message=I%20would%20like%20to%20request%20pricing%20details%20for%20the%20${preset.name}%20electric%20tractor%20based%20on%20my%20use%20case.`}>
                    {content.requestPriceBtn}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-border hover:bg-muted text-foreground font-semibold px-8 h-13 rounded-xl">
                  <Link href={`/book?subject=Demo%20Request%3A%20${preset.name}&message=I%20would%20like%20to%20schedule%20a%20free%20live%20demo%20of%20the%20${preset.name}%20electric%20tractor%20at%20my%20site.`}>
                    {content.bookFreeDemoBtn}
                  </Link>
                </Button>
              </div>
            </div>

            {/* CHECKLIST PANEL */}
            <div className="md:col-span-5 bg-card border border-border rounded-3xl p-8 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <h3 className="font-bold text-foreground text-lg mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                <span>{content.priceDependsTitle}</span>
              </h3>

              <ul className="space-y-4">
                {content.priceDependsItems?.map((item: string, i: number) => (
                  <li key={i} className="flex gap-3 items-center">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-muted-foreground text-sm font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="py-20 border-t border-border bg-muted/20">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary rounded-full" />
              <p className="text-primary font-bold text-xs uppercase tracking-widest">FAQ</p>
              <div className="h-px w-8 bg-primary rounded-full" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              {content.faqTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {(content.faqs || []).map((faq: any, i: number) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="border border-border bg-card rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-foreground text-sm sm:text-base hover:bg-muted/20 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {/* Answer stays mounted (collapsed) so crawlers and answer engines can read it */}
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                    aria-hidden={!isOpen}
                  >
                    <div className="p-5 pt-0 border-t border-border text-muted-foreground text-xs sm:text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BOOK DEMO / CTA SECTION ── */}
      <section id="book-demo" className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(0,72%,30%,0.5),transparent_65%)] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              {content.ctaTitle}
            </h2>
            <p className="text-white/80 text-sm sm:text-base">
              {content.ctaDesc}
            </p>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold h-13 px-8 rounded-xl shadow-2xl">
              <Link href="/book">
                {content.ctaButton} <ArrowRight className="ml-2 w-4.5 h-4.5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
