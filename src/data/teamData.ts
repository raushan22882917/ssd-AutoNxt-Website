export interface TeamMemberProfile {
  slug: string;
  name: string;
  role: string;
  category: "leadership" | "finance" | "sales" | "powertrain" | "robotics" | "manufacturing" | "advisors";
  categoryLabel: string;
  img: string;
  objectPosition?: string;
  location: string;
  expertise: string[];
  shortBio: string;
  fullBio: string[];
  linkedinUrl: string;
  highlights: string[];
  qualification?: string;
  email?: string;
  featured?: boolean;
}

export const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    slug: "kaustubh-dhonde",
    name: "Kaustubh Dhonde",
    role: "Chief Executive Officer",
    category: "leadership",
    categoryLabel: "Executive Leadership",
    email: "kaustubh@autonxt.in",
    img: "/images/team/team/kaustubh.png",
    objectPosition: "50% 15%",
    location: "Thane, Maharashtra, India",
    expertise: ["EV Architecture", "Autonomous Systems", "Strategic Vision", "Venture Growth"],
    shortBio: "Visionary leader driving AutoNxt's mission to revolutionize agriculture with innovative electric vehicle solutions.",
    fullBio: [
      "Kaustubh Dhonde is the Founder and Chief Executive Officer of AutoNxt Automation, spearheading India's first indigenous high-torque electric and autonomous tractor platform.",
      "With a deep-rooted passion for robotics, embedded intelligence, and sustainable agricultural mobility, Kaustubh established AutoNxt to transform agricultural productivity and eliminate diesel operating burdens for farmers worldwide.",
      "Under his leadership, AutoNxt has engineered groundbreaking EV powertrain architectures, high-voltage battery safety systems, and AI-powered autonomous farming assistance, steering the company through critical funding milestones, OEM partnerships, and extensive pan-India field validation."
    ],
    linkedinUrl: "https://www.linkedin.com/in/kaustubh-dhonde/",
    highlights: [
      "Forbes 30 Under 30 & National CleanTech Innovation Pioneer",
      "Architect of India's First High-Torque Electric Tractor Technology",
      "Directs 150+ Multidisciplinary Engineers, Roboticists & Agronomists"
    ],
    featured: true
  },
  {
    slug: "pankaj-goyal",
    name: "Pankaj Goyal",
    role: "Co-Founder & COO",
    category: "leadership",
    categoryLabel: "Executive Leadership",
    email: "pankaj@autonxt.in",
    img: "/images/team/team/pankaj.png",
    objectPosition: "50% 12%",
    location: "Thane, Maharashtra, India",
    expertise: ["Operations Strategy", "Manufacturing Scaling", "Supply Chain Resilience", "Institutional Alliances"],
    shortBio: "Operational strategist ensuring seamless execution and growth, overseeing day-to-day operations and partnerships.",
    fullBio: [
      "Pankaj Goyal is the Co-Founder & Chief Operating Officer of AutoNxt Automation. He orchestrates corporate operations, manufacturing scale-up, vendor ecosystem development, and commercial deployment.",
      "With cross-industry operating leadership, Pankaj has established lean manufacturing protocols, quality management frameworks, and robust tier-1 vendor supply lines that enable AutoNxt to achieve automotive-grade reliability and high cost efficiencies.",
      "He actively drives institutional collaborations, government partnerships, and the nationwide distribution network expansion for sustainable agricultural mechanization."
    ],
    linkedinUrl: "https://www.linkedin.com/in/pankaj-goyal-89196b1b/",
    highlights: [
      "Architect of AutoNxt's High-Throughput Assembly Protocols",
      "Formulated Scalable Pan-India Distribution & Dealership Networks",
      "Leads Strategic Sourcing & Tier-1 Automotive Supplier Ecosystems"
    ],
    featured: true
  },
  {
    slug: "gaurav-borkar",
    name: "Gaurav Borkar",
    role: "Chief Financial Officer",
    category: "finance",
    categoryLabel: "Finance & Strategy",
    qualification: "MBA in Finance | CFA Level I",
    email: "gaurav@autonxt.in",
    img: "/images/team/team/gaurav.png",
    objectPosition: "50% 15%",
    location: "Thane, Maharashtra, India",
    expertise: [
      "Financial Strategy & Planning",
      "Fundraising & Investor Relations",
      "Corporate Finance & Treasury Management",
      "Budgeting, MIS & Financial Reporting",
      "Corporate Governance & Compliance",
      "Internal Controls & Process Development"
    ],
    shortBio: "Seasoned finance professional and strategic business leader with extensive experience in financial management, fundraising, corporate governance, and operational excellence.",
    fullBio: [
      "Gaurav Borkar is a seasoned finance professional and strategic business leader with extensive experience in financial management, business strategy, fundraising, corporate governance, compliance, and operational excellence.",
      "He holds an MBA in Finance and has successfully completed CFA Level I, reflecting his strong foundation in financial analysis, investment management, and corporate finance.",
      "With extensive experience across finance and commercial functions, Gaurav has worked closely with leadership teams in building scalable financial systems, strengthening internal controls, managing financial planning and reporting, supporting fundraising initiatives, and driving strategic business decisions.",
      "As the Chief Financial Officer at AutoNxt Automation Private Limited, Gaurav partners closely with the leadership team to shape the company's financial strategy, build strong governance frameworks, support strategic initiatives, and create scalable systems for sustainable growth.",
      "Gaurav believes that the role of finance extends far beyond numbers. His approach combines financial discipline with commercial understanding and strategic thinking to enable better decisions and create long-term value for the organization and its stakeholders."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Holds an MBA in Finance & Completed CFA Level I",
      "Architects Scalable Corporate Financial Systems & Governance Frameworks",
      "Leads Strategic Capital Allocation, Treasury & Investor Relations"
    ],
    featured: true
  },
  {
    slug: "hari-kishan",
    name: "Hari Kishan",
    role: "Plant Head",
    category: "manufacturing",
    categoryLabel: "Plant & Manufacturing",
    email: "hari@autonxt.in",
    img: "/images/team/team/harikishan.jpg",
    objectPosition: "50% 16%",
    location: "Thane, Maharashtra, India",
    expertise: ["Plant Operations", "Production Engineering", "Assembly Automation", "Quality Assurance"],
    shortBio: "Oversees plant operations, ensuring quality and efficiency in every tractor produced.",
    fullBio: [
      "Hari Kishan leads plant operations and production facilities at AutoNxt Automation, overseeing end-to-end tractor assembly, chassis fabrication, and plant floor efficiency.",
      "With decades of industrial engineering and manufacturing leadership, Hari has established state-of-the-art lean production cells, automated end-of-line testing rigs, and rigorous zero-defect quality benchmarks.",
      "He ensures that every electric tractor rolling off the production line meets heavy-duty agricultural durability standards and stringent functional safety regulations."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Industrialized AutoNxt Electric Tractor Assembly Facility",
      "Pioneered Automated End-of-Line Dynamic Dyno Testing",
      "Maintains Zero-Defect Six Sigma Quality Protocols"
    ]
  },
  {
    slug: "sudipto-deb",
    name: "Sudipto Deb",
    role: "Lead Power Train Engineer",
    category: "powertrain",
    categoryLabel: "Powertrain & Battery",
    email: "sudipto@autonxt.in",
    img: "/images/team/team/sudipto.jpg",
    objectPosition: "50% 14%",
    location: "Thane, Maharashtra, India",
    expertise: ["High-Torque EV Powertrains", "PMSM Motor Controllers", "Power Electronics", "Drivetrain Efficiency"],
    shortBio: "Expert in power electronics, responsible for designing and optimizing the electrical systems powering our tractors.",
    fullBio: [
      "Sudipto Deb heads high-voltage electric powertrain architecture and motor control systems at AutoNxt Automation.",
      "His engineering focus centers on high peak-torque delivery at low RPMs, dynamic field-oriented control (FOC) algorithms, and thermal efficiency optimization under relentless agricultural implement loads such as rotavators, disc harrows, and heavy trollies.",
      "Sudipto leads the integration of silicon-carbide (SiC) inverters, regenerative braking topologies, and high-efficiency multi-ratio reduction gearboxes."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Engineered High-Torque Low-RPM Powertrain for Heavy Implements",
      "Achieved 92%+ Peak System Energy Efficiency Under Heavy Field Loads",
      "Developed Proprietary Traction & Torque Vectoring Algorithms"
    ]
  },
  {
    slug: "vamsi-atluri",
    name: "Vamsi Atluri",
    role: "Lead Mechanical Design Engineer",
    category: "powertrain",
    categoryLabel: "Chassis & Mechanical Engineering",
    email: "vamsi@autonxt.in",
    img: "/images/team/team/vamsi.png",
    objectPosition: "45% 20%",
    location: "Thane, Maharashtra, India",
    expertise: ["Chassis Dynamics", "3D CAD & FEA Analysis", "ROPS/FOPS Safety", "Hydraulic Architecture"],
    shortBio: "Mechanical design innovator, crafting robust and efficient tractor structures for diverse agricultural needs.",
    fullBio: [
      "Vamsi Atluri is the lead mechanical innovator behind AutoNxt's modular tractor chassis, electro-hydraulic implement hitch systems, and structural safety frameworks.",
      "Using finite element analysis (FEA) and multi-body dynamics simulation, Vamsi designs ultra-durable, low-center-of-gravity chassis capable of withstanding severe torsional stresses across varied soil profiles.",
      "He also champions Roll-Over Protective Structures (ROPS) compliance, ergonomic operator comfort, and tool-free maintenance access."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Designed Low-Center-of-Gravity High-Durability Chassis Platform",
      "Certified ROPS & FOPS Structural Operator Safety Cages",
      "Engineered Ultra-Responsive Electro-Hydraulic 3-Point Hitch"
    ]
  },
  {
    slug: "dr-dharmateja-adapa",
    name: "Dr. Dharmateja Adapa",
    role: "Lead Robotics Engineer",
    category: "robotics",
    categoryLabel: "Robotics & Software",
    email: "dharmateja@autonxt.in",
    img: "/images/team/team/dharmateja.jpg",
    objectPosition: "50% 16%",
    location: "Thane, Maharashtra, India",
    expertise: ["Autonomous Robotics", "LiDAR/Camera Fusion", "Path Planning Algorithms", "Smart Agriculture"],
    shortBio: "Automation expert focused on integrating smart technologies for seamless and reliable tractor performance.",
    fullBio: [
      "Dr. Dharmateja Adapa spearheads robotics research, autonomous vehicle intelligence, and smart farming perception systems at AutoNxt Automation.",
      "His work bridges advanced sensor fusion (RTK-GNSS, solid-state LiDAR, stereoscopic vision) and deep reinforcement learning to achieve centimeter-level autonomous furrow guidance, crop row navigation, and dynamic obstacle evasion.",
      "Dr. Dharmateja's algorithms enable full hands-free farming cycles, drastically cutting operational time, fuel costs, and driver fatigue."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Developed Centimeter-Precision RTK-GNSS Autonomous Steering",
      "Integrated Multi-Sensor Obstacle Perception & Fail-Safe Emergency Braking",
      "Authored Multiple Peer-Reviewed Robotics & Automation Papers"
    ]
  },
  {
    slug: "tejesh-madireddy",
    name: "Tejesh Madireddy",
    role: "Lead Embedded Engineer",
    category: "robotics",
    categoryLabel: "Robotics & Software",
    email: "tejesh@autonxt.in",
    img: "/images/team/team/tejash.png",
    objectPosition: "50% 25%",
    location: "Thane, Maharashtra, India",
    expertise: ["Vehicle Control Units (VCU)", "AUTOSAR Architecture", "CAN-FD Protocols", "Real-Time Embedded Systems"],
    shortBio: "Leads embedded systems development, ensuring reliable and efficient hardware-software integration.",
    fullBio: [
      "Tejesh Madireddy architects the digital central nervous system of AutoNxt electric tractors, leading Vehicle Control Unit (VCU) hardware and firmware design.",
      "His embedded architecture manages multi-node high-speed CAN networks, driver-by-wire subsystems, isolation monitoring, and safety-critical real-time operating systems (RTOS).",
      "Tejesh ensures seamless synchronization between the high-voltage battery management system, motor inverter, and autonomous compute platform."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Engineered Proprietary High-Performance AutoNxt VCU Firmware",
      "Implemented Robust Dual-Channel Safety Fault Isolation",
      "Architected Secure Over-the-Air (OTA) Diagnostics Gateways"
    ]
  },
  {
    slug: "aswanth-mulupuri",
    name: "Aswanth Mulupuri",
    role: "Robotics & Automation Engineer",
    category: "robotics",
    categoryLabel: "Robotics & Software",
    email: "aswanth@autonxt.in",
    img: "/images/team/team/sai.png",
    objectPosition: "50% 16%",
    location: "Thane, Maharashtra, India",
    expertise: ["Autonomous Controls", "Actuator Automation", "Computer Vision", "Agricultural Automation"],
    shortBio: "Specialist in automation, developing advanced control systems for autonomous tractor operation.",
    fullBio: [
      "Aswanth Mulupuri is dedicated to developing precision control loops, smart electro-mechanical actuators, and perception subsystems for automated field tasks.",
      "He integrates vision-based furrow following, automated implement depth modulation, and intelligent headland turning algorithms that execute flawless maneuvers at field boundaries.",
      "His work ensures smooth transitions between autonomous and manual operating modes for operators of all skill levels."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Engineered Automated Headland Turn & Furrow Tracking Loops",
      "Integrated Real-Time Electro-Mechanical Steering Actuators",
      "Validated Multi-Terrain Autonomous Field Traversals"
    ]
  },
  {
    slug: "ajinkya-delvi",
    name: "Ajinkya Delvi",
    role: "Power Train Engineer",
    category: "powertrain",
    categoryLabel: "Powertrain & Battery",
    email: "ajinkya@autonxt.in",
    img: "/images/team/team/ajinkya.png",
    objectPosition: "50% 16%",
    location: "Thane, Maharashtra, India",
    expertise: ["Thermal Management", "Liquid Cooling Systems", "Powertrain Optimization", "High-Voltage Testing"],
    shortBio: "Works on power train systems, optimizing performance and efficiency.",
    fullBio: [
      "Ajinkya Delvi focuses on active thermal management, cooling loop design, and electrical efficiency tuning across the tractor powertrain.",
      "He develops high-capacity liquid cooling circuits that maintain motor controllers and high-voltage battery modules within optimal thermal windows even during peak 50°C Indian summer ambient conditions.",
      "His thermal models prevent powertrain derating and ensure relentless peak power output throughout full-day agricultural duty cycles."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Designed Closed-Loop Thermal Balancing for Heavy Agricultural Loads",
      "Validated Continuous Maximum Torque Operation at 50°C Ambient Heat",
      "Optimized Inverter Heat Sink Geometries via Advanced CFD Simulations"
    ]
  },
  {
    slug: "khushpreet-singh",
    name: "Khushpreet Singh",
    role: "Testing & Validation Engineer",
    category: "manufacturing",
    categoryLabel: "Plant & Manufacturing",
    email: "khushpreet@autonxt.in",
    img: "/images/team/team/khushpreet.jpg",
    objectPosition: "50% 16%",
    location: "Thane, Maharashtra, India",
    expertise: ["Field Durability", "Vibration & Stress Testing", "ARAI Homologation", "Environmental Validation"],
    shortBio: "Responsible for rigorous testing and validation, guaranteeing the reliability and safety of our products.",
    fullBio: [
      "Khushpreet Singh directs accelerated testing, durability validation, and field certification protocols for AutoNxt electric tractors.",
      "He subjects tractor prototypes to grueling multi-axis vibration rigs, deep mud and water submersion tests, high-voltage interlock stress, and thousands of hours of continuous plowing trials.",
      "Khushpreet ensures that every design milestone conforms fully to national CMVR and ARAI homologation mandates."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Executed 10,000+ Hours of Harsh Soil Accelerated Durability Trials",
      "Led Ingress Protection (IP67) & Extreme Submersion Verification",
      "Ensured Full Homologation Compliance with AIS-004 & AIS-048 Standards"
    ]
  },
  {
    slug: "swapnesh-jahagirdar",
    name: "Swapnesh Jahagirdar",
    role: "Business Development Manager",
    category: "sales",
    categoryLabel: "Sales Team",
    email: "swapnesh@autonxt.in",
    img: "/images/team/team/swapnesh.jpg",
    objectPosition: "50% 16%",
    location: "Thane / Mumbai, India",
    expertise: ["Commercial Strategy", "Dealer Network Expansion", "Corporate Partnerships", "Fleet Sales"],
    shortBio: "Focused on identifying new opportunities and fostering relationships to accelerate company expansion.",
    fullBio: [
      "Swapnesh Jahagirdar leads commercial partnerships, institutional client engagements, and dealership network development at AutoNxt Automation.",
      "He collaborates closely with agribusiness conglomerates, agricultural universities, farm equipment dealers, and state procurement agencies to accelerate the adoption of electric tractors.",
      "Swapnesh crafts customer financing solutions and operational lease models that maximize return on investment for smallholder and commercial farmers."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Spearheads Pan-India Dealership Onboarding & Training Programs",
      "Established Pilot Partnerships with Key Agribusiness Leaders",
      "Drives Institutional Fleet Procurement & Subsidy Frameworks"
    ]
  },
  {
    slug: "iv-rao",
    name: "IV-Rao",
    role: "Senior Advisor",
    category: "advisors",
    categoryLabel: "Strategic Advisory Board",
    email: "ivrao@autonxt.in",
    img: "/images/team/team/iv-rao.jpg",
    objectPosition: "50% 18%",
    location: "New Delhi / Thane, India",
    expertise: ["Automotive R&D Strategy", "EV Policy & Standards", "Powertrain Industrialization", "Global OEM Best Practices"],
    shortBio: "Former Executive Advisor & Engineering Head at Maruti Suzuki. Guiding AutoNxt in automotive architecture, systems engineering, and mass-market scalability.",
    fullBio: [
      "Mr. I.V. Rao is a luminary in the Indian automotive industry, having served as Executive Director and Head of Engineering & R&D at Maruti Suzuki India for over four decades.",
      "Currently a Senior Distinguished Fellow at TERI, Mr. Rao guides AutoNxt on vehicle validation, component localization, homologation compliance, and automotive supply chain resilience.",
      "His strategic guidance empowers AutoNxt to deliver automotive-grade engineering rigor and scale electric tractor platforms across both domestic and international agricultural markets."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Former Executive Director - R&D, Maruti Suzuki India",
      "Senior Distinguished Fellow at TERI (The Energy and Resources Institute)",
      "Over 40 Years of Pioneering Leadership in Automotive Innovation"
    ]
  },
  {
    slug: "ashish-mehta",
    name: "Ashish Mehta",
    role: "Financial Advisor",
    category: "advisors",
    categoryLabel: "Strategic Advisory Board",
    email: "ashish@autonxt.in",
    img: "/images/team/team/ashish.jpg",
    objectPosition: "50% 16%",
    location: "Mumbai / Thane, India",
    expertise: ["Financial Governance", "Tier-1 Vendor Supply Ecosystems", "Operational Sourcing", "Capital Efficiency"],
    shortBio: "Veteran financial strategist advising on capital allocation, venture scale, and sustainable commercial expansion.",
    fullBio: [
      "Ashish Mehta advises AutoNxt Automation on financial structuring, capital allocation, global supply chain governance, and strategic procurement.",
      "With decades of executive experience across Tier-1 automotive and industrial supply chains, Ashish ensures AutoNxt optimizes bill-of-materials costs while securing dependable access to premium automotive-grade components.",
      "His strategic financial oversight supports AutoNxt's rapid manufacturing ramp-up and long-term capital sustainability."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Decades of Executive Leadership in Automotive Sourcing & Finance",
      "Architect of Cost-Optimized Direct-Vendor Supply Chains",
      "Drives High Component Localization & Financial Margin Resilience"
    ]
  },
  {
    slug: "swadeep-pillarisetti",
    name: "Swadeep Pillarisetti",
    role: "Strategy Consultant",
    category: "advisors",
    categoryLabel: "Strategic Advisory Board",
    email: "swadeep@autonxt.in",
    img: "/images/team/team/swadeep.jpg",
    objectPosition: "50% 16%",
    location: "Bengaluru / Thane, India",
    expertise: ["Venture Capital Strategy", "International Go-to-Market", "DeepTech Scaling", "Corporate Governance"],
    shortBio: "Global strategy expert helping accelerate product-market fit, enterprise sales pipelines, and high-impact partnerships.",
    fullBio: [
      "Swadeep Pillarisetti provides strategic counsel to AutoNxt on fundraising, venture capital dynamics, corporate expansion, and international market entry.",
      "With an extensive track record as a DeepTech investor and growth advisor, Swadeep helps align AutoNxt's commercial roadmap with global sustainability and agricultural transformation trends.",
      "He actively mentors executive leadership on global governance, venture partnerships, and technology scaling."
    ],
    linkedinUrl: "https://www.linkedin.com/company/autonxt-automation",
    highlights: [
      "Accomplished DeepTech Angel & Venture Capital Investor",
      "Advises on International Market Entry & Commercialization Frameworks",
      "Mentors Executive Leadership on Growth, Strategy, and Governance"
    ]
  }
];

// Multilingual translations for team members across all supported languages
const TEAM_TRANSLATIONS: Record<string, Record<string, Partial<TeamMemberProfile>>> = {
  hi: {
    "kaustubh-dhonde": {
      name: "कौस्तुभ धोंडे",
      role: "मुख्य कार्यकारी अधिकारी (CEO)",
      categoryLabel: "कार्यकारी नेतृत्व",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "अभिनव इलेक्ट्रिक वाहन समाधानों के साथ कृषि में क्रांति लाने के AutoNxt के मिशन का नेतृत्व करने वाले दूरदर्शी लीडर।",
      fullBio: [
        "कौस्तुभ धोंडे AutoNxt Automation के संस्थापक और मुख्य कार्यकारी अधिकारी हैं, जो भारत के पहले स्वदेशी उच्च-टॉर्क इलेक्ट्रिक और स्वायत्त ट्रैक्टर प्लेटफॉर्म का नेतृत्व कर रहे हैं।",
        "रोबोटिक्स, एम्बेडेड इंटेलिजेंस और टिकाऊ कृषि गतिशीलता के प्रति गहरी लगन के साथ, कौस्तुभ ने किसानों के लिए डीजल लागत को समाप्त करने और कृषि उत्पादकता बढ़ाने के लिए AutoNxt की स्थापना की।",
        "उनके नेतृत्व में, AutoNxt ने ग्राउंडब्रेकिंग ईवी पावरट्रेन आर्किटेक्चर, हाई-वोल्टेज बैटरी सुरक्षा और एआई-संचालित स्वायत्त तकनीक का निर्माण किया है।"
      ]
    },
    "pankaj-goyal": {
      name: "पंकज गोयल",
      role: "सह-संस्थापक और सीओओ (COO)",
      categoryLabel: "कार्यकारी नेतृत्व",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "सुलभ निष्पादन और विकास सुनिश्चित करने वाले रणनीतिकार, दैनिक संचालन और साझेदारियों की देखरेख करते हैं।",
      fullBio: [
        "पंकज गोयल AutoNxt Automation के सह-संस्थापक और मुख्य परिचालन अधिकारी हैं। वे कॉर्पोरेट संचालन, विनिर्माण विस्तार और व्यावसायिक तैनाती का नेतृत्व करते हैं।",
        "व्यापक औद्योगिक अनुभव के साथ, पंकज ने गुणवत्ता प्रबंधन और टियर-1 वेंडर आपूर्ति श्रृंखलाएं स्थापित की हैं जो ऑटोमोटिव-ग्रेड विश्वसनीयता सुनिश्चित करती हैं।"
      ]
    },
    "gaurav-borkar": {
      name: "गौरव बोरकर",
      role: "चीफ फाइनेंशियल ऑफिसर (CFO)",
      categoryLabel: "वित्त एवं रणनीति",
      qualification: "एमबीए (फाइनेंस) | सीएफए लेवल I",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "वित्तीय प्रबंधन, व्यापार रणनीति, फंड जुटाने, कॉर्पोरेट गवर्नेंस और परिचालन उत्कृष्टता में व्यापक अनुभव वाले कुशल वित्त पेशेवर।",
      fullBio: [
        "गौरव बोरकर वित्तीय प्रबंधन, व्यापार रणनीति, फंड जुटाने, कॉर्पोरेट गवर्नेंस, अनुपालन और परिचालन उत्कृष्टता में व्यापक अनुभव के साथ एक कुशल वित्त पेशेवर और रणनीतिक व्यापार लीडर हैं।",
        "वे फाइनेंस में एमबीए हैं और उन्होंने सीएफए लेवल I सफलतापूर्वक पूरा किया है, जो वित्तीय विश्लेषण, निवेश प्रबंधन और कॉर्पोरेट फाइनेंस में उनकी मजबूत नींव को दर्शाता है।",
        "वित्त और वाणिज्यिक कार्यों में गहन अनुभव के साथ, गौरव ने स्केलेबल वित्तीय प्रणालियों के निर्माण, आंतरिक नियंत्रण को मजबूत करने और रणनीतिक व्यापार निर्णयों को चलाने में नेतृत्व टीमों के साथ मिलकर काम किया है।",
        "AutoNxt Automation में मुख्य वित्तीय अधिकारी (CFO) के रूप में, गौरव कंपनी की वित्तीय रणनीति को आकार देने, मजबूत गवर्नेंस फ्रेमवर्क बनाने और सतत विकास के लिए स्केलेबल सिस्टम तैयार करने के लिए नेतृत्व टीम के साथ साझेदारी करते हैं।"
      ]
    },
    "hari-kishan": {
      name: "हरि किशन",
      role: "प्लांट हेड",
      categoryLabel: "प्लांट और विनिर्माण",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "संयंत्र संचालन की देखरेख करते हैं, प्रत्येक निर्मित ट्रैक्टर में गुणवत्ता और दक्षता सुनिश्चित करते हैं।"
    },
    "sudipto-deb": {
      name: "सुदीप्तो देब",
      role: "लीड पावर ट्रेन इंजीनियर",
      categoryLabel: "पावरट्रेन और बैटरी",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "पावर इलेक्ट्रॉनिक्स विशेषज्ञ, हमारे ट्रैक्टरों को शक्ति देने वाले इलेक्ट्रिकल सिस्टम को डिजाइन और अनुकूलित करते हैं।"
    },
    "vamsi-atluri": {
      name: "वामसी अट्लुरी",
      role: "लीड मैकेनिकल डिजाइन इंजीनियर",
      categoryLabel: "चेसिस और मैकेनिकल इंजीनियरिंग",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "विविध कृषि आवश्यकताओं के लिए मजबूत और कुशल ट्रैक्टर संरचनाएं तैयार करने वाले मैकेनिकल डिजाइन इनोवेटर।"
    },
    "dr-dharmateja-adapa": {
      name: "डॉ. धर्मतेजा अदापा",
      role: "लीड रोबोटिक्स इंजीनियर",
      categoryLabel: "रोबोटिक्स और सॉफ्टवेयर",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "सहज और विश्वसनीय ट्रैक्टर प्रदर्शन के लिए स्मार्ट तकनीकों को एकीकृत करने पर केंद्रित स्वचालन विशेषज्ञ।"
    },
    "tejesh-madireddy": {
      name: "तेजेश मादिरेड्डी",
      role: "लीड एम्बेडेड इंजीनियर",
      categoryLabel: "रोबोटिक्स और सॉफ्टवेयर",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "विश्वसनीय और कुशल हार्डवेयर-सॉफ्टवेयर एकीकरण सुनिश्चित करते हुए एम्बेडेड सिस्टम विकास का नेतृत्व करते हैं।"
    },
    "aswanth-mulupuri": {
      name: "अश्वंथ मुलुपुरी",
      role: "रोबोटिक्स और ऑटोमेशन इंजीनियर",
      categoryLabel: "रोबोटिक्स और सॉफ्टवेयर",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "स्वायत्त ट्रैक्टर संचालन के लिए उन्नत नियंत्रण प्रणाली विकसित करने वाले स्वचालन विशेषज्ञ।"
    },
    "ajinkya-delvi": {
      name: "अजिंक्य डेलवी",
      role: "पावर ट्रेन इंजीनियर",
      categoryLabel: "पावरट्रेन और बैटरी",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "पावर ट्रेन सिस्टम पर काम करते हुए प्रदर्शन और ऊर्जा दक्षता का अनुकूलन करते हैं।"
    },
    "khushpreet-singh": {
      name: "खुशप्रीत सिंह",
      role: "परीक्षण और सत्यापन इंजीनियर",
      categoryLabel: "प्लांट और विनिर्माण",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "कड़े परीक्षण और सत्यापन के लिए जिम्मेदार, उत्पादों की विश्वसनीयता और सुरक्षा की गारंटी देते हैं।"
    },
    "swapnesh-jahagirdar": {
      name: "स्वप्नेश जहागीरदार",
      role: "बिजनेस डेवलपमेंट मैनेजर",
      categoryLabel: "सेल्स टीम",
      location: "ठाणे / मुंबई, भारत",
      shortBio: "कंपनी के विस्तार में तेजी लाने के लिए नए अवसरों की पहचान और संबंधों को बढ़ावा देने पर केंद्रित।"
    },
    "iv-rao": {
      name: "आईवी-राव",
      role: "वरिष्ठ सलाहकार",
      categoryLabel: "रणनीतिक सलाहकार बोर्ड",
      location: "नई दिल्ली / ठाणे, भारत",
      shortBio: "मारुति सुजुकी के पूर्व कार्यकारी सलाहकार और इंजीनियरिंग प्रमुख। ऑटोमोटिव आर्किटेक्चर और सिस्टम इंजीनियरिंग में AutoNxt का मार्गदर्शन।"
    },
    "ashish-mehta": {
      name: "आशीष मेहता",
      role: "वित्तीय सलाहकार",
      categoryLabel: "रणनीतिक सलाहकार बोर्ड",
      location: "मुंबई / ठाणे, भारत",
      shortBio: "पूंजी आवंटन, वेंचर स्केल और टिकाऊ वाणिज्यिक विस्तार पर सलाह देने वाले अनुभवी वित्तीय रणनीतिकार।"
    },
    "swadeep-pillarisetti": {
      name: "स्वादीप पिल्लारीसेट्टी",
      role: "रणनीति सलाहकार",
      categoryLabel: "रणनीतिक सलाहकार बोर्ड",
      location: "बेंगलुरु / ठाणे, भारत",
      shortBio: "उत्पाद-बाजार अनुकूलता, उद्यम बिक्री पाइपलाइनों और उच्च-प्रभाव वाली साझेदारियों को गति देने में विशेषज्ञ।"
    }
  },
  mr: {
    "kaustubh-dhonde": {
      name: "कौस्तुभ धोंडे",
      role: "मुख्य कार्यकारी अधिकारी (CEO)",
      categoryLabel: "कार्यकारी नेतृत्व",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "अभिनव इलेक्ट्रिक वाहन सोल्यूशन्ससह शेतीमध्ये क्रांती घडवून आणण्याच्या AutoNxt च्या मिशनचे नेतृत्व करणारे दूरदर्शी लीडर.",
      fullBio: [
        "कौस्तुभ धोंडे हे AutoNxt Automation चे संस्थापक आणि मुख्य कार्यकारी अधिकारी आहेत, जे भारताच्या पहिल्या स्वदेशी हाय-टॉर्क इलेक्ट्रिक आणि स्वायत्त ट्रॅक्टर प्लॅटफॉर्मचे नेतृत्व करत आहेत.",
        "रोबोटिक्स, एम्बेडेड इंटेलिजन्स आणि शाश्वत कृषी गतिशीलतेची आवड असलेले कौस्तुभ यांनी शेतकऱ्यांचा डिझेल खर्च वाचवण्यासाठी आणि शेतीची उत्पादकता वाढवण्यासाठी AutoNxt ची स्थापना केली.",
        "त्यांच्या नेतृत्वाखाली AutoNxt ने ग्राउंडब्रेकिंग ईव्ही पॉवरट्रेन आणि एआय-सक्षम स्वायत्त तंत्रज्ञानाची यशस्वी निर्मिती केली आहे."
      ]
    },
    "pankaj-goyal": {
      name: "पंकज गोयल",
      role: "सह-संस्थापक आणि सीओओ (COO)",
      categoryLabel: "कार्यकारी नेतृत्व",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "अखंड अंमलबजावणी आणि विकास सुनिश्चित करणारे धोरणकर्ते, दैनंदिन कामकाज आणि भागीदारींवर देखरेख करतात."
    },
    "gaurav-borkar": {
      name: "गौरव बोरकर",
      role: "चीफ फायनान्शियल ऑफिसर (CFO)",
      categoryLabel: "वित्त आणि धोरण",
      qualification: "एमबीए (फायनान्स) | सीएफए लेव्हल I",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "आर्थिक व्यवस्थापन, व्यवसाय धोरण, भांडवल उभारणी, कॉर्पोरेट गव्हर्नन्स आणि ऑपरेशनल उत्कृष्टतेचा प्रदीर्घ अनुभव असलेले ज्येष्ठ वित्त तज्ज्ञ.",
      fullBio: [
        "गौरव बोरकर हे आर्थिक व्यवस्थापन, व्यवसाय धोरण, भांडवल उभारणी, कॉर्पोरेट गव्हर्नन्स, अनुपालन आणि ऑपरेशनल उत्कृष्टतेमध्ये प्रदीर्घ अनुभव असलेले ज्येष्ठ वित्त तज्ज्ञ आणि रणनीतिक व्यवसाय नेते आहेत.",
        "त्यांनी फायनान्समध्ये एमबीए केले असून सीएफए लेव्हल I यशस्वीरित्या पूर्ण केले आहे, जे त्यांचे आर्थिक विश्लेषण आणि कॉर्पोरेट फायनान्समधील सखोल ज्ञान दर्शवते.",
        "वित्त आणि व्यावसायिक कार्यांमधील समृद्ध अनुभवासह, गौरव यांनी स्केलेबल फायनान्शियल सिस्टिम्स तयार करण्यात, अंतर्गत नियंत्रण बळकट करण्यात आणि धोरणात्मक निर्णय घेण्यात नेतृत्व संघासोबत काम केले आहे.",
        "AutoNxt Automation मध्ये मुख्य आर्थिक अधिकारी (CFO) म्हणून, गौरव कंपनीच्या आर्थिक रणनीतीला आकार देण्यासाठी, मजबूत गव्हर्नन्स फ्रेमवर्क उभारण्यासाठी आणि शाश्वत वाढीसाठी नेतृत्व संघासोबत कार्यरत आहेत."
      ]
    },
    "hari-kishan": {
      name: "हरी किशन",
      role: "प्लॅन्ट हेड",
      categoryLabel: "प्लॅन्ट आणि मॅन्युफॅक्चरिंग",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "प्लॅन्ट ऑपरेशन्सची देखरेख करतात, प्रत्येक तयार होणाऱ्या ट्रॅक्टरमध्ये गुणवत्ता आणि कार्यक्षमता सुनिश्चित करतात."
    },
    "sudipto-deb": {
      name: "सुदीप्तो देब",
      role: "लीड पॉवर ट्रेन इंजिनिअर",
      categoryLabel: "पॉवरट्रेन आणि बॅटरी",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "पॉवर इलेक्ट्रॉनिक्स तज्ज्ञ, आमच्या ट्रॅक्टर्सना ऊर्जा देणाऱ्या इलेक्ट्रिकल सिस्टिम्स डिझाइन आणि ऑप्टिमाइझ करतात."
    },
    "vamsi-atluri": {
      name: "वामसी अट्लुरी",
      role: "लीड मेकॅनिकल डिझाइन इंजिनिअर",
      categoryLabel: "चेसिस आणि मेकॅनिकल इंजिनिअरिंग",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "विविध शेती गरजांसाठी मजबूत आणि कार्यक्षम ट्रॅक्टर संरचना तयार करणारे मेकॅनिकल डिझाइन इनोव्हेटर."
    },
    "dr-dharmateja-adapa": {
      name: "डॉ. धर्मतेजा अदापा",
      role: "लीड रोबोटिक्स इंजिनिअर",
      categoryLabel: "रोबोटिक्स आणि सॉफ्टवेअर",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "ट्रॅक्टरच्या उत्कृष्ट कामगिरीसाठी स्मार्ट तंत्रज्ञान समाविष्ट करण्यावर भर देणारे ऑटोमेशन तज्ज्ञ."
    },
    "tejesh-madireddy": {
      name: "तेजेश मादिरेड्डी",
      role: "लीड एम्बेडेड इंजिनिअर",
      categoryLabel: "रोबोटिक्स आणि सॉफ्टवेअर",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "विश्वासार्ह आणि कार्यक्षम हार्डवेअर-सॉफ्टवेअर एकत्रीकरण सुनिश्चित करून एम्बेडेड सिस्टिम्स विकासाचे नेतृत्व करतात."
    },
    "aswanth-mulupuri": {
      name: "अश्वंथ मुलुपुरी",
      role: "रोबोटिक्स आणि ऑटोमेशन इंजिनिअर",
      categoryLabel: "रोबोटिक्स आणि सॉफ्टवेअर",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "स्वायत्त ट्रॅक्टर चालनासाठी प्रगत नियंत्रण प्रणाली विकसित करणारे ऑटोमेशन स्पेशालिस्ट."
    },
    "ajinkya-delvi": {
      name: "अजिंक्य डेलवी",
      role: "पॉवर ट्रेन इंजिनिअर",
      categoryLabel: "पॉवरट्रेन आणि बॅटरी",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "पॉवर ट्रेन सिस्टिम्सवर काम करत कार्यक्षमता आणि ऊर्जा बचतीचे अनुकूलन करतात."
    },
    "khushpreet-singh": {
      name: "खुशप्रीत सिंग",
      role: "टेस्टिंग आणि व्हॅलिडेशन इंजिनिअर",
      categoryLabel: "प्लॅन्ट आणि मॅन्युफॅक्चरिंग",
      location: "ठाणे, महाराष्ट्र, भारत",
      shortBio: "कठोर चाचणी आणि प्रमाणीकरणासाठी जबाबदार, उत्पादनांची विश्वासार्हता आणि सुरक्षितता हमी देतात."
    },
    "swapnesh-jahagirdar": {
      name: "स्वप्नेश जहागीरदार",
      role: "बिझनेस डेव्हलपमेंट मॅनेजर",
      categoryLabel: "सेल्स टीम",
      location: "ठाणे / मुंबई, भारत",
      shortBio: "कंपनीचा विस्तार गतिमान करण्यासाठी नवीन व्यावसायिक संधी शोधणे आणि संबंध वृद्धिंगत करणे यावर लक्ष केंद्रित."
    },
    "iv-rao": {
      name: "आयव्ही-राव",
      role: "ज्येष्ठ सल्लागार",
      categoryLabel: "स्ट्रॅटेजिक सल्लागार मंडळ",
      location: "नवी दिल्ली / ठाणे, भारत",
      shortBio: "मारुती सुझुकीचे माजी कार्यकारी सल्लागार आणि अभियांत्रिकी प्रमुख. ऑटोमोटिव्ह आर्किटेक्चर आणि सिस्टिम्स अभियांत्रिकीमध्ये AutoNxt ला मार्गदर्शन."
    },
    "ashish-mehta": {
      name: "आशिष मेहता",
      role: "आर्थिक सल्लागार",
      categoryLabel: "स्ट्रॅटेजिक सल्लागार मंडळ",
      location: "मुंबई / ठाणे, भारत",
      shortBio: "भांडवल वाटप, व्हेंचर स्केल आणि शाश्वत व्यावसायिक विस्तारावर मार्गदर्शन करणारे अनुभवी वित्तीय रणनीतिकार."
    },
    "swadeep-pillarisetti": {
      name: "स्वादीप पिल्लारीसेट्टी",
      role: "स्ट्रॅटेजी कन्सल्टंट",
      categoryLabel: "स्ट्रॅटेजिक सल्लागार मंडळ",
      location: "बेंगळुरू / ठाणे, भारत",
      shortBio: "प्रॉडक्ट-मार्केट फिट, एंटरप्राइझ विक्री आणि उच्च-प्रभावी भागीदारींना गती देणारे जागतिक रणनीती तज्ज्ञ."
    }
  },
  te: {
    "kaustubh-dhonde": {
      name: "కౌస్తుభ్ ధోండే",
      role: "చీఫ్ ఎగ్జిక్యూటివ్ ఆఫీసర్ (CEO)",
      categoryLabel: "ఎగ్జిక్యూటివ్ నాయకత్వం",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "వినూత్న ఎలక్ట్రిక్ వాహన పరిష్కారాలతో వ్యవసాయంలో విప్లవాత్మక మార్పులు తీసుకురావాలనే లక్ష్యంతో ముందుకెళ్తున్న దూరదృష్టి గల నాయకుడు.",
      fullBio: [
        "కౌస్తుభ్ ధోండే AutoNxt Automation వ్యవస్థాపకుడు మరియు CEO. భారతదేశపు మొట్టమొదటి హై-టార్క్ ఎలక్ట్రిక్ మరియు స్వయంప్రతిపత్త ట్రాక్టర్ ప్లాట్‌ఫామ్‌ను రూపొందించడంలో కీలక పాత్ర పోషిస్తున్నారు.",
        "రోబోటిక్స్, ఎంబెడెడ్ ఇంటెలిజెన్స్ మరియు సుస్థిర వ్యవసాయంపై అమితమైన ఆసక్తితో, రైతుల డీజిల్ ఖర్చులను తగ్గించడానికి AutoNxt ను స్థాపించారు."
      ]
    },
    "pankaj-goyal": {
      name: "పంకజ్ గోయల్",
      role: "కో-ఫౌండర్ & సీఓఓ (COO)",
      categoryLabel: "ఎగ్జిక్యూటివ్ నాయకత్వం",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "సమర్థవంతమైన నిర్వహణ మరియు వృద్ధిని నిర్ధారిస్తూ రోజువారీ కార్యకలాపాలు మరియు భాగస్వామ్యాలను పర్యవేక్షిస్తారు."
    },
    "gaurav-borkar": {
      name: "గౌరవ్ బోర్కర్",
      role: "చీఫ్ ఫైనాన్షియల్ ఆఫీసర్ (CFO)",
      categoryLabel: "ఫైనాన్స్ & స్ట్రాటజీ",
      qualification: "ఫైనాన్స్‌లో ఎంబీఏ | CFA లెవల్ I",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "ఆర్థిక నిర్వహణ, వ్యాపార వ్యూహం, నిధుల సేకరణ, కార్పొరేట్ పాలన మరియు కార్యాచరణ నైపుణ్యంలో అపారమైన అనుభవం కలిగిన సీనియర్ ఫైనాన్స్ ప్రొఫెషనల్.",
      fullBio: [
        "గౌరవ్ బోర్కర్ ఆర్థిక నిర్వహణ, వ్యాపార వ్యూహం, నిధుల సేకరణ, కార్పొరేట్ పాలన మరియు కార్యాచరణ నైపుణ్యంలో విశేష అనుభవం ఉన్న సీనియర్ ఫైనాన్స్ ప్రొఫెషనల్ మరియు వ్యూహాత్మక వ్యాపార నాయకుడు.",
        "ఆయన ఫైనాన్స్‌లో ఎంబీఏ పూర్తి చేశారు మరియు CFA లెవల్ I విజయవంతంగా ఉత్తీర్ణులయ్యారు.",
        "AutoNxt Automation లో చీఫ్ ఫైనాన్షియల్ ఆఫీసర్ (CFO) గా, గౌరవ్ కంపెనీ యొక్క ఆర్థిక వ్యూహాన్ని రూపొందించడంలో మరియు స్థిరమైన వృద్ధి కోసం నాయకత్వ బృందంతో కలిసి పనిచేస్తున్నారు."
      ]
    },
    "hari-kishan": {
      name: "హరి కిషన్",
      role: "ప్లాంట్ హెడ్",
      categoryLabel: "ప్లాంట్ & తయారీ",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "ప్లాంట్ కార్యకలాపాలను పర్యవేక్షిస్తూ, తయారయ్యే ప్రతి ట్రాక్టర్‌లో నాణ్యత మరియు సామర్థ్యాన్ని నిర్ధారిస్తారు."
    },
    "sudipto-deb": {
      name: "సుదీప్తో దేబ్",
      role: "లీడ్ పవర్ ట్రైన్ ఇంజనీర్",
      categoryLabel: "పవర్‌ట్రైన్ & బ్యాటరీ",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "పవర్ ఎలక్ట్రానిక్స్ నిపుణుడు, మా ట్రాక్టర్లకు శక్తినిచ్చే ఎలక్ట్రికల్ సిస్టమ్స్‌ను రూపొందించడంలో మరియు మెరుగుపరచడంలో బాధ్యత వహిస్తారు."
    },
    "vamsi-atluri": {
      name: "వామ్సీ అట్లూరి",
      role: "లీడ్ మెకానికల్ డిజైన్ ఇంజనీర్",
      categoryLabel: "చాసిస్ & మెకానికల్ ఇంజనీరింగ్",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "వివిధ వ్యవసాయ అవసరాల కోసం బలమైన మరియు సమర్థవంతమైన ట్రాక్టర్ నిర్మాణాలను రూపొందించే మెకానికల్ డిజైన్ ఇన్నోవేటర్."
    },
    "dr-dharmateja-adapa": {
      name: "డా. ధర్మతేజ అడపా",
      role: "లీడ్ రోబోటిక్స్ ఇంజనీర్",
      categoryLabel: "రోబోటిక్స్ & సాఫ్ట్‌వేర్",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "ట్రాక్టర్ యొక్క అత్యుత్తమ పనితీరు కోసం స్మార్ట్ టెక్నాలజీలను ఏకీకృతం చేయడంలో ప్రత్యేకత కలిగిన ఆటోమేషన్ నిపుణుడు."
    },
    "tejesh-madireddy": {
      name: "తేజేష్ మాదిరెడ్డి",
      role: "లీడ్ ఎంబెడెడ్ ఇంజనీర్",
      categoryLabel: "రోబోటిక్స్ & సాఫ్ట్‌వేర్",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "విశ్వసనీయ హార్డ్‌వేర్-సాఫ్ట్‌వేర్ సమన్వయాన్ని నిర్ధారిస్తూ ఎంబెడెడ్ సిస్టమ్స్ అభివృద్ధిని నడిపిస్తారు."
    },
    "aswanth-mulupuri": {
      name: "అశ్వంత్ ములుపూరి",
      role: "రోబోటిక్స్ & ఆటోమేషన్ ఇంజనీర్",
      categoryLabel: "రోబోటిక్స్ & సాఫ్ట్‌వేర్",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "స్వయంప్రతిపత్త ట్రాక్టర్ల నిర్వహణ కోసం అధునాతన నియంత్రణ వ్యవస్థలను అభివృద్ధి చేసే ఆటోమేషన్ స్పెషలిస్ట్."
    },
    "ajinkya-delvi": {
      name: "అజింక్య దెల్వి",
      role: "పవర్ ట్రైన్ ఇంజనీర్",
      categoryLabel: "పవర్‌ట్రైన్ & బ్యాటరీ",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "పవర్ ట్రైన్ సిస్టమ్స్‌పై పని చేస్తూ పనితీరు మరియు సామర్థ్యాన్ని మెరుగుపరుస్తారు."
    },
    "khushpreet-singh": {
      name: "ఖుష్‌ప్రీత్ సింగ్",
      role: "టెస్టింగ్ & వాలిడేషన్ ఇంజనీర్",
      categoryLabel: "ప్లాంట్ & తయారీ",
      location: "థానే, మహారాష్ట్ర, భారతదేశం",
      shortBio: "ఉత్పత్తుల విశ్వసనీయత మరియు భద్రతను నిర్ధారించడానికి కఠినమైన పరీక్షలు మరియు ధృవీకరణలను నిర్వహిస్తారు."
    },
    "swapnesh-jahagirdar": {
      name: "స్వప్నేష్ జహాగీర్దార్",
      role: "బిజినెస్ డెవలప్‌మెంట్ మేనేజర్",
      categoryLabel: "సేల్స్ టీమ్",
      location: "థానే / ముంబై, భారతదేశం",
      shortBio: "కంపెనీ విస్తరణను వేగవంతం చేయడానికి కొత్త వ్యాపార అవకాశాలను గుర్తించడం మరియు సంబంధాలను పెంపొందించడంపై దృష్టి సారిస్తారు."
    },
    "iv-rao": {
      name: "ఐవీ-రావు",
      role: "సీనియర్ సలహాదారు",
      categoryLabel: "వ్యూహాత్మక సలహా మండలి",
      location: "న్యూఢిల్లీ / థానే, భారతదేశం",
      shortBio: "మారుతి సుజుకి మాజీ ఎగ్జిక్యూటివ్ అడ్వైజర్ & ఇంజనీరింగ్ హెడ్. ఆటోమోటివ్ ఆర్కిటెక్చర్ మరియు సిస్టమ్స్ ఇంజనీరింగ్‌లో AutoNxt కు మార్గదర్శకత్వం."
    },
    "ashish-mehta": {
      name: "ఆశిష్ మెహతా",
      role: "ఫైనాన్షియల్ అడ్వైజర్",
      categoryLabel: "వ్యూహాత్మక సలహా మండలి",
      location: "ముంబై / థానే, భారతదేశం",
      shortBio: "మూలధన కేటాయింపు, వెంచర్ స్కేల్ మరియు స్థిరమైన వాణిజ్య విస్తరణపై సలహాలు అందించే సీనియర్ ఆర్థిక వ్యూహకర్త."
    },
    "swadeep-pillarisetti": {
      name: "స్వాదీప్ పిల్లారిశెట్టి",
      role: "వ్యూహ సలహాదారు",
      categoryLabel: "వ్యూహాత్మక సలహా మండలి",
      location: "బెంగళూరు / థానే, భారతదేశం",
      shortBio: "ఉత్పత్తి-మార్కెట్ అనుకూలత, వ్యాపార విస్తరణ మరియు ప్రభావవంతమైన భాగస్వామ్యాలను వేగవంతం చేయడంలో అంతర్జాతీయ నిపుణుడు."
    }
  }
};

/**
 * Returns a team member profile localized for the given language.
 */
export function getLocalizedTeamMember(slug: string, lang: string = "en"): TeamMemberProfile | undefined {
  const base = TEAM_MEMBERS.find((m) => m.slug === slug);
  if (!base) return undefined;
  if (lang === "en" || !TEAM_TRANSLATIONS[lang]?.[slug]) {
    return base;
  }
  const localized = TEAM_TRANSLATIONS[lang][slug];
  return {
    ...base,
    name: localized.name ?? base.name,
    role: localized.role ?? base.role,
    categoryLabel: localized.categoryLabel ?? base.categoryLabel,
    qualification: localized.qualification ?? base.qualification,
    location: localized.location ?? base.location,
    shortBio: localized.shortBio ?? base.shortBio,
    fullBio: localized.fullBio ?? base.fullBio,
    email: base.email
  };
}

export function getMemberEmail(member: { email?: string; slug: string; name: string }): string {
  if (member.email) return member.email;
  const cleanName = member.name.replace(/^Dr\.\s+/i, "").trim();
  const firstName = cleanName.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, "");
  return `${firstName}@autonxt.in`;
}

/**
 * Returns all team members localized for the given language.
 */
export function getLocalizedTeamMembers(lang: string = "en"): TeamMemberProfile[] {
  return TEAM_MEMBERS.map((m) => getLocalizedTeamMember(m.slug, lang) as TeamMemberProfile);
}

export function getTeamMemberBySlug(slug: string): TeamMemberProfile | undefined {
  return TEAM_MEMBERS.find((m) => m.slug === slug);
}
