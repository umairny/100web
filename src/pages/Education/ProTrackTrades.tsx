import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Clock3,
  Cog,
  Compass,
  FileCheck2,
  FileText,
  Flame,
  Globe,
  GraduationCap,
  Hammer,
  HardHat,
  Headphones,
  HeartHandshake,
  HelpCircle,
  Laptop,
  Layers,
  LineChart,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Percent,
  Phone,
  PieChart,
  Play,
  RotateCcw,
  Search,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Truck,
  UserCheck,
  Users,
  Video,
  Wrench,
  X,
  Zap,
} from "lucide-react";

// Photo Assets
import heroWelderImg from "../../assets/optimized/education/protrack/hero-welder.jpg";
import bannerWorkshopImg from "../../assets/optimized/education/protrack/banner-workshop.jpg";
import instructorLuisImg from "../../assets/optimized/education/protrack/instructor-luis.jpg";
import instructorJessicaImg from "../../assets/optimized/education/protrack/instructor-jessica.jpg";
import instructorDavidImg from "../../assets/optimized/education/protrack/instructor-david.jpg";
import instructorSarahImg from "../../assets/optimized/education/protrack/instructor-sarah.jpg";
import studentCarlosImg from "../../assets/optimized/education/protrack/student-carlos.jpg";
import studentJasmineImg from "../../assets/optimized/education/protrack/student-jasmine.jpg";
import studentBrandonImg from "../../assets/optimized/education/protrack/student-brandon.jpg";

// 6 Distinct Trade Program Images
import progElectricalImg from "../../assets/optimized/education/protrack/prog-electrical.jpg";
import progHvacImg from "../../assets/optimized/education/protrack/prog-hvac.webp";
import progWeldingImg from "../../assets/optimized/education/protrack/prog-welding.webp";
import progPlumbingImg from "../../assets/optimized/education/protrack/prog-plumbing.webp";
import progConstructionImg from "../../assets/optimized/education/protrack/prog-construction.webp";
import progIndustrialImg from "../../assets/optimized/education/protrack/prog-industrial.webp";

// ProTrack Hexagon Logo Icon
function ProTrackLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <path
        d="M18 2L32 10.08V25.92L18 34L4 25.92V10.08L18 2Z"
        fill="var(--pt-gold, #ff334b)"
        stroke="var(--pt-gold-light, #ff6b7d)"
        strokeWidth="1.5"
      />
      <path
        d="M18 8L27 13.2V22.8L18 28L9 22.8V13.2L18 8Z"
        fill="var(--pt-logo-core, #090a0d)"
      />
      <path
        d="M14 18H22M18 14V22"
        stroke="var(--pt-gold, #ff334b)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Programs Dataset
const tradePrograms = [
  {
    id: "electrical",
    title: "ELECTRICAL TECHNICIAN",
    category: "Electrical Systems",
    desc: "Master residential and commercial wiring, electrical schematics, motor controls, and OSHA codes.",
    duration: "6 Months",
    level: "Beginner to Pro",
    nextStart: "Jun 2, 2025",
    img: progElectricalImg,
    certifications: ["OSHA 10-Hour", "NCCER Electrical Level 1 & 2", "Arc Flash Safety NFPA 70E"],
    startingWage: "$28 - $36 / hr",
    annualEst: "$68,000 - $82,000",
  },
  {
    id: "hvac",
    title: "HVAC SYSTEMS SPECIALIST",
    category: "Heating & Cooling",
    desc: "Diagnose, service, and install modern refrigeration cycles, heat pumps, VRF systems, and airflow diagnostics.",
    duration: "8 Months",
    level: "Beginner to Pro",
    nextStart: "Jun 2, 2025",
    img: progHvacImg,
    certifications: ["EPA Universal 608", "NATE Ready-to-Work", "R-410A / A2L Safety"],
    startingWage: "$30 - $38 / hr",
    annualEst: "$72,000 - $88,000",
  },
  {
    id: "welding",
    title: "WELDING & FABRICATION",
    category: "Structural & Pipe",
    desc: "Multi-process MIG, TIG, Stick, and Flux-Core welding with blueprint fabrication, joint design, and metallurgy.",
    duration: "6 Months",
    level: "All Levels",
    nextStart: "Jun 2, 2025",
    img: progWeldingImg,
    certifications: ["AWS D1.1 Structural Steel", "AWS D1.2 Aluminum", "ASME Section IX Pipe"],
    startingWage: "$29 - $42 / hr",
    annualEst: "$70,000 - $96,000",
  },
  {
    id: "plumbing",
    title: "PLUMBING FUNDAMENTALS",
    category: "Piping & Sanitation",
    desc: "Commercial piping, drainage systems, water heaters, backflow prevention, and residential rough-in inspection.",
    duration: "6 Months",
    level: "Beginner",
    nextStart: "Jun 16, 2025",
    img: progPlumbingImg,
    certifications: ["NCCER Plumbing Level 1", "Backflow Prevention Certified", "OSHA 10"],
    startingWage: "$27 - $35 / hr",
    annualEst: "$65,000 - $84,000",
  },
  {
    id: "construction",
    title: "CONSTRUCTION MANAGEMENT",
    category: "Site Operations",
    desc: "Project scheduling, cost estimation, blueprint reading, site safety audits, and subcontractor oversight.",
    duration: "8 Months",
    level: "Intermediate",
    nextStart: "Jun 16, 2025",
    img: progConstructionImg,
    certifications: ["OSHA 30-Hour Construction", "Procore Field Certified", "LEED Associate Prep"],
    startingWage: "$34 - $45 / hr",
    annualEst: "$82,000 - $105,000",
  },
  {
    id: "industrial",
    title: "INDUSTRIAL MAINTENANCE",
    category: "Hydraulics & Automation",
    desc: "Maintain automated lines, conveyor systems, Siemens/Allen-Bradley PLCs, 3-phase motors, and hydraulic pumps.",
    duration: "8 Months",
    level: "All Levels",
    nextStart: "Jun 9, 2025",
    img: progIndustrialImg,
    certifications: ["SMRP Certified Maintenance", "Allen-Bradley PLC Core", "NFPA 70E Arc Flash"],
    startingWage: "$32 - $44 / hr",
    annualEst: "$76,000 - $102,000",
  },
];

// Interactive Wage Estimator Dataset
const wageEstimatorData: Record<
  string,
  {
    title: string;
    description: string;
    apprentice: { hourly: string; annual: string; experience: string };
    journeyman: { hourly: string; annual: string; experience: string };
    master: { hourly: string; annual: string; experience: string };
    jobGrowth: string;
    annualOpenings: string;
    topHiringPartners: string[];
    keyCertifications: string[];
  }
> = {
  electrical: {
    title: "Electrical Technician",
    description: "High demand across commercial construction, renewable energy, and grid modernization projects.",
    apprentice: { hourly: "$24 - $29 / hr", annual: "$50,000 - $60,000", experience: "Year 1 Apprentice" },
    journeyman: { hourly: "$35 - $46 / hr", annual: "$72,000 - $95,000", experience: "Licensed Journeyman (2-4 yrs)" },
    master: { hourly: "$48 - $65+ / hr", annual: "$100,000 - $135,000+", experience: "Master Electrician / Contractor" },
    jobGrowth: "+11% (Much faster than average)",
    annualOpenings: "79,900 openings / year nationwide",
    topHiringPartners: ["Eaton Corp", "Rosendin Electric", "IES Holdings", "Quanta Services"],
    keyCertifications: ["NCCER Level 1-4", "OSHA 10", "NFPA 70E", "State Journeyman License"],
  },
  hvac: {
    title: "HVAC Systems Specialist",
    description: "Year-round demand in heating, ventilation, air conditioning, and commercial building climate automation.",
    apprentice: { hourly: "$23 - $28 / hr", annual: "$48,000 - $58,000", experience: "Apprentice Technician" },
    journeyman: { hourly: "$33 - $44 / hr", annual: "$68,000 - $91,000", experience: "EPA Certified Journeyman" },
    master: { hourly: "$46 - $62+ / hr", annual: "$96,000 - $130,000+", experience: "Lead Commercial Tech / Business Owner" },
    jobGrowth: "+9% (Faster than average)",
    annualOpenings: "37,700 openings / year nationwide",
    topHiringPartners: ["Carrier Commercial", "Trane Technologies", "Johnson Controls", "TDIndustries"],
    keyCertifications: ["EPA Universal 608", "NATE Certified", "R-410A / A2L Safety"],
  },
  welding: {
    title: "Welding & Fabrication",
    description: "Critical trade in infrastructure, manufacturing, aerospace, structural steel, and maritime pipeline sectors.",
    apprentice: { hourly: "$22 - $28 / hr", annual: "$46,000 - $58,000", experience: "Entry Fabrication Welder" },
    journeyman: { hourly: "$34 - $48 / hr", annual: "$70,000 - $100,000", experience: "AWS Certified Structural/Pipe" },
    master: { hourly: "$52 - $75+ / hr", annual: "$108,000 - $155,000+", experience: "Rig / Pipeline / CWI Inspector" },
    jobGrowth: "+8% (Consistent infrastructure need)",
    annualOpenings: "42,600 openings / year nationwide",
    topHiringPartners: ["Bechtel", "Turner Industries", "Caterpillar", "General Dynamics"],
    keyCertifications: ["AWS D1.1 Structural", "AWS D1.2 Aluminum", "ASME Section IX"],
  },
  plumbing: {
    title: "Plumbing Fundamentals",
    description: "Resilient trade essential to commercial structures, municipal water systems, and residential developments.",
    apprentice: { hourly: "$22 - $27 / hr", annual: "$45,000 - $56,000", experience: "Registered Apprentice" },
    journeyman: { hourly: "$32 - $43 / hr", annual: "$66,000 - $89,000", experience: "Licensed Journeyman Plumber" },
    master: { hourly: "$45 - $64+ / hr", annual: "$94,000 - $133,000+", experience: "Master Plumber & Contractor" },
    jobGrowth: "+14% (High replacement demand)",
    annualOpenings: "48,600 openings / year nationwide",
    topHiringPartners: ["EMCOR Group", "Comfort Systems USA", "Roto-Rooter Pro", "Ferguson"],
    keyCertifications: ["NCCER Plumbing 1-2", "Backflow Prevention", "State Plumbing License"],
  },
  construction: {
    title: "Construction Management",
    description: "Direct projects, coordinate skilled subcontractors, enforce safety, and maintain multi-million dollar schedules.",
    apprentice: { hourly: "$27 - $34 / hr", annual: "$56,000 - $70,000", experience: "Assistant Field Superintendent" },
    journeyman: { hourly: "$42 - $56 / hr", annual: "$87,000 - $116,000", experience: "Project Superintendent" },
    master: { hourly: "$62 - $88+ / hr", annual: "$128,000 - $182,000+", experience: "General Superintendent / VP Operations" },
    jobGrowth: "+10% (Infrastructure investment surge)",
    annualOpenings: "38,000 openings / year nationwide",
    topHiringPartners: ["Skanska", "DPR Construction", "Mortenson", "Whiting-Turner"],
    keyCertifications: ["OSHA 30-Hour", "Procore Certified", "LEED Green Associate"],
  },
  industrial: {
    title: "Industrial Maintenance & Automation",
    description: "Servicing automated distribution hubs, robotics cells, PLC logic, and smart manufacturing facilities.",
    apprentice: { hourly: "$25 - $32 / hr", annual: "$52,000 - $66,000", experience: "Maintenance Tech I" },
    journeyman: { hourly: "$36 - $50 / hr", annual: "$75,000 - $104,000", experience: "PLC & Automation Tech" },
    master: { hourly: "$54 - $72+ / hr", annual: "$112,000 - $150,000+", experience: "Plant Reliability Lead / Director" },
    jobGrowth: "+13% (Automation & robotics boom)",
    annualOpenings: "51,200 openings / year nationwide",
    topHiringPartners: ["Amazon Robotics", "Siemens Industry", "Tesla Megafactory", "Georgia-Pacific"],
    keyCertifications: ["SMRP CMRT", "Allen-Bradley CompactLogix", "NFPA 70E Arc Flash"],
  },
};

// Interactive Lab Spaces Dataset
const labSpacesData = [
  {
    id: "electrical",
    title: "High-Voltage & Commercial Electrical Bay",
    specs: "3-Phase 480V • 24 Live Testing Booths • Conduit Bending Zone",
    desc: "Equipped with commercial Cutler-Hammer & Square D load centers, industrial motor controllers, digital insulation resistance testers, and dedicated conduit threading stations.",
    img: progElectricalImg,
    equipment: [
      "Cutler-Hammer 3-Phase Panels",
      "Fluke 87V Multimeters & Clamp Meters",
      "Greenlee Hydraulic Conduit Benders",
      "Motor Starter & Variable Frequency Test Rigs",
    ],
    capacity: "16 Students Max per Instructor",
    safetyGear: "NFPA 70E Arc Flash PPE, Safety Glasses, Steel Toe Boots",
  },
  {
    id: "welding",
    title: "Multi-Process Welding & Fabrication Shop",
    specs: "MIG / TIG / Stick • Fume Extractors • CNC Plasma Cutting",
    desc: "Features 20 isolated welding booths with multi-process Miller Dynasty & Lincoln Electric power sources, state-of-the-art down-draft fume extractors, and oxy-fuel cutting stations.",
    img: progWeldingImg,
    equipment: [
      "Miller Multimatic 255 & Lincoln Power MIG",
      "Lincoln Square Wave TIG 200",
      "Thermal Dynamics Plasma Cutter",
      "Destructive Bend Test Machine for AWS Qualification",
    ],
    capacity: "14 Students Max per Cohort",
    safetyGear: "Auto-Darkening Helmet, Leather Welding Jacket, Heavy Gauntlets",
  },
  {
    id: "hvac",
    title: "HVAC & Commercial Refrigeration Diagnostics Lab",
    specs: "Heat Pumps • Chilled Water • EPA Certified Recovery",
    desc: "Full operational residential and commercial split systems, heat pumps, walk-in refrigeration units, and variable refrigerant flow (VRF) simulators.",
    img: progHvacImg,
    equipment: [
      "Carrier & Trane Variable-Speed Units",
      "Fieldpiece Digital Manifold Gauges",
      "Appion G5Twin Refrigerant Recovery Stations",
      "Testo Thermal Imaging & Leak Detectors",
    ],
    capacity: "16 Students Max per Lab",
    safetyGear: "Safety Eyewear, R-410A Handling Gloves, Voltage Detector",
  },
  {
    id: "industrial",
    title: "Industrial Robotics & PLC Automation Cell",
    specs: "Siemens & Allen-Bradley PLCs • Pneumatics • Conveyor Simulator",
    desc: "Real-world automation training floor featuring industrial conveyor systems, variable frequency drives, pneumatic logic controllers, and sensor diagnostic test racks.",
    img: progIndustrialImg,
    equipment: [
      "Allen-Bradley CompactLogix PLC Racks",
      "Siemens S7-1500 Modular Automation Racks",
      "Festo Pneumatic Learning Stations",
      "ABB Industrial Variable Frequency Drives",
    ],
    capacity: "12 Students Max for High Focus",
    safetyGear: "Lockout/Tagout Kit, Safety Glasses, Anti-Static ESD Gear",
  },
];

// Instructors Dataset
const instructorsData = [
  {
    name: "Luis Rodriguez",
    role: "Lead Welding Instructor",
    exp: "18+ YEARS EXP.",
    specialty: "SMAW, GTAW, GMAW, Pipe Welding & ASME Code",
    img: instructorLuisImg,
    badges: ["AWS Certified CWI", "NCCER Master Instructor"],
  },
  {
    name: "Jessica Parker",
    role: "Electrical Lead Instructor",
    exp: "14+ YEARS EXP.",
    specialty: "Commercial 3-Phase Systems, Industrial Controls, PLC",
    img: instructorJessicaImg,
    badges: ["IBEW Master Electrician", "OSHA 500 Authorized Trainer"],
  },
  {
    name: "David Thompson",
    role: "HVAC Senior Instructor",
    exp: "16+ YEARS EXP.",
    specialty: "Commercial Chilled Water, Heat Pumps, VRF Systems",
    img: instructorDavidImg,
    badges: ["EPA Universal 608 Proctor", "NATE Master Certified"],
  },
  {
    name: "Sarah Johnson",
    role: "Construction Mgmt Instructor",
    exp: "12+ YEARS EXP.",
    specialty: "Commercial Estimating, BIM Models, Subcontractor Safety",
    img: instructorSarahImg,
    badges: ["PMP Certified", "OSHA 30 Authorized Trainer"],
  },
];

// Filterable Weekly Schedule Dataset
const scheduleDataByShift = {
  evening: [
    {
      time: "5:00 PM - 5:30 PM",
      mon: "Check-In & Safety Brief",
      tue: "Check-In & Safety Brief",
      wed: "Check-In & Safety Brief",
      thu: "Check-In & Safety Brief",
      fri: "Tool Inventory & Prep",
    },
    {
      time: "5:30 PM - 7:30 PM",
      mon: "Electrical Conduit Lab",
      tue: "HVAC Diagnostic Lab",
      wed: "MIG / TIG Arc Welding",
      thu: "Plumbing Rough-In Rig",
      fri: "PLC Ladder Logic Lab",
    },
    {
      time: "7:30 PM - 7:45 PM",
      mon: "Safety Rest Break",
      tue: "Safety Rest Break",
      wed: "Safety Rest Break",
      thu: "Safety Rest Break",
      fri: "Safety Rest Break",
    },
    {
      time: "7:45 PM - 9:00 PM",
      mon: "Blueprint & Wiring Schematics",
      tue: "Controls & Thermostats",
      wed: "Structural Joint Fit-Up",
      thu: "Piping Pressures & Code",
      fri: "Hydraulic Systems Testing",
    },
    {
      time: "9:00 PM - 9:45 PM",
      mon: "Lockout/Tagout & Clean",
      tue: "Lockout/Tagout & Clean",
      wed: "Lockout/Tagout & Clean",
      thu: "Lockout/Tagout & Clean",
      fri: "Shop Wrap-Up & Inspection",
    },
  ],
  day: [
    {
      time: "8:00 AM - 8:30 AM",
      mon: "Toolbox Safety Brief",
      tue: "Toolbox Safety Brief",
      wed: "Toolbox Safety Brief",
      thu: "Toolbox Safety Brief",
      fri: "OSHA Site Inspection",
    },
    {
      time: "8:30 AM - 10:30 AM",
      mon: "Power Distribution Bay",
      tue: "EPA Refrigerant Recovery",
      wed: "Pipe Welding & Beveling",
      thu: "Water Heater Installation",
      fri: "Conveyor Automation Bay",
    },
    {
      time: "10:30 AM - 10:45 AM",
      mon: "Rest Break",
      tue: "Rest Break",
      wed: "Rest Break",
      thu: "Rest Break",
      fri: "Rest Break",
    },
    {
      time: "10:45 AM - 12:30 PM",
      mon: "3-Phase Motor Control",
      tue: "Airflow Balancing & Duct",
      wed: "Structural Steel Testing",
      thu: "Drainage & Vent Stacks",
      fri: "Variable Frequency Drives",
    },
    {
      time: "12:30 PM - 1:30 PM",
      mon: "Code Review & Shop Clean",
      tue: "Code Review & Shop Clean",
      wed: "Code Review & Shop Clean",
      thu: "Code Review & Shop Clean",
      fri: "Capstone Project Workshop",
    },
  ],
  weekend: [
    {
      time: "8:00 AM - 9:00 AM",
      mon: "Saturday Shop Orientation",
      tue: "Sunday Site Prep & Safety",
      wed: "Independent Study",
      thu: "Open Bench Access",
      fri: "Equipment Setup",
    },
    {
      time: "9:00 AM - 12:30 PM",
      mon: "Intensive Welding Bay (Sat)",
      tue: "HVAC Simulator Lab (Sun)",
      wed: "Instructor Office Hours",
      thu: "Blueprint Practicum",
      fri: "Prep Lab",
    },
    {
      time: "12:30 PM - 1:15 PM",
      mon: "Lunch & Guest Foreman Talk",
      tue: "Lunch & Employer Meetup",
      wed: "Break",
      thu: "Break",
      fri: "Break",
    },
    {
      time: "1:15 PM - 3:45 PM",
      mon: "Electrical Service Entrance Labs",
      tue: "Industrial PLC Cell Practicum",
      wed: "Skills Verification",
      thu: "Skills Verification",
      fri: "Skills Verification",
    },
    {
      time: "3:45 PM - 4:30 PM",
      mon: "Tool Maintenance & Debrief",
      tue: "Tool Maintenance & Debrief",
      wed: "Shop Lockout",
      thu: "Shop Lockout",
      fri: "Shop Lockout",
    },
  ],
};

// FAQs Dataset
const tradeFaqs = [
  {
    q: "Do I need prior trade or mechanical experience?",
    a: "No prior experience is necessary. Over 65% of our students arrive with zero previous trade background. Our foundation courses start from basic hand tool ergonomics, shop safety rules, and foundational math before progressing step-by-step into live energized labs and industry certification exams.",
  },
  {
    q: "Are your trade programs accredited and industry-recognized?",
    a: "Yes. ProTrack Trades is officially accredited by the state board of higher education and works directly in partnership with NCCER (National Center for Construction Education and Research), AWS (American Welding Society), EPA (Environmental Protection Agency), and OSHA.",
  },
  {
    q: "What certifications will I graduate with?",
    a: "Depending on your specific program, you will graduate with nationally accredited credentials including OSHA 10 or OSHA 30-Hour Construction cards, EPA Universal 608 Certification, AWS D1.1 Structural Steel Welder certification, NCCER Level 1 & 2 cards, and CPR/First Aid.",
  },
  {
    q: "What if I miss an evening lab session due to work or family?",
    a: "We offer dedicated open-shop makeup hours every Saturday from 8:00 AM to 4:00 PM with master instructors on deck. You can log all mandatory clock hours and complete bench assignments without falling behind your cohort.",
  },
  {
    q: "Do you offer financial aid, scholarships, and payment plans?",
    a: "Yes! We provide zero-interest monthly installment plans, need-based tuition grants, direct employer sponsorship partnerships, and our programs are approved for VA Education Benefits and the GI Bill® for military veterans and active duty transitions.",
  },
  {
    q: "What career and job placement support do you provide?",
    a: "Our Career Services department partners with 150+ regional commercial contractors, industrial plants, and utility providers. We organize bi-monthly hiring fairs, conduct 1-on-1 resume & OSHA credential verification, and maintain a 92% job placement rate within 6 months of graduation.",
  },
];

export function ProTrackTrades() {
  // Navigation & Scroll
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#programs");

  // Interactive Widgets State
  const [wageTrade, setWageTrade] = useState<string>("electrical");
  const [wageTier, setWageTier] = useState<"apprentice" | "journeyman" | "master">("journeyman");
  const [activeLabIndex, setActiveLabIndex] = useState<number>(0);
  const [scheduleShift, setScheduleShift] = useState<"day" | "evening" | "weekend">("evening");

  // Modals
  const [selectedProgram, setSelectedProgram] = useState<any | null>(null);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Application Form State
  const [appForm, setAppForm] = useState({
    name: "",
    email: "",
    phone: "",
    trade: "Electrical Technician",
    shift: "Evening Schedule (5:00 PM – 9:45 PM)",
    experience: "None / Complete Beginner",
  });

  // Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Scrollspy & sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = [
        "top",
        "programs",
        "wage-calc",
        "labs",
        "curriculum",
        "schedule",
        "instructors",
        "outcomes",
        "tuition",
        "faq",
      ];
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const secId = sections[i];
        const el = document.getElementById(secId);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveNav(`#${secId}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Modal key & scroll locks
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (isApplyOpen) setIsApplyOpen(false);
        if (isTourOpen) setIsTourOpen(false);
        if (selectedProgram) setSelectedProgram(null);
      }
    };

    if (mobileMenuOpen || isApplyOpen || isTourOpen || selectedProgram) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, isApplyOpen, isTourOpen, selectedProgram]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveNav(href);
    setMobileMenuOpen(false);

    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const headerOffset = 76;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setIsApplyOpen(false);
      setIsTourOpen(false);
    }, 2800);
  };

  const currentWageData = wageEstimatorData[wageTrade] || wageEstimatorData.electrical;
  const currentWageTierData = currentWageData[wageTier];
  const activeLab = labSpacesData[activeLabIndex] || labSpacesData[0];
  const currentScheduleRows = scheduleDataByShift[scheduleShift] || scheduleDataByShift.evening;

  return (
    <main className="pt-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Sticky Header Navbar */}
      <header className={`pt-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="pt-wrap pt-nav-inner">
          {/* Logo */}
          <a
            href="#top"
            className="pt-brand"
            onClick={(e) => handleNavClick(e, "#top")}
            aria-label="ProTrack Trades Home"
          >
            <ProTrackLogo size={34} />
            <div className="pt-brand-text">
              <span className="pt-brand-title">PROTRACK</span>
              <span className="pt-brand-sub">TRADES</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="pt-nav-links">
            <a
              href="#programs"
              className={`pt-nav-link ${activeNav === "#programs" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#programs")}
            >
              Programs
            </a>
            <a
              href="#wage-calc"
              className={`pt-nav-link ${activeNav === "#wage-calc" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#wage-calc")}
            >
              Wage Calculator
            </a>
            <a
              href="#labs"
              className={`pt-nav-link ${activeNav === "#labs" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#labs")}
            >
              Lab Spaces
            </a>
            <a
              href="#curriculum"
              className={`pt-nav-link ${activeNav === "#curriculum" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#curriculum")}
            >
              Training Paths
            </a>
            <a
              href="#schedule"
              className={`pt-nav-link ${activeNav === "#schedule" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#schedule")}
            >
              Schedule
            </a>
            <a
              href="#instructors"
              className={`pt-nav-link ${activeNav === "#instructors" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#instructors")}
            >
              Instructors
            </a>
            <a
              href="#outcomes"
              className={`pt-nav-link ${activeNav === "#outcomes" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#outcomes")}
            >
              Outcomes
            </a>
            <a
              href="#tuition"
              className={`pt-nav-link ${activeNav === "#tuition" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#tuition")}
            >
              Tuition
            </a>
            <a
              href="#faq"
              className={`pt-nav-link ${activeNav === "#faq" ? "active" : ""}`}
              onClick={(e) => handleNavClick(e, "#faq")}
            >
              FAQ
            </a>
          </nav>

          {/* Header Action Button */}
          <div className="pt-nav-actions">
            <button
              onClick={() => {
                setSelectedProgram(null);
                setIsApplyOpen(true);
              }}
              className="pt-btn-gold pt-nav-cta"
            >
              <span>APPLY NOW</span>
              <ArrowRight size={15} />
            </button>

            <button
              className={`pt-mobile-toggle ${mobileMenuOpen ? "open" : ""}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`pt-mobile-overlay ${mobileMenuOpen ? "visible" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`pt-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="pt-drawer-top">
          <div className="pt-brand">
            <ProTrackLogo size={28} />
            <span className="pt-brand-title">PROTRACK TRADES</span>
          </div>
          <button
            className="pt-drawer-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="pt-drawer-body">
          <div className="pt-drawer-links">
            {[
              { name: "Trade Programs", href: "#programs" },
              { name: "Career & Wage Calculator", href: "#wage-calc" },
              { name: "Hands-On Lab Spaces", href: "#labs" },
              { name: "Learning Journey", href: "#curriculum" },
              { name: "Training Schedule", href: "#schedule" },
              { name: "Master Instructors", href: "#instructors" },
              { name: "Career Outcomes", href: "#outcomes" },
              { name: "Tuition & Financial Aid", href: "#tuition" },
              { name: "FAQ", href: "#faq" },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="pt-drawer-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                <span>{link.name}</span>
                <ChevronRight size={16} />
              </a>
            ))}
          </div>

          <div className="pt-drawer-footer">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsApplyOpen(true);
              }}
              className="pt-btn-gold full-w"
            >
              <span>APPLY FOR NEXT COHORT</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-hero-section">
        <div className="pt-hero-bg-grid" />

        <div className="pt-wrap pt-hero-container">
          {/* Left Hero Copy */}
          <div className="pt-hero-copy">
            <div className="pt-hero-badge">
              <Sparkles size={14} className="text-gold" />
              <span>ACCREDITED COMMERCIAL TRADE ACADEMY</span>
            </div>

            <h1 className="pt-hero-title">
              BUILD A <br />
              <span className="text-gold">SKILLED TRADE</span> <br />
              CAREER WITH <br />
              CONFIDENCE.
            </h1>

            <p className="pt-hero-desc">
              Hands-on training with industry-grade heavy equipment. Earn NCCER, AWS, EPA, and OSHA credentials in 6–8 months. Zero generic lectures. 100% practical shop time.
            </p>

            <div className="pt-hero-buttons">
              <a
                href="#programs"
                onClick={(e) => handleNavClick(e, "#programs")}
                className="pt-btn-gold pt-btn-hero"
              >
                <span>EXPLORE PROGRAMS</span>
                <ArrowRight size={16} />
              </a>
              <button
                onClick={() => setIsTourOpen(true)}
                className="pt-btn-dark pt-btn-hero"
              >
                <span>BOOK A CAMPUS & LAB TOUR</span>
              </button>
            </div>

            <div className="pt-hero-feature-chips">
              <div className="pt-chip">
                <Wrench size={15} className="text-gold" />
                <span>Hands-On Labs</span>
              </div>
              <div className="pt-chip">
                <Award size={15} className="text-gold" />
                <span>Industry-Certified</span>
              </div>
              <div className="pt-chip">
                <Users size={15} className="text-gold" />
                <span>Small Cohorts (16 Max)</span>
              </div>
              <div className="pt-chip">
                <Briefcase size={15} className="text-gold" />
                <span>92% Job Placement</span>
              </div>
            </div>
          </div>

          {/* Right Hero Interactive Widgets + Real Apprentice Welder */}
          <div className="pt-hero-visual-col">
            <div className="pt-hero-photo-wrap">
              <img
                src={heroWelderImg}
                alt="Apprentice in welding safety helmet and gear in industrial workshop"
                className="pt-hero-welder-img"
              />
              <div className="pt-hero-overlay-gradient" />
              <div className="pt-hero-live-badge">
                <span className="pt-live-dot" />
                <span>LIVE LAB ENROLLMENT ACTIVE</span>
              </div>
            </div>

            {/* Dashboard Widgets Floating Layer */}
            <div className="pt-hero-widgets-grid">
              {/* Card 1: Your Progress */}
              <div className="pt-card pt-card-progress">
                <small className="pt-card-label">TRAINING MILESTONE TRACKER</small>
                <div className="pt-dial-row">
                  <div className="pt-progress-dial">
                    <strong>78%</strong>
                    <small>Cohort Hours</small>
                  </div>
                  <div className="pt-checklist-mini">
                    <div>
                      <Check size={12} className="text-gold" /> Safety Foundations
                    </div>
                    <div>
                      <Check size={12} className="text-gold" /> Live Energized Bay
                    </div>
                    <div>
                      <Check size={12} className="text-gold" /> Code Inspection
                    </div>
                    <div>
                      <Check size={12} className="text-gold" /> AWS Cert Prep
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Instructor Feedback */}
              <div className="pt-card pt-card-feedback">
                <small className="pt-card-label">MASTER INSTRUCTOR EVALUATION</small>
                <div className="pt-feed-author">
                  <img src={instructorLuisImg} alt="Luis Rodriguez" />
                  <p>“Clean root pass on the 3G vertical plate. Excellent travel speed and arc control.”</p>
                </div>
                <div className="pt-stars-row">
                  <span className="text-gold">★★★★★</span>
                  <small>— Luis Rodriguez, AWS CWI</small>
                </div>
              </div>

              {/* Card 3: Upcoming Lab */}
              <div className="pt-card pt-card-upcoming">
                <small className="pt-card-label">UPCOMING LAB SESSION</small>
                <div className="pt-lab-info">
                  <Calendar size={18} className="text-gold" />
                  <div>
                    <strong>Commercial Conduit & 3-Phase</strong>
                    <span>Shop Bay B • High Voltage Rig</span>
                    <small>Today • 5:30 PM - 7:30 PM</small>
                  </div>
                </div>
                <button
                  onClick={() => setIsTourOpen(true)}
                  className="pt-btn-mini"
                >
                  VIEW LAB ROSTER
                </button>
              </div>

              {/* Card 4: Certifications */}
              <div className="pt-card pt-card-certs">
                <div className="pt-certs-head">
                  <small className="pt-card-label">CREDENTIALS STACK</small>
                  <span className="pt-cert-count">4 / 5 Earned</span>
                </div>
                <div className="pt-certs-list">
                  <div>
                    <Check size={12} className="text-green" /> OSHA 10-Hour Card
                  </div>
                  <div>
                    <Check size={12} className="text-green" /> NCCER Electrical Level 1
                  </div>
                  <div>
                    <Check size={12} className="text-green" /> Arc Flash NFPA 70E
                  </div>
                  <div>
                    <span className="pt-dot-gray" /> State Journeyman Exam Prep
                  </div>
                </div>
              </div>

              {/* Card 5: Next Cohort */}
              <div className="pt-card pt-card-cohort">
                <div className="pt-cohort-head">
                  <CalendarDays size={18} className="text-gold" />
                  <div>
                    <small>UPCOMING COHORT START</small>
                    <strong>June 2, 2025</strong>
                    <span>Day & Evening Schedules Available</span>
                  </div>
                </div>
                <span className="pt-seats-badge">3 BENCHES REMAINING</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metric Stats Bar (6 Metrics) */}
      <section className="pt-stats-bar">
        <div className="pt-wrap pt-stats-grid">
          <div className="pt-stat-item">
            <strong>6,500+</strong>
            <span>GRADUATES TRAINED</span>
          </div>

          <div className="pt-stat-item">
            <strong>92%</strong>
            <span>JOB PLACEMENT RATE</span>
          </div>

          <div className="pt-stat-item">
            <strong>88%</strong>
            <span>COMPLETION RATE</span>
          </div>

          <div className="pt-stat-item">
            <strong>150+</strong>
            <span>INDUSTRY EMPLOYER PARTNERS</span>
          </div>

          <div className="pt-stat-item">
            <strong>12,000+</strong>
            <span>CERTIFICATIONS EARNED</span>
          </div>

          <div className="pt-stat-item">
            <strong>$18,400</strong>
            <span>AVG. SALARY INCREASE IN 2 YRS</span>
          </div>
        </div>
      </section>

      {/* Why Choose ProTrack Trades? (6 Cards Grid) */}
      <section className="pt-section pt-why-section">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">INDUSTRY-GRADE EXCELLENCE</span>
            <h2 className="pt-section-title">
              WHY CHOOSE PROTRACK <span className="text-gold">TRADES?</span>
            </h2>
            <p className="pt-sec-subtitle">
              Traditional college takes 4 years and burdens you with debt. ProTrack delivers job-ready certifications and hands-on mastery in months.
            </p>
          </div>

          <div className="pt-why-grid">
            <div className="pt-why-card">
              <div className="pt-why-icon-box">
                <Wrench size={26} />
              </div>
              <h3>HANDS-ON LABS</h3>
              <p>Over 80% of your curriculum is spent in live commercial shop bays with authentic tools and real power.</p>
            </div>

            <div className="pt-why-card">
              <div className="pt-why-icon-box">
                <Cog size={26} />
              </div>
              <h3>COMMERCIAL EQUIPMENT</h3>
              <p>Train on the exact Eaton switchgear, Miller welders, Carrier heat pumps, and Siemens PLCs used on job sites.</p>
            </div>

            <div className="pt-why-card">
              <div className="pt-why-icon-box">
                <Award size={26} />
              </div>
              <h3>CERTIFIED MASTER INSTRUCTORS</h3>
              <p>Learn directly from licensed master tradespeople with 12–20 years of real-world field supervision experience.</p>
            </div>

            <div className="pt-why-card">
              <div className="pt-why-icon-box">
                <ShieldCheck size={26} />
              </div>
              <h3>SAFETY-FIRST CULTURE</h3>
              <p>Graduate with OSHA 10/30, NFPA 70E arc flash, and heavy machinery safety certifications built right into tuition.</p>
            </div>

            <div className="pt-why-card">
              <div className="pt-why-icon-box">
                <Clock size={26} />
              </div>
              <h3>FLEXIBLE SHIFT SCHEDULES</h3>
              <p>Evening (5–9:45 PM), Morning (8 AM–1:30 PM), and Weekend Fast-Track formats designed around your work schedule.</p>
            </div>

            <div className="pt-why-card">
              <div className="pt-why-icon-box">
                <Briefcase size={26} />
              </div>
              <h3>LIFETIME CAREER SERVICES</h3>
              <p>Direct apprentice interviews, employer resume referrals, tool grants, and ongoing career advancement mentorship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Our Programs (6 Trade Cards with 6 Distinct Real Photos) */}
      <section className="pt-section pt-programs-section" id="programs">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">CERTIFIED CAREER PATHWAYS</span>
            <h2 className="pt-section-title">
              EXPLORE OUR <span className="text-gold">PROGRAMS</span>
            </h2>
            <p className="pt-sec-subtitle">
              Each track is vetted by regional commercial contractors to guarantee in-demand job readiness upon graduation.
            </p>
          </div>

          <div className="pt-programs-grid">
            {tradePrograms.map((prog) => (
              <div key={prog.id} className="pt-prog-card">
                <div className="pt-prog-img-wrap">
                  <img
                    src={prog.img}
                    alt={`${prog.title} hands-on skilled trades training`}
                    loading="lazy"
                  />
                  <span className="pt-prog-category-badge">{prog.category}</span>
                </div>

                <div className="pt-prog-body">
                  <h3 className="pt-prog-name">{prog.title}</h3>
                  <p className="pt-prog-desc-snippet">{prog.desc}</p>

                  <div className="pt-prog-meta-row">
                    <div>
                      <Clock size={14} className="text-gold" />
                      <span>
                        Duration: <strong>{prog.duration}</strong>
                      </span>
                    </div>
                    <div>
                      <Target size={14} className="text-gold" />
                      <span>
                        Level: <strong>{prog.level}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="pt-prog-wage-badge">
                    <TrendingUp size={13} className="text-gold" />
                    <span>
                      Est. Wage: <strong>{prog.startingWage}</strong> ({prog.annualEst})
                    </span>
                  </div>

                  <div className="pt-prog-start-note">
                    <Calendar size={13} className="text-muted" />
                    <span>
                      Next Cohort: <strong>{prog.nextStart}</strong>
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedProgram(prog)}
                    className="pt-btn-learn-more"
                  >
                    <span>VIEW PROGRAM DETAILS</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW WIDGET 1: Interactive Trade Career & Wage Estimator */}
      <section className="pt-section pt-wage-section" id="wage-calc">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">REAL-TIME CAREER ROI</span>
            <h2 className="pt-section-title">
              TRADE CAREER & <span className="text-gold">WAGE ESTIMATOR</span>
            </h2>
            <p className="pt-sec-subtitle">
              Explore projected earnings, job growth, and top regional employers across each trade specialty.
            </p>
          </div>

          <div className="pt-wage-card-box">
            {/* Top Trade Selector Tabs */}
            <div className="pt-wage-trade-tabs">
              {[
                { id: "electrical", label: "Electrical" },
                { id: "hvac", label: "HVAC Systems" },
                { id: "welding", label: "Welding & Fab" },
                { id: "plumbing", label: "Plumbing" },
                { id: "construction", label: "Construction Mgmt" },
                { id: "industrial", label: "Industrial Maint" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  className={`pt-wage-tab ${wageTrade === tab.id ? "active" : ""}`}
                  onClick={() => setWageTrade(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Experience Level Switcher */}
            <div className="pt-wage-tier-bar">
              <span className="pt-wage-tier-label">EXPERIENCE STAGE:</span>
              <div className="pt-wage-tier-buttons">
                <button
                  className={`pt-tier-btn ${wageTier === "apprentice" ? "active" : ""}`}
                  onClick={() => setWageTier("apprentice")}
                >
                  Apprentice (Graduation)
                </button>
                <button
                  className={`pt-tier-btn ${wageTier === "journeyman" ? "active" : ""}`}
                  onClick={() => setWageTier("journeyman")}
                >
                  Journeyman (2–4 Years)
                </button>
                <button
                  className={`pt-tier-btn ${wageTier === "master" ? "active" : ""}`}
                  onClick={() => setWageTier("master")}
                >
                  Master / Site Lead (5+ Years)
                </button>
              </div>
            </div>

            {/* Dynamic Results Grid */}
            <div className="pt-wage-display-grid">
              {/* Left Column: Numbers & Range */}
              <div className="pt-wage-numbers-card">
                <span className="pt-wage-stage-tag">{currentWageTierData.experience}</span>
                <h3 className="pt-wage-title">{currentWageData.title}</h3>
                <p className="pt-wage-intro">{currentWageData.description}</p>

                <div className="pt-wage-hero-stat">
                  <span className="pt-stat-caption">ESTIMATED HOURLY RATE</span>
                  <div className="pt-stat-hourly text-gold">{currentWageTierData.hourly}</div>
                  <div className="pt-stat-annual">
                    Median Annual: <strong>{currentWageTierData.annual}</strong>
                  </div>
                </div>

                <div className="pt-wage-metrics-row">
                  <div className="pt-wage-mini-metric">
                    <TrendingUp size={16} className="text-gold" />
                    <div>
                      <small>Projected Job Growth</small>
                      <strong>{currentWageData.jobGrowth}</strong>
                    </div>
                  </div>
                  <div className="pt-wage-mini-metric">
                    <Briefcase size={16} className="text-gold" />
                    <div>
                      <small>Annual US Openings</small>
                      <strong>{currentWageData.annualOpenings}</strong>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setAppForm({ ...appForm, trade: currentWageData.title });
                    setIsApplyOpen(true);
                  }}
                  className="pt-btn-gold pt-wage-cta-btn"
                >
                  <span>APPLY FOR {currentWageData.title.toUpperCase()}</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Right Column: Key Certifications & Hiring Partners */}
              <div className="pt-wage-details-card">
                <div className="pt-wage-details-block">
                  <h4>
                    <Award size={18} className="text-gold" />
                    <span>Credentials Included in This Track</span>
                  </h4>
                  <ul className="pt-wage-cert-pills">
                    {currentWageData.keyCertifications.map((cert) => (
                      <li key={cert}>
                        <CheckCircle2 size={14} className="text-gold" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-wage-details-block">
                  <h4>
                    <Building size={18} className="text-gold" />
                    <span>Top Regional Hiring Partners</span>
                  </h4>
                  <div className="pt-wage-partners-list">
                    {currentWageData.topHiringPartners.map((partner) => (
                      <span key={partner} className="pt-hiring-badge">
                        {partner}
                      </span>
                    ))}
                  </div>
                  <small className="pt-wage-disclaimer">
                    * Wage projections based on US Bureau of Labor Statistics & local employer placement records.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW WIDGET 2: Interactive Hands-On Lab Spaces Explorer */}
      <section className="pt-section pt-labs-section" id="labs">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">FACILITY SHOWCASE</span>
            <h2 className="pt-section-title">
              OUR HANDS-ON <span className="text-gold">LAB SPACES</span>
            </h2>
            <p className="pt-sec-subtitle">
              Tour our live commercial workshops. Over 30,000 square feet of dedicated industrial training bays.
            </p>
          </div>

          <div className="pt-lab-explorer-card">
            {/* Lab Switcher Tabs */}
            <div className="pt-lab-tabs-nav">
              {labSpacesData.map((lab, index) => (
                <button
                  key={lab.id}
                  className={`pt-lab-nav-item ${activeLabIndex === index ? "active" : ""}`}
                  onClick={() => setActiveLabIndex(index)}
                >
                  <span className="pt-lab-nav-num">0{index + 1}</span>
                  <span className="pt-lab-nav-title">{lab.title.split("&")[0]}</span>
                </button>
              ))}
            </div>

            {/* Active Lab Showcase Display */}
            <div className="pt-lab-display-container">
              <div className="pt-lab-photo-col">
                <div className="pt-lab-photo-frame">
                  <img
                    src={activeLab.img}
                    alt={activeLab.title}
                    className="pt-lab-main-img"
                  />
                  <div className="pt-lab-photo-badge">
                    <HardHat size={15} className="text-gold" />
                    <span>{activeLab.safetyGear.split(",")[0]} REQUIRED</span>
                  </div>
                </div>
              </div>

              <div className="pt-lab-info-col">
                <div className="pt-lab-specs-tag">{activeLab.specs}</div>
                <h3 className="pt-lab-title">{activeLab.title}</h3>
                <p className="pt-lab-desc">{activeLab.desc}</p>

                <div className="pt-lab-equip-block">
                  <h4>HEAVY EQUIPMENT & TESTING TOOLS:</h4>
                  <div className="pt-lab-equip-tags">
                    {activeLab.equipment.map((eq) => (
                      <span key={eq} className="pt-equip-tag">
                        <Check size={13} className="text-gold" /> {eq}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-lab-meta-box">
                  <div>
                    <Users size={16} className="text-gold" />
                    <div>
                      <small>COHORT DENSITY</small>
                      <strong>{activeLab.capacity}</strong>
                    </div>
                  </div>
                  <div>
                    <ShieldCheck size={16} className="text-gold" />
                    <div>
                      <small>REQUIRED PPE</small>
                      <strong>{activeLab.safetyGear}</strong>
                    </div>
                  </div>
                </div>

                <div className="pt-lab-action-row">
                  <button
                    onClick={() => setIsTourOpen(true)}
                    className="pt-btn-gold"
                  >
                    <span>SCHEDULE A PRIVATE LAB WALKTHROUGH</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Learning Journey (6-Step Pipeline on Dark Background) */}
      <section className="pt-section pt-journey-section" id="curriculum">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">STRUCTURED PATHWAY</span>
            <h2 className="pt-section-title">
              YOUR <span className="text-gold">LEARNING</span> JOURNEY
            </h2>
            <p className="pt-sec-subtitle">
              From zero shop experience to certified technician with job placement assistance.
            </p>
          </div>

          <div className="pt-journey-steps-row">
            <div className="pt-j-step">
              <div className="pt-j-num-circle">1</div>
              <h4>FOUNDATIONS</h4>
              <p>Tool ergonomics, math essentials, and OSHA 10 shop safety.</p>
            </div>

            <div className="pt-j-line" />

            <div className="pt-j-step">
              <div className="pt-j-num-circle">2</div>
              <h4>LAB PRACTICE</h4>
              <p>Daily live benchwork on genuine commercial equipment.</p>
            </div>

            <div className="pt-j-line" />

            <div className="pt-j-step">
              <div className="pt-j-num-circle">3</div>
              <h4>FIELD SKILLS</h4>
              <p>Fault diagnostics, conduit bends, piping, and joint fit-ups.</p>
            </div>

            <div className="pt-j-line" />

            <div className="pt-j-step">
              <div className="pt-j-num-circle">4</div>
              <h4>CERTIFICATION PREP</h4>
              <p>Test on-site for AWS, EPA Universal, and NCCER credentials.</p>
            </div>

            <div className="pt-j-line" />

            <div className="pt-j-step">
              <div className="pt-j-num-circle">5</div>
              <h4>CAPSTONE PROJECT</h4>
              <p>Complete a full-scale commercial installation audited by master inspectors.</p>
            </div>

            <div className="pt-j-line" />

            <div className="pt-j-step">
              <div className="pt-j-num-circle">6</div>
              <h4>CAREER LAUNCH</h4>
              <p>Direct hiring interviews with 150+ regional contractor partners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Training Schedule Table (Shift Filterable) */}
      <section className="pt-section pt-schedule-section" id="schedule">
        <div className="pt-wrap">
          <div className="pt-schedule-head-row">
            <div>
              <span className="pt-sec-tag">FLEXIBLE COHORTS</span>
              <h2 className="pt-section-title">WEEKLY TRAINING SCHEDULE</h2>
            </div>

            <div className="pt-schedule-tab-pills">
              <button
                className={`pt-tab-pill ${scheduleShift === "evening" ? "active" : ""}`}
                onClick={() => setScheduleShift("evening")}
              >
                EVENING SCHEDULE (5–9:45 PM)
              </button>
              <button
                className={`pt-tab-pill ${scheduleShift === "day" ? "active" : ""}`}
                onClick={() => setScheduleShift("day")}
              >
                DAY SCHEDULE (8 AM–1:30 PM)
              </button>
              <button
                className={`pt-tab-pill ${scheduleShift === "weekend" ? "active" : ""}`}
                onClick={() => setScheduleShift("weekend")}
              >
                WEEKEND INTENSIVE
              </button>
            </div>
          </div>

          <div className="pt-table-container">
            <table className="pt-sched-table">
              <thead>
                <tr>
                  <th>TIME</th>
                  <th>MONDAY</th>
                  <th>TUESDAY</th>
                  <th>WEDNESDAY</th>
                  <th>THURSDAY</th>
                  <th>FRIDAY / SAT</th>
                </tr>
              </thead>
              <tbody>
                {currentScheduleRows.map((row) => (
                  <tr key={row.time}>
                    <td className="pt-td-time">
                      <strong>{row.time}</strong>
                    </td>
                    <td>{row.mon}</td>
                    <td>{row.tue}</td>
                    <td>{row.wed}</td>
                    <td>{row.thu}</td>
                    <td>{row.fri}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-schedule-foot">
            <small>
              * Open-shop makeup hours available every Saturday (8 AM – 4 PM) for students needing extra practice time.
            </small>
            <a
              href="#schedule"
              className="pt-view-cal-link"
              onClick={(e) => {
                e.preventDefault();
                setIsTourOpen(true);
              }}
            >
              <span>DOWNLOAD COHORT ACADEMIC CALENDAR</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Meet Our Instructors & Our Instructor Advantage */}
      <section className="pt-section pt-instructors-section" id="instructors">
        <div className="pt-wrap">
          <div className="pt-section-header">
            <span className="pt-sec-tag">MASTER TRADESPEOPLE</span>
            <h2 className="pt-section-title">MEET OUR INSTRUCTORS</h2>
            <p className="pt-sec-subtitle">
              Taught by field-tested professionals with decades of hands-on jobsite mastery.
            </p>
          </div>

          <div className="pt-instructors-grid-container">
            {/* 4 Instructor Cards */}
            <div className="pt-instructors-4col">
              {instructorsData.map((inst) => (
                <div key={inst.name} className="pt-inst-card">
                  <div className="pt-inst-img-wrap">
                    <img src={inst.img} alt={inst.name} loading="lazy" />
                  </div>
                  <div className="pt-inst-body">
                    <h3>{inst.name}</h3>
                    <span className="pt-inst-role">{inst.role}</span>
                    <strong className="pt-inst-exp text-gold">{inst.exp}</strong>
                    <p className="pt-inst-spec">
                      <small>Specialties:</small>
                      <br />
                      {inst.specialty}
                    </p>

                    <div className="pt-inst-badges">
                      {inst.badges.map((b) => (
                        <span key={b} className="pt-inst-badge">
                          <Check size={11} className="text-gold" /> {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Advantage Card */}
            <div className="pt-advantage-card">
              <h3 className="text-gold">OUR INSTRUCTOR ADVANTAGE</h3>
              <p className="pt-adv-sub">
                Our faculty aren't full-time academics. They are active industry leaders who bring real-time jobsite standards directly into our shop bays.
              </p>

              <ul className="pt-adv-list">
                <li>
                  <CheckCircle2 size={18} className="text-gold" />
                  <span>OSHA 500 Authorized Construction Trainers</span>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-gold" />
                  <span>NCCER & AWS Certified Master Evaluators</span>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-gold" />
                  <span>Actively Employed Commercial Contractors</span>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-gold" />
                  <span>Average 15+ Years Field Supervisory Experience</span>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-gold" />
                  <span>1-on-1 Apprenticeship Career Mentorship</span>
                </li>
              </ul>

              <button
                onClick={() => setIsTourOpen(true)}
                className="pt-btn-gold full-w pt-adv-btn"
              >
                <span>MEET INSTRUCTORS IN PERSON</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Real Outcomes. Real Careers. (4 Data Visualizations) */}
      <section className="pt-section pt-outcomes-section" id="outcomes">
        <div className="pt-wrap">
          <div className="pt-section-header">
            <span className="pt-sec-tag">PROVEN IMPACT</span>
            <h2 className="pt-section-title">
              REAL OUTCOMES. <span className="text-gold">REAL CAREERS.</span>
            </h2>
            <p className="pt-sec-subtitle">
              Verified graduate placement figures independently tracked by our career development office.
            </p>
          </div>

          <div className="pt-outcomes-grid">
            {/* Box 1: Job Placement Rate */}
            <div className="pt-outcome-card">
              <small className="pt-out-label">JOB PLACEMENT RATE</small>
              <div className="pt-out-val-row">
                <strong className="text-gold">92%</strong>
                <span className="text-muted">of graduates placed into career jobs within 6 months</span>
              </div>
              <div className="pt-bar-visual-stack">
                <div className="pt-v-bar" style={{ height: "45%" }} title="30 Days: 45%" />
                <div className="pt-v-bar" style={{ height: "60%" }} title="60 Days: 60%" />
                <div className="pt-v-bar" style={{ height: "70%" }} title="90 Days: 70%" />
                <div className="pt-v-bar" style={{ height: "82%" }} title="120 Days: 82%" />
                <div className="pt-v-bar active" style={{ height: "92%" }} title="180 Days: 92%" />
              </div>
            </div>

            {/* Box 2: Average Wage Growth */}
            <div className="pt-outcome-card">
              <small className="pt-out-label">AVERAGE SALARY INCREASE</small>
              <div className="pt-out-val-row">
                <strong className="text-gold">$18,400</strong>
                <span className="text-muted">average wage jump within 24 months of program completion</span>
              </div>
              <div className="pt-line-growth-visual">
                <TrendingUp size={42} className="text-gold" />
                <span className="pt-growth-tag">+42% Verified Income Growth</span>
              </div>
            </div>

            {/* Box 3: Certification Pass Rate */}
            <div className="pt-outcome-card">
              <small className="pt-out-label">FIRST-TIME PASS RATE</small>
              <div className="pt-out-val-row">
                <strong className="text-gold">96%</strong>
                <span className="text-muted">first-time pass rate on AWS D1.1, EPA 608 & NCCER exams</span>
              </div>
              <div className="pt-donut-gauge-wrap">
                <div className="pt-donut-gauge">
                  <strong>96%</strong>
                </div>
              </div>
            </div>

            {/* Box 4: Top Employers Hiring Our Grads */}
            <div className="pt-outcome-card pt-employers-card">
              <small className="pt-out-label">FEATURED EMPLOYER HIRING PARTNERS</small>
              <div className="pt-partner-logos-grid">
                <span className="pt-logo-badge">ABB</span>
                <span className="pt-logo-badge">EMERSON</span>
                <span className="pt-logo-badge">CATERPILLAR</span>
                <span className="pt-logo-badge">TRANE</span>
                <span className="pt-logo-badge">TURNER</span>
                <span className="pt-logo-badge">JOHNSON CONTROLS</span>
                <span className="pt-logo-badge">EATON</span>
                <span className="pt-logo-badge">ROSENDIN</span>
              </div>
              <div className="pt-more-partners-note">AND 150+ COMMERCIAL CONTRACTORS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Enrollment Journey (6 Steps) */}
      <section className="pt-section pt-enroll-flow-section">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">ADMISSIONS ROADMAP</span>
            <h2 className="pt-section-title">YOUR ENROLLMENT JOURNEY</h2>
            <p className="pt-sec-subtitle">A straightforward, supportive 6-step path to starting your trade career.</p>
          </div>

          <div className="pt-enroll-steps-flow">
            <div className="pt-e-step">
              <div className="pt-e-icon">
                <Search size={22} />
              </div>
              <h4>1. EXPLORE PROGRAM</h4>
              <p>Find the right trade that matches your salary and hands-on career goals.</p>
            </div>

            <div className="pt-e-arrow">➔</div>

            <div className="pt-e-step">
              <div className="pt-e-icon">
                <Phone size={22} />
              </div>
              <h4>2. SPEAK WITH ADVISOR</h4>
              <p>Get personalized guidance on schedule options, grants, and financing.</p>
            </div>

            <div className="pt-e-arrow">➔</div>

            <div className="pt-e-step">
              <div className="pt-e-icon">
                <Building size={22} />
              </div>
              <h4>3. TOUR CAMPUS & LABS</h4>
              <p>Walk through live bays, inspect heavy equipment, and meet instructors.</p>
            </div>

            <div className="pt-e-arrow">➔</div>

            <div className="pt-e-step">
              <div className="pt-e-icon">
                <FileText size={22} />
              </div>
              <h4>4. SUBMIT APPLICATION</h4>
              <p>Quick 2-minute form with no essay requirements or application fees.</p>
            </div>

            <div className="pt-e-arrow">➔</div>

            <div className="pt-e-step">
              <div className="pt-e-icon">
                <Wrench size={22} />
              </div>
              <h4>5. START SHOP TRAINING</h4>
              <p>Receive your professional tool package, PPE, and begin cohort labs.</p>
            </div>

            <div className="pt-e-arrow">➔</div>

            <div className="pt-e-step">
              <div className="pt-e-icon">
                <Trophy size={22} />
              </div>
              <h4>6. LAUNCH YOUR CAREER</h4>
              <p>Interview directly with regional employers through our hiring network.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hear From Our Students (3 Review Cards with Real Graduate Headshots) */}
      <section className="pt-section pt-testimonials-section">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">GRADUATE VOICES</span>
            <h2 className="pt-section-title">HEAR FROM OUR STUDENTS</h2>
            <p className="pt-sec-subtitle">Real people who transformed their financial future with trade skills.</p>
          </div>

          <div className="pt-testimonials-grid">
            <div className="pt-test-card">
              <div className="pt-test-badge">PLACED AT TURNER INDUSTRIES</div>
              <p className="pt-test-quote">
                “ProTrack Trades gave me the skills and confidence to pass my AWS 3G/4G structural bend tests on the first try. Within 3 weeks of finishing, I was working on commercial high-rises making $38 an hour.”
              </p>
              <div className="pt-test-author-row">
                <img
                  src={studentCarlosImg}
                  alt="Carlos M., Welding Graduate"
                  className="pt-student-avatar"
                />
                <div>
                  <strong>Carlos M.</strong>
                  <small>Welding & Fabrication Graduate</small>
                </div>
              </div>
            </div>

            <div className="pt-test-card">
              <div className="pt-test-badge">PLACED AT ROSENDIN ELECTRIC</div>
              <p className="pt-test-quote">
                “The commercial electrical bays with 3-phase switchgear gave me real confidence. When I walked onto my first jobsite, I already knew the conduit benders, Fluke meters, and safety codes inside out.”
              </p>
              <div className="pt-test-author-row">
                <img
                  src={studentJasmineImg}
                  alt="Jasmine L., Electrical Graduate"
                  className="pt-student-avatar"
                />
                <div>
                  <strong>Jasmine L.</strong>
                  <small>Electrical Technician Graduate</small>
                </div>
              </div>
            </div>

            <div className="pt-test-card">
              <div className="pt-test-badge">PLACED AT TRANE COMMERCIAL</div>
              <p className="pt-test-quote">
                “I had zero trade experience when I signed up. The evening schedule allowed me to keep my day job while earning my EPA Universal 608. Now I'm a commercial HVAC field technician with full benefits.”
              </p>
              <div className="pt-test-author-row">
                <img
                  src={studentBrandonImg}
                  alt="Brandon T., HVAC Systems Graduate"
                  className="pt-student-avatar"
                />
                <div>
                  <strong>Brandon T.</strong>
                  <small>HVAC Systems Graduate</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Affordable Training. Valuable Investment. (Pricing + Payment Options) */}
      <section className="pt-section pt-pricing-section" id="tuition">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">TRANSPARENT TUITION</span>
            <h2 className="pt-section-title">
              AFFORDABLE TRAINING. <span className="text-gold">VALUABLE INVESTMENT.</span>
            </h2>
            <p className="pt-sec-subtitle">
              All tuition includes complete trade tool set, PPE safety gear, textbooks, lab consumables, and official certification exam vouchers.
            </p>
          </div>

          <div className="pt-pricing-container">
            {/* 3 Pricing Cards */}
            <div className="pt-pricing-tiers">
              {/* Starter Track */}
              <div className="pt-price-card">
                <h3 className="pt-tier-title">STARTER TRACK</h3>
                <span className="pt-tier-sub">Essential core skills to enter the trade</span>
                <div className="pt-tier-amount">
                  <strong>$3,995</strong>
                  <small>4–6 Months Duration</small>
                </div>

                <ul className="pt-tier-list">
                  <li>
                    <Check size={14} className="text-gold" /> Core Trade Theory & Safety
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Basic Hands-On Shop Labs
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> OSHA 10-Hour Exam Voucher
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Career Placement Workshop
                  </li>
                </ul>

                <button
                  onClick={() => {
                    setAppForm({ ...appForm, experience: "Starter Track ($3,995)" });
                    setIsApplyOpen(true);
                  }}
                  className="pt-btn-dark full-w"
                >
                  CHOOSE STARTER PLAN
                </button>
              </div>

              {/* Career Track (Best Value) */}
              <div className="pt-price-card best-value">
                <div className="pt-best-value-ribbon">MOST POPULAR</div>
                <h3 className="pt-tier-title">CAREER TRACK</h3>
                <span className="pt-tier-sub">Complete trade mastery for immediate employment</span>
                <div className="pt-tier-amount">
                  <strong>$6,995</strong>
                  <small>6–8 Months Duration</small>
                </div>

                <ul className="pt-tier-list">
                  <li>
                    <Check size={14} className="text-gold" /> <strong>Everything in Starter Track</strong>
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Advanced Commercial Lab Bays
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> AWS / EPA / NCCER Certifications Included
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Complete Professional Tool Kit & PPE
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Guaranteed Direct Employer Interviews
                  </li>
                </ul>

                <button
                  onClick={() => {
                    setAppForm({ ...appForm, experience: "Career Track ($6,995)" });
                    setIsApplyOpen(true);
                  }}
                  className="pt-btn-gold full-w"
                >
                  CHOOSE CAREER TRACK
                </button>
              </div>

              {/* Advanced Track */}
              <div className="pt-price-card">
                <h3 className="pt-tier-title">ADVANCED TECH TRACK</h3>
                <span className="pt-tier-sub">Specialized multi-certification mastery</span>
                <div className="pt-tier-amount">
                  <strong>$8,995</strong>
                  <small>8–12 Months Duration</small>
                </div>

                <ul className="pt-tier-list">
                  <li>
                    <Check size={14} className="text-gold" /> <strong>Everything in Career Track</strong>
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Industrial PLC & Automation Modules
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Multi-Process Master Certifications
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> 1-on-1 Master Contractor Mentorship
                  </li>
                  <li>
                    <Check size={14} className="text-gold" /> Lifetime Career Placement Guarantee
                  </li>
                </ul>

                <button
                  onClick={() => {
                    setAppForm({ ...appForm, experience: "Advanced Tech Track ($8,995)" });
                    setIsApplyOpen(true);
                  }}
                  className="pt-btn-dark full-w"
                >
                  CHOOSE ADVANCED TRACK
                </button>
              </div>
            </div>

            {/* Right Payment Options Card */}
            <div className="pt-payment-options-card">
              <h3 className="text-gold">FLEXIBLE FINANCING & AID</h3>
              <p className="pt-pay-desc">
                We believe financial constraints should never stand between you and a high-paying trade career.
              </p>

              <ul className="pt-pay-list">
                <li>
                  <CheckCircle2 size={16} className="text-gold" />
                  <div>
                    <strong>0% Interest Monthly Installments</strong>
                    <small>Spread payments evenly across your training months.</small>
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={16} className="text-gold" />
                  <div>
                    <strong>Need-Based Tuition Grants</strong>
                    <small>Scholarships awarded based on career commitment.</small>
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={16} className="text-gold" />
                  <div>
                    <strong>Employer Tuition Sponsorship</strong>
                    <small>Over 40 contractor partners will reimburse tuition upon hire.</small>
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={16} className="text-gold" />
                  <div>
                    <strong>GI Bill® & Veteran Approved</strong>
                    <small>Full benefits accepted for active military transitions & veterans.</small>
                  </div>
                </li>
              </ul>

              <button
                onClick={() => setIsApplyOpen(true)}
                className="pt-btn-gold full-w pt-pay-action-btn"
              >
                <span>CALCULATE MY AID OPTIONS</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="pt-section pt-faq-section" id="faq">
        <div className="pt-wrap">
          <div className="pt-section-header text-center">
            <span className="pt-sec-tag">COMMON QUESTIONS</span>
            <h2 className="pt-section-title">FREQUENTLY ASKED QUESTIONS</h2>
            <p className="pt-sec-subtitle">
              Have questions about schedules, credentials, or starting out? We have answers.
            </p>
          </div>

          <div className="pt-faq-grid">
            {tradeFaqs.map((faq, idx) => (
              <div
                key={faq.q}
                className={`pt-faq-card ${openFaq === idx ? "open" : ""}`}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div className="pt-faq-q">
                  <span>{faq.q}</span>
                  <span className="pt-faq-plus text-gold">{openFaq === idx ? "−" : "+"}</span>
                </div>
                {openFaq === idx && (
                  <div className="pt-faq-a">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="pt-banner-section">
        <div className="pt-wrap pt-banner-card">
          <div className="pt-banner-text-col">
            <span className="pt-sec-tag">YOUR CAREER AWAITS</span>
            <h2>
              YOUR FUTURE IS <br />
              BUILT BY <span className="text-gold">YOU.</span>
            </h2>
            <p>
              We provide the heavy equipment, master instructors, and employer network. You bring the drive. Classes start June 2, 2025.
            </p>

            <div className="pt-banner-btn-row">
              <button
                onClick={() => {
                  setSelectedProgram(null);
                  setIsApplyOpen(true);
                }}
                className="pt-btn-gold"
              >
                <span>APPLY NOW FOR JUNE COHORT</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setIsTourOpen(true)}
                className="pt-btn-dark"
              >
                <span>BOOK A CAMPUS & SHOP TOUR</span>
              </button>
            </div>
          </div>

          <div className="pt-banner-img-col">
            <img
              src={bannerWorkshopImg}
              alt="High-tech electrical and mechanical facility at ProTrack Trades"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-footer">
        <div className="pt-wrap pt-footer-grid">
          <div className="pt-footer-col pt-footer-brand">
            <div className="pt-brand">
              <ProTrackLogo size={30} />
              <div className="pt-brand-text">
                <span className="pt-brand-title">PROTRACK</span>
                <span className="pt-brand-sub">TRADES</span>
              </div>
            </div>
            <p className="pt-footer-desc">
              Accredited commercial skilled trades academy. Hands-on labs, nationally recognized industry credentials, small cohorts, and 92% job placement.
            </p>
            <div className="pt-footer-socials">
              <a href="#top" aria-label="Facebook">f</a>
              <a href="#top" aria-label="Instagram">📷</a>
              <a href="#top" aria-label="LinkedIn">in</a>
              <a href="#top" aria-label="YouTube">▶</a>
            </div>
          </div>

          <div className="pt-footer-col">
            <h4>TRADE PROGRAMS</h4>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Electrical Technician</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>HVAC Systems Specialist</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Welding & Fabrication</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Plumbing Fundamentals</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Construction Management</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Industrial Maintenance</a>
          </div>

          <div className="pt-footer-col">
            <h4>RESOURCES & LABS</h4>
            <a href="#wage-calc" onClick={(e) => handleNavClick(e, "#wage-calc")}>Wage & ROI Calculator</a>
            <a href="#labs" onClick={(e) => handleNavClick(e, "#labs")}>Hands-On Lab Spaces</a>
            <a href="#curriculum" onClick={(e) => handleNavClick(e, "#curriculum")}>Curriculum Journey</a>
            <a href="#tuition" onClick={(e) => handleNavClick(e, "#tuition")}>Tuition & Financial Aid</a>
            <a href="#outcomes" onClick={(e) => handleNavClick(e, "#outcomes")}>Graduate Outcomes</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "#faq")}>Accreditation & FAQ</a>
          </div>

          <div className="pt-footer-col">
            <h4>CAMPUS & ADMISSIONS</h4>
            <a href="#instructors" onClick={(e) => handleNavClick(e, "#instructors")}>Master Instructors</a>
            <a href="#outcomes" onClick={(e) => handleNavClick(e, "#outcomes")}>150+ Employer Network</a>
            <a href="#schedule" onClick={(e) => handleNavClick(e, "#schedule")}>Shift Schedule Options</a>
            <a href="#tuition" onClick={(e) => handleNavClick(e, "#tuition")}>GI Bill® & Veterans</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "#faq")}>Safety Compliance</a>
          </div>

          <div className="pt-footer-col pt-footer-subscribe">
            <h4>STAY CONNECTED</h4>
            <p>Get notification of upcoming cohort deadlines and commercial contractor open houses.</p>
            <div className="pt-subscribe-form">
              <input type="email" placeholder="Enter your email" />
              <button type="button" className="pt-btn-gold">SUBSCRIBE</button>
            </div>
            <div className="pt-contact-info-mini">
              <div>
                <Phone size={13} className="text-gold" /> (555) 123-4567
              </div>
              <div>
                <Mail size={13} className="text-gold" /> admissions@protracktrades.com
              </div>
              <div>
                <MapPin size={13} className="text-gold" /> 742 Industrial Blvd, Houston, TX 77001
              </div>
            </div>
          </div>
        </div>

        <div className="pt-footer-bottom">
          <div className="pt-wrap pt-footer-bottom-inner">
            <p>© 2025 ProTrack Trades Academy. All rights reserved. NCCER & AWS Accredited.</p>
            <div className="pt-footer-legal-links">
              <a href="#top">Privacy Policy</a>
              <span>•</span>
              <a href="#top">Terms of Service</a>
              <span>•</span>
              <a href="#top">Consumer Disclosures</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY QUICK ACTION BAR */}
      <div className="pt-mobile-bottom-bar">
        <a href="tel:5551234567" className="pt-mobile-bar-btn pt-bar-call">
          <Phone size={16} />
          <span>Call Us</span>
        </a>
        <button
          onClick={() => {
            setSelectedProgram(null);
            setIsTourOpen(true);
          }}
          className="pt-mobile-bar-btn pt-bar-tour"
        >
          <Building size={16} />
          <span>Book Tour</span>
        </button>
        <button
          onClick={() => {
            setSelectedProgram(null);
            setIsApplyOpen(true);
          }}
          className="pt-mobile-bar-btn pt-bar-apply"
        >
          <span>Apply Now</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Trade Program Detail Modal */}
      {selectedProgram && (
        <div
          className="pt-modal-backdrop"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="pt-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="pt-modal-close"
              onClick={() => setSelectedProgram(null)}
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <div className="pt-modal-header">
              <span className="pt-prog-category-badge">{selectedProgram.category}</span>
              <h2>{selectedProgram.title}</h2>
              <p>{selectedProgram.desc}</p>
            </div>

            <div className="pt-modal-meta-grid">
              <div>
                <strong>Duration:</strong> {selectedProgram.duration}
              </div>
              <div>
                <strong>Skill Level:</strong> {selectedProgram.level}
              </div>
              <div>
                <strong>Next Cohort:</strong> {selectedProgram.nextStart}
              </div>
              <div>
                <strong>Starting Wage:</strong> <span className="text-gold">{selectedProgram.startingWage}</span>
              </div>
            </div>

            <h4>Industry Certifications Included:</h4>
            <ul className="pt-modal-cert-list">
              {selectedProgram.certifications.map((c: string) => (
                <li key={c}>
                  <Check size={16} className="text-gold" /> {c}
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                const title = selectedProgram.title;
                setSelectedProgram(null);
                setAppForm({ ...appForm, trade: title });
                setIsApplyOpen(true);
              }}
              className="pt-btn-gold full-w"
            >
              APPLY FOR {selectedProgram.title}
            </button>
          </div>
        </div>
      )}

      {/* Apply / Tour Modal */}
      {(isApplyOpen || isTourOpen) && (
        <div
          className="pt-modal-backdrop"
          onClick={() => {
            setIsApplyOpen(false);
            setIsTourOpen(false);
          }}
        >
          <div
            className="pt-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="pt-modal-close"
              onClick={() => {
                setIsApplyOpen(false);
                setIsTourOpen(false);
              }}
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            {!formSubmitted ? (
              <>
                <div className="pt-modal-header">
                  <h2>{isApplyOpen ? "APPLY FOR NEXT COHORT" : "BOOK A CAMPUS & SHOP TOUR"}</h2>
                  <p>
                    {isApplyOpen
                      ? "Submit your application in 2 minutes. Limited shop benches per cohort."
                      : "Walk through our real training labs, meet master instructors, and inspect our heavy commercial equipment."}
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="pt-modal-form">
                  <div className="pt-form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Marcus Vance"
                      value={appForm.name}
                      onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                    />
                  </div>

                  <div className="pt-form-2col">
                    <div className="pt-form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="marcus@example.com"
                        value={appForm.email}
                        onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                      />
                    </div>
                    <div className="pt-form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={appForm.phone}
                        onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="pt-form-2col">
                    <div className="pt-form-group">
                      <label>Desired Trade Program</label>
                      <select
                        value={appForm.trade}
                        onChange={(e) => setAppForm({ ...appForm, trade: e.target.value })}
                      >
                        <option value="Electrical Technician">Electrical Technician (6 Mo)</option>
                        <option value="HVAC Systems Specialist">HVAC Systems Specialist (8 Mo)</option>
                        <option value="Welding & Fabrication">Welding & Fabrication (6 Mo)</option>
                        <option value="Plumbing Fundamentals">Plumbing Fundamentals (6 Mo)</option>
                        <option value="Construction Management">Construction Management (8 Mo)</option>
                        <option value="Industrial Maintenance">Industrial Maintenance (8 Mo)</option>
                      </select>
                    </div>
                    <div className="pt-form-group">
                      <label>Preferred Shift</label>
                      <select
                        value={appForm.shift}
                        onChange={(e) => setAppForm({ ...appForm, shift: e.target.value })}
                      >
                        <option value="Evening Schedule (5:00 PM – 9:45 PM)">Evening Schedule (5:00 PM – 9:45 PM)</option>
                        <option value="Day Schedule (8:00 AM – 1:30 PM)">Day Schedule (8:00 AM – 1:30 PM)</option>
                        <option value="Weekend Intensive (Sat/Sun 8 AM – 4 PM)">Weekend Intensive (Sat/Sun 8 AM – 4 PM)</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="pt-btn-gold full-w">
                    {isApplyOpen ? "SUBMIT APPLICATION" : "CONFIRM TOUR RESERVATION"}
                  </button>

                  <div className="pt-form-privacy">
                    <Lock size={12} />
                    <span>Your information is strictly protected and never shared.</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="pt-modal-success">
                <CheckCircle2 size={54} className="text-gold" />
                <h3>APPLICATION RECEIVED!</h3>
                <p>
                  Thank you <strong>{appForm.name}</strong>! An admissions officer has been assigned to your profile and sent next steps to <strong>{appForm.email}</strong>.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setIsApplyOpen(false);
                    setIsTourOpen(false);
                  }}
                  className="pt-btn-gold full-w"
                >
                  DONE
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default ProTrackTrades;

const pageStyles = `
/* ==========================================================================
   PROTRACK TRADES - SKILLED TRADE TRAINING DESIGN SYSTEM
   Heavy-Duty Molten Torch Crimson, Arc Spark & Forged Gunmetal Carbon
   ========================================================================== */

.pt-site,
.pt-site *,
.pt-site *::before,
.pt-site *::after {
  box-sizing: border-box;
}

.pt-site img,
.pt-site video {
  max-width: 100%;
  height: auto;
  display: block;
}

.pt-site {
  --pt-bg: #090a0d;
  --pt-bg-surface: #101318;
  --pt-bg-card: #151922;
  --pt-bg-card-hover: #1c222e;
  --pt-gold: #ff334b;
  --pt-gold-light: #ff5c6f;
  --pt-gold-glow: rgba(255, 51, 75, 0.35);
  --pt-green: #22c55e;
  --pt-btn-contrast: #ffffff;
  --pt-logo-core: #090a0d;
  --pt-text-main: #f8fafc;
  --pt-text-muted: #cbd5e1;
  --pt-text-light: #94a3b8;
  --pt-border: rgba(255, 255, 255, 0.08);
  --pt-border-gold: rgba(255, 51, 75, 0.35);
  --pt-radius-pill: 9999px;
  --pt-radius-lg: 16px;
  --pt-radius-md: 10px;
  --pt-radius-sm: 6px;
  --pt-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--pt-bg);
  color: var(--pt-text-main);
  color-scheme: dark;
  font-family: var(--pt-font);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
}

.pt-wrap {
  width: min(1200px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.pt-site .text-gold {
  color: var(--pt-gold) !important;
}

.pt-site .text-green {
  color: var(--pt-green, #22c55e) !important;
}

.pt-site .text-muted {
  color: var(--pt-text-muted) !important;
}

.pt-sec-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 1.5px;
  color: var(--pt-gold);
  background: rgba(255, 51, 75, 0.12);
  border: 1px solid rgba(255, 51, 75, 0.28);
  padding: 4px 12px;
  border-radius: var(--pt-radius-pill);
  margin-bottom: 12px;
  text-transform: uppercase;
}

.pt-sec-subtitle {
  font-size: 15px;
  color: var(--pt-text-muted);
  max-width: 680px;
  margin: 8px auto 0;
  line-height: 1.6;
}

/* ==========================================================================
   STICKY HEADER NAVBAR
   ========================================================================== */
.pt-header {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(9, 10, 13, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--pt-border);
  transition: all 0.25s ease;
}

.pt-header.scrolled {
  background: rgba(9, 10, 13, 0.98);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
}

.pt-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 74px;
  gap: 16px;
}

.pt-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.pt-brand-text {
  display: flex;
  flex-direction: column;
}

.pt-brand-title {
  font-size: 19px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.5px;
  line-height: 1.1;
}

.pt-brand-sub {
  font-size: 11px;
  color: var(--pt-gold);
  font-weight: 800;
  letter-spacing: 1.5px;
}

.pt-nav-links {
  display: flex;
  align-items: center;
  gap: 18px;
  overflow-x: auto;
  scrollbar-width: none;
}

.pt-nav-links::-webkit-scrollbar {
  display: none;
}

.pt-nav-link {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.pt-nav-link:hover,
.pt-nav-link.active {
  color: var(--pt-gold);
}

.pt-nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.pt-btn-gold {
  background: linear-gradient(135deg, var(--pt-gold) 0%, var(--pt-gold-light, #ff5c6f) 100%);
  color: #ffffff;
  border: none;
  padding: 12px 24px;
  border-radius: var(--pt-radius-pill);
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s ease;
  box-shadow: 0 4px 18px var(--pt-gold-glow);
  text-decoration: none;
  white-space: nowrap;
  letter-spacing: 0.5px;
}

.pt-btn-gold:hover {
  background: linear-gradient(135deg, var(--pt-gold-light, #ff5266) 0%, var(--pt-gold) 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 24px var(--pt-gold-glow);
  color: #ffffff;
}


.pt-btn-gold.full-w {
  width: 100%;
  padding: 14px;
}

.pt-btn-dark {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 12px 24px;
  border-radius: var(--pt-radius-pill);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s ease;
  text-decoration: none;
  white-space: nowrap;
}

.pt-btn-dark:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.35);
  transform: translateY(-2px);
}

.pt-btn-dark.full-w {
  width: 100%;
  padding: 14px;
}

.pt-mobile-toggle {
  display: none;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--pt-border);
  color: #ffffff;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

/* ==========================================================================
   OFF-CANVAS MOBILE DRAWER
   ========================================================================== */
.pt-mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(4px);
  z-index: 1050;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s ease;
}

.pt-mobile-overlay.visible {
  opacity: 1;
  visibility: visible;
}

.pt-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(340px, 85vw);
  background: #11141b;
  border-left: 1px solid var(--pt-border);
  z-index: 1100;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}

.pt-mobile-drawer.open {
  transform: translateX(0);
}

.pt-drawer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 22px;
  border-bottom: 1px solid var(--pt-border);
}

.pt-drawer-close {
  background: transparent;
  border: none;
  color: #ffffff;
  cursor: pointer;
  padding: 6px;
  display: grid;
  place-items: center;
}

.pt-drawer-body {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-y: auto;
}

.pt-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.pt-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: var(--pt-radius-md);
  color: #e2e8f0;
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.03);
  transition: all 0.2s ease;
}

.pt-drawer-link:hover {
  background: rgba(255, 51, 75, 0.12);
  color: var(--pt-gold);
}

.pt-drawer-footer {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--pt-border);
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.pt-hero-section {
  position: relative;
  padding: 72px 0 88px;
  overflow: hidden;
  background: radial-gradient(circle at 80% 20%, rgba(255, 51, 75, 0.14) 0%, transparent 60%),
    radial-gradient(circle at 10% 80%, rgba(0, 229, 255, 0.05) 0%, transparent 50%);
}

.pt-hero-bg-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
}

.pt-hero-container {
  display: grid;
  grid-template-columns: 1.05fr 1.15fr;
  gap: 48px;
  align-items: center;
  position: relative;
  z-index: 2;
}

.pt-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: var(--pt-gold);
  background: rgba(255, 51, 75, 0.12);
  border: 1px solid rgba(255, 51, 75, 0.3);
  padding: 6px 14px;
  border-radius: var(--pt-radius-pill);
  margin-bottom: 20px;
}

.pt-hero-title {
  font-size: clamp(34px, 4.4vw, 54px);
  font-weight: 900;
  line-height: 1.08;
  color: #ffffff;
  margin: 0 0 20px;
  letter-spacing: -1px;
}

.pt-hero-desc {
  font-size: 16.5px;
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0 0 32px;
  max-width: 520px;
}

.pt-hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 36px;
}

.pt-hero-feature-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pt-chip {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-pill);
  padding: 6px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

/* Hero Right Visuals & Widgets */
.pt-hero-visual-col {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.pt-hero-photo-wrap {
  position: relative;
  width: 100%;
  border-radius: var(--pt-radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 51, 75, 0.35);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
  aspect-ratio: 16 / 9;
}

.pt-hero-welder-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pt-hero-overlay-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(9, 10, 13, 0) 35%, rgba(9, 10, 13, 0.85) 100%);
  pointer-events: none;
}

.pt-hero-live-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(9, 10, 13, 0.85);
  backdrop-filter: blur(8px);
  padding: 6px 14px;
  border-radius: var(--pt-radius-pill);
  border: 1px solid rgba(255, 51, 75, 0.4);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.8px;
}

.pt-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px #22c55e;
  animation: ptPulse 2s infinite;
}

@keyframes ptPulse {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 8px rgba(34, 197, 94, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
  }
}

/* Floating Widgets Grid */
.pt-hero-widgets-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.pt-card {
  background: rgba(21, 25, 34, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 16px 18px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
}

.pt-card-label {
  display: block;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--pt-gold);
  margin-bottom: 10px;
}

/* Card: Progress */
.pt-dial-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.pt-progress-dial {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: conic-gradient(var(--pt-gold) 0% 78%, #262c38 78% 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}

.pt-progress-dial::before {
  content: "";
  position: absolute;
  inset: 6px;
  background: #111318;
  border-radius: 50%;
}

.pt-progress-dial strong {
  position: relative;
  font-size: 15px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1;
}

.pt-progress-dial small {
  display: none;
}

.pt-checklist-mini {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
  color: #cbd5e1;
}

.pt-checklist-mini div {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* Card: Feedback */
.pt-feed-author {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin-bottom: 8px;
}

.pt-feed-author img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--pt-gold);
  flex-shrink: 0;
}

.pt-feed-author p {
  font-size: 11.5px;
  color: #cbd5e1;
  margin: 0;
  line-height: 1.4;
  font-style: italic;
}

.pt-stars-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--pt-text-light);
}

/* Card: Upcoming Lab */
.pt-lab-info {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 10px;
}

.pt-lab-info strong {
  display: block;
  font-size: 13.5px;
  color: #ffffff;
}

.pt-lab-info span {
  display: block;
  font-size: 11.5px;
  color: var(--pt-text-muted);
}

.pt-lab-info small {
  display: block;
  font-size: 10.5px;
  color: var(--pt-gold);
}

.pt-btn-mini {
  background: rgba(255, 51, 75, 0.15);
  border: 1px solid rgba(255, 51, 75, 0.35);
  color: var(--pt-gold);
  font-size: 11px;
  font-weight: 800;
  padding: 6px 12px;
  border-radius: var(--pt-radius-pill);
  cursor: pointer;
  width: 100%;
  transition: all 0.2s ease;
}

.pt-btn-mini:hover {
  background: var(--pt-gold);
  color: #ffffff;
}

/* Card: Certifications */
.pt-certs-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.pt-cert-count {
  font-size: 11px;
  color: var(--pt-gold);
  font-weight: 700;
}

.pt-certs-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
  color: #cbd5e1;
}

.pt-certs-list div {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pt-dot-gray {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #64748b;
  display: inline-block;
}

/* Card: Next Cohort */
.pt-card-cohort {
  grid-column: span 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pt-cohort-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pt-cohort-head small {
  display: block;
  font-size: 10.5px;
  color: var(--pt-text-light);
}

.pt-cohort-head strong {
  display: block;
  font-size: 14px;
  color: #ffffff;
}

.pt-cohort-head span {
  font-size: 11.5px;
  color: var(--pt-text-muted);
}

.pt-seats-badge {
  background: linear-gradient(135deg, #ff334b 0%, #d81b32 100%);
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 900;
  padding: 4px 10px;
  border-radius: var(--pt-radius-pill);
}

/* ==========================================================================
   METRICS BAR (6 STATS)
   ========================================================================== */
.pt-stats-bar {
  background: #11141b;
  border-top: 1px solid var(--pt-border);
  border-bottom: 1px solid var(--pt-border);
  padding: 28px 0;
}

.pt-stats-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 18px;
}

.pt-stat-item {
  text-align: center;
}

.pt-stat-item strong {
  display: block;
  font-size: 24px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.1;
}

.pt-stat-item span {
  font-size: 11.5px;
  color: var(--pt-text-light);
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-top: 4px;
  display: block;
}

/* ==========================================================================
   WHY CHOOSE PROTRACK (6 CARDS)
   ========================================================================== */
.pt-section {
  padding: 76px 0;
  width: 100%;
}

.pt-section-header {
  margin-bottom: 44px;
}

.pt-section-header.text-center {
  text-align: center;
}

.pt-section-title {
  font-size: clamp(26px, 3.6vw, 38px);
  font-weight: 900;
  color: #ffffff;
  letter-spacing: -0.5px;
  margin: 0;
  line-height: 1.2;
}

.pt-why-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.pt-why-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 28px 22px;
  transition: all 0.25s ease;
}

.pt-why-card:hover {
  border-color: var(--pt-border-gold);
  transform: translateY(-4px);
}

.pt-why-icon-box {
  width: 52px;
  height: 52px;
  border-radius: 10px;
  background: rgba(255, 51, 75, 0.12);
  color: var(--pt-gold);
  display: grid;
  place-items: center;
  margin-bottom: 16px;
}

.pt-why-card h3 {
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 8px;
}

.pt-why-card p {
  font-size: 14px;
  color: var(--pt-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* ==========================================================================
   EXPLORE OUR PROGRAMS (6 TRADE CARDS)
   ========================================================================== */
.pt-programs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
}

.pt-prog-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
}

.pt-prog-card:hover {
  border-color: var(--pt-border-gold);
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
}

.pt-prog-img-wrap {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.pt-prog-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.pt-prog-card:hover .pt-prog-img-wrap img {
  transform: scale(1.04);
}

.pt-prog-category-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(9, 10, 13, 0.88);
  backdrop-filter: blur(6px);
  color: var(--pt-gold);
  font-size: 11.5px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: var(--pt-radius-pill);
  border: 1px solid rgba(255, 51, 75, 0.35);
}

.pt-prog-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pt-prog-name {
  font-size: 18.5px;
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 10px;
  line-height: 1.25;
}

.pt-prog-desc-snippet {
  font-size: 13.5px;
  color: var(--pt-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
  flex: 1;
}

.pt-prog-meta-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: #cbd5e1;
  margin-bottom: 10px;
}

.pt-prog-meta-row div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pt-prog-wage-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 51, 75, 0.1);
  border: 1px solid rgba(255, 51, 75, 0.25);
  padding: 6px 10px;
  border-radius: var(--pt-radius-sm);
  font-size: 12px;
  color: #f1f5f9;
  margin-bottom: 10px;
}

.pt-prog-start-note {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--pt-text-light);
  margin-bottom: 18px;
}

.pt-btn-learn-more {
  background: transparent;
  border: 1px solid var(--pt-gold);
  color: var(--pt-gold);
  padding: 10px 16px;
  border-radius: var(--pt-radius-pill);
  font-size: 13.5px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.pt-btn-learn-more:hover {
  background: var(--pt-gold);
  color: #ffffff;
}

/* ==========================================================================
   WIDGET 1: TRADE CAREER & WAGE ESTIMATOR
   ========================================================================== */
.pt-wage-section {
  background: #0d0f14;
  border-top: 1px solid var(--pt-border);
  border-bottom: 1px solid var(--pt-border);
}

.pt-wage-card-box {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border-gold);
  border-radius: var(--pt-radius-lg);
  padding: 32px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
}

.pt-wage-trade-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding-bottom: 16px;
}

.pt-wage-tab {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--pt-border);
  color: #cbd5e1;
  padding: 10px 18px;
  border-radius: var(--pt-radius-pill);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pt-wage-tab:hover {
  border-color: var(--pt-gold);
  color: #ffffff;
}

.pt-wage-tab.active {
  background: linear-gradient(135deg, #ff334b 0%, #d81b32 100%);
  color: #ffffff;
  border-color: #ff334b;
  font-weight: 900;
  box-shadow: 0 4px 14px rgba(255, 51, 75, 0.4);
}

.pt-wage-tier-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 28px;
}

.pt-wage-tier-label {
  font-size: 12px;
  font-weight: 800;
  color: var(--pt-text-light);
  letter-spacing: 1px;
}

.pt-wage-tier-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  background: rgba(9, 10, 13, 0.6);
  padding: 4px;
  border-radius: var(--pt-radius-pill);
  border: 1px solid var(--pt-border);
}

.pt-tier-btn {
  background: transparent;
  border: none;
  color: #94a3b8;
  padding: 8px 16px;
  border-radius: var(--pt-radius-pill);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pt-tier-btn:hover {
  color: #ffffff;
}

.pt-tier-btn.active {
  background: rgba(255, 51, 75, 0.2);
  color: var(--pt-gold);
  border: 1px solid var(--pt-border-gold);
}

.pt-wage-display-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 28px;
}

.pt-wage-numbers-card {
  background: #11141b;
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 28px;
  display: flex;
  flex-direction: column;
}

.pt-wage-stage-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--pt-gold);
  text-transform: uppercase;
  margin-bottom: 6px;
}

.pt-wage-title {
  font-size: 24px;
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 8px;
}

.pt-wage-intro {
  font-size: 14px;
  color: var(--pt-text-muted);
  line-height: 1.5;
  margin: 0 0 20px;
}

.pt-wage-hero-stat {
  background: rgba(255, 51, 75, 0.08);
  border: 1px solid rgba(255, 51, 75, 0.25);
  border-radius: var(--pt-radius-md);
  padding: 20px;
  margin-bottom: 20px;
}

.pt-stat-caption {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: var(--pt-gold);
  display: block;
  margin-bottom: 4px;
}

.pt-stat-hourly {
  font-size: 38px;
  font-weight: 900;
  line-height: 1.1;
}

.pt-stat-annual {
  font-size: 14px;
  color: #cbd5e1;
  margin-top: 6px;
}

.pt-stat-annual strong {
  color: #ffffff;
}

.pt-wage-metrics-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 24px;
}

.pt-wage-mini-metric {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: rgba(255, 255, 255, 0.03);
  padding: 12px;
  border-radius: var(--pt-radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.pt-wage-mini-metric small {
  display: block;
  font-size: 11px;
  color: var(--pt-text-light);
}

.pt-wage-mini-metric strong {
  display: block;
  font-size: 13.5px;
  color: #ffffff;
  margin-top: 2px;
}

.pt-wage-cta-btn {
  margin-top: auto;
}

.pt-wage-details-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.pt-wage-details-block {
  background: #11141b;
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 22px;
}

.pt-wage-details-block h4 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 14px;
}

.pt-wage-cert-pills {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pt-wage-cert-pills li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #e2e8f0;
}

.pt-wage-partners-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.pt-hiring-badge {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f1f5f9;
  padding: 6px 12px;
  border-radius: var(--pt-radius-pill);
  font-size: 12px;
  font-weight: 700;
}

.pt-wage-disclaimer {
  display: block;
  font-size: 11px;
  color: var(--pt-text-light);
  line-height: 1.4;
}

/* ==========================================================================
   WIDGET 2: INTERACTIVE LAB SPACES EXPLORER
   ========================================================================== */
.pt-labs-section {
  background: #090a0d;
}

.pt-lab-explorer-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-lg);
  overflow: hidden;
}

.pt-lab-tabs-nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #0e1015;
  border-bottom: 1px solid var(--pt-border);
}

.pt-lab-nav-item {
  background: transparent;
  border: none;
  border-right: 1px solid var(--pt-border);
  padding: 18px 20px;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: all 0.2s ease;
}

.pt-lab-nav-item:last-child {
  border-right: none;
}

.pt-lab-nav-num {
  font-size: 12px;
  font-weight: 900;
  color: var(--pt-gold);
}

.pt-lab-nav-title {
  font-size: 13.5px;
  font-weight: 700;
  color: #cbd5e1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pt-lab-nav-item.active {
  background: rgba(255, 51, 75, 0.12);
  border-bottom: 3px solid var(--pt-gold);
}

.pt-lab-nav-item.active .pt-lab-nav-title {
  color: #ffffff;
}

.pt-lab-display-container {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 36px;
  padding: 36px;
  align-items: center;
}

.pt-lab-photo-col {
  position: relative;
}

.pt-lab-photo-frame {
  position: relative;
  border-radius: var(--pt-radius-md);
  overflow: hidden;
  border: 1px solid var(--pt-border-gold);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
  aspect-ratio: 16 / 11;
}

.pt-lab-main-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pt-lab-photo-badge {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: rgba(9, 10, 13, 0.9);
  backdrop-filter: blur(8px);
  padding: 6px 12px;
  border-radius: var(--pt-radius-pill);
  border: 1px solid rgba(255, 51, 75, 0.35);
  font-size: 11px;
  font-weight: 800;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 6px;
}

.pt-lab-specs-tag {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--pt-gold);
  letter-spacing: 0.8px;
  margin-bottom: 6px;
  text-transform: uppercase;
}

.pt-lab-title {
  font-size: 24px;
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 12px;
  line-height: 1.25;
}

.pt-lab-desc {
  font-size: 14.5px;
  color: var(--pt-text-muted);
  line-height: 1.6;
  margin: 0 0 20px;
}

.pt-lab-equip-block {
  margin-bottom: 20px;
}

.pt-lab-equip-block h4 {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--pt-text-light);
  margin: 0 0 10px;
}

.pt-lab-equip-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pt-equip-tag {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 6px 12px;
  border-radius: var(--pt-radius-pill);
  font-size: 12px;
  color: #e2e8f0;
  display: flex;
  align-items: center;
  gap: 6px;
}

.pt-lab-meta-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  background: #11141b;
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-sm);
  padding: 14px;
  margin-bottom: 24px;
}

.pt-lab-meta-box div {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.pt-lab-meta-box small {
  display: block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: var(--pt-text-light);
}

.pt-lab-meta-box strong {
  display: block;
  font-size: 12.5px;
  color: #ffffff;
  margin-top: 2px;
  line-height: 1.35;
}

.pt-lab-action-row {
  display: flex;
}

/* ==========================================================================
   LEARNING JOURNEY (6 STEPS)
   ========================================================================== */
.pt-journey-section {
  background: #11141b;
}

.pt-journey-steps-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pt-j-step {
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pt-j-num-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 51, 75, 0.15);
  border: 2px solid var(--pt-gold);
  color: var(--pt-gold);
  font-size: 18px;
  font-weight: 900;
  display: grid;
  place-items: center;
  margin-bottom: 12px;
}

.pt-j-step h4 {
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 4px;
}

.pt-j-step p {
  font-size: 12px;
  color: var(--pt-text-muted);
  margin: 0;
  line-height: 1.45;
}

.pt-j-line {
  flex: 0.4;
  height: 2px;
  background: #262c38;
  margin-bottom: 24px;
}

/* ==========================================================================
   SCHEDULE TABLE
   ========================================================================== */
.pt-schedule-head-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
  gap: 20px;
}

.pt-schedule-tab-pills {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-pill);
  padding: 4px;
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.pt-tab-pill {
  background: transparent;
  border: none;
  color: #94a3b8;
  padding: 8px 16px;
  font-size: 12.5px;
  font-weight: 700;
  border-radius: var(--pt-radius-pill);
  cursor: pointer;
  transition: all 0.2s ease;
}

.pt-tab-pill.active {
  background: var(--pt-gold);
  color: #ffffff;
  font-weight: 900;
}

.pt-table-container {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  overflow-x: auto;
}

.pt-sched-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13.5px;
  min-width: 680px;
}

.pt-sched-table th {
  background: #11141b;
  padding: 14px 18px;
  color: var(--pt-gold);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  border-bottom: 1px solid var(--pt-border);
}

.pt-sched-table td {
  padding: 14px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  color: #cbd5e1;
}

.pt-td-time {
  color: #ffffff !important;
  font-weight: 700;
  white-space: nowrap;
}

.pt-schedule-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;
  font-size: 13px;
  color: var(--pt-text-light);
  flex-wrap: wrap;
  gap: 12px;
}

.pt-view-cal-link {
  color: var(--pt-gold);
  text-decoration: none;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* ==========================================================================
   INSTRUCTORS & ADVANTAGE
   ========================================================================== */
.pt-instructors-grid-container {
  display: grid;
  grid-template-columns: 3.2fr 1.3fr;
  gap: 24px;
}

.pt-instructors-4col {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.pt-inst-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 18px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.2s ease;
}

.pt-inst-card:hover {
  transform: translateY(-3px);
  border-color: var(--pt-border-gold);
}

.pt-inst-img-wrap {
  width: 74px;
  height: 74px;
  border-radius: 50%;
  overflow: hidden;
  border: 2.5px solid var(--pt-gold);
  margin-bottom: 12px;
}

.pt-inst-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pt-inst-body h3 {
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 2px;
}

.pt-inst-role {
  font-size: 12px;
  color: var(--pt-text-light);
  display: block;
}

.pt-inst-exp {
  font-size: 11.5px;
  display: block;
  margin: 6px 0;
}

.pt-inst-spec {
  font-size: 11.5px;
  color: #cbd5e1;
  line-height: 1.4;
  margin: 0 0 12px;
}

.pt-inst-badges {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

.pt-inst-badge {
  background: rgba(255, 255, 255, 0.05);
  font-size: 11px;
  color: #cbd5e1;
  padding: 3px 6px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

/* Advantage Card */
.pt-advantage-card {
  background: #11141b;
  border: 1px solid var(--pt-border-gold);
  border-radius: var(--pt-radius-md);
  padding: 28px 22px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.pt-advantage-card h3 {
  font-size: 18px;
  font-weight: 900;
  margin: 0 0 8px;
  letter-spacing: 0.5px;
}

.pt-adv-sub {
  font-size: 13px;
  color: var(--pt-text-muted);
  line-height: 1.5;
  margin: 0 0 18px;
}

.pt-adv-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pt-adv-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 600;
  color: #ffffff;
}

.pt-adv-btn {
  margin-top: auto;
}

/* ==========================================================================
   REAL OUTCOMES & DATA VISUALIZATIONS (4 CARDS)
   ========================================================================== */
.pt-outcomes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.pt-outcome-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.pt-out-label {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--pt-gold);
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.pt-out-val-row strong {
  display: block;
  font-size: 32px;
  font-weight: 900;
  line-height: 1;
}

.pt-out-val-row span {
  font-size: 12px;
  display: block;
  margin-top: 6px;
  line-height: 1.4;
}

.pt-bar-visual-stack {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 56px;
  margin-top: 20px;
}

.pt-v-bar {
  flex: 1;
  background: #262c38;
  border-radius: 4px;
}

.pt-v-bar.active {
  background: var(--pt-gold);
}

.pt-line-growth-visual {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
}

.pt-growth-tag {
  font-size: 13px;
  color: #22c55e;
  font-weight: 800;
}

.pt-donut-gauge-wrap {
  display: grid;
  place-items: center;
  margin-top: 14px;
}

.pt-donut-gauge {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 5px solid #262c38;
  border-top-color: var(--pt-gold);
  border-right-color: var(--pt-gold);
  border-bottom-color: var(--pt-gold);
  display: grid;
  place-items: center;
}

.pt-donut-gauge strong {
  font-size: 18px;
  color: #ffffff;
}

.pt-partner-logos-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0 14px;
}

.pt-logo-badge {
  background: rgba(255, 255, 255, 0.06);
  padding: 8px;
  font-size: 11px;
  font-weight: 900;
  text-align: center;
  color: #ffffff;
  border-radius: 4px;
}

.pt-more-partners-note {
  font-size: 11px;
  font-weight: 800;
  color: var(--pt-gold);
  text-align: center;
}

/* ==========================================================================
   ENROLLMENT JOURNEY (6 CHEVRONS)
   ========================================================================== */
.pt-enroll-steps-flow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pt-e-step {
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pt-e-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: rgba(255, 51, 75, 0.12);
  color: var(--pt-gold);
  display: grid;
  place-items: center;
  margin-bottom: 10px;
}

.pt-e-step h4 {
  font-size: 13px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 4px;
}

.pt-e-step p {
  font-size: 12px;
  color: var(--pt-text-muted);
  margin: 0;
  line-height: 1.4;
}

.pt-e-arrow {
  color: #475569;
  font-size: 16px;
  margin-bottom: 20px;
}

/* ==========================================================================
   TESTIMONIALS
   ========================================================================== */
.pt-testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.pt-test-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.2s ease;
}

.pt-test-card:hover {
  border-color: var(--pt-border-gold);
  transform: translateY(-3px);
}

.pt-test-badge {
  display: inline-block;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: var(--pt-gold);
  background: rgba(255, 51, 75, 0.12);
  padding: 4px 10px;
  border-radius: var(--pt-radius-pill);
  margin-bottom: 16px;
  width: fit-content;
}

.pt-test-quote {
  font-size: 14px;
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0 0 20px;
  font-style: italic;
}

.pt-test-author-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pt-student-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--pt-gold);
  flex-shrink: 0;
}

.pt-test-author-row strong {
  display: block;
  font-size: 14.5px;
  color: #ffffff;
}

.pt-test-author-row small {
  font-size: 12px;
  color: var(--pt-gold);
}

/* ==========================================================================
   PRICING & TUITION
   ========================================================================== */
.pt-pricing-container {
  display: grid;
  grid-template-columns: 3fr 1.2fr;
  gap: 24px;
}

.pt-pricing-tiers {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.pt-price-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 28px;
  position: relative;
  display: flex;
  flex-direction: column;
}

.pt-price-card.best-value {
  border-color: var(--pt-gold);
  box-shadow: 0 10px 30px var(--pt-gold-glow);
}

.pt-best-value-ribbon {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #ff334b 0%, #d81b32 100%);
  color: #ffffff;
  font-size: 11px;
  font-weight: 900;
  padding: 3px 12px;
  border-radius: var(--pt-radius-pill);
}

.pt-tier-title {
  font-size: 18px;
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 4px;
}

.pt-tier-sub {
  font-size: 12px;
  color: var(--pt-text-light);
  margin-bottom: 16px;
  display: block;
}

.pt-tier-amount strong {
  font-size: 32px;
  font-weight: 900;
  color: #ffffff;
}

.pt-tier-amount small {
  font-size: 13px;
  color: var(--pt-text-light);
  margin-left: 6px;
}

.pt-tier-list {
  list-style: none;
  padding: 0;
  margin: 20px 0 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.pt-tier-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #cbd5e1;
}

/* Payment Options Box */
.pt-payment-options-card {
  background: #11141b;
  border: 1px solid var(--pt-border-gold);
  border-radius: var(--pt-radius-md);
  padding: 28px 22px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.pt-payment-options-card h3 {
  font-size: 17px;
  font-weight: 900;
  margin: 0 0 8px;
}

.pt-pay-desc {
  font-size: 13px;
  color: var(--pt-text-muted);
  line-height: 1.5;
  margin: 0 0 18px;
}

.pt-pay-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pt-pay-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.pt-pay-list strong {
  display: block;
  font-size: 13.5px;
  color: #ffffff;
}

.pt-pay-list small {
  display: block;
  font-size: 11.5px;
  color: var(--pt-text-light);
  margin-top: 2px;
}

.pt-pay-action-btn {
  margin-top: auto;
}

/* ==========================================================================
   FAQS ACCORDION
   ========================================================================== */
.pt-faq-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.pt-faq-card {
  background: var(--pt-bg-card);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-md);
  padding: 20px 24px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pt-faq-card:hover {
  border-color: rgba(255, 255, 255, 0.25);
}

.pt-faq-card.open {
  border-color: var(--pt-border-gold);
  background: #191e28;
}

.pt-faq-q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}

.pt-faq-plus {
  font-size: 20px;
  font-weight: 800;
  line-height: 1;
}

.pt-faq-a {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.pt-faq-a p {
  font-size: 13.5px;
  color: var(--pt-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   BOTTOM WORKSHOP BANNER
   ========================================================================== */
.pt-banner-section {
  padding: 40px 0 80px;
}

.pt-banner-card {
  background: linear-gradient(135deg, #171b24 0%, #11141a 100%);
  border: 1px solid var(--pt-border-gold);
  border-radius: var(--pt-radius-lg);
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
}

.pt-banner-text-col {
  padding: 48px;
}

.pt-banner-text-col h2 {
  font-size: clamp(28px, 3.8vw, 42px);
  font-weight: 900;
  line-height: 1.15;
  color: #ffffff;
  margin: 0 0 14px;
}

.pt-banner-text-col p {
  font-size: 15.5px;
  color: var(--pt-text-muted);
  line-height: 1.6;
  margin: 0 0 28px;
  max-width: 480px;
}

.pt-banner-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.pt-banner-img-col {
  height: 100%;
  min-height: 320px;
}

.pt-banner-img-col img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.pt-footer {
  background: #07080a;
  border-top: 1px solid var(--pt-border);
  padding: 64px 0 28px;
}

.pt-footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1.5fr;
  gap: 36px;
  margin-bottom: 48px;
}

.pt-footer-col h4 {
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 1px;
  color: var(--pt-gold);
  margin: 0 0 18px;
}

.pt-footer-col a {
  display: block;
  color: var(--pt-text-light);
  text-decoration: none;
  font-size: 13.5px;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.pt-footer-col a:hover {
  color: var(--pt-gold);
}

.pt-footer-desc {
  font-size: 13px;
  color: var(--pt-text-light);
  line-height: 1.6;
  margin: 14px 0 18px;
  max-width: 280px;
}

.pt-footer-socials {
  display: flex;
  gap: 10px;
}

.pt-footer-socials a {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 800;
  margin-bottom: 0;
}

.pt-footer-socials a:hover {
  background: var(--pt-gold);
  color: #ffffff;
}

.pt-footer-subscribe p {
  font-size: 13px;
  color: var(--pt-text-light);
  margin: 0 0 12px;
  line-height: 1.5;
}

.pt-subscribe-form {
  display: flex;
  gap: 6px;
  margin-bottom: 16px;
}

.pt-subscribe-form input {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-pill);
  padding: 10px 14px;
  color: #ffffff;
  font-size: 13px;
  outline: none;
}

.pt-subscribe-form input:focus {
  border-color: var(--pt-gold);
}

.pt-subscribe-form button {
  padding: 10px 18px;
  font-size: 12px;
}

.pt-contact-info-mini {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: var(--pt-text-light);
}

.pt-contact-info-mini div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pt-footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 24px;
}

.pt-footer-bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12.5px;
  color: var(--pt-text-light);
}

.pt-footer-bottom-inner p {
  margin: 0;
}

.pt-footer-legal-links {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pt-footer-legal-links a {
  color: var(--pt-text-light);
  text-decoration: none;
}

.pt-footer-legal-links a:hover {
  color: var(--pt-gold);
}

/* ==========================================================================
   MODALS
   ========================================================================== */
.pt-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.pt-modal-card {
  background: #141720;
  border: 1px solid var(--pt-border-gold);
  border-radius: var(--pt-radius-lg);
  max-width: 540px;
  width: 100%;
  padding: 32px;
  position: relative;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
  animation: ptModalIn 0.25s ease-out;
}

@keyframes ptModalIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.pt-modal-close {
  position: absolute;
  top: 18px;
  right: 18px;
  background: rgba(255, 255, 255, 0.08);
  border: none;
  color: #ffffff;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.pt-modal-header h2 {
  font-size: 22px;
  font-weight: 900;
  color: #ffffff;
  margin: 8px 0 6px;
}

.pt-modal-header p {
  font-size: 13.5px;
  color: var(--pt-text-muted);
  line-height: 1.5;
  margin: 0 0 20px;
}

.pt-modal-meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  background: rgba(255, 255, 255, 0.03);
  padding: 14px;
  border-radius: var(--pt-radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 13px;
  color: #cbd5e1;
  margin-bottom: 18px;
}

.pt-modal-meta-grid strong {
  color: #ffffff;
}

.pt-modal-card h4 {
  font-size: 13px;
  font-weight: 800;
  color: var(--pt-gold);
  margin: 0 0 10px;
}

.pt-modal-cert-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pt-modal-cert-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #e2e8f0;
}

/* Modal Form */
.pt-modal-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pt-form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pt-form-group label {
  font-size: 12px;
  font-weight: 700;
  color: var(--pt-text-light);
}

.pt-form-group input,
.pt-form-group select {
  background: #0a0b0e;
  border: 1px solid var(--pt-border);
  border-radius: var(--pt-radius-sm);
  padding: 11px 14px;
  color: #ffffff;
  font-size: 13.5px;
  outline: none;
  width: 100%;
}

.pt-form-group input:focus,
.pt-form-group select:focus {
  border-color: var(--pt-gold);
}

.pt-form-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.pt-form-privacy {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--pt-text-light);
  margin-top: 4px;
}

.pt-modal-success {
  text-align: center;
  padding: 20px 0;
}

.pt-modal-success h3 {
  font-size: 22px;
  color: #ffffff;
  margin: 14px 0 8px;
}

.pt-modal-success p {
  font-size: 14px;
  color: var(--pt-text-muted);
  margin-bottom: 22px;
  line-height: 1.5;
}

/* ==========================================================================
   MOBILE STICKY BOTTOM QUICK ACTION BAR
   ========================================================================== */
.pt-mobile-bottom-bar {
  display: none;
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1180px) {
  .pt-nav-links {
    display: none !important;
  }

  .pt-mobile-toggle {
    display: inline-flex !important;
  }

  .pt-why-grid,
  .pt-programs-grid,
  .pt-stats-grid,
  .pt-outcomes-grid,
  .pt-pricing-tiers,
  .pt-testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .pt-instructors-grid-container {
    grid-template-columns: 1fr;
  }

  .pt-pricing-container {
    grid-template-columns: 1fr;
  }

  .pt-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .pt-lab-tabs-nav {
    grid-template-columns: repeat(2, 1fr);
  }

  .pt-lab-nav-item:nth-child(2) {
    border-right: none;
  }

  .pt-lab-nav-item:nth-child(1),
  .pt-lab-nav-item:nth-child(2) {
    border-bottom: 1px solid var(--pt-border);
  }
}

@media (max-width: 992px) {
  .pt-hero-container,
  .pt-banner-card,
  .pt-faq-grid,
  .pt-wage-display-grid,
  .pt-lab-display-container {
    grid-template-columns: 1fr;
  }

  .pt-stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .pt-journey-steps-row,
  .pt-enroll-steps-flow {
    flex-direction: column;
    gap: 16px;
  }

  .pt-j-line {
    display: none;
  }

  .pt-e-arrow {
    transform: rotate(90deg);
    margin: 4px 0;
  }

  .pt-instructors-4col {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .pt-site {
    padding-bottom: 70px;
  }

  .pt-hero-section,
  .pt-section {
    padding: 48px 0;
  }

  .pt-nav-cta {
    display: none !important;
  }

  .pt-mobile-toggle {
    display: inline-flex !important;
  }

  .pt-wrap {
    width: calc(100% - 32px);
  }

  .pt-hero-widgets-grid {
    grid-template-columns: 1fr;
  }

  .pt-card-cohort {
    grid-column: span 1;
  }

  .pt-why-grid,
  .pt-programs-grid,
  .pt-instructors-4col,
  .pt-outcomes-grid,
  .pt-pricing-tiers,
  .pt-testimonials-grid,
  .pt-footer-grid,
  .pt-wage-metrics-row {
    grid-template-columns: 1fr;
  }

  .pt-schedule-head-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .pt-form-2col {
    grid-template-columns: 1fr;
  }

  .pt-wage-card-box,
  .pt-lab-display-container {
    padding: 20px;
  }

  .pt-banner-card {
    padding: 20px;
  }

  .pt-banner-text-col {
    padding: 16px 0;
  }

  /* Mobile Sticky Bottom Quick Action Bar */
  .pt-mobile-bottom-bar {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 990;
    background: rgba(9, 10, 13, 0.96);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid var(--pt-border-gold);
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
    gap: 8px;
    box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.6);
  }

  .pt-mobile-bar-btn {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 44px;
    border-radius: var(--pt-radius-pill);
    font-size: 13px;
    font-weight: 800;
    text-decoration: none;
    cursor: pointer;
    border: none;
    white-space: nowrap;
  }

  .pt-mobile-bar-btn.pt-bar-call {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .pt-mobile-bar-btn.pt-bar-tour {
    background: rgba(255, 51, 75, 0.15);
    color: var(--pt-gold);
    border: 1px solid rgba(255, 51, 75, 0.35);
  }

  .pt-mobile-bar-btn.pt-bar-apply {
    background: linear-gradient(135deg, #ff334b 0%, #d81b32 100%);
    color: #ffffff;
    font-weight: 900;
    box-shadow: 0 2px 10px rgba(255, 51, 75, 0.4);
  }
}

@media (max-width: 480px) {
  .pt-wrap {
    width: calc(100% - 24px);
  }

  .pt-hero-buttons {
    flex-direction: column;
  }

  .pt-btn-hero {
    width: 100%;
  }

  .pt-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .pt-lab-tabs-nav {
    grid-template-columns: 1fr;
  }

  .pt-lab-nav-item {
    border-right: none;
    border-bottom: 1px solid var(--pt-border);
  }

  .pt-wage-trade-tabs {
    gap: 6px;
  }

  .pt-wage-tab {
    font-size: 12px;
    padding: 8px 14px;
  }

  .pt-stat-hourly {
    font-size: 30px;
  }
}

/* ==========================================================================
   BASE FORM OPTIONS & FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.pt-site .pt-form-group select option {
  background: var(--pt-bg-card);
  color: var(--pt-text-main);
}

.pt-site .pt-footer-bottom {
  padding-bottom: 92px;
}

@media (max-width: 768px) {
  .pt-site .pt-footer-bottom {
    padding-bottom: 96px;
  }
}

/* ==========================================================================
   DARK MOOD SUPPORT & POLISH
   ========================================================================== */
:root[data-theme-mood="dark"] .pt-site,
:root[data-theme-mood="dark"] .demo-canvas .pt-site,
html.dark .pt-site,
html.dark .demo-canvas .pt-site {
  --pt-bg: var(--theme-bg-base, #090a0d);
  --pt-bg-surface: var(--theme-bg-surface, #101318);
  --pt-bg-card: var(--theme-bg-card, #151922);
  --pt-bg-card-hover: var(--theme-bg-card-hover, #1c222e);
  --pt-text-main: var(--theme-text-primary, #f8fafc);
  --pt-text-muted: var(--theme-text-secondary, #cbd5e1);
  --pt-text-light: var(--theme-text-muted, #94a3b8);
  --pt-border: var(--theme-border, rgba(255, 255, 255, 0.1));
  --pt-green: #22c55e;
  --pt-logo-core: var(--pt-bg, #090a0d);
  color-scheme: dark;
  background-color: var(--pt-bg);
  color: var(--pt-text-main);
}

:root[data-theme-mood="dark"] .pt-site .pt-header,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-header,
html.dark .pt-site .pt-header {
  background: color-mix(in srgb, var(--pt-bg) 92%, transparent);
  border-bottom-color: var(--pt-border);
}

:root[data-theme-mood="dark"] .pt-site .pt-header.scrolled,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-header.scrolled,
html.dark .pt-site .pt-header.scrolled {
  background: color-mix(in srgb, var(--pt-bg) 97%, transparent);
}

:root[data-theme-mood="dark"] .pt-site .pt-stats-bar,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-stats-bar,
:root[data-theme-mood="dark"] .pt-site .pt-wage-section,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-wage-section,
:root[data-theme-mood="dark"] .pt-site .pt-journey-section,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-journey-section,
:root[data-theme-mood="dark"] .pt-site .pt-footer,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-footer,
html.dark .pt-site .pt-stats-bar,
html.dark .pt-site .pt-wage-section,
html.dark .pt-site .pt-journey-section,
html.dark .pt-site .pt-footer {
  background: var(--pt-bg-surface);
  border-color: var(--pt-border);
}

:root[data-theme-mood="dark"] .pt-site .pt-labs-section,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-labs-section,
html.dark .pt-site .pt-labs-section {
  background: var(--pt-bg);
}

:root[data-theme-mood="dark"] .pt-site .pt-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-card,
:root[data-theme-mood="dark"] .pt-site .pt-wage-numbers-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-wage-numbers-card,
:root[data-theme-mood="dark"] .pt-site .pt-wage-details-block,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-wage-details-block,
:root[data-theme-mood="dark"] .pt-site .pt-lab-meta-box,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-lab-meta-box,
:root[data-theme-mood="dark"] .pt-site .pt-advantage-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-advantage-card,
:root[data-theme-mood="dark"] .pt-site .pt-payment-options-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-payment-options-card,
:root[data-theme-mood="dark"] .pt-site .pt-mobile-drawer,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-mobile-drawer,
:root[data-theme-mood="dark"] .pt-site .pt-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-modal-card,
html.dark .pt-site .pt-card,
html.dark .pt-site .pt-wage-numbers-card,
html.dark .pt-site .pt-wage-details-block,
html.dark .pt-site .pt-lab-meta-box,
html.dark .pt-site .pt-advantage-card,
html.dark .pt-site .pt-payment-options-card,
html.dark .pt-site .pt-mobile-drawer,
html.dark .pt-site .pt-modal-card {
  background: var(--pt-bg-surface);
  border-color: var(--pt-border);
}

:root[data-theme-mood="dark"] .pt-site .pt-advantage-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-advantage-card,
:root[data-theme-mood="dark"] .pt-site .pt-payment-options-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-payment-options-card,
:root[data-theme-mood="dark"] .pt-site .pt-modal-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-modal-card,
html.dark .pt-site .pt-advantage-card,
html.dark .pt-site .pt-payment-options-card,
html.dark .pt-site .pt-modal-card {
  border-color: var(--pt-border-gold);
}

:root[data-theme-mood="dark"] .pt-site .pt-lab-tabs-nav,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-lab-tabs-nav,
:root[data-theme-mood="dark"] .pt-site .pt-sched-table th,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-sched-table th,
html.dark .pt-site .pt-lab-tabs-nav,
html.dark .pt-site .pt-sched-table th {
  background: var(--pt-bg-surface);
  border-bottom-color: var(--pt-border);
}

:root[data-theme-mood="dark"] .pt-site .pt-faq-card.open,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-faq-card.open,
html.dark .pt-site .pt-faq-card.open {
  background: var(--pt-bg-card-hover);
  border-color: var(--pt-border-gold);
}

:root[data-theme-mood="dark"] .pt-site .pt-banner-card,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-banner-card,
html.dark .pt-site .pt-banner-card {
  background: linear-gradient(135deg, var(--pt-bg-card) 0%, var(--pt-bg-surface) 100%);
}

:root[data-theme-mood="dark"] .pt-site .pt-progress-dial::before,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-progress-dial::before,
html.dark .pt-site .pt-progress-dial::before {
  background: var(--pt-bg-surface);
}

:root[data-theme-mood="dark"] .pt-site .pt-form-group input,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-form-group input,
:root[data-theme-mood="dark"] .pt-site .pt-form-group select,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-form-group select,
html.dark .pt-site .pt-form-group input,
html.dark .pt-site .pt-form-group select {
  background: var(--pt-bg);
  color: var(--pt-text-main);
  border-color: var(--pt-border);
}

:root[data-theme-mood="dark"] .pt-site .pt-modal-backdrop,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-modal-backdrop,
html.dark .pt-site .pt-modal-backdrop {
  background: rgba(4, 6, 10, 0.82);
}

:root[data-theme-mood="dark"] .pt-site .pt-mobile-bottom-bar,
:root[data-theme-mood="dark"] .demo-canvas .pt-site .pt-mobile-bottom-bar,
html.dark .pt-site .pt-mobile-bottom-bar {
  background: color-mix(in srgb, var(--pt-bg) 95%, transparent);
}

/* ==========================================================================
   LIGHT MOOD SUPPORT (HIGH-CONTRAST INDUSTRIAL DAYLIGHT)
   ========================================================================== */
:root[data-theme-mood="light"] .pt-site,
:root[data-theme-mood="light"] .demo-canvas .pt-site,
html.light .pt-site,
html.light .demo-canvas .pt-site {
  --pt-bg: var(--theme-bg-base, #f8fafc);
  --pt-bg-surface: var(--theme-bg-surface, #f1f5f9);
  --pt-bg-card: var(--theme-bg-card, #ffffff);
  --pt-bg-card-hover: var(--theme-bg-card-hover, #f8fafc);
  --pt-text-main: var(--theme-text-primary, #0f172a);
  --pt-text-muted: var(--theme-text-secondary, #334155);
  --pt-text-light: var(--theme-text-muted, #475569);
  --pt-border: var(--theme-border, rgba(15, 23, 42, 0.12));
  --pt-gold: #dc263e;
  --pt-gold-light: #e11d48;
  --pt-gold-glow: rgba(220, 38, 62, 0.22);
  --pt-border-gold: rgba(220, 38, 62, 0.34);
  --pt-green: #15803d;
  --pt-btn-contrast: #ffffff;
  --pt-logo-core: #ffffff;
  color-scheme: light;
  background-color: var(--pt-bg);
  color: var(--pt-text-main);
}

/* Restore accent utility colors over global light-mood heading/strong rules */
:root[data-theme-mood="light"] .pt-site .text-gold,
:root[data-theme-mood="light"] .demo-canvas .pt-site .text-gold,
:root[data-theme-mood="light"] .demo-canvas .pt-site h1 .text-gold,
:root[data-theme-mood="light"] .demo-canvas .pt-site h2 .text-gold,
:root[data-theme-mood="light"] .demo-canvas .pt-site h3 .text-gold,
:root[data-theme-mood="light"] .demo-canvas .pt-site strong.text-gold,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-footer-col h4,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-card h4,
html.light .pt-site .text-gold,
html.light .pt-site .pt-footer-col h4,
html.light .pt-site .pt-modal-card h4 {
  color: var(--pt-gold) !important;
}

:root[data-theme-mood="light"] .pt-site .text-green,
:root[data-theme-mood="light"] .demo-canvas .pt-site .text-green,
:root[data-theme-mood="light"] .demo-canvas .pt-site strong.text-green,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-growth-tag,
html.light .pt-site .text-green,
html.light .pt-site .pt-growth-tag {
  color: var(--pt-green, #15803d) !important;
}

/* Light Header, Buttons & Mobile Drawer */
:root[data-theme-mood="light"] .pt-site .pt-header,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-header,
html.light .pt-site .pt-header {
  background: rgba(255, 255, 255, 0.94) !important;
  border-bottom: 1px solid var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-header.scrolled,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-header.scrolled,
html.light .pt-site .pt-header.scrolled {
  background: rgba(255, 255, 255, 0.98) !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .pt-site .pt-brand-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-brand-title,
html.light .pt-site .pt-brand-title {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-nav-link,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-nav-link,
html.light .pt-site .pt-nav-link {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-nav-link:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-nav-link:hover,
:root[data-theme-mood="light"] .pt-site .pt-nav-link.active,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-nav-link.active,
html.light .pt-site .pt-nav-link:hover,
html.light .pt-site .pt-nav-link.active {
  color: var(--pt-gold);
}

:root[data-theme-mood="light"] .pt-site .pt-btn-dark,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-btn-dark,
html.light .pt-site .pt-btn-dark {
  background: #ffffff;
  color: var(--pt-text-main);
  border-color: rgba(15, 23, 42, 0.22);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
}

:root[data-theme-mood="light"] .pt-site .pt-btn-dark:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-btn-dark:hover,
html.light .pt-site .pt-btn-dark:hover {
  background: #f1f5f9;
  border-color: var(--pt-gold);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-mobile-toggle,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-mobile-toggle,
html.light .pt-site .pt-mobile-toggle {
  background: rgba(15, 23, 42, 0.05);
  color: var(--pt-text-main);
  border-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-mobile-overlay,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-mobile-overlay,
html.light .pt-site .pt-mobile-overlay {
  background: rgba(15, 23, 42, 0.45);
}

:root[data-theme-mood="light"] .pt-site .pt-mobile-drawer,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-mobile-drawer,
html.light .pt-site .pt-mobile-drawer {
  background: var(--pt-bg-card) !important;
  box-shadow: -12px 0 36px rgba(15, 23, 42, 0.14);
}

:root[data-theme-mood="light"] .pt-site .pt-drawer-close,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-drawer-close,
html.light .pt-site .pt-drawer-close {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-drawer-link,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-drawer-link,
html.light .pt-site .pt-drawer-link {
  color: var(--pt-text-main);
  background: rgba(15, 23, 42, 0.04);
}

:root[data-theme-mood="light"] .pt-site .pt-drawer-link:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-drawer-link:hover,
html.light .pt-site .pt-drawer-link:hover {
  background: color-mix(in srgb, var(--pt-gold) 12%, #ffffff);
  color: var(--pt-gold);
}

/* Light Hero & Floating Dashboard Cards */
:root[data-theme-mood="light"] .pt-site .pt-hero-section,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-section,
html.light .pt-site .pt-hero-section {
  background:
    radial-gradient(circle at 82% 18%, color-mix(in srgb, var(--pt-gold) 12%, transparent) 0%, transparent 56%),
    radial-gradient(circle at 10% 82%, rgba(14, 165, 233, 0.08) 0%, transparent 50%),
    linear-gradient(180deg, #ffffff 0%, var(--pt-bg) 100%);
}

:root[data-theme-mood="light"] .pt-site .pt-hero-bg-grid,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-bg-grid,
html.light .pt-site .pt-hero-bg-grid {
  background-image:
    linear-gradient(rgba(15, 23, 42, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15, 23, 42, 0.045) 1px, transparent 1px);
}

:root[data-theme-mood="light"] .pt-site .pt-hero-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-badge,
:root[data-theme-mood="light"] .pt-site .pt-sec-tag,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-sec-tag,
html.light .pt-site .pt-hero-badge,
html.light .pt-site .pt-sec-tag {
  background: color-mix(in srgb, var(--pt-gold) 10%, #ffffff);
  border-color: color-mix(in srgb, var(--pt-gold) 30%, transparent);
}

:root[data-theme-mood="light"] .pt-site .pt-hero-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-title,
:root[data-theme-mood="light"] .pt-site .pt-section-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-section-title,
html.light .pt-site .pt-hero-title,
html.light .pt-site .pt-section-title {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-hero-desc,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-desc,
html.light .pt-site .pt-hero-desc {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-chip,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-chip,
html.light .pt-site .pt-chip {
  background: #ffffff;
  border-color: rgba(15, 23, 42, 0.14);
  color: var(--pt-text-main);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .pt-site .pt-hero-photo-wrap,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-photo-wrap,
html.light .pt-site .pt-hero-photo-wrap {
  border-color: var(--pt-border-gold);
  box-shadow: 0 20px 46px rgba(15, 23, 42, 0.15);
}

:root[data-theme-mood="light"] .pt-site .pt-hero-overlay-gradient,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-overlay-gradient,
html.light .pt-site .pt-hero-overlay-gradient {
  background: linear-gradient(180deg, rgba(15, 23, 42, 0) 48%, rgba(15, 23, 42, 0.55) 100%);
}

:root[data-theme-mood="light"] .pt-site .pt-hero-live-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hero-live-badge,
html.light .pt-site .pt-hero-live-badge {
  background: rgba(255, 255, 255, 0.94) !important;
  color: var(--pt-text-main) !important;
  border-color: var(--pt-border-gold);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14);
}

:root[data-theme-mood="light"] .pt-site .pt-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-card,
html.light .pt-site .pt-card {
  background: var(--pt-bg-card) !important;
  border-color: var(--pt-border);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.07);
}

:root[data-theme-mood="light"] .pt-site .pt-progress-dial,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-progress-dial,
html.light .pt-site .pt-progress-dial {
  background: conic-gradient(var(--pt-gold) 0% 78%, #e2e8f0 78% 100%);
}

:root[data-theme-mood="light"] .pt-site .pt-progress-dial::before,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-progress-dial::before,
html.light .pt-site .pt-progress-dial::before {
  background: var(--pt-bg-card);
}

:root[data-theme-mood="light"] .pt-site .pt-progress-dial strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-progress-dial strong,
:root[data-theme-mood="light"] .pt-site .pt-lab-info strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-info strong,
:root[data-theme-mood="light"] .pt-site .pt-cohort-head strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-cohort-head strong,
html.light .pt-site .pt-progress-dial strong,
html.light .pt-site .pt-lab-info strong,
html.light .pt-site .pt-cohort-head strong {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-checklist-mini,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-checklist-mini,
:root[data-theme-mood="light"] .pt-site .pt-feed-author p,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-feed-author p,
:root[data-theme-mood="light"] .pt-site .pt-certs-list,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-certs-list,
html.light .pt-site .pt-checklist-mini,
html.light .pt-site .pt-feed-author p,
html.light .pt-site .pt-certs-list {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-btn-mini,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-btn-mini,
html.light .pt-site .pt-btn-mini {
  background: color-mix(in srgb, var(--pt-gold) 10%, #ffffff);
  border-color: var(--pt-border-gold);
  color: var(--pt-gold);
}

:root[data-theme-mood="light"] .pt-site .pt-btn-mini:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-btn-mini:hover,
html.light .pt-site .pt-btn-mini:hover {
  background: var(--pt-gold);
  color: var(--pt-btn-contrast, #ffffff);
}

/* Light Stats Bar, Why Choose & Program Cards */
:root[data-theme-mood="light"] .pt-site .pt-stats-bar,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-stats-bar,
html.light .pt-site .pt-stats-bar {
  background: var(--pt-bg-surface) !important;
  border-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-stat-item strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-stat-item strong,
:root[data-theme-mood="light"] .pt-site .pt-why-card h3,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-why-card h3,
:root[data-theme-mood="light"] .pt-site .pt-prog-name,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-prog-name,
html.light .pt-site .pt-stat-item strong,
html.light .pt-site .pt-why-card h3,
html.light .pt-site .pt-prog-name {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-why-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-why-card,
:root[data-theme-mood="light"] .pt-site .pt-prog-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-prog-card,
:root[data-theme-mood="light"] .pt-site .pt-inst-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-inst-card,
:root[data-theme-mood="light"] .pt-site .pt-outcome-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-outcome-card,
:root[data-theme-mood="light"] .pt-site .pt-test-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-test-card,
:root[data-theme-mood="light"] .pt-site .pt-price-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-price-card,
html.light .pt-site .pt-why-card,
html.light .pt-site .pt-prog-card,
html.light .pt-site .pt-inst-card,
html.light .pt-site .pt-outcome-card,
html.light .pt-site .pt-test-card,
html.light .pt-site .pt-price-card {
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .pt-site .pt-prog-card:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-prog-card:hover,
html.light .pt-site .pt-prog-card:hover {
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.1);
}

:root[data-theme-mood="light"] .pt-site .pt-why-icon-box,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-why-icon-box,
:root[data-theme-mood="light"] .pt-site .pt-j-num-circle,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-j-num-circle,
:root[data-theme-mood="light"] .pt-site .pt-e-icon,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-e-icon,
:root[data-theme-mood="light"] .pt-site .pt-test-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-test-badge,
html.light .pt-site .pt-why-icon-box,
html.light .pt-site .pt-j-num-circle,
html.light .pt-site .pt-e-icon,
html.light .pt-site .pt-test-badge {
  background: color-mix(in srgb, var(--pt-gold) 10%, #ffffff);
}

:root[data-theme-mood="light"] .pt-site .pt-prog-category-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-prog-category-badge,
html.light .pt-site .pt-prog-category-badge {
  background: rgba(15, 23, 42, 0.86);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.22);
}

:root[data-theme-mood="light"] .pt-site .pt-prog-meta-row,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-prog-meta-row,
html.light .pt-site .pt-prog-meta-row {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-prog-wage-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-prog-wage-badge,
html.light .pt-site .pt-prog-wage-badge {
  background: color-mix(in srgb, var(--pt-gold) 8%, #ffffff);
  border-color: color-mix(in srgb, var(--pt-gold) 24%, transparent);
  color: var(--pt-text-main);
}

/* Light Wage Estimator Widget */
:root[data-theme-mood="light"] .pt-site .pt-wage-section,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-section,
html.light .pt-site .pt-wage-section {
  background: var(--pt-bg-surface) !important;
}

:root[data-theme-mood="light"] .pt-site .pt-wage-card-box,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-card-box,
html.light .pt-site .pt-wage-card-box {
  background: var(--pt-bg-card);
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-trade-tabs,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-trade-tabs,
html.light .pt-site .pt-wage-trade-tabs {
  border-bottom-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-tab,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-tab,
html.light .pt-site .pt-wage-tab {
  background: #f1f5f9;
  border-color: var(--pt-border);
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-tab:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-tab:hover,
html.light .pt-site .pt-wage-tab:hover {
  background: #ffffff;
  border-color: var(--pt-gold);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-tab.active,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-tab.active,
html.light .pt-site .pt-wage-tab.active {
  color: var(--pt-btn-contrast, #ffffff);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-tier-buttons,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-tier-buttons,
html.light .pt-site .pt-wage-tier-buttons {
  background: #f1f5f9 !important;
  border-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-tier-btn,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tier-btn,
html.light .pt-site .pt-tier-btn {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-tier-btn:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tier-btn:hover,
html.light .pt-site .pt-tier-btn:hover {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-tier-btn.active,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tier-btn.active,
html.light .pt-site .pt-tier-btn.active {
  background: #ffffff;
  color: var(--pt-gold);
  border: 1px solid var(--pt-border-gold);
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-numbers-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-numbers-card,
:root[data-theme-mood="light"] .pt-site .pt-wage-details-block,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-details-block,
html.light .pt-site .pt-wage-numbers-card,
html.light .pt-site .pt-wage-details-block {
  background: #f8fafc !important;
  border-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-title,
:root[data-theme-mood="light"] .pt-site .pt-stat-annual strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-stat-annual strong,
:root[data-theme-mood="light"] .pt-site .pt-wage-mini-metric strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-mini-metric strong,
:root[data-theme-mood="light"] .pt-site .pt-wage-details-block h4,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-details-block h4,
html.light .pt-site .pt-wage-title,
html.light .pt-site .pt-stat-annual strong,
html.light .pt-site .pt-wage-mini-metric strong,
html.light .pt-site .pt-wage-details-block h4 {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-stat-annual,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-stat-annual,
:root[data-theme-mood="light"] .pt-site .pt-wage-cert-pills li,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-cert-pills li,
html.light .pt-site .pt-stat-annual,
html.light .pt-site .pt-wage-cert-pills li {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-hero-stat,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-hero-stat,
html.light .pt-site .pt-wage-hero-stat {
  background: color-mix(in srgb, var(--pt-gold) 7%, #ffffff);
  border-color: color-mix(in srgb, var(--pt-gold) 26%, transparent);
}

:root[data-theme-mood="light"] .pt-site .pt-wage-mini-metric,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-wage-mini-metric,
html.light .pt-site .pt-wage-mini-metric {
  background: #ffffff;
  border-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-hiring-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-hiring-badge,
html.light .pt-site .pt-hiring-badge {
  background: #ffffff;
  border-color: rgba(15, 23, 42, 0.14);
  color: var(--pt-text-main);
}

/* Light Lab Spaces Explorer */
:root[data-theme-mood="light"] .pt-site .pt-labs-section,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-labs-section,
html.light .pt-site .pt-labs-section {
  background: var(--pt-bg) !important;
}

:root[data-theme-mood="light"] .pt-site .pt-lab-explorer-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-explorer-card,
html.light .pt-site .pt-lab-explorer-card {
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.07);
}

:root[data-theme-mood="light"] .pt-site .pt-lab-tabs-nav,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-tabs-nav,
html.light .pt-site .pt-lab-tabs-nav {
  background: #f1f5f9 !important;
  border-bottom-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-lab-nav-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-nav-title,
html.light .pt-site .pt-lab-nav-title {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-lab-nav-item.active,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-nav-item.active,
html.light .pt-site .pt-lab-nav-item.active {
  background: #ffffff;
  border-bottom-color: var(--pt-gold);
}

:root[data-theme-mood="light"] .pt-site .pt-lab-nav-item.active .pt-lab-nav-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-nav-item.active .pt-lab-nav-title,
:root[data-theme-mood="light"] .pt-site .pt-lab-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-title,
:root[data-theme-mood="light"] .pt-site .pt-lab-meta-box strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-meta-box strong,
html.light .pt-site .pt-lab-nav-item.active .pt-lab-nav-title,
html.light .pt-site .pt-lab-title,
html.light .pt-site .pt-lab-meta-box strong {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-lab-photo-frame,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-photo-frame,
html.light .pt-site .pt-lab-photo-frame {
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.14);
}

:root[data-theme-mood="light"] .pt-site .pt-lab-photo-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-photo-badge,
html.light .pt-site .pt-lab-photo-badge {
  background: rgba(15, 23, 42, 0.88);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.22);
}

:root[data-theme-mood="light"] .pt-site .pt-equip-tag,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-equip-tag,
html.light .pt-site .pt-equip-tag {
  background: #f1f5f9;
  border-color: var(--pt-border);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-lab-meta-box,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-lab-meta-box,
html.light .pt-site .pt-lab-meta-box {
  background: #f8fafc !important;
  border-color: var(--pt-border);
}

/* Light Journey, Schedule, Instructors & Outcomes */
:root[data-theme-mood="light"] .pt-site .pt-journey-section,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-journey-section,
html.light .pt-site .pt-journey-section {
  background: var(--pt-bg-surface) !important;
  border-top: 1px solid var(--pt-border);
  border-bottom: 1px solid var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-j-step h4,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-j-step h4,
:root[data-theme-mood="light"] .pt-site .pt-e-step h4,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-e-step h4,
:root[data-theme-mood="light"] .pt-site .pt-inst-body h3,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-inst-body h3,
:root[data-theme-mood="light"] .pt-site .pt-adv-list li,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-adv-list li,
:root[data-theme-mood="light"] .pt-site .pt-donut-gauge strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-donut-gauge strong,
html.light .pt-site .pt-j-step h4,
html.light .pt-site .pt-e-step h4,
html.light .pt-site .pt-inst-body h3,
html.light .pt-site .pt-adv-list li,
html.light .pt-site .pt-donut-gauge strong {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-j-line,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-j-line,
html.light .pt-site .pt-j-line {
  background: #cbd5e1;
}

:root[data-theme-mood="light"] .pt-site .pt-schedule-tab-pills,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-schedule-tab-pills,
html.light .pt-site .pt-schedule-tab-pills {
  background: #f1f5f9;
  border-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-tab-pill,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tab-pill,
html.light .pt-site .pt-tab-pill {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-tab-pill.active,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tab-pill.active,
html.light .pt-site .pt-tab-pill.active {
  background: var(--pt-gold);
  color: var(--pt-btn-contrast, #ffffff);
}

:root[data-theme-mood="light"] .pt-site .pt-table-container,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-table-container,
html.light .pt-site .pt-table-container {
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .pt-site .pt-sched-table th,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-sched-table th,
html.light .pt-site .pt-sched-table th {
  background: #f1f5f9 !important;
  color: var(--pt-gold);
  border-bottom-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-sched-table td,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-sched-table td,
html.light .pt-site .pt-sched-table td {
  color: var(--pt-text-muted);
  border-bottom-color: rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .pt-site .pt-td-time,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-td-time,
html.light .pt-site .pt-td-time {
  color: var(--pt-text-main) !important;
}

:root[data-theme-mood="light"] .pt-site .pt-inst-spec,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-inst-spec,
html.light .pt-site .pt-inst-spec {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-inst-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-inst-badge,
html.light .pt-site .pt-inst-badge {
  background: #f1f5f9;
  border: 1px solid var(--pt-border);
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-advantage-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-advantage-card,
:root[data-theme-mood="light"] .pt-site .pt-payment-options-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-payment-options-card,
html.light .pt-site .pt-advantage-card,
html.light .pt-site .pt-payment-options-card {
  background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%) !important;
  border-color: var(--pt-border-gold);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.07);
}

:root[data-theme-mood="light"] .pt-site .pt-v-bar,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-v-bar,
html.light .pt-site .pt-v-bar {
  background: #e2e8f0;
}

:root[data-theme-mood="light"] .pt-site .pt-v-bar.active,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-v-bar.active,
html.light .pt-site .pt-v-bar.active {
  background: var(--pt-gold);
}

:root[data-theme-mood="light"] .pt-site .pt-donut-gauge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-donut-gauge,
html.light .pt-site .pt-donut-gauge {
  border-color: #e2e8f0;
  border-top-color: var(--pt-gold);
  border-right-color: var(--pt-gold);
  border-bottom-color: var(--pt-gold);
}

:root[data-theme-mood="light"] .pt-site .pt-logo-badge,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-logo-badge,
html.light .pt-site .pt-logo-badge {
  background: #f1f5f9;
  border: 1px solid var(--pt-border);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-e-arrow,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-e-arrow,
html.light .pt-site .pt-e-arrow {
  color: #94a3b8;
}

/* Light Testimonials, Pricing, FAQs, Banner & Footer */
:root[data-theme-mood="light"] .pt-site .pt-test-quote,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-test-quote,
:root[data-theme-mood="light"] .pt-site .pt-tier-list li,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tier-list li,
html.light .pt-site .pt-test-quote,
html.light .pt-site .pt-tier-list li {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-test-author-row strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-test-author-row strong,
:root[data-theme-mood="light"] .pt-site .pt-tier-title,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tier-title,
:root[data-theme-mood="light"] .pt-site .pt-tier-amount strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-tier-amount strong,
:root[data-theme-mood="light"] .pt-site .pt-pay-list strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-pay-list strong,
:root[data-theme-mood="light"] .pt-site .pt-faq-q,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-faq-q,
:root[data-theme-mood="light"] .pt-site .pt-banner-text-col h2,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-banner-text-col h2,
html.light .pt-site .pt-test-author-row strong,
html.light .pt-site .pt-tier-title,
html.light .pt-site .pt-tier-amount strong,
html.light .pt-site .pt-pay-list strong,
html.light .pt-site .pt-faq-q,
html.light .pt-site .pt-banner-text-col h2 {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-price-card.best-value,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-price-card.best-value,
html.light .pt-site .pt-price-card.best-value {
  box-shadow: 0 14px 36px color-mix(in srgb, var(--pt-gold) 18%, rgba(15, 23, 42, 0.08));
}

:root[data-theme-mood="light"] .pt-site .pt-faq-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-faq-card,
html.light .pt-site .pt-faq-card {
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
}

:root[data-theme-mood="light"] .pt-site .pt-faq-card:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-faq-card:hover,
html.light .pt-site .pt-faq-card:hover {
  border-color: rgba(15, 23, 42, 0.24);
}

:root[data-theme-mood="light"] .pt-site .pt-faq-card.open,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-faq-card.open,
html.light .pt-site .pt-faq-card.open {
  background: #ffffff !important;
  border-color: var(--pt-border-gold);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.07);
}

:root[data-theme-mood="light"] .pt-site .pt-faq-a,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-faq-a,
html.light .pt-site .pt-faq-a {
  border-top-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-banner-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-banner-card,
html.light .pt-site .pt-banner-card {
  background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
  border-color: var(--pt-border-gold);
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.1);
}

:root[data-theme-mood="light"] .pt-site .pt-footer,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-footer,
html.light .pt-site .pt-footer {
  background: var(--pt-bg-surface) !important;
  border-top-color: var(--pt-border);
}

:root[data-theme-mood="light"] .pt-site .pt-footer-socials a,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-footer-socials a,
html.light .pt-site .pt-footer-socials a {
  background: #ffffff;
  border: 1px solid var(--pt-border);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-footer-socials a:hover,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-footer-socials a:hover,
html.light .pt-site .pt-footer-socials a:hover {
  background: var(--pt-gold);
  border-color: var(--pt-gold);
  color: var(--pt-btn-contrast, #ffffff);
}

:root[data-theme-mood="light"] .pt-site .pt-subscribe-form input,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-subscribe-form input,
html.light .pt-site .pt-subscribe-form input {
  background: #ffffff;
  border-color: rgba(15, 23, 42, 0.16);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-subscribe-form input::placeholder,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-subscribe-form input::placeholder,
html.light .pt-site .pt-subscribe-form input::placeholder {
  color: var(--pt-text-light);
}

:root[data-theme-mood="light"] .pt-site .pt-footer-bottom,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-footer-bottom,
html.light .pt-site .pt-footer-bottom {
  border-top-color: var(--pt-border);
}

/* Light Modals, Form Controls & Mobile Sticky Bar */
:root[data-theme-mood="light"] .pt-site .pt-modal-backdrop,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-backdrop,
html.light .pt-site .pt-modal-backdrop {
  background: rgba(15, 23, 42, 0.55) !important;
}

:root[data-theme-mood="light"] .pt-site .pt-modal-card,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-card,
html.light .pt-site .pt-modal-card {
  background: #ffffff !important;
  border-color: var(--pt-border-gold);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.18);
}

:root[data-theme-mood="light"] .pt-site .pt-modal-close,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-close,
html.light .pt-site .pt-modal-close {
  background: rgba(15, 23, 42, 0.07);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-modal-header h2,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-header h2,
:root[data-theme-mood="light"] .pt-site .pt-modal-meta-grid strong,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-meta-grid strong,
:root[data-theme-mood="light"] .pt-site .pt-modal-success h3,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-success h3,
html.light .pt-site .pt-modal-header h2,
html.light .pt-site .pt-modal-meta-grid strong,
html.light .pt-site .pt-modal-success h3 {
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-modal-meta-grid,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-meta-grid,
html.light .pt-site .pt-modal-meta-grid {
  background: #f8fafc;
  border-color: var(--pt-border);
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-modal-cert-list li,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-modal-cert-list li,
html.light .pt-site .pt-modal-cert-list li {
  color: var(--pt-text-muted);
}

:root[data-theme-mood="light"] .pt-site .pt-form-group input,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-form-group input,
:root[data-theme-mood="light"] .pt-site .pt-form-group select,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-form-group select,
html.light .pt-site .pt-form-group input,
html.light .pt-site .pt-form-group select {
  background: #f8fafc;
  border-color: rgba(15, 23, 42, 0.18);
  color: var(--pt-text-main);
}

:root[data-theme-mood="light"] .pt-site .pt-form-group select option,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-form-group select option,
html.light .pt-site .pt-form-group select option {
  background: #ffffff;
  color: #0f172a;
}

:root[data-theme-mood="light"] .pt-site .pt-mobile-bottom-bar,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-mobile-bottom-bar,
html.light .pt-site .pt-mobile-bottom-bar {
  background: rgba(255, 255, 255, 0.96) !important;
  border-top-color: var(--pt-border-gold);
  box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.1);
}

:root[data-theme-mood="light"] .pt-site .pt-mobile-bar-btn.pt-bar-call,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-mobile-bar-btn.pt-bar-call,
html.light .pt-site .pt-mobile-bar-btn.pt-bar-call {
  background: #f1f5f9;
  color: var(--pt-text-main);
  border-color: rgba(15, 23, 42, 0.16);
}

:root[data-theme-mood="light"] .pt-site .pt-mobile-bar-btn.pt-bar-tour,
:root[data-theme-mood="light"] .demo-canvas .pt-site .pt-mobile-bar-btn.pt-bar-tour,
html.light .pt-site .pt-mobile-bar-btn.pt-bar-tour {
  background: color-mix(in srgb, var(--pt-gold) 10%, #ffffff);
  color: var(--pt-gold);
  border-color: var(--pt-border-gold);
}

/* ==========================================================================
   THEME SELECTOR (PRESETS & CUSTOM BRAND ACCENTS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .pt-site {
  --pt-gold: var(--theme-accent-primary, #ff334b);
  --pt-gold-light: var(--theme-accent-primary-hover, #ff5c6f);
  --pt-gold-glow: var(--theme-accent-glow, rgba(255, 51, 75, 0.35));
  --pt-border-gold: color-mix(in srgb, var(--theme-accent-primary, #ff334b) 36%, transparent);
  --pt-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-btn-gold,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-seats-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-wage-tab.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-best-value-ribbon,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-mobile-bar-btn.pt-bar-apply {
  background: var(--theme-accent-gradient, linear-gradient(135deg, var(--pt-gold) 0%, var(--pt-gold-light) 100%));
  color: var(--pt-btn-contrast, #ffffff);
  border-color: var(--pt-gold);
  box-shadow: 0 4px 16px var(--pt-gold-glow);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-btn-gold:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-btn-learn-more:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-btn-mini:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-tab-pill.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-footer-socials a:hover {
  color: var(--pt-btn-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-hero-section {
  background:
    radial-gradient(circle at 80% 20%, color-mix(in srgb, var(--pt-gold) 15%, transparent) 0%, transparent 60%),
    radial-gradient(circle at 10% 80%, color-mix(in srgb, var(--theme-accent-secondary, var(--pt-gold)) 8%, transparent) 0%, transparent 50%);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-sec-tag,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-hero-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-why-icon-box,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-prog-wage-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-wage-hero-stat,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-tier-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-lab-nav-item.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-j-num-circle,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-e-icon,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-test-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-btn-mini,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-mobile-bar-btn.pt-bar-tour,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-drawer-link:hover {
  background: color-mix(in srgb, var(--pt-gold) 13%, transparent);
  border-color: var(--pt-border-gold);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-hero-photo-wrap,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-hero-live-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-prog-category-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .pt-site .pt-lab-photo-badge {
  border-color: var(--pt-border-gold);
}

/* ==========================================================================
   CUSTOM / IMMERSIVE BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .pt-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .pt-site,
:root[data-theme-bg-immersive="true"] .pt-site,
:root[data-theme-bg-immersive="true"] .demo-canvas .pt-site {
  --pt-bg: var(--theme-bg-base, var(--pt-bg));
  --pt-bg-surface: var(--theme-bg-surface, var(--pt-bg-surface));
  --pt-bg-card: var(--theme-bg-card, var(--pt-bg-card));
  --pt-bg-card-hover: var(--theme-bg-card-hover, var(--pt-bg-card-hover));
  --pt-border: var(--theme-border, var(--pt-border));
  background-color: var(--pt-bg);
}

:root[data-theme-bg-mode="custom"] .pt-site .pt-hero-section,
:root[data-theme-bg-immersive="true"] .pt-site .pt-hero-section {
  background:
    radial-gradient(circle at 80% 20%, color-mix(in srgb, var(--pt-gold) 14%, transparent) 0%, transparent 58%),
    transparent;
}

:root[data-theme-bg-mode="custom"] .pt-site .pt-stats-bar,
:root[data-theme-bg-mode="custom"] .pt-site .pt-wage-section,
:root[data-theme-bg-mode="custom"] .pt-site .pt-journey-section,
:root[data-theme-bg-mode="custom"] .pt-site .pt-footer,
:root[data-theme-bg-immersive="true"] .pt-site .pt-stats-bar,
:root[data-theme-bg-immersive="true"] .pt-site .pt-wage-section,
:root[data-theme-bg-immersive="true"] .pt-site .pt-journey-section,
:root[data-theme-bg-immersive="true"] .pt-site .pt-footer {
  background: var(--pt-bg-surface) !important;
}

:root[data-theme-bg-mode="custom"] .pt-site .pt-labs-section,
:root[data-theme-bg-immersive="true"] .pt-site .pt-labs-section {
  background: var(--pt-bg) !important;
}
`;
