import React, { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Box,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Gauge,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ruler,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Truck,
  UploadCloud,
  X,
} from "lucide-react";
import { imageUrl } from "../../assets/images";

// Asset Image Resolvers (all 7 real architectural concrete assets utilized)
const heroImg =
  imageUrl("Construction/terraform/hero.webp") ||
  "/images/Construction/terraform/hero.webp";
const structuralImg =
  imageUrl("Construction/terraform/structural.webp") ||
  "/images/Construction/terraform/structural.webp";
const foundationImg =
  imageUrl("Construction/terraform/foundation.webp") ||
  "/images/Construction/terraform/foundation.webp";
const architecturalImg =
  imageUrl("Construction/terraform/architectural.webp") ||
  "/images/Construction/terraform/architectural.webp";
const polishedImg =
  imageUrl("Construction/terraform/polished.webp") ||
  "/images/Construction/terraform/polished.webp";
const flatworkImg =
  imageUrl("Construction/terraform/flatwork.webp") ||
  "/images/Construction/terraform/flatwork.webp";
const stampedImg =
  imageUrl("Construction/terraform/stamped.webp") ||
  "/images/Construction/terraform/stamped.webp";

// Streamlined 6-item navigation for breathable desktop header
const navItems = [
  { label: "Mix Lab", id: "tf-lab" },
  { label: "Finishes", id: "tf-finishes" },
  { label: "Estimator", id: "tf-calculator" },
  { label: "Divisions", id: "tf-capabilities" },
  { label: "Archive", id: "tf-portfolio" },
  { label: "Dispatch", id: "tf-dispatch" },
];

// Hero Interactive Showcase Plates
const heroPlates = [
  {
    id: "mass",
    num: "01",
    label: "Mass Pour",
    code: "PL-01 // 3,400 CY",
    caption: "Continuous 28-Hour Mat Foundation • Zero Cold Joints",
    image: heroImg,
    targetId: "tf-lab",
    actionLabel: "Inspect MX-6500 Mix",
    mixId: "mass_pour",
  },
  {
    id: "board",
    num: "02",
    label: "Board-Formed",
    code: "PL-02 // 8,400 PSI SCC",
    caption: "Rough-Sawn Cedar Form Liners • Exposed Monolithic Walls",
    image: architecturalImg,
    targetId: "tf-finishes",
    actionLabel: "Open Finish Specimen",
    finishId: "board_form",
  },
  {
    id: "polished",
    num: "03",
    label: "Terrazzo Slab",
    code: "PL-03 // FF 65 / FL 50",
    caption: "Level 4 3000-Grit Diamond Ground Architectural Floor",
    image: polishedImg,
    targetId: "tf-finishes",
    actionLabel: "Inspect Terrazzo Spec",
    finishId: "polished",
  },
];

// 1. Concrete Mix Design & PSI Lab Options (with 4-stage curing curve & unit rate)
interface MixDesign {
  id: string;
  code: string;
  shortName: string;
  name: string;
  category: string;
  psi1Num: number;
  psi3Num: number;
  psi7Num: number;
  psi28Num: number;
  psi28: string;
  slump: string;
  wcRatio: string;
  aggregate: string;
  ratePerCy: number;
  desc: string;
}

const mixDesigns: MixDesign[] = [
  {
    id: "slab",
    code: "MX-4000",
    shortName: "MX-4000 Slab",
    name: "Post-Tensioned Architectural Slab",
    category: "Residential & Multi-Family",
    psi1Num: 1150,
    psi3Num: 2100,
    psi7Num: 2950,
    psi28Num: 4200,
    psi28: "4,200 PSI",
    slump: '4" – 5" Slump',
    wcRatio: "0.45 w/c",
    aggregate: '3/4" Washed River Rock / Type I/II Portland',
    ratePerCy: 195,
    desc: "Engineered for post-tensioned tendon reinforcement, minimal shrinkage cracking, and ultra-flat Somero laser screed finishing.",
  },
  {
    id: "mass_pour",
    code: "MX-6500",
    shortName: "MX-6500 Mass Mat",
    name: "High-Early Mass Mat Foundation",
    category: "Commercial & Heavy Industrial",
    psi1Num: 2100,
    psi3Num: 3650,
    psi7Num: 4850,
    psi28Num: 6850,
    psi28: "6,850 PSI",
    slump: '5" – 6" Superplasticized',
    wcRatio: "0.38 w/c",
    aggregate: "Micro-Silica Blend + #57 Crushed Granite",
    ratePerCy: 240,
    desc: "Thermal-controlled high-early mass pour formulation for tower crane pads, deep footings, and continuous mat foundations.",
  },
  {
    id: "board_formed",
    code: "MX-8000",
    shortName: "MX-8000 Arch SCC",
    name: "Self-Consolidating Architectural (SCC)",
    category: "Board-Formed Feature Walls",
    psi1Num: 2800,
    psi3Num: 4500,
    psi7Num: 6100,
    psi28Num: 8400,
    psi28: "8,400 PSI",
    slump: '8" – 10" Flow Spread',
    wcRatio: "0.32 w/c",
    aggregate: '3/8" Pea Gravel + Polycarboxylate Admixture',
    ratePerCy: 295,
    desc: "Ultra-fluid architectural mix filling intricate wood-grain form liners and recessed reveal joints without mechanical vibration.",
  },
  {
    id: "uhpc",
    code: "MX-11000",
    shortName: "MX-11000 UHPC",
    name: "Ultra-High Performance (UHPC)",
    category: "High-Rise Cores & Cantilevers",
    psi1Num: 3900,
    psi3Num: 6200,
    psi7Num: 8300,
    psi28Num: 11200,
    psi28: "11,200 PSI",
    slump: '9" Fluid Flow Spread',
    wcRatio: "0.26 w/c",
    aggregate: "Silica Fume, Steel Fiber Matrix, Nano-Additives",
    ratePerCy: 420,
    desc: "Impermeable, ductile structural concrete formulated for seismic tower cores, cantilevered slabs, and heavy transfer girders.",
  },
];

// 2. Architectural Finishes
const architecturalFinishes = [
  {
    id: "board_form",
    code: "FN-01",
    title: "Board-Formed Woodgrain",
    image: architecturalImg,
    sheen: "Matte Tactile Relief",
    scof: "0.78 SCOF",
    application: "Feature Walls, Facades, Monolithic Hearths",
    desc: "Cast against rough-sawn Douglas Fir or Cedar planks, transferring organic timber grain and architectural tie-holes into permanent monolithic stone.",
  },
  {
    id: "polished",
    code: "FN-02",
    title: "Diamond Polished Terrazzo",
    image: polishedImg,
    sheen: "Level 4 Gloss (3000 Grit)",
    scof: "0.62 SCOF",
    application: "Galleries, Showrooms, Modern Interiors",
    desc: "Progressive planetary diamond grinding exposes curated aggregate depth, densified with lithium silicate for a dust-proof architectural mirror finish.",
  },
  {
    id: "acid_etched",
    code: "FN-03",
    title: "Acid-Etched Architectural",
    image: flatworkImg,
    sheen: "Fine-Sand Limestone Matte",
    scof: "0.82 SCOF",
    application: "Civic Plazas, Courtyards, Entry Treads",
    desc: "Controlled micro-etching removes surface cement paste to reveal uniform fine quartz grains with a soft, natural cut-stone tactile feel.",
  },
  {
    id: "stamped_slate",
    code: "FN-04",
    title: "Stamped Ashlar Slate",
    image: stampedImg,
    sheen: "Satin Breathable Sealer",
    scof: "0.74 SCOF",
    application: "Estate Driveways, Pool Terraces, Patios",
    desc: "Deep-relief polyurethane texturing combined with integral iron oxide pigments and hand-applied antique release accents.",
  },
  {
    id: "broomed",
    code: "FN-05",
    title: "Commercial Linear Broom",
    image: foundationImg,
    sheen: "Directional Linear Grip",
    scof: "0.88 SCOF",
    application: "Loading Aprons, ADA Ramps, Walkways",
    desc: "Precision horsehair brooming creates uniform micro-channels engineered for heavy vehicular loads and all-weather traction.",
  },
];

// 3. Core Capabilities (2x2 Architectural Grid)
const coreServices = [
  {
    code: "DIV-01",
    title: "Structural & Mass Foundations",
    desc: "Continuous mass mat pours, deep grade beams, drilled pier caps, and post-tensioned structural podiums.",
    image: structuralImg,
    badge: "Structural",
    points: [
      "Somero S-22EZ laser-guided screed placement",
      "Real-time thermocouple hydration monitoring",
      "Continuous 32m–56m dual-boom pumping",
    ],
  },
  {
    code: "DIV-02",
    title: "Board-Formed Architectural Walls",
    desc: "Cast-in-place architectural walls with calibrated tie-hole grids, recessed shadow reveals, and crisp timber relief.",
    image: architecturalImg,
    badge: "Architectural",
    points: [
      "Self-consolidating architectural concrete (SCC)",
      "Custom CNC & rough-sawn cedar formwork",
      "Zero honeycomb surface guarantee",
    ],
  },
  {
    code: "DIV-03",
    title: "Super-Flat Industrial Slabs",
    desc: "VNA high-rack logistics floors, automated robotics slabs, and high-load industrial foundations.",
    image: polishedImg,
    badge: "Industrial",
    points: [
      "ASTM E1155 verified FF 65 / FL 50 flatness",
      "Armored steel & diamond dowel load joints",
      "Dry-shake metallic wear-resistant hardeners",
    ],
  },
  {
    code: "DIV-04",
    title: "Decorative & Polished Flatwork",
    desc: "Planetary diamond terrazzo polishing, salt-and-pepper exposure, acid-etched plazas, and architectural hardscapes.",
    image: stampedImg,
    badge: "Decorative",
    points: [
      "Level 1 to Level 4 progressive diamond polish",
      "UV-stable penetrating lithium densifiers",
      "Computer-dosed integral mineral colorants",
    ],
  },
];

// 4. Balanced 6-Project Archive (2 per filter category for symmetrical grids)
interface ConcreteProject {
  id: string;
  filterKey: "structural" | "architectural" | "flatwork";
  name: string;
  category: string;
  metric: string;
  image: string;
  specs: string;
  location: string;
  mixUsed: string;
  duration: string;
  highlights: string[];
}

const concretePortfolio: ConcreteProject[] = [
  {
    id: "helix-tower",
    filterKey: "structural",
    name: "The Helix Tower Mat Foundation",
    category: "Mass Structural",
    metric: "3,400 CY Continuous Pour • 28 Hours",
    image: heroImg,
    specs:
      "Dual 56m boom pumps • 6,500 PSI High-Early mix • Zero cold joints",
    location: "Metropolitan Financial District",
    mixUsed: "MX-6500 Thermal-Controlled Mat Mix",
    duration: "28-Hour Continuous Placement",
    highlights: [
      "340 ready-mix truck dispatches sequenced at 4-minute intervals",
      "Embedded digital thermal sensors maintaining <35°F core delta",
      "Exceeded 28-day ASTM C39 cylinder break targets at Day 11",
    ],
  },
  {
    id: "meridian-podium",
    filterKey: "structural",
    name: "Meridian Seismic Core & Podium",
    category: "Mass Structural",
    metric: "11,200 PSI UHPC Shear Core • 42 Floors",
    image: structuralImg,
    specs:
      "Self-climbing jump forms • Steel fiber UHPC • PTI Level 2 tendons",
    location: "Harbor Innovation District",
    mixUsed: "MX-11000 Ultra-High Performance",
    duration: "14 Weeks Core & Transfer Deck",
    highlights: [
      "4-day floor-to-floor hydraulic jump-form cycle schedule",
      "Post-tensioned 36-inch transfer slab spanning 64-foot lobby",
      "100% ultrasonic pulse velocity (UPV) density verification",
    ],
  },
  {
    id: "ridgeview-residence",
    filterKey: "architectural",
    name: "Ridgeview Cantilever Residence",
    category: "Architectural Cast",
    metric: "22-ft Free-Standing Board-Formed Walls",
    image: architecturalImg,
    specs:
      "Rough-sawn cedar liners • 8,400 PSI SCC • Calibrated tie-hole matrix",
    location: "Alpine Foothills",
    mixUsed: "MX-8000 Self-Consolidating Architectural",
    duration: "9 Weeks Formwork & Placement",
    highlights: [
      "Zero bugholes or honeycombing across 6,400 SF of exposed wall",
      'Laser-aligned 1/2" recessed architectural reveal bands',
      "Post-tensioned 16-foot cantilevered living terrace slab",
    ],
  },
  {
    id: "cascade-plaza",
    filterKey: "architectural",
    name: "Cascade Plaza & Sunken Amphitheater",
    category: "Architectural Hardscape",
    metric: "45,000 SF Acid-Etched & Integral Charcoal",
    image: stampedImg,
    specs:
      "Integral charcoal pigment • Hydronic snow-melt tubing embedded",
    location: "Civic Cultural Center",
    mixUsed: "MX-4000 Air-Entrained Freeze-Thaw Spec",
    duration: "10 Weeks Turnkey Concrete",
    highlights: [
      "Curved cast-in-place tiered amphitheater seating walls",
      "0.82 SCOF wet-traction acid-etched pedestrian promenade",
      "Integrated radiant snow-melt manifolds pressure-tested at 100 PSI",
    ],
  },
  {
    id: "aerotech-floor",
    filterKey: "flatwork",
    name: "AeroTech Robotics Logistics Floor",
    category: "Super-Flat Slab",
    metric: "180,000 SF Slab • FF 65 / FL 50",
    image: polishedImg,
    specs:
      "Laser screed placement • Level 3 diamond polish • Armored joints",
    location: "Logistics Airpark",
    mixUsed: "MX-4000 Low-Shrinkage Fiber Reinforced",
    duration: "6 Weeks Phased Placement",
    highlights: [
      "Third-party Dipstick® floor profiler verified FF 68 / FL 52 average",
      "Soff-Cut early-entry control joints cut within 3 hours of troweling",
      "Lithium silicate densified for 24/7 autonomous forklift traffic",
    ],
  },
  {
    id: "northport-apron",
    filterKey: "flatwork",
    name: "Northport Heavy Freight Apron",
    category: "Super-Flat Slab",
    metric: "115,000 SF 12\" Reinforced Apron",
    image: flatworkImg,
    specs:
      "Doweled expansion grid • 0.88 SCOF linear broom • 6,850 PSI",
    location: "Intermodal Port Terminal",
    mixUsed: "MX-6500 Heavy-Load Abrasion Spec",
    duration: "5 Weeks Phased Night Pours",
    highlights: [
      "Engineered for 110,000-lb container reach-stacker axle loads",
      "Epoxy-coated #5 rebar mat on 12-inch centers both ways",
      "Zero reflective cracking verified at 12-month warranty audit",
    ],
  },
];

// Calculator quick presets
const slabPresets = [
  { label: "Residential Slab", l: 40, w: 30, t: 4 },
  { label: "Commercial Pad", l: 80, w: 50, t: 6 },
  { label: "Warehouse Bay", l: 140, w: 80, t: 8 },
  { label: "Mat Foundation", l: 100, w: 80, t: 12 },
];

// Quick scope chips for Dispatch form
const dispatchScopeOptions = [
  "Mass Foundation",
  "Architectural Wall",
  "Super-Flat Slab",
  "Polished Flatwork",
];

// FAQs
const faqsList = [
  {
    q: "What is TerraForm's daily cubic yard placement and pump truck capacity?",
    a: "We operate a dedicated fleet of Putzmeister and Schwing boom pumps (32m to 56m) and place up to 1,500 cubic yards per day on single-shift pours, or 3,500+ cubic yards on continuous 24-hour mat foundation operations.",
  },
  {
    q: "How do you prevent cracking in architectural and polished concrete?",
    a: "We engineer low water-cement ratios (w/c < 0.38) with polycarboxylate superplasticizers, structural macro-fibers, early-entry Soff-Cut saw joints within 4 hours of finishing, and 7-day wet curing protocols.",
  },
  {
    q: "What floor flatness (FF) and floor levelness (FL) tolerances do you hit?",
    a: "Our Somero laser screed crews routinely achieve FF 50 to FF 75 and FL 40 to FL 60, verified under ASTM E1155 for automated warehousing and robotics facilities.",
  },
  {
    q: "Are your formwork and finishing superintendents ACI and PTI certified?",
    a: "Yes. Every field lead holds ACI Concrete Flatwork Finisher & Technician credentials, and our post-tensioning crews are certified to Post-Tensioning Institute (PTI) Level 2 standards.",
  },
];

interface QueuedSpec {
  key: "mix" | "finish" | "volume" | "division" | "archive";
  label: string;
  detail: string;
}

const clamp = (val: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isNaN(val) ? min : val));

export function TerraFormConcrete() {
  const [activePlate, setActivePlate] = useState(heroPlates[0]);
  const [activeMix, setActiveMix] = useState<MixDesign>(mixDesigns[0]);
  const [activeFinish, setActiveFinish] = useState(architecturalFinishes[0]);
  const [portfolioFilter, setPortfolioFilter] = useState<
    "all" | "structural" | "architectural" | "flatwork"
  >("all");
  const [selectedProject, setSelectedProject] =
    useState<ConcreteProject | null>(null);

  // Yardage Calculator States
  const [calcLength, setCalcLength] = useState(80);
  const [calcWidth, setCalcWidth] = useState(50);
  const [calcThickness, setCalcThickness] = useState(6);
  const [calcIncludePump, setCalcIncludePump] = useState(true);

  // Nav & Header States
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("tf-lab");

  // Multi-Spec Dispatch Builder & Form States
  const [queuedSpecs, setQueuedSpecs] = useState<QueuedSpec[]>([]);
  const [selectedScope, setSelectedScope] = useState<string>("Mass Foundation");
  const [pourProject, setPourProject] = useState("");
  const [pourContact, setPourContact] = useState("");
  const [pourEmail, setPourEmail] = useState("");
  const [pourDate, setPourDate] = useState("");
  const [pourNotes, setPourNotes] = useState("");
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    size: string;
  } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [pourSubmitted, setPourSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Ensure display & technical mono Google Fonts load reliably
  useEffect(() => {
    const id = "tf-concrete-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=IBM+Plex+Mono:wght@500;600;700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  // Today's ISO date for min attribute on date picker
  const minPourDate = useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 240) {
        setActiveNav(navItems[0].id);
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveNav(navItems[navItems.length - 1].id);
        return;
      }
      const threshold = 175;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          setActiveNav(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll & ESC handler for mobile drawer & project modal
  useEffect(() => {
    if (menuOpen || selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, selectedProject]);

  const scrollToId = (id: string) => {
    setMenuOpen(false);
    if (id === "tf-top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  // Non-destructive Dispatch Spec Queue (stacks mix + finish + volume without overwriting!)
  const queueSpecToDispatch = (spec: QueuedSpec, scopeHint?: string) => {
    setQueuedSpecs((prev) => {
      const filtered = prev.filter((item) => item.key !== spec.key);
      return [...filtered, spec];
    });
    if (scopeHint) setSelectedScope(scopeHint);
    setPourSubmitted(false);
    setSelectedProject(null);
    scrollToId("tf-dispatch");
  };

  const removeQueuedSpec = (key: QueuedSpec["key"]) => {
    setQueuedSpecs((prev) => prev.filter((item) => item.key !== key));
  };

  // Concrete Yardage Calculation (synced with activeMix)
  const yardageData = useMemo(() => {
    const rawVolumeCuFt = calcLength * calcWidth * (calcThickness / 12);
    const rawCubicYards = rawVolumeCuFt / 27;
    const finalYards = Math.ceil(rawCubicYards * 1.1 * 10) / 10;
    const trucks = Math.ceil(finalYards / 10);
    const rebarLbs = Math.round(
      calcLength *
        calcWidth *
        (calcThickness >= 8 ? 4.2 : calcThickness >= 6 ? 3.2 : 1.9)
    );
    const pourHours = Math.max(
      2,
      Math.ceil(finalYards / (calcIncludePump ? 65 : 28))
    );

    let pumpBoom = "32m Z-Boom Pump Truck";
    let pumpFee = 1450;
    if (calcLength > 100 || calcWidth > 100) {
      pumpBoom = "47m 5-Section RZ-Boom";
      pumpFee = 2250;
    }
    if (finalYards > 200) {
      pumpBoom = "56m Heavy Mast Boom Pump";
      pumpFee = 3400;
    }

    const materialAndPlace = finalYards * activeMix.ratePerCy;
    const rebarCost = rebarLbs * 1.35;
    const baseTotal =
      materialAndPlace + rebarCost + (calcIncludePump ? pumpFee : 0);
    const estLow = Math.round((baseTotal * 0.92) / 500) * 500;
    const estHigh = Math.round((baseTotal * 1.12) / 500) * 500;

    // Proportional blueprint box dimensions (max 100% x 100%)
    const maxDim = Math.max(calcLength, calcWidth, 1);
    const boxW = Math.max(26, Math.round((calcLength / maxDim) * 100));
    const boxH = Math.max(26, Math.round((calcWidth / maxDim) * 100));

    return {
      finalYards: finalYards.toFixed(1),
      trucks,
      rebarWeight: rebarLbs.toLocaleString(),
      pumpBoom: calcIncludePump ? pumpBoom : "Direct Chute Discharge",
      pourHours: `${pourHours}–${pourHours + 2} Hrs`,
      sqFt: (calcLength * calcWidth).toLocaleString(),
      estRange: `$${estLow.toLocaleString()} – $${estHigh.toLocaleString()}`,
      boxW,
      boxH,
    };
  }, [calcLength, calcWidth, calcThickness, calcIncludePump, activeMix]);

  const filterCounts = useMemo(
    () => ({
      all: concretePortfolio.length,
      structural: concretePortfolio.filter((p) => p.filterKey === "structural")
        .length,
      architectural: concretePortfolio.filter(
        (p) => p.filterKey === "architectural"
      ).length,
      flatwork: concretePortfolio.filter((p) => p.filterKey === "flatwork")
        .length,
    }),
    []
  );

  const filteredPortfolio = useMemo(() => {
    if (portfolioFilter === "all") return concretePortfolio;
    return concretePortfolio.filter((p) => p.filterKey === portfolioFilter);
  }, [portfolioFilter]);

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    const mb = file.size / (1024 * 1024);
    const size =
      mb >= 1
        ? `${mb.toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setAttachedFile({ name: file.name, size });
  };

  const handlePourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPourSubmitted(true);
  };

  const handleHeroPlateAction = () => {
    if (activePlate.mixId) {
      const targetMix = mixDesigns.find((m) => m.id === activePlate.mixId);
      if (targetMix) setActiveMix(targetMix);
    }
    if (activePlate.finishId) {
      const targetFinish = architecturalFinishes.find(
        (f) => f.id === activePlate.finishId
      );
      if (targetFinish) setActiveFinish(targetFinish);
    }
    scrollToId(activePlate.targetId);
  };

  const curingStages = [
    { label: "24-Hr Strip", psi: activeMix.psi1Num },
    { label: "3-Day Early", psi: activeMix.psi3Num },
    { label: "7-Day Cure", psi: activeMix.psi7Num },
    { label: "28-Day Peak", psi: activeMix.psi28Num, isPeak: true },
  ];

  return (
    <div className="tf-site" id="tf-top">
      <style>{css}</style>

      {/* 1. Architectural Status Strip */}
      <div className="tf-topstrip">
        <div className="tf-wrap tf-topstrip-inner">
          <div className="tf-topstrip-left">
            <span className="tf-topstrip-badge">
              <span className="tf-topstrip-dot" aria-hidden="true" />
              Batch Plants Online
            </span>
            <span className="tf-topstrip-meta">
              ACI 301 / 318 Master Guild • PTI Level 2 Post-Tensioning
            </span>
          </div>
          <div className="tf-topstrip-right">
            <a href="tel:8005553676" className="tf-topstrip-link">
              <Phone className="w-3.5 h-3.5" />
              (800) 555-FORM
            </a>
            <a
              href="mailto:dispatch@terraformconcrete.com"
              className="tf-topstrip-link tf-topstrip-mail"
            >
              <Mail className="w-3.5 h-3.5" />
              dispatch@terraformconcrete.com
            </a>
          </div>
        </div>
      </div>

      {/* 2. Swiss-Grid Sticky Header */}
      <header className={`tf-header${scrolled ? " scrolled" : ""}`}>
        <div className="tf-wrap tf-header-inner">
          <a
            href="#tf-top"
            className="tf-brand-link"
            onClick={(e) => scrollTo(e, "tf-top")}
          >
            <div className="tf-brand-box" aria-hidden="true">
              <Box className="w-5 h-5" />
            </div>
            <div className="tf-brand-wordmark">
              <span className="tf-brand-title">TERRAFORM</span>
              <span className="tf-brand-sub">Architectural Concrete</span>
            </div>
          </a>

          <nav className="tf-nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`tf-nav-item${activeNav === item.id ? " active" : ""}`}
                onClick={(e) => scrollTo(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="tf-header-actions">
            <a
              href="#tf-dispatch"
              className="tf-btn tf-btn-accent tf-btn-sm tf-nav-cta"
              onClick={(e) => scrollTo(e, "tf-dispatch")}
            >
              Schedule Pour
              {queuedSpecs.length > 0 && (
                <span className="tf-nav-count" aria-label={`${queuedSpecs.length} specs queued`}>
                  {queuedSpecs.length}
                </span>
              )}
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              className="tf-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Portal Drawer */}
      {menuOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="tf-drawer-root">
            <div
              className="tf-drawer-backdrop"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div
              className="tf-drawer-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Concrete Navigation Menu"
            >
              <div className="tf-drawer-header">
                <div className="tf-brand-link">
                  <div className="tf-brand-box tf-brand-sm">
                    <Box className="w-4 h-4" />
                  </div>
                  <div className="tf-brand-wordmark">
                    <span className="tf-brand-title">TERRAFORM</span>
                    <span className="tf-brand-sub">Concrete Studio</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="tf-drawer-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="tf-drawer-body">
                {navItems.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`tf-drawer-link${activeNav === item.id ? " active" : ""}`}
                    onClick={(e) => scrollTo(e, item.id)}
                  >
                    <span className="tf-drawer-link-left">
                      <span className="tf-drawer-idx">0{idx + 1}</span>
                      {item.label}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                ))}
              </div>

              <div className="tf-drawer-footer">
                <a href="tel:8005553676" className="tf-drawer-phone">
                  <Phone className="w-4 h-4" />
                  <span>Dispatch Desk: (800) 555-FORM</span>
                </a>
                <a
                  href="#tf-dispatch"
                  className="tf-btn tf-btn-accent tf-btn-full"
                  onClick={(e) => scrollTo(e, "tf-dispatch")}
                >
                  Schedule Pour
                  {queuedSpecs.length > 0 ? ` (${queuedSpecs.length} Queued)` : ""}
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 3. Asymmetric Split Brutalist Architectural Hero */}
      <section className="tf-hero">
        <div className="tf-wrap tf-hero-grid">
          <div className="tf-hero-copy">
            <div className="tf-hero-kicker">
              <Layers className="w-3.5 h-3.5" />
              <span>ACI 318 // PTI LEVEL 2 // ASTM E1155</span>
            </div>
            <h1 className="tf-hero-h1">
              Liquid stone.
              <br />
              <span>Monolithic form.</span>
            </h1>
            <p className="tf-hero-lead">
              Architectural cast-in-place walls, continuous mass foundation
              pours, and laser-flat terrazzo slabs engineered for generational
              permanence.
            </p>
            <div className="tf-hero-actions">
              <a
                href="#tf-lab"
                className="tf-btn tf-btn-accent tf-btn-lg"
                onClick={(e) => scrollTo(e, "tf-lab")}
              >
                <Gauge className="w-4 h-4" />
                Mix Design Lab
              </a>
              <a
                href="#tf-calculator"
                className="tf-btn tf-btn-outline tf-btn-lg"
                onClick={(e) => scrollTo(e, "tf-calculator")}
              >
                <Calculator className="w-4 h-4" />
                Yardage Estimator
              </a>
            </div>

            <div className="tf-hero-footnotes">
              <span>
                <CheckCircle2 className="w-4 h-4" />
                2-Hr Dispatch &amp; Boom Staging Confirmation
              </span>
              <span>
                <CheckCircle2 className="w-4 h-4" />
                Zero-Cold-Joint 24-Hr Continuous Placement
              </span>
            </div>
          </div>

          {/* Interactive Architectural Specimen Plate */}
          <div className="tf-hero-plate-wrap">
            <div className="tf-hero-plate">
              <div className="tf-hero-plate-media">
                <img
                  key={activePlate.id}
                  src={activePlate.image}
                  alt={activePlate.caption}
                  className="tf-plate-img"
                />
                <div className="tf-plate-code">{activePlate.code}</div>
                <button
                  type="button"
                  className="tf-plate-jump"
                  onClick={handleHeroPlateAction}
                >
                  {activePlate.actionLabel}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="tf-hero-plate-footer">
                <p className="tf-plate-caption">{activePlate.caption}</p>
                <div
                  className="tf-plate-tabs"
                  role="tablist"
                  aria-label="Hero showcase plates"
                >
                  {heroPlates.map((plate) => (
                    <button
                      key={plate.id}
                      type="button"
                      role="tab"
                      aria-selected={activePlate.id === plate.id}
                      className={`tf-plate-tab${
                        activePlate.id === plate.id ? " active" : ""
                      }`}
                      onClick={() => setActivePlate(plate)}
                    >
                      <span className="tf-plate-num">{plate.num}</span>
                      {plate.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Hairline Spec Telemetry Strip (Single, Non-Duplicated Authority Row) */}
      <section className="tf-specs-bar" aria-label="Engineering credentials">
        <div className="tf-wrap tf-specs-grid">
          <div className="tf-spec-stat">
            <Gauge className="w-5 h-5" />
            <div>
              <strong>11,200 PSI</strong>
              <span>Peak UHPC Compressive Spec</span>
            </div>
          </div>
          <div className="tf-spec-stat">
            <Ruler className="w-5 h-5" />
            <div>
              <strong>FF 65 / FL 50</strong>
              <span>ASTM E1155 Laser Flatness</span>
            </div>
          </div>
          <div className="tf-spec-stat">
            <Truck className="w-5 h-5" />
            <div>
              <strong>3,500 CY / 24h</strong>
              <span>32m–56m Owned Boom Fleet</span>
            </div>
          </div>
          <div className="tf-spec-stat">
            <Award className="w-5 h-5" />
            <div>
              <strong>$50M Bonded</strong>
              <span>ACI &amp; PTI Level 2 Guild</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 01 // Interactive Concrete Mix Design & PSI Lab */}
      <section id="tf-lab" className="tf-section">
        <div className="tf-wrap">
          <div className="tf-section-header-split">
            <div>
              <div className="tf-section-eyebrow">01 // MATERIALS SCIENCE</div>
              <h2 className="tf-section-title">Concrete Mix Design Lab</h2>
            </div>
            <p className="tf-section-desc">
              Compare 24-hour through 28-day hydration gain curves, water-cement
              ratios, and aggregate matrices—synced live with the Yardage
              Estimator.
            </p>
          </div>

          <div className="tf-workbench">
            <div className="tf-lab-rail">
              <div className="tf-mono-label">Select Formulation</div>
              <div className="tf-mix-list">
                {mixDesigns.map((mix) => {
                  const isActive = activeMix.id === mix.id;
                  return (
                    <button
                      key={mix.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`tf-mix-btn${isActive ? " active" : ""}`}
                      onClick={() => setActiveMix(mix)}
                    >
                      <div className="tf-mix-btn-top">
                        <span className="tf-mix-code">{mix.code}</span>
                        <span className="tf-mix-psi-tag">{mix.psi28}</span>
                      </div>
                      <h4>{mix.name}</h4>
                      <span className="tf-mix-cat">{mix.category}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="tf-lab-readout">
              <div className="tf-readout-top">
                <div>
                  <span className="tf-mono-kicker">
                    ASTM C39 HYDRATION TELEMETRY // {activeMix.code}
                  </span>
                  <h3 className="tf-readout-title">{activeMix.name}</h3>
                </div>
                <div className="tf-psi-hero">{activeMix.psi28}</div>
              </div>

              <p className="tf-readout-desc">{activeMix.desc}</p>

              {/* 4-Stage Hydration Curing Curve */}
              <div className="tf-curve-panel">
                <div className="tf-curve-panel-title">
                  <span>Compressive Strength Curve (PSI)</span>
                  <span>0 — 11,500 PSI Scale</span>
                </div>
                {curingStages.map((stage) => (
                  <div key={stage.label} className="tf-curve-row">
                    <div className="tf-curve-head">
                      <span>{stage.label}</span>
                      <strong>{stage.psi.toLocaleString()} PSI</strong>
                    </div>
                    <div className="tf-curve-track">
                      <div
                        className={`tf-curve-fill${
                          stage.isPeak ? " tf-fill-peak" : " tf-fill-early"
                        }`}
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round((stage.psi / 11500) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="tf-spec-grid-3">
                <div className="tf-spec-cell">
                  <span>Slump / Flow</span>
                  <strong>{activeMix.slump}</strong>
                </div>
                <div className="tf-spec-cell">
                  <span>Water-Cement</span>
                  <strong className="tf-val-pass">{activeMix.wcRatio}</strong>
                </div>
                <div className="tf-spec-cell">
                  <span>Aggregate Matrix</span>
                  <strong>{activeMix.aggregate}</strong>
                </div>
              </div>

              <div className="tf-readout-actions">
                <button
                  type="button"
                  className="tf-btn tf-btn-accent"
                  onClick={() =>
                    queueSpecToDispatch({
                      key: "mix",
                      label: `Mix ${activeMix.code}`,
                      detail: `${activeMix.name} (${activeMix.psi28}, ${activeMix.wcRatio})`,
                    })
                  }
                >
                  Queue Mix Ticket
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#tf-calculator"
                  className="tf-btn tf-btn-mono-outline"
                  onClick={(e) => scrollTo(e, "tf-calculator")}
                >
                  <Calculator className="w-4 h-4" />
                  Estimate With {activeMix.code}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 02 // Architectural Surface Finish Studio */}
      <section id="tf-finishes" className="tf-section tf-section-alt">
        <div className="tf-wrap">
          <div className="tf-section-header-split">
            <div>
              <div className="tf-section-eyebrow">
                02 // SURFACE CRAFTSMANSHIP
              </div>
              <h2 className="tf-section-title">Architectural Finish Studio</h2>
            </div>
            <p className="tf-section-desc">
              Inspect tactile cast-in-place textures—from cedar board-formed
              reliefs to planetary diamond-ground terrazzo floors.
            </p>
          </div>

          <div className="tf-finish-studio">
            {/* Large Specimen Frame */}
            <div className="tf-finish-stage">
              <div className="tf-finish-stage-media">
                <img
                  key={activeFinish.id}
                  src={activeFinish.image}
                  alt={activeFinish.title}
                  className="tf-plate-img"
                />
                <div className="tf-plate-code">
                  {activeFinish.code} // {activeFinish.sheen}
                </div>
                <div className="tf-scof-badge">{activeFinish.scof}</div>
              </div>
              <div className="tf-finish-stage-body">
                <h3>{activeFinish.title}</h3>
                <p>{activeFinish.desc}</p>
                <div className="tf-finish-stage-meta">
                  <div>
                    <span>Primary Applications</span>
                    <strong>{activeFinish.application}</strong>
                  </div>
                  <button
                    type="button"
                    className="tf-btn tf-btn-accent tf-btn-sm"
                    onClick={() =>
                      queueSpecToDispatch(
                        {
                          key: "finish",
                          label: `Finish ${activeFinish.code}`,
                          detail: `${activeFinish.title} (${activeFinish.sheen}, ${activeFinish.scof})`,
                        },
                        "Polished Flatwork"
                      )
                    }
                  >
                    Queue Finish Spec
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* 5-Specimen Selector Column */}
            <div className="tf-finish-rail">
              <div className="tf-mono-label">Select Surface Specimen</div>
              <div className="tf-finish-list">
                {architecturalFinishes.map((finish) => {
                  const isActive = activeFinish.id === finish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`tf-finish-row${isActive ? " active" : ""}`}
                      onClick={() => setActiveFinish(finish)}
                    >
                      <img
                        src={finish.image}
                        alt={finish.title}
                        className="tf-finish-thumb"
                      />
                      <div className="tf-finish-row-info">
                        <span className="tf-finish-code">{finish.code}</span>
                        <h4>{finish.title}</h4>
                        <span>{finish.sheen}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 tf-finish-arrow" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 03 // Interactive Yardage & Pump Estimator */}
      <section id="tf-calculator" className="tf-section">
        <div className="tf-wrap">
          <div className="tf-section-header-split">
            <div>
              <div className="tf-section-eyebrow">03 // VOLUME ENGINE</div>
              <h2 className="tf-section-title">
                Yardage, Rebar &amp; Pump Estimator
              </h2>
            </div>
            <p className="tf-section-desc">
              Dial in slab geometry or type exact dimensions to calculate order
              yardage (with 10% placement allowance), fleet count, rebar
              tonnage, and turnkey estimate.
            </p>
          </div>

          <div className="tf-calc-shell">
            <div className="tf-calc-controls">
              <div>
                <div className="tf-mono-label">Quick Slab Presets</div>
                <div className="tf-preset-bar">
                  {slabPresets.map((p) => {
                    const isMatch =
                      calcLength === p.l &&
                      calcWidth === p.w &&
                      calcThickness === p.t;
                    return (
                      <button
                        key={p.label}
                        type="button"
                        className={`tf-preset-chip${isMatch ? " active" : ""}`}
                        onClick={() => {
                          setCalcLength(p.l);
                          setCalcWidth(p.w);
                          setCalcThickness(p.t);
                        }}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Synced Mix Grade Selector */}
              <div>
                <div className="tf-mono-label">Active Concrete Mix Grade</div>
                <div className="tf-preset-bar">
                  {mixDesigns.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`tf-depth-btn${
                        activeMix.id === m.id ? " active" : ""
                      }`}
                      onClick={() => setActiveMix(m)}
                    >
                      {m.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dual Slider + Direct Numeric Entry */}
              <div className="tf-dim-grid">
                <div className="tf-slider-group">
                  <div className="tf-slider-row">
                    <label htmlFor="tf-len">Slab Length (FT)</label>
                    <input
                      type="number"
                      aria-label="Slab length in feet"
                      min={10}
                      max={250}
                      value={calcLength}
                      onChange={(e) =>
                        setCalcLength(clamp(Number(e.target.value), 10, 250))
                      }
                      className="tf-num-input"
                    />
                  </div>
                  <input
                    id="tf-len"
                    type="range"
                    min={10}
                    max={250}
                    step={5}
                    value={calcLength}
                    onChange={(e) => setCalcLength(Number(e.target.value))}
                    className="tf-range"
                  />
                </div>

                <div className="tf-slider-group">
                  <div className="tf-slider-row">
                    <label htmlFor="tf-wid">Slab Width (FT)</label>
                    <input
                      type="number"
                      aria-label="Slab width in feet"
                      min={10}
                      max={150}
                      value={calcWidth}
                      onChange={(e) =>
                        setCalcWidth(clamp(Number(e.target.value), 10, 150))
                      }
                      className="tf-num-input"
                    />
                  </div>
                  <input
                    id="tf-wid"
                    type="range"
                    min={10}
                    max={150}
                    step={5}
                    value={calcWidth}
                    onChange={(e) => setCalcWidth(Number(e.target.value))}
                    className="tf-range"
                  />
                </div>
              </div>

              <div>
                <div className="tf-slider-row">
                  <span>Slab Depth / Thickness</span>
                  <strong>{calcThickness} INCHES</strong>
                </div>
                <div className="tf-depth-grid">
                  {[4, 6, 8, 12].map((th) => (
                    <button
                      key={th}
                      type="button"
                      aria-pressed={calcThickness === th}
                      className={`tf-depth-btn${
                        calcThickness === th ? " active" : ""
                      }`}
                      onClick={() => setCalcThickness(th)}
                    >
                      {th}&quot; Depth
                    </button>
                  ))}
                </div>
              </div>

              <label className="tf-pump-switch">
                <input
                  type="checkbox"
                  checked={calcIncludePump}
                  onChange={(e) => setCalcIncludePump(e.target.checked)}
                />
                <span>
                  Include Structural Boom Pump Truck Dispatch &amp; Line Prime
                </span>
              </label>
            </div>

            {/* Live Engineering Volume Ticket + Proportional Blueprint */}
            <div className="tf-calc-ticket">
              <div>
                <div className="tf-ticket-head">
                  <span className="tf-mono-kicker">
                    ORDER VOLUME // {activeMix.code} (10% ALLOWANCE)
                  </span>
                  <div className="tf-ticket-cy">
                    {yardageData.finalYards} CY
                  </div>
                  <div className="tf-ticket-dims">
                    {calcLength}&apos; × {calcWidth}&apos; × {calcThickness}
                    &quot; • {yardageData.sqFt} SQ FT
                  </div>
                </div>

                {/* Live Proportional Slab Footprint Blueprint */}
                <div className="tf-blueprint-box" aria-hidden="true">
                  <div
                    className="tf-blueprint-slab"
                    style={{
                      width: `${yardageData.boxW}%`,
                      height: `${yardageData.boxH}%`,
                    }}
                  >
                    <span>
                      {calcLength}&apos; × {calcWidth}&apos;
                    </span>
                  </div>
                  <div className="tf-blueprint-depth">
                    {calcThickness}&quot; THK
                  </div>
                </div>
              </div>

              <div className="tf-ticket-rows">
                <div>
                  <span>Mix Specification</span>
                  <strong>
                    {activeMix.code} ({activeMix.psi28})
                  </strong>
                </div>
                <div>
                  <span>Ready-Mix Fleet (10 CY ea)</span>
                  <strong>{yardageData.trucks} Trucks</strong>
                </div>
                <div>
                  <span>Est. Rebar Cage Weight</span>
                  <strong className="tf-val-accent">
                    {yardageData.rebarWeight} LBS
                  </strong>
                </div>
                <div>
                  <span>Placement Equipment</span>
                  <strong className="tf-val-pass">
                    {yardageData.pumpBoom}
                  </strong>
                </div>
                <div>
                  <span>Est. Pour Window</span>
                  <strong>{yardageData.pourHours}</strong>
                </div>
                <div className="tf-ticket-total">
                  <span>Est. Turnkey Range</span>
                  <strong>{yardageData.estRange}</strong>
                </div>
              </div>

              <button
                type="button"
                className="tf-btn tf-btn-accent tf-btn-full"
                onClick={() =>
                  queueSpecToDispatch(
                    {
                      key: "volume",
                      label: `${yardageData.finalYards} CY Ticket`,
                      detail: `${yardageData.sqFt} SF @ ${calcThickness}" (${activeMix.code}) • ${yardageData.trucks} Trucks • ${yardageData.pumpBoom}`,
                    },
                    calcThickness >= 8 ? "Mass Foundation" : "Super-Flat Slab"
                  )
                }
              >
                Queue Volume Ticket to Dispatch
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. 04 // Core Divisions (2x2 Architectural Grid) */}
      <section id="tf-capabilities" className="tf-section tf-section-alt">
        <div className="tf-wrap">
          <div className="tf-section-header-split">
            <div>
              <div className="tf-section-eyebrow">
                04 // SPECIALIZED DIVISIONS
              </div>
              <h2 className="tf-section-title">Concrete Capabilities</h2>
            </div>
            <p className="tf-section-desc">
              Self-performing commercial mass foundations, architectural
              board-formed walls, and high-tolerance industrial floors.
            </p>
          </div>

          <div className="tf-divisions-grid">
            {coreServices.map((srv) => (
              <article key={srv.code} className="tf-division-card">
                <div className="tf-division-media">
                  <img src={srv.image} alt={srv.title} loading="lazy" />
                  <span className="tf-plate-code">
                    {srv.code} // {srv.badge}
                  </span>
                </div>
                <div className="tf-division-body">
                  <h3>{srv.title}</h3>
                  <p>{srv.desc}</p>
                  <ul className="tf-division-points">
                    {srv.points.map((pt, i) => (
                      <li key={i}>
                        <Check className="w-4 h-4" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="tf-division-cta"
                    onClick={() =>
                      queueSpecToDispatch({
                        key: "division",
                        label: srv.code,
                        detail: `Subcontractor Bid: ${srv.title}`,
                      })
                    }
                  >
                    <span>Request Division Bid</span>
                    <ArrowRight className="w-4 h-4 tf-arrow-shift" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. 05 // Architectural Project Archive (Balanced 6-Project Filterable Grid + Portal Modal) */}
      <section id="tf-portfolio" className="tf-section">
        <div className="tf-wrap">
          <div className="tf-section-header-split">
            <div>
              <div className="tf-section-eyebrow">05 // STRUCTURAL ARCHIVE</div>
              <h2 className="tf-section-title">Selected Concrete Works</h2>
            </div>
            <div
              className="tf-archive-filters"
              role="tablist"
              aria-label="Filter projects"
            >
              {(
                [
                  { id: "all", label: `All Works (${filterCounts.all})` },
                  {
                    id: "structural",
                    label: `Mass Structural (${filterCounts.structural})`,
                  },
                  {
                    id: "architectural",
                    label: `Architectural (${filterCounts.architectural})`,
                  },
                  {
                    id: "flatwork",
                    label: `Super-Flat (${filterCounts.flatwork})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={portfolioFilter === tab.id}
                  className={`tf-filter-btn${
                    portfolioFilter === tab.id ? " active" : ""
                  }`}
                  onClick={() => setPortfolioFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tf-portfolio-grid">
            {filteredPortfolio.map((proj) => (
              <article key={proj.id} className="tf-portfolio-card">
                <button
                  type="button"
                  className="tf-portfolio-trigger"
                  onClick={() => setSelectedProject(proj)}
                  aria-label={`Inspect specifications for ${proj.name}`}
                >
                  <div className="tf-portfolio-media">
                    <img src={proj.image} alt={proj.name} loading="lazy" />
                    <span className="tf-plate-code">{proj.category}</span>
                    <span className="tf-portfolio-loc">
                      <MapPin className="w-3 h-3" />
                      {proj.location}
                    </span>
                  </div>
                  <div className="tf-portfolio-body">
                    <div className="tf-portfolio-metric">{proj.metric}</div>
                    <h3>{proj.name}</h3>
                    <p className="tf-portfolio-specs">{proj.specs}</p>
                    <span className="tf-portfolio-link">
                      <span>Inspect Spec Sheet</span>
                      <ArrowRight className="w-4 h-4 tf-arrow-shift" />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. 06 // ACI & PTI Hairline Standards Table */}
      <section id="tf-standards" className="tf-section tf-section-alt">
        <div className="tf-wrap">
          <div className="tf-section-header-split">
            <div>
              <div className="tf-section-eyebrow">06 // QUALITY ASSURANCE</div>
              <h2 className="tf-section-title">ACI Standards &amp; Protocols</h2>
            </div>
            <p className="tf-section-desc">
              Every placement is audited against federal, ACI, and ASTM testing
              benchmarks from batch ticket through 28-day break.
            </p>
          </div>

          <div className="tf-standards-strip">
            {[
              { title: "ACI 301 / 318", subtitle: "Structural Concrete Spec" },
              { title: "PTI Level 2", subtitle: "Post-Tensioning Certified" },
              { title: "ASTM C39", subtitle: "Cylinder Break Telemetry" },
              { title: "ASTM E1155", subtitle: "FF / FL Laser Flatness" },
              { title: "ICRI Certified", subtitle: "Surface Prep & Polish" },
              { title: "OSHA 30", subtitle: "Zero-Incident Field Safety" },
            ].map((std, idx) => (
              <div key={idx} className="tf-standard-cell">
                <Shield className="w-5 h-5" />
                <strong>{std.title}</strong>
                <span>{std.subtitle}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. 07 // Ready-Mix & Pump Dispatch Portal */}
      <section id="tf-dispatch" className="tf-section">
        <div className="tf-wrap">
          <div className="tf-dispatch-card">
            <div className="tf-dispatch-grid">
              <div>
                <div className="tf-section-eyebrow">07 // FIELD DISPATCH</div>
                <h2 className="tf-dispatch-heading">
                  Schedule Concrete Pour
                  <br />
                  <span>&amp; Pump Staging</span>
                </h2>
                <p className="tf-dispatch-lead">
                  Reserve ready-mix truck sequences, 32m–56m structural boom
                  pumps, and ACI laser screed finishing crews with 2-hour
                  coordinator confirmation.
                </p>

                <ul className="tf-dispatch-perks">
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Continuous batch plant supply coordination</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Dedicated 32m – 56m boom pump truck reservation</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Third-party ASTM cylinder break testing available</span>
                  </li>
                </ul>

                <a href="tel:8005553676" className="tf-dispatch-hotline">
                  <div className="tf-hotline-label">Concrete Dispatch Direct</div>
                  <div className="tf-hotline-num">(800) 555-FORM</div>
                  <div className="tf-hotline-sub">
                    dispatch@terraformconcrete.com
                  </div>
                </a>
              </div>

              <div>
                {pourSubmitted ? (
                  <div className="tf-success-panel" role="status">
                    <div className="tf-success-ico">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3>Pour Reservation Logged</h3>
                    <p>
                      Thank you, <strong>{pourContact || "Contractor"}</strong> (
                      {pourProject || "Project"}). Our batch coordinator is
                      scheduling{" "}
                      <strong>{pourDate || "your placement date"}</strong> for{" "}
                      <strong>{selectedScope}</strong> and will confirm pump
                      truck staging within <strong>2 hours</strong>.
                    </p>
                    {queuedSpecs.length > 0 && (
                      <div className="tf-success-specs">
                        {queuedSpecs.map((spec) => (
                          <span key={spec.key} className="tf-success-chip">
                            {spec.label}
                          </span>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      className="tf-btn tf-btn-outline tf-btn-sm"
                      onClick={() => {
                        setPourSubmitted(false);
                        setAttachedFile(null);
                      }}
                    >
                      Schedule Another Placement
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePourSubmit} className="tf-form-stack">
                    {/* Stacked Non-Destructive Queued Spec Chips */}
                    {queuedSpecs.length > 0 && (
                      <div className="tf-spec-queue" role="status">
                        <div className="tf-spec-queue-head">
                          <span>
                            <Sparkles className="w-3.5 h-3.5" />
                            Attached Engineering Tickets ({queuedSpecs.length})
                          </span>
                          <button
                            type="button"
                            className="tf-spec-clear"
                            onClick={() => setQueuedSpecs([])}
                          >
                            Clear All
                          </button>
                        </div>
                        <div className="tf-spec-chips">
                          {queuedSpecs.map((spec) => (
                            <div key={spec.key} className="tf-spec-chip">
                              <div>
                                <strong>{spec.label}</strong>
                                <span>{spec.detail}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeQueuedSpec(spec.key)}
                                aria-label={`Remove ${spec.label}`}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Quick Scope Selector */}
                    <div className="tf-field">
                      <span className="tf-field-label">Placement Scope</span>
                      <div className="tf-scope-pills">
                        {dispatchScopeOptions.map((scope) => (
                          <button
                            key={scope}
                            type="button"
                            className={`tf-scope-pill${
                              selectedScope === scope ? " active" : ""
                            }`}
                            onClick={() => setSelectedScope(scope)}
                          >
                            {scope}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="tf-form-2col">
                      <div className="tf-field">
                        <label htmlFor="tf-proj">
                          Project / General Contractor *
                        </label>
                        <input
                          id="tf-proj"
                          type="text"
                          required
                          placeholder="e.g. Skyline Logistics Mat Pour"
                          value={pourProject}
                          onChange={(e) => setPourProject(e.target.value)}
                          className="tf-input"
                        />
                      </div>
                      <div className="tf-field">
                        <label htmlFor="tf-date">Target Pour Date *</label>
                        <input
                          id="tf-date"
                          type="date"
                          min={minPourDate}
                          required
                          value={pourDate}
                          onChange={(e) => setPourDate(e.target.value)}
                          className="tf-input"
                        />
                      </div>
                    </div>

                    <div className="tf-form-2col">
                      <div className="tf-field">
                        <label htmlFor="tf-contact">Contact Name *</label>
                        <input
                          id="tf-contact"
                          type="text"
                          required
                          placeholder="e.g. Marcus Stone, PM"
                          value={pourContact}
                          onChange={(e) => setPourContact(e.target.value)}
                          className="tf-input"
                        />
                      </div>
                      <div className="tf-field">
                        <label htmlFor="tf-email">Email Address *</label>
                        <input
                          id="tf-email"
                          type="email"
                          required
                          placeholder="e.g. mstone@builder.com"
                          value={pourEmail}
                          onChange={(e) => setPourEmail(e.target.value)}
                          className="tf-input"
                        />
                      </div>
                    </div>

                    <div className="tf-field">
                      <label htmlFor="tf-notes">
                        Additional Site Access &amp; Pour Notes
                      </label>
                      <textarea
                        id="tf-notes"
                        rows={3}
                        placeholder="Add gate access instructions, pour start time, boom reach constraints, or third-party inspector info..."
                        value={pourNotes}
                        onChange={(e) => setPourNotes(e.target.value)}
                        className="tf-input"
                      />
                    </div>

                    <div className="tf-field">
                      <label htmlFor="tf-plans-upload">
                        Upload Structural Drawings / Formwork Plans (Optional)
                      </label>
                      <div
                        className={`tf-dropzone${isDragOver ? " is-dragging" : ""}${
                          attachedFile ? " has-file" : ""
                        }`}
                        role="button"
                        tabIndex={0}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragOver(true);
                        }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragOver(false);
                          handleFileChange(e.dataTransfer.files?.[0]);
                        }}
                      >
                        <input
                          ref={fileInputRef}
                          id="tf-plans-upload"
                          type="file"
                          accept=".pdf,.dwg,.zip"
                          className="tf-sr-only"
                          onChange={(e) =>
                            handleFileChange(e.target.files?.[0])
                          }
                        />
                        {attachedFile ? (
                          <div className="tf-dropzone-file">
                            <div className="tf-dropzone-meta">
                              <FileText className="w-5 h-5" />
                              <div>
                                <strong>{attachedFile.name}</strong>
                                <span>{attachedFile.size} • Attached</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              className="tf-dropzone-rm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAttachedFile(null);
                                if (fileInputRef.current)
                                  fileInputRef.current.value = "";
                              }}
                              aria-label="Remove file"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <UploadCloud className="w-7 h-7 tf-dropzone-ico" />
                            <p className="tf-dropzone-title">
                              Drag &amp; drop structural PDFs or DWG plans, or{" "}
                              <span>browse</span>
                            </p>
                            <p className="tf-dropzone-hint">
                              Accepts PDF, DWG, ZIP up to 100MB
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="tf-btn tf-btn-accent tf-btn-lg tf-btn-full"
                    >
                      Transmit Pour Reservation to Dispatch
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. 08 // Technical FAQs (Aligned 2-Column Swiss Layout) */}
      <section id="tf-faq" className="tf-section tf-section-alt">
        <div className="tf-wrap">
          <div className="tf-faq-layout">
            <div className="tf-faq-aside">
              <div className="tf-section-eyebrow">08 // TECHNICAL FAQ</div>
              <h2 className="tf-section-title">Engineering Inquiries</h2>
              <p className="tf-faq-lead">
                Direct answers on continuous daily placement volume, Somero
                laser flatness verification, and ACI/PTI field credentials.
              </p>
              <div className="tf-faq-desk">
                <SlidersHorizontal className="w-5 h-5" />
                <div>
                  <strong>Need a Custom Mix Submittal?</strong>
                  <p>
                    Our materials engineers provide stamped ASTM C39 trial batch
                    packets within 24 hours.
                  </p>
                  <a
                    href="#tf-dispatch"
                    className="tf-faq-desk-link"
                    onClick={(e) => scrollTo(e, "tf-dispatch")}
                  >
                    Contact Materials Desk
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="tf-faq-list">
              {faqsList.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`tf-faq-item${isOpen ? " is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="tf-faq-btn"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className="w-5 h-5" />
                    </button>
                    <div className="tf-faq-panel" aria-hidden={!isOpen}>
                      <div className="tf-faq-body">{faq.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 13. Architectural Footer */}
      <footer className="tf-footer">
        <div className="tf-wrap">
          <div className="tf-footer-grid">
            <div className="tf-footer-col">
              <a
                href="#tf-top"
                className="tf-brand-link tf-footer-logo"
                onClick={(e) => scrollTo(e, "tf-top")}
              >
                <div className="tf-brand-box">
                  <Box className="w-5 h-5" />
                </div>
                <div className="tf-brand-wordmark">
                  <span className="tf-brand-title">TERRAFORM</span>
                  <span className="tf-brand-sub">Architectural Concrete</span>
                </div>
              </a>
              <p className="tf-footer-about">
                Architectural cast-in-place concrete, post-tensioned slabs,
                laser-screed industrial flatwork, and continuous mass
                foundations.
              </p>
              <div className="tf-footer-badge">
                ACI Master Guild • Bonded &amp; Insured up to $50M
              </div>
            </div>

            <div className="tf-footer-col">
              <h4>Divisions</h4>
              <ul className="tf-footer-links">
                <li>
                  <a
                    href="#tf-capabilities"
                    onClick={(e) => scrollTo(e, "tf-capabilities")}
                  >
                    Structural Foundations
                  </a>
                </li>
                <li>
                  <a
                    href="#tf-capabilities"
                    onClick={(e) => scrollTo(e, "tf-capabilities")}
                  >
                    Board-Formed Walls
                  </a>
                </li>
                <li>
                  <a
                    href="#tf-capabilities"
                    onClick={(e) => scrollTo(e, "tf-capabilities")}
                  >
                    Post-Tensioned Slabs
                  </a>
                </li>
                <li>
                  <a
                    href="#tf-finishes"
                    onClick={(e) => scrollTo(e, "tf-finishes")}
                  >
                    Polished Terrazzo
                  </a>
                </li>
              </ul>
            </div>

            <div className="tf-footer-col">
              <h4>Engineering Tools</h4>
              <ul className="tf-footer-links">
                <li>
                  <a href="#tf-lab" onClick={(e) => scrollTo(e, "tf-lab")}>
                    Mix Design Lab
                  </a>
                </li>
                <li>
                  <a
                    href="#tf-finishes"
                    onClick={(e) => scrollTo(e, "tf-finishes")}
                  >
                    Finish Studio
                  </a>
                </li>
                <li>
                  <a
                    href="#tf-calculator"
                    onClick={(e) => scrollTo(e, "tf-calculator")}
                  >
                    Yardage Estimator
                  </a>
                </li>
                <li>
                  <a
                    href="#tf-standards"
                    onClick={(e) => scrollTo(e, "tf-standards")}
                  >
                    ACI Standards
                  </a>
                </li>
              </ul>
            </div>

            <div className="tf-footer-col">
              <h4>Batch Plants &amp; Dispatch</h4>
              <div className="tf-footer-contacts">
                <div className="tf-footer-contact-row">
                  <MapPin className="w-4 h-4" />
                  <span>
                    8200 Industrial Aggregate Pkwy
                    <br />
                    Batching &amp; Boom Pump Staging
                  </span>
                </div>
                <a href="tel:8005553676" className="tf-footer-contact-row">
                  <Phone className="w-4 h-4" />
                  <span>
                    Dispatch: <strong>(800) 555-FORM</strong>
                  </span>
                </a>
                <a
                  href="mailto:dispatch@terraformconcrete.com"
                  className="tf-footer-contact-row"
                >
                  <Mail className="w-4 h-4" />
                  <span>dispatch@terraformconcrete.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="tf-footer-bottom">
            <div>
              © {new Date().getFullYear()} TerraForm Concrete Contractors Inc.
              All Rights Reserved.
            </div>
            <div className="tf-footer-legal">
              <a
                href="#tf-standards"
                onClick={(e) => scrollTo(e, "tf-standards")}
              >
                ACI Safety Charter
              </a>
              <a href="#tf-faq" onClick={(e) => scrollTo(e, "tf-faq")}>
                Quality Control Manual
              </a>
              <a
                href="#tf-dispatch"
                onClick={(e) => scrollTo(e, "tf-dispatch")}
              >
                Dispatch Desk
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Portaled Project Spec Sheet Modal */}
      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="tf-modal-root"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tf-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="tf-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="tf-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project specifications"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="tf-modal-media">
                <img src={selectedProject.image} alt={selectedProject.name} />
                <span className="tf-plate-code">
                  {selectedProject.category}
                </span>
              </div>
              <div className="tf-modal-body">
                <div className="tf-modal-meta">
                  <span>
                    <MapPin className="w-3.5 h-3.5" />
                    {selectedProject.location}
                  </span>
                  <span>
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedProject.duration}
                  </span>
                </div>
                <h3 id="tf-modal-title">{selectedProject.name}</h3>
                <div className="tf-modal-mix-bar">
                  <span>Formulation:</span>
                  <strong>{selectedProject.mixUsed}</strong>
                </div>
                <div className="tf-modal-highlights">
                  <div className="tf-mono-label">Field Execution Metrics</div>
                  <ul>
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i}>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="tf-modal-actions">
                  <button
                    type="button"
                    className="tf-btn tf-btn-accent"
                    onClick={() =>
                      queueSpecToDispatch({
                        key: "archive",
                        label: "Archive Ref",
                        detail: `${selectedProject.name} (${selectedProject.mixUsed})`,
                      })
                    }
                  >
                    Request Spec Sheet &amp; Bid
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="tf-btn tf-btn-outline"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close Archive
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export default TerraFormConcrete;

const css = `@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=IBM+Plex+Mono:wght@500;600;700&display=swap');

/* ==========================================================================
   TERRAFORM CONCRETE — SWISS ARCHITECTURAL TYPOGRAPHY & DESIGN SYSTEM
   Native Original, Light Mood, Dark Mood, Accent Presets & Custom BG Support
   ========================================================================== */

.tf-site,
.tf-drawer-menu,
.tf-modal-root {
  /* Architectural Font Stack */
  --tf-font-display:   'Barlow Condensed', 'Manrope', system-ui, sans-serif;
  --tf-font-sans:      'Plus Jakarta Sans', 'Manrope', system-ui, -apple-system, sans-serif;
  --tf-font-mono:      'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;

  /* Kiln-Fired Terracotta Accent System */
  --tf-accent:         #c25414;
  --tf-accent-hover:   #a3430c;
  --tf-accent-bright:  #eb7932;
  --tf-accent-contrast:#ffffff;
  --tf-accent-soft:    rgba(194, 84, 20, 0.11);
  --tf-accent-border:  rgba(194, 84, 20, 0.38);
  --tf-accent-glow:    rgba(194, 84, 20, 0.24);
  --tf-pass:           #047857;
  --tf-pass-soft:      rgba(4, 120, 87, 0.12);

  /* Author Original: Raw Gallery Concrete & Graphite */
  --tf-bg-page:        #f3f2ee;
  --tf-bg-alt:         #e8e6df;
  --tf-bg-card:        #ffffff;
  --tf-bg-subtle:      #f6f5f1;
  --tf-bg-hover:       #eae7df;
  --tf-text-primary:   #13161b;
  --tf-text-secondary: #37404c;
  --tf-text-muted:     #586370;
  --tf-border:         rgba(19, 22, 27, 0.13);
  --tf-border-strong:  rgba(19, 22, 27, 0.26);

  /* Architectural Chrome & Monolithic Contrast Panels */
  --tf-strip-bg:       #14171c;
  --tf-strip-text:     #cbd5e1;
  --tf-header-bg:      rgba(243, 242, 238, 0.92);
  --tf-header-solid:   #f3f2ee;
  --tf-mono-bg:        #14171c;
  --tf-mono-surface:   #1d222a;
  --tf-mono-text:      #f8fafc;
  --tf-mono-muted:     #94a3b8;
  --tf-mono-border:    rgba(255, 255, 255, 0.13);

  --tf-drawer-bg:      #14171c;
  --tf-drawer-surface: #0e1014;
  --tf-drawer-text:    #f8fafc;
  --tf-drawer-muted:   #94a3b8;
  --tf-drawer-border:  rgba(255, 255, 255, 0.12);

  --tf-footer-bg:      #14171c;
  --tf-footer-heading: #ffffff;
  --tf-footer-text:    #cbd5e1;
  --tf-footer-muted:   #94a3b8;
  --tf-footer-border:  rgba(255, 255, 255, 0.12);
}

.tf-site {
  background-color: var(--tf-bg-page);
  color: var(--tf-text-primary);
  font-family: var(--tf-font-sans);
  line-height: 1.6;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.tf-site *,
.tf-modal-root *,
.tf-drawer-menu * {
  box-sizing: border-box;
}

.tf-site a {
  text-decoration: none;
  color: inherit;
}

.tf-site :is(a, button, input, textarea, [tabindex]):focus-visible,
.tf-modal-root :is(a, button):focus-visible,
.tf-drawer-menu :is(a, button):focus-visible {
  outline: 2px solid var(--tf-accent);
  outline-offset: 2px;
}

.tf-site section[id] {
  scroll-margin-top: 84px;
}

.tf-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.tf-wrap {
  width: min(1320px, calc(100% - 64px));
  margin-inline: auto;
}

@media (max-width: 640px) {
  .tf-wrap {
    width: calc(100% - 32px);
  }
}

@keyframes tfPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@keyframes tfFade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes tfImageReveal {
  from { opacity: 0.45; transform: scale(1.03); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes tfSlideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.tf-plate-img {
  animation: tfImageReveal 0.36s cubic-bezier(0.16, 1, 0.3, 1);
}

/* ==========================================================================
   1. TOP STRIP & STICKY HEADER
   ========================================================================== */
.tf-topstrip {
  background: var(--tf-strip-bg);
  color: var(--tf-strip-text);
  border-bottom: 1px solid var(--tf-mono-border);
  padding: 7px 0;
  font-family: var(--tf-font-mono);
  font-size: 0.72rem;
}

.tf-topstrip-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.tf-topstrip-left,
.tf-topstrip-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.tf-topstrip-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 2px 9px;
  border-radius: 2px;
  background: var(--tf-accent-soft);
  border: 1px solid var(--tf-accent-border);
  color: var(--tf-accent-bright);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.tf-topstrip-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tf-accent-bright);
  animation: tfPulse 2s infinite;
}

.tf-topstrip-meta {
  opacity: 0.85;
}

.tf-topstrip-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--tf-accent-bright);
  font-weight: 700;
  transition: opacity 0.18s ease;
}

.tf-topstrip-link:hover {
  opacity: 0.8;
}

.tf-header {
  position: sticky;
  top: 0;
  z-index: 90;
  background: var(--tf-header-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--tf-border);
  transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.tf-header.scrolled {
  background: var(--tf-header-solid);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

.tf-header-inner {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.tf-brand-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.tf-brand-box {
  width: 38px;
  height: 38px;
  border-radius: 3px;
  background: var(--tf-accent);
  color: var(--tf-accent-contrast);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tf-brand-sm {
  width: 32px;
  height: 32px;
}

.tf-brand-wordmark {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tf-brand-title {
  font-family: var(--tf-font-display);
  font-size: 1.48rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  line-height: 0.95;
  color: var(--tf-text-primary);
}

.tf-brand-sub {
  font-family: var(--tf-font-mono);
  font-size: 0.59rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--tf-accent);
  line-height: 1;
}

.tf-nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.tf-nav-item {
  font-family: var(--tf-font-sans);
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: -0.005em;
  color: var(--tf-text-secondary);
  padding: 8px 13px;
  border-radius: 3px;
  transition: color 0.18s ease, background-color 0.18s ease;
  white-space: nowrap;
}

.tf-nav-item:hover {
  color: var(--tf-text-primary);
  background: var(--tf-bg-hover);
}

.tf-nav-item.active {
  color: var(--tf-accent);
  background: var(--tf-accent-soft);
}

.tf-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.tf-nav-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 19px;
  height: 19px;
  padding: 0 5px;
  border-radius: 2px;
  background: rgba(0, 0, 0, 0.24);
  font-size: 0.68rem;
  font-weight: 700;
}

.tf-menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 3px;
  border: 1px solid var(--tf-border-strong);
  background: var(--tf-bg-card);
  color: var(--tf-text-primary);
  cursor: pointer;
}

/* Mobile Drawer */
.tf-drawer-root {
  position: fixed;
  inset: 0;
  z-index: 99999;
}

.tf-drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(12, 15, 20, 0.75);
  backdrop-filter: blur(6px);
  animation: tfFade 0.2s ease;
}

.tf-drawer-menu {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(350px, 88vw);
  background: var(--tf-drawer-bg);
  color: var(--tf-drawer-text);
  border-left: 2px solid var(--tf-accent);
  z-index: 100001;
  display: flex;
  flex-direction: column;
  font-family: var(--tf-font-sans);
  -webkit-font-smoothing: antialiased;
  animation: tfSlideIn 0.26s cubic-bezier(0.16, 1, 0.3, 1);
}

.tf-drawer-header {
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--tf-drawer-border);
  background: var(--tf-drawer-surface);
}

.tf-drawer-header .tf-brand-title {
  color: var(--tf-drawer-text);
}

.tf-drawer-close {
  width: 38px;
  height: 38px;
  border-radius: 3px;
  border: 1px solid var(--tf-drawer-border);
  background: transparent;
  color: var(--tf-drawer-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.tf-drawer-body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-grow: 1;
  overflow-y: auto;
}

.tf-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 14px;
  border-radius: 3px;
  font-family: var(--tf-font-sans);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--tf-drawer-muted);
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.tf-drawer-link-left {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.tf-drawer-idx {
  font-family: var(--tf-font-mono);
  color: var(--tf-accent-bright);
  font-size: 0.72rem;
}

.tf-drawer-link:hover,
.tf-drawer-link.active {
  background: var(--tf-accent-soft);
  color: var(--tf-drawer-text);
}

.tf-drawer-link.active {
  border-left: 3px solid var(--tf-accent);
  color: var(--tf-accent-bright);
}

.tf-drawer-footer {
  padding: 18px 20px;
  border-top: 1px solid var(--tf-drawer-border);
  background: var(--tf-drawer-surface);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tf-drawer-phone {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px;
  border-radius: 3px;
  border: 1px solid var(--tf-drawer-border);
  color: var(--tf-drawer-text);
  text-decoration: none;
  font-family: var(--tf-font-mono);
  font-size: 0.76rem;
  font-weight: 600;
}

/* ==========================================================================
   BUTTONS
   ========================================================================== */
.tf-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--tf-font-sans);
  font-weight: 700;
  border-radius: 3px;
  font-size: 0.84rem;
  padding: 12px 20px;
  cursor: pointer;
  border: 1px solid transparent;
  letter-spacing: 0.01em;
  transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
  white-space: nowrap;
  line-height: 1;
  text-decoration: none;
}

.tf-btn-full {
  width: 100%;
}

.tf-btn-sm {
  padding: 10px 15px;
  font-size: 0.8rem;
}

.tf-btn-lg {
  padding: 15px 24px;
  font-size: 0.9rem;
}

.tf-btn-accent {
  background: var(--tf-accent);
  color: var(--tf-accent-contrast);
  box-shadow: 0 6px 20px var(--tf-accent-glow);
}

.tf-btn-accent:hover {
  background: var(--tf-accent-hover);
  transform: translateY(-1px);
}

.tf-btn-outline {
  background: transparent;
  border-color: var(--tf-border-strong);
  color: var(--tf-text-primary);
}

.tf-btn-outline:hover {
  border-color: var(--tf-accent);
  color: var(--tf-accent);
  background: var(--tf-accent-soft);
}

.tf-btn-mono-outline {
  background: transparent;
  border-color: var(--tf-mono-border);
  color: var(--tf-mono-text);
}

.tf-btn-mono-outline:hover {
  border-color: var(--tf-accent-bright);
  color: var(--tf-accent-bright);
  background: var(--tf-accent-soft);
}

/* ==========================================================================
   3. ASYMMETRIC SPLIT ARCHITECTURAL HERO
   ========================================================================== */
.tf-hero {
  padding: 54px 0 60px;
  border-bottom: 1px solid var(--tf-border);
  background: var(--tf-bg-page);
}

.tf-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 48px;
  align-items: center;
}

.tf-hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--tf-font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--tf-accent);
  padding: 5px 12px;
  border: 1px solid var(--tf-accent-border);
  background: var(--tf-accent-soft);
  border-radius: 2px;
  letter-spacing: 0.08em;
  margin-bottom: 20px;
}

.tf-hero-h1 {
  font-family: var(--tf-font-display);
  font-size: clamp(3.4rem, 6vw, 5.5rem);
  font-weight: 800;
  line-height: 0.94;
  letter-spacing: 0.01em;
  text-transform: uppercase;
  color: var(--tf-text-primary);
  margin: 0 0 20px;
}

.tf-hero-h1 span {
  color: var(--tf-accent);
}

.tf-hero-lead {
  font-size: 1.05rem;
  color: var(--tf-text-secondary);
  line-height: 1.68;
  max-width: 520px;
  margin: 0 0 28px;
}

.tf-hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.tf-hero-footnotes {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 20px;
  border-top: 1px solid var(--tf-border);
  font-family: var(--tf-font-sans);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--tf-text-muted);
}

.tf-hero-footnotes span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.tf-hero-footnotes svg {
  color: var(--tf-accent);
  flex-shrink: 0;
}

/* Hero Specimen Plate */
.tf-hero-plate {
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.08);
}

.tf-hero-plate-media {
  position: relative;
  height: 390px;
  overflow: hidden;
  background: var(--tf-mono-bg);
}

.tf-hero-plate-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tf-plate-code {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 5px 10px;
  background: rgba(16, 19, 24, 0.88);
  color: #ffffff;
  font-family: var(--tf-font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-left: 3px solid var(--tf-accent);
}

.tf-plate-jump {
  position: absolute;
  bottom: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  background: rgba(16, 19, 24, 0.88);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 2px;
  font-family: var(--tf-font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.tf-plate-jump:hover {
  background: var(--tf-accent);
  border-color: var(--tf-accent);
  color: var(--tf-accent-contrast);
}

.tf-hero-plate-footer {
  padding: 16px 18px;
  border-top: 1px solid var(--tf-border);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tf-plate-caption {
  font-family: var(--tf-font-sans);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--tf-text-secondary);
  margin: 0;
}

.tf-plate-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.tf-plate-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 10px;
  border: 1px solid var(--tf-border);
  background: var(--tf-bg-subtle);
  color: var(--tf-text-secondary);
  font-family: var(--tf-font-sans);
  font-size: 0.78rem;
  font-weight: 700;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.18s ease;
}

.tf-plate-num {
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  opacity: 0.65;
}

.tf-plate-tab:hover {
  color: var(--tf-text-primary);
  border-color: var(--tf-accent-border);
}

.tf-plate-tab.active {
  background: var(--tf-accent);
  border-color: var(--tf-accent);
  color: var(--tf-accent-contrast);
}

.tf-plate-tab.active .tf-plate-num {
  opacity: 0.85;
}

/* ==========================================================================
   4. HAIRLINE SPECS BAR
   ========================================================================== */
.tf-specs-bar {
  background: var(--tf-bg-card);
  border-bottom: 1px solid var(--tf-border);
}

.tf-specs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.tf-spec-stat {
  padding: 22px 20px;
  border-right: 1px solid var(--tf-border);
  display: flex;
  align-items: center;
  gap: 14px;
}

.tf-spec-stat:last-child {
  border-right: none;
}

.tf-spec-stat svg {
  color: var(--tf-accent);
  flex-shrink: 0;
}

.tf-spec-stat strong {
  display: block;
  font-family: var(--tf-font-display);
  font-size: 1.55rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--tf-text-primary);
  line-height: 1;
}

.tf-spec-stat span {
  display: block;
  font-family: var(--tf-font-sans);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--tf-text-muted);
  margin-top: 4px;
}

/* ==========================================================================
   COMMON SECTIONS (SWISS SPLIT HEADERS)
   ========================================================================== */
.tf-section {
  padding: 84px 0;
  background: var(--tf-bg-page);
  border-bottom: 1px solid var(--tf-border);
  transition: background-color 0.25s ease;
}

.tf-section-alt {
  background: var(--tf-bg-alt);
}

.tf-section-header-split {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 28px;
  flex-wrap: wrap;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--tf-border);
}

.tf-section-eyebrow {
  font-family: var(--tf-font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--tf-accent);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.tf-section-title {
  font-family: var(--tf-font-display);
  font-size: clamp(2.15rem, 3.8vw, 3.25rem);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.015em;
  line-height: 1;
  margin: 0;
  color: var(--tf-text-primary);
}

.tf-section-desc {
  max-width: 440px;
  font-size: 0.94rem;
  color: var(--tf-text-muted);
  margin: 0;
  line-height: 1.64;
}

.tf-mono-label {
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--tf-text-muted);
  margin-bottom: 12px;
}

.tf-mono-kicker {
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--tf-accent-bright);
  display: block;
}

/* ==========================================================================
   5. 01 // MIX DESIGN LAB WORKBENCH
   ========================================================================== */
.tf-workbench {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  overflow: hidden;
  background: var(--tf-bg-card);
}

.tf-lab-rail {
  padding: 28px;
  border-right: 1px solid var(--tf-border);
  background: var(--tf-bg-subtle);
}

.tf-mix-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tf-mix-btn {
  width: 100%;
  text-align: left;
  padding: 15px 16px;
  border-radius: 3px;
  border: 1.5px solid var(--tf-border);
  border-left-width: 3px;
  background: var(--tf-bg-card);
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;
}

.tf-mix-btn:hover {
  border-color: var(--tf-accent-border);
  transform: translateX(2px);
}

.tf-mix-btn.active {
  border-color: var(--tf-accent);
  background: var(--tf-accent-soft);
}

.tf-mix-btn-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.tf-mix-code {
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--tf-accent);
}

.tf-mix-psi-tag {
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--tf-text-secondary);
  background: var(--tf-bg-subtle);
  border: 1px solid var(--tf-border);
  padding: 2px 7px;
  border-radius: 2px;
}

.tf-mix-btn.active .tf-mix-psi-tag {
  border-color: var(--tf-accent-border);
  color: var(--tf-accent);
}

.tf-mix-btn h4 {
  font-family: var(--tf-font-sans);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--tf-text-primary);
  margin: 0 0 3px;
}

.tf-mix-cat {
  font-size: 0.78rem;
  color: var(--tf-text-muted);
}

.tf-lab-readout {
  padding: 32px 34px;
  background: var(--tf-mono-bg);
  color: var(--tf-mono-text);
  border-top: 3px solid var(--tf-accent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.tf-readout-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
}

.tf-readout-title {
  font-family: var(--tf-font-display);
  font-size: 1.95rem;
  font-weight: 700;
  letter-spacing: 0.015em;
  color: var(--tf-mono-text);
  margin: 6px 0 0;
  line-height: 1.08;
}

.tf-psi-hero {
  font-family: var(--tf-font-display);
  font-size: 1.85rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--tf-accent-bright);
  padding: 8px 14px;
  border: 1px solid var(--tf-accent-border);
  background: var(--tf-accent-soft);
  border-radius: 3px;
}

.tf-readout-desc {
  font-size: 0.92rem;
  color: var(--tf-mono-muted);
  line-height: 1.66;
  margin: 0;
}

.tf-curve-panel {
  display: flex;
  flex-direction: column;
  gap: 11px;
  padding: 16px 18px;
  border-radius: 3px;
  background: var(--tf-mono-surface);
  border: 1px solid var(--tf-mono-border);
}

.tf-curve-panel-title {
  display: flex;
  justify-content: space-between;
  font-family: var(--tf-font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--tf-mono-muted);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--tf-mono-border);
}

.tf-curve-head {
  display: flex;
  justify-content: space-between;
  font-family: var(--tf-font-mono);
  font-size: 0.72rem;
  margin-bottom: 5px;
  color: var(--tf-mono-muted);
}

.tf-curve-head strong {
  color: var(--tf-mono-text);
}

.tf-curve-track {
  height: 6px;
  background: rgba(128, 128, 128, 0.22);
  border-radius: 2px;
  overflow: hidden;
}

.tf-curve-fill {
  height: 100%;
  transition: width 0.36s cubic-bezier(0.16, 1, 0.3, 1);
}

.tf-fill-early {
  background: var(--tf-accent-bright);
  opacity: 0.74;
}

.tf-fill-peak {
  background: var(--tf-accent);
}

.tf-spec-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.tf-spec-cell {
  padding: 12px;
  border-radius: 3px;
  background: var(--tf-mono-surface);
  border: 1px solid var(--tf-mono-border);
  font-family: var(--tf-font-mono);
}

.tf-spec-cell span {
  display: block;
  font-size: 0.64rem;
  text-transform: uppercase;
  color: var(--tf-mono-muted);
  margin-bottom: 4px;
}

.tf-spec-cell strong {
  display: block;
  font-size: 0.76rem;
  color: var(--tf-mono-text);
}

.tf-readout-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.tf-val-pass {
  color: #34d399 !important;
}

.tf-val-accent {
  color: var(--tf-accent-bright) !important;
}

/* ==========================================================================
   6. 02 // ARCHITECTURAL FINISH STUDIO
   ========================================================================== */
.tf-finish-studio {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 24px;
  align-items: stretch;
}

.tf-finish-stage {
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.tf-finish-stage-media {
  position: relative;
  height: 360px;
  overflow: hidden;
  background: var(--tf-mono-bg);
}

.tf-finish-stage-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tf-scof-badge {
  position: absolute;
  bottom: 14px;
  right: 14px;
  padding: 5px 10px;
  background: rgba(16, 19, 24, 0.88);
  color: #34d399;
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  border: 1px solid rgba(52, 211, 153, 0.35);
}

.tf-finish-stage-body {
  padding: 26px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.tf-finish-stage-body h3 {
  font-family: var(--tf-font-display);
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.015em;
  line-height: 1.08;
  color: var(--tf-text-primary);
  margin: 0 0 10px;
}

.tf-finish-stage-body p {
  font-size: 0.94rem;
  color: var(--tf-text-secondary);
  line-height: 1.66;
  margin: 0 0 20px;
}

.tf-finish-stage-meta {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 16px;
  border-top: 1px solid var(--tf-border);
}

.tf-finish-stage-meta span {
  display: block;
  font-family: var(--tf-font-mono);
  font-size: 0.66rem;
  text-transform: uppercase;
  color: var(--tf-text-muted);
}

.tf-finish-stage-meta strong {
  font-size: 0.86rem;
  color: var(--tf-text-primary);
}

.tf-finish-rail {
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border);
  border-radius: 4px;
  padding: 22px;
  display: flex;
  flex-direction: column;
}

.tf-finish-list {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  flex-grow: 1;
}

.tf-finish-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 11px;
  border: 1.5px solid var(--tf-border);
  border-left-width: 3px;
  border-radius: 3px;
  background: var(--tf-bg-subtle);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;
}

.tf-finish-row:hover {
  border-color: var(--tf-accent-border);
  transform: translateX(2px);
}

.tf-finish-row.active {
  border-color: var(--tf-accent);
  background: var(--tf-accent-soft);
}

.tf-finish-thumb {
  width: 62px;
  height: 54px;
  object-fit: cover;
  border-radius: 2px;
  flex-shrink: 0;
}

.tf-finish-row-info {
  flex: 1;
  min-width: 0;
}

.tf-finish-code {
  font-family: var(--tf-font-mono);
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--tf-accent);
  display: block;
}

.tf-finish-row-info h4 {
  font-family: var(--tf-font-sans);
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--tf-text-primary);
  margin: 1px 0;
}

.tf-finish-row-info > span:last-child {
  font-size: 0.75rem;
  color: var(--tf-text-muted);
}

.tf-finish-arrow {
  color: var(--tf-text-muted);
  flex-shrink: 0;
  transition: transform 0.18s ease, color 0.18s ease;
}

.tf-finish-row:hover .tf-finish-arrow,
.tf-finish-row.active .tf-finish-arrow {
  color: var(--tf-accent);
  transform: translateX(3px);
}

/* ==========================================================================
   7. 03 // YARDAGE & PUMP ENGINE
   ========================================================================== */
.tf-calc-shell {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  overflow: hidden;
  background: var(--tf-bg-card);
}

.tf-calc-controls {
  padding: 34px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  background: var(--tf-bg-subtle);
}

.tf-preset-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.tf-preset-chip {
  padding: 10px 8px;
  border: 1px solid var(--tf-border);
  border-radius: 3px;
  background: var(--tf-bg-card);
  color: var(--tf-text-secondary);
  font-family: var(--tf-font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.tf-preset-chip:hover {
  border-color: var(--tf-accent-border);
  color: var(--tf-text-primary);
}

.tf-preset-chip.active {
  background: var(--tf-accent);
  border-color: var(--tf-accent);
  color: var(--tf-accent-contrast);
}

.tf-dim-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.tf-slider-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-family: var(--tf-font-sans);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--tf-text-secondary);
  margin-bottom: 10px;
}

.tf-slider-row strong {
  font-family: var(--tf-font-mono);
  color: var(--tf-accent);
}

.tf-num-input {
  width: 72px;
  padding: 5px 8px;
  border-radius: 3px;
  border: 1px solid var(--tf-border-strong);
  background: var(--tf-bg-card);
  color: var(--tf-accent);
  font-family: var(--tf-font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  text-align: right;
}

.tf-range {
  width: 100%;
  height: 7px;
  background: var(--tf-bg-hover);
  border-radius: 2px;
  accent-color: var(--tf-accent);
  cursor: pointer;
}

.tf-depth-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.tf-depth-btn {
  padding: 11px 8px;
  border: 1.5px solid var(--tf-border);
  border-radius: 3px;
  background: var(--tf-bg-card);
  color: var(--tf-text-primary);
  font-family: var(--tf-font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.tf-depth-btn:hover {
  border-color: var(--tf-accent-border);
}

.tf-depth-btn.active {
  border-color: var(--tf-accent);
  background: var(--tf-accent-soft);
  color: var(--tf-accent);
}

.tf-pump-switch {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 3px;
  border: 1px solid var(--tf-border);
  background: var(--tf-bg-card);
  cursor: pointer;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--tf-text-primary);
  transition: border-color 0.18s ease;
}

.tf-pump-switch:hover {
  border-color: var(--tf-accent-border);
}

.tf-pump-switch input {
  width: 17px;
  height: 17px;
  accent-color: var(--tf-accent);
  cursor: pointer;
  flex-shrink: 0;
}

.tf-calc-ticket {
  padding: 34px;
  background: var(--tf-mono-bg);
  color: var(--tf-mono-text);
  border-left: 1px solid var(--tf-mono-border);
  border-top: 3px solid var(--tf-accent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.tf-ticket-cy {
  font-family: var(--tf-font-display);
  font-size: clamp(3rem, 5vw, 4.2rem);
  font-weight: 800;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--tf-mono-text);
  line-height: 0.96;
  margin: 8px 0 6px;
}

.tf-ticket-dims {
  font-family: var(--tf-font-mono);
  font-size: 0.76rem;
  color: var(--tf-mono-muted);
}

/* Proportional Blueprint Footprint Visualizer */
.tf-blueprint-box {
  position: relative;
  margin-top: 16px;
  height: 92px;
  padding: 12px;
  border-radius: 3px;
  background: var(--tf-mono-surface);
  border: 1px solid var(--tf-mono-border);
  display: flex;
  align-items: center;
  justify-content: center;
}

.tf-blueprint-slab {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid var(--tf-accent-bright);
  background: repeating-linear-gradient(
    45deg,
    var(--tf-accent-soft),
    var(--tf-accent-soft) 6px,
    transparent 6px,
    transparent 12px
  );
  transition: width 0.22s ease, height 0.22s ease;
}

.tf-blueprint-slab span {
  font-family: var(--tf-font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--tf-mono-text);
  background: var(--tf-mono-bg);
  padding: 2px 6px;
  border-radius: 2px;
}

.tf-blueprint-depth {
  position: absolute;
  top: 7px;
  right: 9px;
  font-family: var(--tf-font-mono);
  font-size: 0.63rem;
  font-weight: 600;
  color: var(--tf-accent-bright);
}

.tf-ticket-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 0;
  border-top: 1px solid var(--tf-mono-border);
  border-bottom: 1px solid var(--tf-mono-border);
  font-family: var(--tf-font-mono);
  font-size: 0.74rem;
}

.tf-ticket-rows > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.tf-ticket-rows span {
  color: var(--tf-mono-muted);
}

.tf-ticket-rows strong {
  color: var(--tf-mono-text);
  text-align: right;
}

.tf-ticket-total {
  padding-top: 10px;
  border-top: 1px dashed var(--tf-mono-border);
}

.tf-ticket-total strong {
  color: var(--tf-accent-bright);
}

/* ==========================================================================
   8. 04 // DIVISIONS & 9. 05 // ARCHIVE
   ========================================================================== */
.tf-divisions-grid,
.tf-portfolio-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.tf-division-card,
.tf-portfolio-card {
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border);
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.tf-division-card:hover,
.tf-portfolio-card:hover {
  border-color: var(--tf-accent);
  transform: translateY(-3px);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08);
}

.tf-division-media,
.tf-portfolio-media {
  position: relative;
  height: 235px;
  overflow: hidden;
  width: 100%;
  background: var(--tf-mono-bg);
}

.tf-division-media img,
.tf-portfolio-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s ease;
}

.tf-division-card:hover .tf-division-media img,
.tf-portfolio-card:hover .tf-portfolio-media img {
  transform: scale(1.05);
}

.tf-division-body {
  padding: 26px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.tf-division-body h3 {
  font-family: var(--tf-font-display);
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: 0.015em;
  line-height: 1.08;
  color: var(--tf-text-primary);
  margin: 0 0 8px;
}

.tf-division-body p {
  font-size: 0.92rem;
  color: var(--tf-text-muted);
  margin: 0 0 18px;
}

.tf-division-points {
  list-style: none;
  padding: 0;
  margin: 0 0 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.86rem;
  color: var(--tf-text-secondary);
}

.tf-division-points li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tf-division-points svg {
  color: var(--tf-accent);
  flex-shrink: 0;
}

.tf-division-cta {
  margin-top: auto;
  width: 100%;
  padding: 14px 4px 0;
  border: none;
  border-top: 1px solid var(--tf-border);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--tf-font-sans);
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--tf-accent);
  cursor: pointer;
  transition: color 0.18s ease;
}

.tf-division-cta:hover {
  color: var(--tf-accent-hover);
}

.tf-arrow-shift {
  transition: transform 0.2s ease;
}

.tf-division-cta:hover .tf-arrow-shift,
.tf-portfolio-card:hover .tf-arrow-shift {
  transform: translateX(4px);
}

/* Archive Filters & Cards */
.tf-archive-filters {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tf-filter-btn {
  padding: 9px 14px;
  border-radius: 3px;
  border: 1px solid var(--tf-border);
  background: var(--tf-bg-card);
  color: var(--tf-text-secondary);
  font-family: var(--tf-font-sans);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.tf-filter-btn:hover {
  border-color: var(--tf-accent-border);
  color: var(--tf-text-primary);
}

.tf-filter-btn.active {
  background: var(--tf-accent);
  border-color: var(--tf-accent);
  color: var(--tf-accent-contrast);
}

.tf-portfolio-trigger {
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  color: inherit;
  font: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.tf-portfolio-loc {
  position: absolute;
  bottom: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  background: rgba(16, 19, 24, 0.86);
  color: #ffffff;
  font-family: var(--tf-font-mono);
  font-size: 0.68rem;
}

.tf-portfolio-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  width: 100%;
}

.tf-portfolio-metric {
  font-family: var(--tf-font-mono);
  font-size: 0.73rem;
  font-weight: 600;
  color: var(--tf-accent);
  margin-bottom: 6px;
}

.tf-portfolio-body h3 {
  font-family: var(--tf-font-display);
  font-size: 1.7rem;
  font-weight: 700;
  letter-spacing: 0.015em;
  color: var(--tf-text-primary);
  margin: 0 0 10px;
  line-height: 1.08;
}

.tf-portfolio-specs {
  font-family: var(--tf-font-mono);
  font-size: 0.73rem;
  color: var(--tf-text-secondary);
  background: var(--tf-bg-subtle);
  border: 1px solid var(--tf-border);
  padding: 10px 12px;
  border-radius: 3px;
  margin: 0 0 16px;
}

.tf-portfolio-link {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--tf-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--tf-font-sans);
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--tf-accent);
}

/* ==========================================================================
   10. 06 // ACI STANDARDS HAIRLINE GRID
   ========================================================================== */
.tf-standards-strip {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  border: 1px solid var(--tf-border-strong);
  background: var(--tf-bg-card);
  border-radius: 4px;
  overflow: hidden;
}

.tf-standard-cell {
  padding: 24px 16px;
  border-right: 1px solid var(--tf-border);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transition: background-color 0.18s ease;
}

.tf-standard-cell:hover {
  background: var(--tf-bg-subtle);
}

.tf-standard-cell:last-child {
  border-right: none;
}

.tf-standard-cell svg {
  color: var(--tf-accent);
}

.tf-standard-cell strong {
  font-family: var(--tf-font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--tf-text-primary);
}

.tf-standard-cell span {
  font-size: 0.76rem;
  color: var(--tf-text-muted);
}

/* ==========================================================================
   11. 07 // DISPATCH PORTAL
   ========================================================================== */
.tf-dispatch-card {
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  padding: 44px;
}

.tf-dispatch-grid {
  display: grid;
  grid-template-columns: 0.88fr 1.12fr;
  gap: 48px;
  align-items: start;
}

.tf-dispatch-heading {
  font-family: var(--tf-font-display);
  font-size: clamp(2.2rem, 3.8vw, 3.2rem);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.015em;
  line-height: 1;
  color: var(--tf-text-primary);
  margin: 0 0 16px;
}

.tf-dispatch-heading span {
  color: var(--tf-accent);
}

.tf-dispatch-lead {
  font-size: 0.95rem;
  color: var(--tf-text-muted);
  line-height: 1.66;
  margin: 0 0 22px;
}

.tf-dispatch-perks {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: var(--tf-font-sans);
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--tf-text-secondary);
}

.tf-dispatch-perks li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tf-dispatch-perks svg {
  color: var(--tf-accent);
  flex-shrink: 0;
}

.tf-dispatch-hotline {
  display: block;
  padding: 16px 18px;
  border-radius: 3px;
  background: var(--tf-bg-subtle);
  border: 1px solid var(--tf-border);
  font-family: var(--tf-font-mono);
  transition: border-color 0.18s ease;
}

.tf-dispatch-hotline:hover {
  border-color: var(--tf-accent);
}

.tf-hotline-label {
  font-size: 0.7rem;
  color: var(--tf-text-muted);
  text-transform: uppercase;
}

.tf-hotline-num {
  font-family: var(--tf-font-display);
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: var(--tf-text-primary);
  margin: 4px 0 2px;
}

.tf-hotline-sub {
  font-size: 0.74rem;
  color: var(--tf-accent);
}

/* Stacked Multi-Spec Ticket Queue */
.tf-spec-queue {
  padding: 14px;
  border-radius: 3px;
  background: var(--tf-accent-soft);
  border: 1px solid var(--tf-accent-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tf-spec-queue-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--tf-accent);
}

.tf-spec-queue-head > span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.tf-spec-clear {
  background: transparent;
  border: none;
  color: var(--tf-text-muted);
  font-family: inherit;
  font-size: 0.68rem;
  text-transform: uppercase;
  text-decoration: underline;
  cursor: pointer;
}

.tf-spec-clear:hover {
  color: var(--tf-text-primary);
}

.tf-spec-chips {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.tf-spec-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 3px;
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border);
  font-family: var(--tf-font-mono);
}

.tf-spec-chip strong {
  display: block;
  font-size: 0.72rem;
  color: var(--tf-accent);
}

.tf-spec-chip span {
  display: block;
  font-size: 0.7rem;
  color: var(--tf-text-secondary);
}

.tf-spec-chip button {
  width: 26px;
  height: 26px;
  border-radius: 3px;
  border: 1px solid var(--tf-border);
  background: var(--tf-bg-subtle);
  color: var(--tf-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.tf-spec-chip button:hover {
  border-color: var(--tf-accent);
  color: var(--tf-accent);
}

.tf-scope-pills {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.tf-scope-pill {
  padding: 9px 8px;
  border-radius: 3px;
  border: 1px solid var(--tf-border);
  background: var(--tf-bg-subtle);
  color: var(--tf-text-secondary);
  font-family: var(--tf-font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.tf-scope-pill:hover {
  border-color: var(--tf-accent-border);
}

.tf-scope-pill.active {
  background: var(--tf-accent);
  border-color: var(--tf-accent);
  color: var(--tf-accent-contrast);
}

.tf-form-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tf-form-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.tf-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tf-field label,
.tf-field-label {
  font-family: var(--tf-font-sans);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--tf-text-secondary);
}

.tf-input {
  width: 100%;
  background: var(--tf-bg-subtle);
  border: 1px solid var(--tf-border-strong);
  border-radius: 3px;
  padding: 12px 14px;
  font-size: 0.92rem;
  font-family: inherit;
  color: var(--tf-text-primary);
  outline: none;
  transition: border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;
}

.tf-input::placeholder {
  color: var(--tf-text-muted);
  opacity: 0.8;
}

.tf-input:focus {
  border-color: var(--tf-accent);
  background: var(--tf-bg-card);
  box-shadow: 0 0 0 3px var(--tf-accent-soft);
}

.tf-dropzone {
  border: 1.5px dashed var(--tf-border-strong);
  border-radius: 3px;
  padding: 20px;
  text-align: center;
  background: var(--tf-bg-subtle);
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.tf-dropzone:hover,
.tf-dropzone.is-dragging {
  border-color: var(--tf-accent);
  background: var(--tf-accent-soft);
}

.tf-dropzone.has-file {
  border-style: solid;
  border-color: var(--tf-accent-border);
  text-align: left;
  padding: 12px 14px;
}

.tf-dropzone-ico {
  color: var(--tf-accent);
  margin: 0 auto 8px;
  display: block;
}

.tf-dropzone-title {
  font-family: var(--tf-font-sans);
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--tf-text-primary);
  margin: 0;
}

.tf-dropzone-title span {
  color: var(--tf-accent);
  text-decoration: underline;
}

.tf-dropzone-hint {
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  color: var(--tf-text-muted);
  margin: 4px 0 0;
}

.tf-dropzone-file {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.tf-dropzone-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.tf-dropzone-meta svg {
  color: var(--tf-accent);
  flex-shrink: 0;
}

.tf-dropzone-meta strong {
  display: block;
  font-size: 0.84rem;
  color: var(--tf-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tf-dropzone-meta span {
  display: block;
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  color: var(--tf-text-muted);
}

.tf-dropzone-rm {
  width: 28px;
  height: 28px;
  border-radius: 3px;
  border: 1px solid var(--tf-border);
  background: var(--tf-bg-card);
  color: var(--tf-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.tf-success-panel {
  padding: 36px 28px;
  border-radius: 4px;
  background: var(--tf-pass-soft);
  border: 1px solid var(--tf-pass);
  text-align: center;
}

.tf-success-ico {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--tf-pass-soft);
  color: var(--tf-pass);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 14px;
}

.tf-success-panel h3 {
  font-family: var(--tf-font-display);
  font-size: 1.85rem;
  font-weight: 700;
  color: var(--tf-text-primary);
  margin: 0 0 8px;
}

.tf-success-panel p {
  font-size: 0.9rem;
  color: var(--tf-text-secondary);
  margin: 0 0 18px;
}

.tf-success-specs {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.tf-success-chip {
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 2px;
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border);
  color: var(--tf-text-primary);
}

/* ==========================================================================
   12. 08 // FAQ (ALIGNED 2-COLUMN SWISS LAYOUT) & 13. FOOTER
   ========================================================================== */
.tf-faq-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: 48px;
  align-items: start;
}

.tf-faq-aside {
  position: sticky;
  top: 96px;
}

.tf-faq-lead {
  font-size: 0.93rem;
  color: var(--tf-text-muted);
  line-height: 1.65;
  margin: 14px 0 24px;
}

.tf-faq-desk {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px;
  border-radius: 4px;
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border);
}

.tf-faq-desk svg {
  color: var(--tf-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.tf-faq-desk strong {
  display: block;
  font-size: 0.94rem;
  color: var(--tf-text-primary);
  margin-bottom: 4px;
}

.tf-faq-desk p {
  font-size: 0.82rem;
  color: var(--tf-text-muted);
  margin: 0 0 10px;
}

.tf-faq-desk-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--tf-font-sans);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--tf-accent);
}

.tf-faq-desk-link:hover {
  text-decoration: underline;
}

.tf-faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tf-faq-item {
  background: var(--tf-bg-card);
  border: 1px solid var(--tf-border);
  border-radius: 3px;
  overflow: hidden;
  transition: border-color 0.18s ease;
}

.tf-faq-item.is-open {
  border-color: var(--tf-accent);
}

.tf-faq-btn {
  width: 100%;
  padding: 20px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  border: none;
  text-align: left;
  font-family: var(--tf-font-sans);
  font-size: 1rem;
  font-weight: 700;
  color: var(--tf-text-primary);
  cursor: pointer;
  gap: 16px;
}

.tf-faq-btn svg {
  color: var(--tf-accent);
  transition: transform 0.24s ease;
  flex-shrink: 0;
}

.tf-faq-item.is-open .tf-faq-btn svg {
  transform: rotate(180deg);
}

.tf-faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.24s ease;
}

.tf-faq-item.is-open .tf-faq-panel {
  grid-template-rows: 1fr;
}

.tf-faq-body {
  overflow: hidden;
  padding: 0 22px;
  font-size: 0.88rem;
  color: var(--tf-text-muted);
  line-height: 1.68;
}

.tf-faq-item.is-open .tf-faq-body {
  padding-bottom: 20px;
}

.tf-footer {
  background: var(--tf-footer-bg);
  color: var(--tf-footer-text);
  border-top: 1px solid var(--tf-footer-border);
  padding: 72px 0 98px;
}

.tf-footer-logo {
  margin-bottom: 16px;
}

.tf-footer-logo .tf-brand-title {
  color: var(--tf-footer-heading);
}

.tf-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.9fr 0.9fr 1.2fr;
  gap: 44px;
  margin-bottom: 48px;
}

.tf-footer-about {
  font-size: 0.84rem;
  color: var(--tf-footer-muted);
  line-height: 1.65;
  margin: 0 0 16px;
}

.tf-footer-badge {
  display: inline-block;
  font-family: var(--tf-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--tf-accent-bright);
  background: var(--tf-accent-soft);
  border: 1px solid var(--tf-accent-border);
  padding: 5px 10px;
  border-radius: 2px;
}

.tf-footer-col h4 {
  font-family: var(--tf-font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--tf-footer-heading);
  margin: 0 0 16px;
}

.tf-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.84rem;
  color: var(--tf-footer-muted);
}

.tf-footer-links a:hover {
  color: var(--tf-accent-bright);
}

.tf-footer-contacts {
  display: flex;
  flex-direction: column;
  gap: 11px;
  font-size: 0.84rem;
  color: var(--tf-footer-text);
}

.tf-footer-contact-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.tf-footer-contact-row svg {
  color: var(--tf-accent-bright);
  flex-shrink: 0;
  margin-top: 3px;
}

.tf-footer-bottom {
  padding-top: 24px;
  border-top: 1px solid var(--tf-footer-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  font-family: var(--tf-font-sans);
  font-size: 0.8rem;
  color: var(--tf-footer-muted);
}

.tf-footer-legal {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.tf-footer-legal a:hover {
  color: var(--tf-footer-heading);
}

/* ==========================================================================
   PORTALED PROJECT SPEC SHEET MODAL
   ========================================================================== */
.tf-modal-root {
  position: fixed;
  inset: 0;
  z-index: 99998;
  background: rgba(12, 15, 20, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: var(--tf-font-sans);
  -webkit-font-smoothing: antialiased;
  animation: tfFade 0.2s ease;
}

.tf-modal-card {
  position: relative;
  width: min(740px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: var(--tf-bg-card);
  color: var(--tf-text-primary);
  border: 1px solid var(--tf-border-strong);
  border-radius: 4px;
  box-shadow: 0 32px 64px rgba(0, 0, 0, 0.4);
}

.tf-modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 5;
  width: 38px;
  height: 38px;
  border-radius: 3px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(16, 19, 24, 0.84);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.tf-modal-close:hover {
  background: var(--tf-accent);
  color: var(--tf-accent-contrast);
}

.tf-modal-media {
  position: relative;
  height: 270px;
  overflow: hidden;
  background: var(--tf-mono-bg);
}

.tf-modal-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tf-modal-body {
  padding: 28px;
}

.tf-modal-meta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  font-family: var(--tf-font-mono);
  font-size: 0.74rem;
  color: var(--tf-text-muted);
  margin-bottom: 10px;
}

.tf-modal-meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.tf-modal-meta svg {
  color: var(--tf-accent);
}

.tf-modal-body h3 {
  font-family: var(--tf-font-display);
  font-size: 2.15rem;
  font-weight: 700;
  letter-spacing: 0.015em;
  line-height: 1.05;
  margin: 0 0 14px;
  color: var(--tf-text-primary);
}

.tf-modal-mix-bar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 14px;
  background: var(--tf-accent-soft);
  border: 1px solid var(--tf-accent-border);
  font-family: var(--tf-font-mono);
  font-size: 0.76rem;
  margin-bottom: 18px;
}

.tf-modal-mix-bar span {
  color: var(--tf-text-muted);
}

.tf-modal-mix-bar strong {
  color: var(--tf-accent);
}

.tf-modal-highlights {
  padding: 18px;
  background: var(--tf-bg-subtle);
  border: 1px solid var(--tf-border);
  margin-bottom: 22px;
}

.tf-modal-highlights ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 0.86rem;
  color: var(--tf-text-secondary);
}

.tf-modal-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.tf-modal-highlights svg {
  color: var(--tf-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.tf-modal-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

/* ==========================================================================
   THEME PRESET ACCENT OVERRIDES
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .tf-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tf-drawer-menu,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tf-modal-root {
  --tf-accent:          var(--theme-accent-primary, #c25414);
  --tf-accent-hover:    var(--theme-accent-primary-hover, #a3430c);
  --tf-accent-bright:   var(--theme-accent-secondary, var(--theme-accent-primary, #eb7932));
  --tf-accent-contrast: var(--theme-accent-contrast, #ffffff);
  --tf-accent-soft:     var(--theme-accent-primary-light, rgba(194, 84, 20, 0.12));
  --tf-accent-border:   color-mix(in srgb, var(--theme-accent-primary, #c25414) 40%, transparent);
  --tf-accent-glow:     var(--theme-accent-glow, rgba(194, 84, 20, 0.28));
}

/* ==========================================================================
   LIGHT MOOD OVERRIDES (CRISP LAYERED GALLERY CONCRETE LIGHT)
   ========================================================================== */
html.light .tf-site,
:root[data-theme-mood="light"] .tf-site,
html.light .tf-drawer-menu,
:root[data-theme-mood="light"] .tf-drawer-menu,
html.light .tf-modal-root,
:root[data-theme-mood="light"] .tf-modal-root {
  --tf-bg-page:        var(--theme-bg-base, #f4f3ef);
  --tf-bg-alt:         var(--theme-bg-card, #eae8e1);
  --tf-bg-card:        var(--theme-bg-surface, #ffffff);
  --tf-bg-subtle:      var(--theme-bg-card, #eeece6);
  --tf-bg-hover:       var(--theme-bg-card-hover, #e3e0d8);
  --tf-text-primary:   var(--theme-text-primary, #13161b);
  --tf-text-secondary: var(--theme-text-secondary, #37404c);
  --tf-text-muted:     var(--theme-text-muted, #586370);
  --tf-border:         var(--theme-border, rgba(19, 22, 27, 0.13));
  --tf-border-strong:  rgba(19, 22, 27, 0.24);

  --tf-strip-bg:       var(--theme-bg-card, #e6e4dc);
  --tf-strip-text:     var(--theme-text-secondary, #37404c);
  --tf-header-bg:      color-mix(in srgb, var(--theme-bg-surface, #ffffff) 92%, transparent);
  --tf-header-solid:   var(--theme-bg-surface, #ffffff);

  /* Crisp Elevated White Readout & Ticket contrasting cleanly against stone rail */
  --tf-mono-bg:        var(--theme-bg-surface, #ffffff);
  --tf-mono-surface:   var(--theme-bg-card, #f1efe9);
  --tf-mono-text:      var(--theme-text-primary, #13161b);
  --tf-mono-muted:     var(--theme-text-muted, #586370);
  --tf-mono-border:    var(--theme-border, rgba(19, 22, 27, 0.14));

  --tf-drawer-bg:      var(--theme-bg-surface, #ffffff);
  --tf-drawer-surface: var(--theme-bg-card, #eeece6);
  --tf-drawer-text:    var(--theme-text-primary, #13161b);
  --tf-drawer-muted:   var(--theme-text-muted, #586370);
  --tf-drawer-border:  var(--theme-border, rgba(19, 22, 27, 0.12));

  --tf-footer-bg:      var(--theme-bg-card, #e8e6de);
  --tf-footer-heading: var(--theme-text-primary, #13161b);
  --tf-footer-text:    var(--theme-text-secondary, #37404c);
  --tf-footer-muted:   var(--theme-text-muted, #586370);
  --tf-footer-border:  var(--theme-border, rgba(19, 22, 27, 0.14));

  --tf-accent-bright:  var(--tf-accent);
  color-scheme: light;
}

html.light .tf-site .tf-val-pass,
:root[data-theme-mood="light"] .tf-site .tf-val-pass {
  color: #047857 !important;
}

/* ==========================================================================
   DARK MOOD OVERRIDES (BASALT & GRAPHITE ARCHITECTURAL DARK)
   ========================================================================== */
html.dark .tf-site,
:root[data-theme-mood="dark"] .tf-site,
html.dark .tf-drawer-menu,
:root[data-theme-mood="dark"] .tf-drawer-menu,
html.dark .tf-modal-root,
:root[data-theme-mood="dark"] .tf-modal-root {
  --tf-bg-page:        var(--theme-bg-base, #0d1015);
  --tf-bg-alt:         var(--theme-bg-surface, #13171f);
  --tf-bg-card:        var(--theme-bg-card, #191f2a);
  --tf-bg-subtle:      var(--theme-bg-surface, #131821);
  --tf-bg-hover:       var(--theme-bg-card-hover, #232b39);
  --tf-text-primary:   var(--theme-text-primary, #f3f5f8);
  --tf-text-secondary: var(--theme-text-secondary, #cbd5e1);
  --tf-text-muted:     var(--theme-text-muted, #94a3b8);
  --tf-border:         var(--theme-border, rgba(255, 255, 255, 0.11));
  --tf-border-strong:  rgba(255, 255, 255, 0.22);

  --tf-strip-bg:       var(--theme-bg-base, #090b0f);
  --tf-strip-text:     var(--theme-text-secondary, #cbd5e1);
  --tf-header-bg:      color-mix(in srgb, var(--theme-bg-surface, #13171f) 92%, transparent);
  --tf-header-solid:   var(--theme-bg-surface, #13171f);

  --tf-mono-bg:        var(--theme-bg-base, #0b0e13);
  --tf-mono-surface:   var(--theme-bg-surface, #141922);
  --tf-mono-text:      var(--theme-text-primary, #f8fafc);
  --tf-mono-muted:     var(--theme-text-muted, #94a3b8);
  --tf-mono-border:    var(--theme-border, rgba(255, 255, 255, 0.12));

  --tf-drawer-bg:      var(--theme-bg-surface, #13171f);
  --tf-drawer-surface: var(--theme-bg-base, #0b0e13);
  --tf-drawer-text:    var(--theme-text-primary, #f8fafc);
  --tf-drawer-muted:   var(--theme-text-muted, #94a3b8);
  --tf-drawer-border:  var(--theme-border, rgba(255, 255, 255, 0.12));

  --tf-footer-bg:      var(--theme-bg-base, #090b0f);
  --tf-footer-heading: var(--theme-text-primary, #f8fafc);
  --tf-footer-text:    var(--theme-text-secondary, #cbd5e1);
  --tf-footer-muted:   var(--theme-text-muted, #94a3b8);
  --tf-footer-border:  var(--theme-border, rgba(255, 255, 255, 0.1));

  --tf-pass:           #34d399;
  --tf-pass-soft:      rgba(52, 211, 153, 0.14);
  color-scheme: dark;
}

/* ==========================================================================
   CUSTOM BACKGROUND MODE
   ========================================================================== */
[data-theme-bg-mode="custom"] .tf-site,
[data-theme-bg-mode="custom"] .tf-drawer-menu,
[data-theme-bg-mode="custom"] .tf-modal-root {
  --tf-bg-page:        var(--theme-bg-base);
  --tf-bg-alt:         var(--theme-bg-card);
  --tf-bg-card:        var(--theme-bg-surface);
  --tf-bg-subtle:      var(--theme-bg-card);
  --tf-bg-hover:       var(--theme-bg-card-hover);
  --tf-text-primary:   var(--theme-text-primary);
  --tf-text-secondary: var(--theme-text-secondary);
  --tf-text-muted:     var(--theme-text-muted);
  --tf-border:         var(--theme-border);
  --tf-border-strong:  var(--theme-border);
  --tf-strip-bg:       var(--theme-bg-card);
  --tf-strip-text:     var(--theme-text-secondary);
  --tf-mono-bg:        var(--theme-bg-base);
  --tf-mono-surface:   var(--theme-bg-card);
  --tf-mono-text:      var(--theme-text-primary);
  --tf-mono-muted:     var(--theme-text-muted);
  --tf-drawer-bg:      var(--theme-bg-surface);
  --tf-drawer-surface: var(--theme-bg-card);
  --tf-drawer-text:    var(--theme-text-primary);
  --tf-drawer-muted:   var(--theme-text-muted);
  --tf-drawer-border:  var(--theme-border);
  --tf-footer-bg:      var(--theme-bg-card);
  --tf-footer-heading: var(--theme-text-primary);
  --tf-footer-text:    var(--theme-text-secondary);
  --tf-footer-muted:   var(--theme-text-muted);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1080px) {
  .tf-nav-links,
  .tf-nav-cta {
    display: none;
  }
  .tf-menu-toggle {
    display: inline-flex;
  }
  .tf-standards-strip {
    grid-template-columns: repeat(3, 1fr);
  }
  .tf-standard-cell:nth-child(3n) {
    border-right: none;
  }
  .tf-standard-cell:nth-child(-n + 3) {
    border-bottom: 1px solid var(--tf-border);
  }
}

@media (max-width: 1024px) {
  .tf-hero-grid,
  .tf-workbench,
  .tf-finish-studio,
  .tf-calc-shell,
  .tf-dispatch-grid,
  .tf-faq-layout {
    grid-template-columns: 1fr;
  }
  .tf-faq-aside {
    position: static;
  }
  .tf-lab-rail {
    border-right: none;
    border-bottom: 1px solid var(--tf-border);
  }
  .tf-calc-ticket {
    border-left: none;
    border-top: 3px solid var(--tf-accent);
  }
  .tf-specs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .tf-spec-stat:nth-child(2n) {
    border-right: none;
  }
  .tf-spec-stat:nth-child(-n + 2) {
    border-bottom: 1px solid var(--tf-border);
  }
  .tf-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .tf-section {
    padding: 64px 0;
  }
  .tf-topstrip-meta,
  .tf-topstrip-mail {
    display: none;
  }
  .tf-divisions-grid,
  .tf-portfolio-grid,
  .tf-spec-grid-3,
  .tf-readout-actions,
  .tf-dim-grid,
  .tf-form-2col,
  .tf-footer-grid {
    grid-template-columns: 1fr;
  }
  .tf-preset-bar,
  .tf-depth-grid,
  .tf-scope-pills {
    grid-template-columns: repeat(2, 1fr);
  }
  .tf-standards-strip {
    grid-template-columns: repeat(2, 1fr);
  }
  .tf-standard-cell:nth-child(3n) {
    border-right: 1px solid var(--tf-border);
  }
  .tf-standard-cell:nth-child(2n) {
    border-right: none;
  }
  .tf-standard-cell:nth-child(-n + 4) {
    border-bottom: 1px solid var(--tf-border);
  }
  .tf-hero-plate-media {
    height: 290px;
  }
  .tf-finish-stage-media {
    height: 250px;
  }
  .tf-calc-controls,
  .tf-calc-ticket,
  .tf-lab-readout,
  .tf-dispatch-card {
    padding: 24px;
  }
}

@media (max-width: 520px) {
  .tf-hero {
    padding: 40px 0 48px;
  }
  .tf-hero-actions {
    flex-direction: column;
  }
  .tf-hero-actions .tf-btn {
    width: 100%;
  }
  .tf-specs-grid {
    grid-template-columns: 1fr;
  }
  .tf-spec-stat {
    border-right: none;
    border-bottom: 1px solid var(--tf-border);
  }
  .tf-spec-stat:last-child {
    border-bottom: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tf-site *,
  .tf-site *::before,
  .tf-site *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;
