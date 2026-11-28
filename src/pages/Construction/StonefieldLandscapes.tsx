import React, { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Award,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  Droplets,
  FileText,
  Flame,
  Flower2,
  Hammer,
  HelpCircle,
  Layers,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ruler,
  ShieldCheck,
  Shovel,
  Snowflake,
  Sparkles,
  Star,
  Sun,
  Trees,
  UploadCloud,
  X,
} from "lucide-react";
import { imageUrl } from "../../assets/images";

// Asset Image Resolvers
const heroImg =
  imageUrl("Construction/stonefield/hero.webp") ||
  "/images/Construction/stonefield/hero.webp";
const entryImg =
  imageUrl("Construction/stonefield/entry.webp") ||
  "/images/Construction/stonefield/entry.webp";
const poolImg =
  imageUrl("Construction/stonefield/pool.webp") ||
  "/images/Construction/stonefield/pool.webp";

// Navigation items strictly aligned with DOM section order
const navItems = [
  { label: "Stone Studio", id: "sf-studio" },
  { label: "4-Season", id: "sf-seasons" },
  { label: "Estimator", id: "sf-calculator" },
  { label: "Capabilities", id: "sf-services" },
  { label: "Portfolio", id: "sf-portfolio" },
  { label: "Process", id: "sf-process" },
  { label: "FAQs", id: "sf-faq" },
];

// 1. Hardscape Natural Stone Options
const naturalStones = [
  {
    id: "indiana_limestone",
    name: "Hand-Cut Indiana Limestone",
    shortName: "Indiana Limestone",
    type: "Native Dimensional Flagstone",
    swatchGradient:
      "linear-gradient(135deg, #efe8d8 0%, #dcd2bc 55%, #cfc4ab 100%)",
    compressive: "9,500+ PSI",
    compressiveSub: "Freeze-Thaw Proven",
    slipRating: "High-Traction Honed Finish",
    sriValue: 78,
    sriLabel: "SRI 78 • Barefoot Cool",
    bestFor: ["Estate Patios", "Pool Coping", "Entry Piers"],
    desc: "Locally quarried architectural limestone with warm creamy buff tones and subtle natural fossil veining. The quintessential estate hardscape stone of Central Indiana.",
  },
  {
    id: "bluestone",
    name: "Pennsylvania Thermal Bluestone",
    shortName: "Thermal Bluestone",
    type: "Natural Cleft Flagstone",
    swatchGradient:
      "linear-gradient(135deg, #74848d 0%, #55646c 55%, #414e55 100%)",
    compressive: "12,000+ PSI",
    compressiveSub: "Extreme Density",
    slipRating: "Thermal Flame-Textured (Non-Slip)",
    sriValue: 54,
    sriLabel: "SRI 54 • Balanced Thermal",
    bestFor: ["Geometric Terraces", "Stair Treads", "Courtyards"],
    desc: "Rich smoky slate and blue-gray hues with timeless formal elegance. Ideal for geometric patio terraces, pool coping, and architectural stair treads.",
  },
  {
    id: "unilock_richcliff",
    name: "Unilock® Richcliff Textured Paver",
    shortName: "Unilock Richcliff",
    type: "Engineered Granite Blend",
    swatchGradient:
      "linear-gradient(135deg, #aba59b 0%, #8e887e 55%, #736d64 100%)",
    compressive: "16,000+ PSI",
    compressiveSub: "4x Poured Concrete",
    slipRating: "EnduraColor™ Grip Matrix",
    sriValue: 62,
    sriLabel: "SRI 62 • Salt-Pool Safe",
    bestFor: ["Motor Courts", "Pool Decks", "Outdoor Kitchens"],
    desc: "Engineered with Reala™ technology cast from hundreds of natural cleft stone molds. Zero efflorescence and saltwater-pool resistant with a lifetime warranty.",
  },
  {
    id: "granite_boulders",
    name: "Glacial Granite & River Boulders",
    shortName: "Glacial Granite",
    type: "Dry-Stack Structural Stone",
    swatchGradient:
      "linear-gradient(135deg, #87786a 0%, #685b4e 55%, #4e443a 100%)",
    compressive: "22,000+ PSI",
    compressiveSub: "Permanent Grade Lock",
    slipRating: "Natural Split Face",
    sriValue: 60,
    sriLabel: "SRI 60 • All-Season Guard",
    bestFor: ["Retaining Walls", "Waterfalls", "Grade Terracing"],
    desc: "Massive hand-selected glacial boulders and dry-stacked retaining stones providing permanent structural grade retention and organic architectural warmth.",
  },
];

// 2. 4-Season Botanical Bloom Data
const seasonData = [
  {
    id: "spring",
    label: "Spring",
    months: "March – May",
    title: "Spring Awakening",
    tag: "Early Season Emergence",
    icon: Flower2,
    palette: ["#86efac", "#f9a8d4", "#fef08a", "#166534"],
    species: [
      "Flowering Kousa Dogwoods",
      "Allium 'Globemaster'",
      "Garden Peonies",
      "Dwarf Korean Lilacs",
      "Boxwood Parterre Hedges",
    ],
    desc: "Vibrant bursts of early floral color framed against crisp emerald boxwood hedges. Fresh lime-green foliage and fragrant ornamental trees awaken your outdoor rooms.",
    careNotes: "Deep-root organic feeding & precision architectural pruning.",
  },
  {
    id: "summer",
    label: "Summer",
    months: "June – August",
    title: "Summer Lush Sanctuary",
    tag: "Peak Outdoor Entertaining",
    icon: Sun,
    palette: ["#15803d", "#f8fafc", "#a78bfa", "#38bdf8"],
    species: [
      "Annabelle Hydrangeas",
      "Phenomenal Lavender",
      "Purple Coneflowers",
      "Boxwood Cloud Topiaries",
      "Ornamental Allium",
    ],
    desc: "Billowing white hydrangea flowerheads, pollinator-rich lavender borders, and sculpted evergreen cloud formations frame limestone terraces and resort pool surrounds.",
    careNotes: "Smart drip irrigation modulation & deadheading cadence.",
  },
  {
    id: "autumn",
    label: "Autumn",
    months: "September – November",
    title: "Autumn Firelight Radiance",
    tag: "Warm Fire Pit Season",
    icon: Leaf,
    palette: ["#dc2626", "#d97706", "#ca8a04", "#78350f"],
    species: [
      "Bloodgood Japanese Maples",
      "Karl Foerster Feather Grass",
      "Black-Eyed Susans",
      "Oakleaf Hydrangea",
      "Autumn Moor Grass",
    ],
    desc: "Fiery crimson Japanese maple canopies, golden plumes of swaying feather grasses, and layered amber textures transform fire-pit evenings into pure theater.",
    careNotes: "Perennial cutback, leaf extraction & spring bulb installation.",
  },
  {
    id: "winter",
    label: "Winter",
    months: "December – February",
    title: "Winter Architectural Form",
    tag: "Sculptural Silhouette",
    icon: Snowflake,
    palette: ["#14532d", "#b91c1c", "#cbd5e1", "#f59e0b"],
    species: [
      "Green Mountain Boxwoods",
      "Red Twig Dogwoods",
      "Winterberry Holly",
      "Uplighted Glacial Boulders",
      "Limestone Seat Walls",
    ],
    desc: "Crisp evergreen geometry and vivid crimson dogwood stems stand out against snow-dusted Indiana limestone walls and warm 2700K brass architectural uplighting.",
    careNotes: "Anti-desiccant evergreen spray & irrigation winterization.",
  },
];

// 3. Calculator Scopes
const hardscapeScopes = [
  {
    id: "patio_fire",
    name: "Limestone Patio & Fire Lounge",
    baseRate: 64,
    timeline: "4–6 Weeks",
  },
  {
    id: "pool_terrace",
    name: "Poolside Stone & Coping Deck",
    baseRate: 72,
    timeline: "5–8 Weeks",
  },
  {
    id: "retaining_walls",
    name: "Dry-Stack Retaining Terraces",
    baseRate: 85,
    timeline: "5–7 Weeks",
  },
  {
    id: "full_estate",
    name: "Full Estate Hardscape & Gardens",
    baseRate: 98,
    timeline: "8–12 Weeks",
  },
];

const footprintPresets = [
  { label: "400 SF", tag: "Courtyard", sqFt: 400 },
  { label: "800 SF", tag: "Terrace", sqFt: 800 },
  { label: "1,200 SF", tag: "Multi-Level", sqFt: 1200 },
  { label: "2,000 SF", tag: "Estate", sqFt: 2000 },
];

const upgradeAddOns = [
  {
    id: "firepit",
    name: "Built-In Gas Fire Pit & Seating Wall",
    cost: 4500,
    icon: Flame,
  },
  {
    id: "kitchen",
    name: "Custom Limestone Outdoor Kitchen",
    cost: 9500,
    icon: Sparkles,
  },
  {
    id: "lighting",
    name: "12V Brass Architectural Uplighting",
    cost: 3200,
    icon: Lightbulb,
  },
  {
    id: "waterfall",
    name: "Glacial Boulder Waterfall & Basin",
    cost: 6800,
    icon: Droplets,
  },
];

// 4. Core Capabilities
const capabilities = [
  {
    title: "Limestone Patios & Terraces",
    desc: "Artisan-laid Indiana limestone and bluestone terraces built over compacted road-base foundations engineered against winter frost heave.",
    image: heroImg,
    badge: "Master Masonry",
    features: [
      'Deep 10–12" compacted aggregate road-base',
      "Polymeric high-traction joint stabilization",
      "Seamless indoor-to-outdoor threshold transitions",
      "Concealed linear slot drainage channels",
    ],
  },
  {
    title: "Poolside Hardscapes & Coping",
    desc: "Barefoot-cool stone coping, sunken sun shelves, and resort-grade pool patios tailored for Central Indiana freeze-thaw cycles.",
    image: poolImg,
    badge: "Resort Living",
    features: [
      "Bullnose and hand-chiseled limestone coping",
      "Permeable sub-base drainage systems",
      "Integrated poolside fire & water bowls",
      "Saltwater-safe breathable penetrating sealers",
    ],
  },
  {
    title: "Architectural Front Entries",
    desc: "Commanding limestone columns, estate entry pillars, front courtyard seating, and mature specimen tree groupings.",
    image: entryImg,
    badge: "Estate Curb Appeal",
    features: [
      "Hand-chiseled limestone pier caps & walls",
      "Automated estate gate stone integration",
      "Specimen boxwood & Japanese Maple groupings",
      "Warm 2700K brass step & pathway lighting",
    ],
  },
];

// 5. Master Portfolio Projects (previously missing section!)
interface PortfolioProject {
  id: string;
  category: "patio" | "pool" | "entry";
  categoryLabel: string;
  title: string;
  location: string;
  sqft: string;
  timeline: string;
  stone: string;
  image: string;
  summary: string;
  highlights: string[];
}

const portfolioProjects: PortfolioProject[] = [
  {
    id: "westclay-terrace",
    category: "patio",
    categoryLabel: "Patio & Fire Lounge",
    title: "Village of WestClay Limestone Terrace",
    location: "Carmel, IN",
    sqft: "1,450 Sq Ft",
    timeline: "6 Weeks",
    stone: "Hand-Cut Indiana Limestone",
    image: heroImg,
    summary:
      "Multi-level entertaining terrace anchoring a classic Georgian estate with a sunken gas fire lounge, limestone seat walls, and four-season hydrangea borders.",
    highlights: [
      '12" laser-graded compacted road-base with geotextile grid',
      "Hand-chiseled Indiana limestone hearth & wrap-around seating",
      "28-fixture solid cast-brass FX Luminaire architectural lighting",
    ],
  },
  {
    id: "holliday-poolscape",
    category: "pool",
    categoryLabel: "Resort Poolscape",
    title: "Holliday Farms Resort Pool & Pavilion",
    location: "Zionsville, IN",
    sqft: "2,200 Sq Ft",
    timeline: "9 Weeks",
    stone: "Cool-Touch Limestone & Thermal Bluestone",
    image: poolImg,
    summary:
      "Saltwater-safe resort pool surround featuring cantilevered thermal stone coping, outdoor chef's bar, and sculpted evergreen privacy screens.",
    highlights: [
      "Barefoot-cool SRI 78 limestone deck with invisible slot drains",
      "Custom outdoor kitchen with built-in grill & granite bar",
      "Automated drip-irrigated 4-season perennial & boxwood screens",
    ],
  },
  {
    id: "meridian-entry",
    category: "entry",
    categoryLabel: "Architectural Entry",
    title: "Meridian Hills Courtyard & Stone Walk",
    location: "Meridian Hills, Indianapolis",
    sqft: "980 Sq Ft",
    timeline: "5 Weeks",
    stone: "Pennsylvania Thermal Bluestone & Limestone Piers",
    image: entryImg,
    summary:
      "Formal front arrival courtyard featuring dry-stacked limestone entry piers, sweeping bluestone steps, and mature specimen Japanese Maples.",
    highlights: [
      "Monolithic limestone tread risers with concealed under-cap LEDs",
      "Formal Green Mountain boxwood parterres & uplighted maples",
      "Permeable courtyard drainage tied into subterranean dry wells",
    ],
  },
];

// 6. Design-Build Process Steps
const processSteps = [
  {
    step: "01",
    duration: "Week 1",
    title: "Topography & Drone Scan",
    desc: "We map your site elevations, drainage pitch, sun angles, and mature root zones.",
    icon: Compass,
  },
  {
    step: "02",
    duration: "Weeks 2–3",
    title: "4K 3D Master Plan",
    desc: "Preview every natural stone texture, fire feature, and nighttime lighting scene before breaking ground.",
    icon: Layers,
  },
  {
    step: "03",
    duration: "Week 4",
    title: "Deep Base Excavation",
    desc: "We excavate and mechanically compact 10–12 inches of crushed aggregate foundation.",
    icon: Shovel,
  },
  {
    step: "04",
    duration: "Weeks 5–7",
    title: "Master Stone Masonry",
    desc: "Our guild stonemasons hand-cut, dry-fit, and precision-joint every natural stone slab.",
    icon: Hammer,
  },
  {
    step: "05",
    duration: "3-Yr Warranty",
    title: "Walkthrough & Care Guide",
    desc: "We inspect every joint at dusk and deliver your 3-Year Master Craftsman Workmanship Guarantee.",
    icon: ShieldCheck,
  },
];

// Service Area Communities
const serviceCommunities = [
  {
    name: "Carmel",
    detail: "Village of WestClay, Bridgewater & Clay Township",
    bookingWindow: "Next site-walk slot: This Week",
  },
  {
    name: "Zionsville",
    detail: "Holliday Farms & Boone County Estates",
    bookingWindow: "Next site-walk slot: Within 48 Hours",
  },
  {
    name: "Meridian Hills",
    detail: "Williams Creek & North Indianapolis",
    bookingWindow: "Next site-walk slot: This Week",
  },
  {
    name: "Geist Reservoir",
    detail: "Lakefront Terraces & Fishers",
    bookingWindow: "Next site-walk slot: Within 3 Days",
  },
  {
    name: "Noblesville",
    detail: "Lochaven & Sagamore Golf Communities",
    bookingWindow: "Next site-walk slot: This Week",
  },
  {
    name: "Westfield",
    detail: "Chatham Hills & Harmony Estates",
    bookingWindow: "Next site-walk slot: Within 48 Hours",
  },
];

// FAQs
const faqsList = [
  {
    q: "How does Stonefield prevent patios from shifting during Indiana winters?",
    a: "Central Indiana experiences severe freeze-thaw frost heave cycles. Unlike basic contractors who pour a thin sand bed, Stonefield excavates 10–14 inches deep, installs commercial geotextile stabilization fabric, and compacts three distinct layers of crushed aggregate road-base with laser-guided grading to ensure zero settling or cracked joints.",
  },
  {
    q: "What warranty coverage comes with your hardscapes?",
    a: "Every Stonefield installation is backed by our exclusive 3-Year Master Craftsman Workmanship Warranty covering settling, joint integrity, and drainage, paired with lifetime manufacturer warranties on all Unilock® and natural stone products.",
  },
  {
    q: "Do you provide full-service 3D landscape architecture design?",
    a: "Yes. Our in-house landscape architects craft complete 4K 3D master plans showing exact stone textures, daytime sun exposure, nighttime 2700K illumination, and mature plant foliage before groundbreaking.",
  },
  {
    q: "What areas of Central Indiana do you service?",
    a: "We maintain dedicated masonry and botanical crews across Carmel, Zionsville, Meridian Hills, Geist Reservoir, Noblesville, Westfield, Fishers, and North Indianapolis.",
  },
];

export function StonefieldLandscapes() {
  const [activeStone, setActiveStone] = useState(naturalStones[0]);
  const [activeSeason, setActiveSeason] = useState(seasonData[1]);
  const [selectedScope, setSelectedScope] = useState(hardscapeScopes[0]);
  const [sqFtValue, setSqFtValue] = useState<number>(800);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([
    "firepit",
    "lighting",
  ]);
  const [portfolioFilter, setPortfolioFilter] = useState<
    "all" | "patio" | "pool" | "entry"
  >("all");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );

  // Nav Scroll Spy
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("sf-studio");

  // Service Area validator
  const [areaInput, setAreaInput] = useState("");
  const [areaResult, setAreaResult] = useState<string | null>(null);

  // Form State
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formCity, setFormCity] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    size: string;
  } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [scopeNotice, setScopeNotice] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
      const threshold = 165;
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

  // Body scroll lock & ESC for mobile drawer and portfolio modal
  useEffect(() => {
    if (menuOpen || activeProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, activeProject]);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -84;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const jumpToFormWithScope = (notes: string, city?: string) => {
    setFormNotes(notes);
    if (city) setFormCity(city);
    setFormSubmitted(false);
    setScopeNotice(true);
    setActiveProject(null);
    const el = document.getElementById("sf-quote-form");
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calculator Logic
  const calculatedBudget = useMemo(() => {
    const baseCost = sqFtValue * selectedScope.baseRate;
    const addOnTotal = selectedAddOns.reduce((sum, addId) => {
      const item = upgradeAddOns.find((u) => u.id === addId);
      return sum + (item ? item.cost : 0);
    }, 0);

    const total = baseCost + addOnTotal;
    const min = Math.round((total * 0.94) / 500) * 500;
    const max = Math.round((total * 1.08) / 500) * 500;

    return {
      baseCost: baseCost.toLocaleString(),
      addOnTotal: addOnTotal.toLocaleString(),
      min: min.toLocaleString(),
      max: max.toLocaleString(),
      timeline: selectedScope.timeline,
    };
  }, [selectedScope, sqFtValue, selectedAddOns]);

  const filteredPortfolio = useMemo(() => {
    if (portfolioFilter === "all") return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === portfolioFilter);
  }, [portfolioFilter]);

  const handleAreaCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!areaInput.trim()) return;
    setAreaResult(
      `Confirmed: ${areaInput.trim()} is inside Stonefield's Primary Design-Build Corridor — complimentary laser grade & soil walk available this week.`
    );
  };

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    const mb = file.size / (1024 * 1024);
    const size =
      mb >= 1
        ? `${mb.toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setAttachedFile({ name: file.name, size });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setScopeNotice(false);
  };

  return (
    <div className="sf-site" id="sf-top">
      <style>{css}</style>

      {/* 1. Top Guild Bar */}
      <div className="sf-top-ribbon">
        <div className="sf-wrap sf-top-content">
          <div className="sf-top-left">
            <span className="sf-top-pill">
              <span className="sf-pulse-dot" aria-hidden="true"></span>
              Central Indiana Master Hardscape Guild
            </span>
            <span className="sf-top-service-text">
              Carmel • Zionsville • Meridian Hills • Geist • Westfield
            </span>
          </div>
          <div className="sf-top-right">
            <span className="sf-top-service-text">Carmel Design Studio</span>
            <a href="tel:3175550148" className="sf-top-phone">
              <Phone className="w-3.5 h-3.5" /> (317) 555-0148
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Header */}
      <header className={`sf-header-bar${scrolled ? " scrolled" : ""}`}>
        <div className="sf-wrap sf-nav-flex">
          <a
            href="#sf-top"
            className="sf-brand-box"
            onClick={(e) => scrollTo(e, "sf-top")}
          >
            <div className="sf-brand-logo-mark" aria-hidden="true">
              <Leaf className="w-5 h-5" />
            </div>
            <div className="sf-brand-text">
              <h2>STONEFIELD</h2>
              <span>Landscapes • Architecture</span>
            </div>
          </a>

          {/* Desktop Floating Pill Navigation */}
          <nav className="sf-nav-pill-container" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`sf-nav-link-btn${activeNav === item.id ? " active" : ""}`}
                onClick={(e) => scrollTo(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="sf-nav-actions">
            <a
              href="#sf-quote-form"
              className="sf-btn sf-btn-clay sf-btn-sm sf-nav-cta-btn"
              onClick={(e) => scrollTo(e, "sf-quote-form")}
            >
              Book 3D Plan
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              className="sf-hamburger-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer Portal */}
      {menuOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="sf-drawer-root">
            <div
              className="sf-drawer-backdrop"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div
              className="sf-drawer-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
            >
              <div className="sf-drawer-header">
                <div className="sf-brand-box">
                  <div className="sf-brand-logo-mark sf-logo-sm">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div className="sf-brand-text">
                    <h2>STONEFIELD</h2>
                    <span>Design Navigation</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="sf-drawer-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="sf-drawer-body">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`sf-drawer-link${activeNav === item.id ? " active" : ""}`}
                    onClick={(e) => scrollTo(e, item.id)}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                ))}
              </div>

              <div className="sf-drawer-footer">
                <a href="tel:3175550148" className="sf-drawer-call">
                  <Phone className="w-4 h-4" />
                  <span>Call Studio: (317) 555-0148</span>
                </a>
                <a
                  href="#sf-quote-form"
                  className="sf-btn sf-btn-clay sf-btn-full"
                  onClick={(e) => scrollTo(e, "sf-quote-form")}
                >
                  Schedule 3D Master Plan
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 3. Hero Section (Editorial 2-Column Architectural Layout) */}
      <section className="sf-hero-container">
        <img
          src={heroImg}
          alt="Luxury outdoor Indiana limestone patio and fire lounge by Stonefield Landscapes"
          className="sf-hero-bg-image"
        />
        <div className="sf-hero-shade-gradient" aria-hidden="true"></div>
        <div className="sf-wrap sf-hero-grid">
          <div className="sf-hero-content-block">
            <div className="sf-hero-tag">
              <Sparkles className="w-4 h-4" />
              Central Indiana&apos;s Landscape Architects &amp; Stonemasons
            </div>
            <h1 className="sf-hero-title">
              Outdoor living
              <br />
              <span>crafted to endure.</span>
            </h1>
            <p className="sf-hero-lead">
              Architectural Indiana limestone terraces, resort poolscapes, and
              four-season botanical gardens designed to elevate your estate and
              engineered for Midwestern winters.
            </p>
            <div className="sf-hero-btn-row">
              <a
                href="#sf-studio"
                className="sf-btn sf-btn-clay sf-btn-lg"
                onClick={(e) => scrollTo(e, "sf-studio")}
              >
                <Layers className="w-5 h-5" />
                Explore Stone Studio
              </a>
              <a
                href="#sf-calculator"
                className="sf-btn sf-btn-hero-ghost sf-btn-lg"
                onClick={(e) => scrollTo(e, "sf-calculator")}
              >
                <Calculator className="w-5 h-5" />
                Project Cost Estimator
              </a>
            </div>
          </div>

          {/* Anchored Architectural Studio Card */}
          <div className="sf-hero-aside">
            <div className="sf-hero-award-card">
              <div className="sf-hero-award-top">
                <div className="sf-hero-award-icon">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="sf-hero-award-title">
                    Best of Houzz Design • 5× Winner
                  </div>
                  <div className="sf-hero-award-sub">
                    15+ Years of Central Indiana Stone Masonry
                  </div>
                </div>
              </div>
              <div className="sf-hero-award-grid">
                <div>
                  <strong>10–14&quot;</strong>
                  <span>Frost-Proof Base</span>
                </div>
                <div>
                  <strong>4K 3D</strong>
                  <span>Master Plans</span>
                </div>
                <div>
                  <strong>3-Year</strong>
                  <span>Craft Warranty</span>
                </div>
              </div>
              <a
                href="#sf-portfolio"
                className="sf-hero-award-link"
                onClick={(e) => scrollTo(e, "sf-portfolio")}
              >
                <span>View Completed Estates</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Balanced 4-Column Stats Ribbon */}
      <section className="sf-stats-row" aria-label="Stonefield credentials">
        <div className="sf-wrap sf-stats-flex">
          <div className="sf-stat-unit">
            <div className="sf-stat-ico">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <h3>15+</h3>
              <p>Years in Indiana</p>
            </div>
          </div>

          <div className="sf-stat-unit">
            <div className="sf-stat-ico">
              <Hammer className="w-5 h-5" />
            </div>
            <div>
              <h3>850+</h3>
              <p>Estates Transformed</p>
            </div>
          </div>

          <div className="sf-stat-unit">
            <div className="sf-stat-ico">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3>4.97/5</h3>
              <p>180+ Google Reviews</p>
            </div>
          </div>

          <div className="sf-stat-unit">
            <div className="sf-stat-ico">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3>3-Year</h3>
              <p>Craftsman Warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Hardscape Natural Stone Studio */}
      <section id="sf-studio" className="sf-section">
        <div className="sf-wrap">
          <div className="sf-section-heading-wrap">
            <div className="sf-eyebrow-tag">
              <Shovel className="w-4 h-4" />
              Material Science
            </div>
            <h2 className="sf-section-h2">Architectural Natural Stone Studio</h2>
            <p className="sf-section-subtext">
              Inspect hand-selected Indiana limestone, Pennsylvania bluestone,
              and engineered pavers engineered to withstand Midwestern
              freeze-thaw cycles.
            </p>
          </div>

          <div className="sf-stone-studio-card">
            <div className="sf-stone-grid">
              <div>
                <div className="sf-micro-label">
                  Select Natural Stone Profile
                </div>
                <div className="sf-stone-swatch-list">
                  {naturalStones.map((stone) => {
                    const isActive = activeStone.id === stone.id;
                    return (
                      <button
                        key={stone.id}
                        type="button"
                        aria-pressed={isActive}
                        className={`sf-stone-swatch-btn${isActive ? " active" : ""}`}
                        onClick={() => setActiveStone(stone)}
                      >
                        <div
                          className="sf-stone-color-block"
                          style={{ background: stone.swatchGradient }}
                        ></div>
                        <div className="sf-stone-swatch-info">
                          <div className="sf-stone-swatch-head">
                            <h4>{stone.shortName}</h4>
                            {isActive && <Check className="w-4 h-4 sf-check-ico" />}
                          </div>
                          <span>{stone.type}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="sf-stone-bestfor">
                  <span className="sf-micro-label">Recommended Applications</span>
                  <div className="sf-tag-row">
                    {activeStone.bestFor.map((use) => (
                      <span key={use} className="sf-soft-pill">
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stone Preview Spec Card */}
              <div className="sf-stone-preview-box">
                <div className="sf-stone-preview-top">
                  <div
                    className="sf-stone-preview-swatch"
                    style={{ background: activeStone.swatchGradient }}
                  ></div>
                  <div>
                    <div className="sf-preview-kicker">{activeStone.type}</div>
                    <h3 className="sf-font-serif sf-preview-title">
                      {activeStone.name}
                    </h3>
                  </div>
                </div>

                <p className="sf-preview-desc">{activeStone.desc}</p>

                <div className="sf-sri-meter">
                  <div className="sf-sri-row">
                    <span>Thermal Cool-Touch Index</span>
                    <strong>{activeStone.sriLabel}</strong>
                  </div>
                  <div className="sf-sri-track">
                    <div
                      className="sf-sri-fill"
                      style={{ width: `${activeStone.sriValue}%` }}
                    ></div>
                  </div>
                </div>

                <div className="sf-spec-table">
                  <div className="sf-stone-spec-row">
                    <span>Compressive Strength</span>
                    <strong>
                      {activeStone.compressive} ({activeStone.compressiveSub})
                    </strong>
                  </div>
                  <div className="sf-stone-spec-row">
                    <span>Traction / Slip Rating</span>
                    <strong>{activeStone.slipRating}</strong>
                  </div>
                  <div className="sf-stone-spec-row">
                    <span>Warranty Coverage</span>
                    <strong>3-Yr Workmanship + Lifetime Material</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="sf-btn sf-btn-clay sf-btn-full"
                  onClick={() =>
                    jumpToFormWithScope(
                      `Requested Stone Sample Box & 3D Design featuring: ${activeStone.name}`
                    )
                  }
                >
                  Request Stone Samples &amp; 3D Design
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Four-Season Bloom & Plant Architecture Visualizer */}
      <section id="sf-seasons" className="sf-section sf-section-botanical">
        <div className="sf-wrap">
          <div className="sf-section-heading-wrap">
            <div className="sf-eyebrow-tag">
              <Flower2 className="w-4 h-4" />
              Botanical Architecture
            </div>
            <h2 className="sf-section-h2">Four-Season Garden Bloom Calendar</h2>
            <p className="sf-section-subtext">
              Layered planting schemes curated for Central Indiana Zone 6a—giving
              your estate 365 days of bloom cadence, texture, and winter
              silhouette.
            </p>
          </div>

          {/* Season Tabs */}
          <div className="sf-season-tabs" role="tablist" aria-label="Seasons">
            {seasonData.map((s) => {
              const Icon = s.icon;
              const isActive = activeSeason.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`sf-season-btn${isActive ? " active" : ""}`}
                  onClick={() => setActiveSeason(s)}
                >
                  <Icon className="w-4 h-4" />
                  <span>{s.label}</span>
                  <span className="sf-season-months">{s.months}</span>
                </button>
              );
            })}
          </div>

          {/* Season Display Card */}
          <div className="sf-season-card">
            <div className="sf-season-card-head">
              <div>
                <span className="sf-season-kicker">{activeSeason.tag}</span>
                <h3 className="sf-font-serif sf-season-title">
                  {activeSeason.title}
                </h3>
              </div>
              <div className="sf-season-meta-right">
                <span className="sf-zone-badge">Indiana Climate Zone 6a</span>
                <div className="sf-palette-dots" aria-label="Seasonal color palette">
                  {activeSeason.palette.map((hex, i) => (
                    <span
                      key={i}
                      className="sf-palette-dot"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="sf-season-desc">{activeSeason.desc}</p>

            <div className="sf-species-box">
              <div className="sf-species-label">Signature Botanical Species</div>
              <div className="sf-species-chips">
                {activeSeason.species.map((sp) => (
                  <span key={sp} className="sf-species-chip">
                    <Leaf className="w-3.5 h-3.5" />
                    {sp}
                  </span>
                ))}
              </div>
            </div>

            <div className="sf-season-footer">
              <div className="sf-season-care">
                <span>Care Protocol:</span>{" "}
                <strong>{activeSeason.careNotes}</strong>
              </div>
              <button
                type="button"
                className="sf-inline-cta"
                onClick={() =>
                  jumpToFormWithScope(
                    `Interested in 4-Season Botanical Planting Plan (highlighted: ${activeSeason.title}).`
                  )
                }
              >
                <span>Request Planting Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Landscape Budget Calculator */}
      <section id="sf-calculator" className="sf-section sf-section-alt">
        <div className="sf-wrap">
          <div className="sf-section-heading-wrap">
            <div className="sf-eyebrow-tag">
              <Calculator className="w-4 h-4" />
              Pre-Con Estimator
            </div>
            <h2 className="sf-section-h2">Landscape Investment Calculator</h2>
            <p className="sf-section-subtext">
              Configure your hardscape scope, exact square footage, and outdoor
              living amenities for a transparent investment ballpark.
            </p>
          </div>

          <div className="sf-calculator-box">
            <div className="sf-calc-grid">
              <div className="sf-calc-controls">
                {/* 1. Scope Type */}
                <div>
                  <div className="sf-micro-label">
                    1. Primary Hardscape Scope
                  </div>
                  <div className="sf-calc-chip-grid">
                    {hardscapeScopes.map((scope) => {
                      const isActive = selectedScope.id === scope.id;
                      return (
                        <button
                          key={scope.id}
                          type="button"
                          aria-pressed={isActive}
                          className={`sf-calc-chip${isActive ? " active" : ""}`}
                          onClick={() => setSelectedScope(scope)}
                        >
                          <div className="sf-chip-top">
                            <span className="sf-chip-name">{scope.name}</span>
                            {isActive && <Check className="w-4 h-4 sf-check-ico" />}
                          </div>
                          <span className="sf-chip-rate">
                            From ${scope.baseRate}/SF • {scope.timeline}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Interactive Square Footage Slider + Quick Presets */}
                <div>
                  <div className="sf-slider-header">
                    <span className="sf-micro-label">
                      2. Hardscape Footprint
                    </span>
                    <span className="sf-sqft-pill">
                      {sqFtValue.toLocaleString()} Sq Ft
                    </span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={2500}
                    step={50}
                    value={sqFtValue}
                    onChange={(e) => setSqFtValue(Number(e.target.value))}
                    aria-label="Target hardscape square footage"
                    className="sf-range-slider"
                  />
                  <div className="sf-preset-row">
                    {footprintPresets.map((fp) => {
                      const isActive = sqFtValue === fp.sqFt;
                      return (
                        <button
                          key={fp.sqFt}
                          type="button"
                          aria-pressed={isActive}
                          className={`sf-preset-btn${isActive ? " active" : ""}`}
                          onClick={() => setSqFtValue(fp.sqFt)}
                        >
                          <strong>{fp.label}</strong>
                          <span>{fp.tag}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Luxury Add-Ons (now rendering their icons + prices!) */}
                <div>
                  <div className="sf-micro-label">
                    3. Outdoor Living Amenities
                  </div>
                  <div className="sf-upgrade-grid">
                    {upgradeAddOns.map((up) => {
                      const isChecked = selectedAddOns.includes(up.id);
                      const Icon = up.icon;
                      return (
                        <button
                          key={up.id}
                          type="button"
                          aria-pressed={isChecked}
                          className={`sf-upgrade-pill${isChecked ? " checked" : ""}`}
                          onClick={() => toggleAddOn(up.id)}
                        >
                          <span className="sf-upgrade-icon" aria-hidden="true">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="sf-upgrade-copy">
                            <strong>{up.name}</strong>
                            <span>+${up.cost.toLocaleString()}</span>
                          </span>
                          <span className="sf-upgrade-check" aria-hidden="true">
                            {isChecked && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Calculation Summary Box */}
              <div className="sf-calc-readout">
                <div className="sf-preview-kicker">
                  Estimated Investment Range
                </div>
                <div className="sf-readout-price">
                  ${calculatedBudget.min} <span>–</span> ${calculatedBudget.max}
                </div>
                <p className="sf-readout-sub">
                  {selectedScope.name} • {sqFtValue.toLocaleString()} Sq Ft
                </p>

                <div className="sf-breakdown-grid">
                  <div>
                    <span>Hardscape Base</span>
                    <strong>${calculatedBudget.baseCost}</strong>
                  </div>
                  <div>
                    <span>Amenities ({selectedAddOns.length})</span>
                    <strong>+${calculatedBudget.addOnTotal}</strong>
                  </div>
                  <div>
                    <span>Est. Build Time</span>
                    <strong>{calculatedBudget.timeline}</strong>
                  </div>
                </div>

                <ul className="sf-readout-list">
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>10–12&quot; compacted aggregate road-base excavation</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Polymeric high-durability weed-free joint sand</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>3-Year Master Craftsman Workmanship Warranty</span>
                  </li>
                </ul>

                <button
                  type="button"
                  className="sf-btn sf-btn-clay sf-btn-full"
                  onClick={() => {
                    const addOnNames = selectedAddOns
                      .map((id) => upgradeAddOns.find((u) => u.id === id)?.name)
                      .filter(Boolean)
                      .join(", ");
                    jumpToFormWithScope(
                      `Estimated Scope: ${selectedScope.name} (${sqFtValue.toLocaleString()} Sq Ft) | Amenities: ${
                        addOnNames || "None"
                      } | Ballpark: $${calculatedBudget.min} – $${calculatedBudget.max}`
                    );
                  }}
                >
                  Apply Scope to 3D Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Core Capabilities Grid */}
      <section id="sf-services" className="sf-section">
        <div className="sf-wrap">
          <div className="sf-section-heading-wrap">
            <div className="sf-eyebrow-tag">
              <Shovel className="w-4 h-4" />
              Design-Build Capabilities
            </div>
            <h2 className="sf-section-h2">
              Exceptional Spaces Crafted with Intention
            </h2>
            <p className="sf-section-subtext">
              Every stone, tree, and architectural light beam is positioned to
              create a seamless extension of your home&apos;s indoor living
              rooms.
            </p>
          </div>

          <div className="sf-services-grid">
            {capabilities.map((cap, idx) => (
              <article key={idx} className="sf-service-card">
                <div className="sf-service-frame">
                  <img src={cap.image} alt={cap.title} loading="lazy" />
                  <div className="sf-img-badge">{cap.badge}</div>
                </div>
                <div className="sf-service-body">
                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>
                  <ul className="sf-feature-list">
                    {cap.features.map((feat, fIdx) => (
                      <li key={fIdx}>
                        <Check className="w-4 h-4" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="sf-service-cta"
                    onClick={() =>
                      jumpToFormWithScope(`Inquiring about: ${cap.title}`)
                    }
                  >
                    <span>Design This Hardscape</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Master Portfolio Showcase (fixes broken #sf-portfolio link + adds Case Study Modal) */}
      <section id="sf-portfolio" className="sf-section sf-section-alt">
        <div className="sf-wrap">
          <div className="sf-section-heading-wrap">
            <div className="sf-eyebrow-tag">
              <Award className="w-4 h-4" />
              Master Portfolio
            </div>
            <h2 className="sf-section-h2">Signature Central Indiana Estates</h2>
            <p className="sf-section-subtext">
              Inspect recent limestone terraces, saltwater poolscapes, and
              courtyard entries across Carmel, Zionsville, and Meridian Hills.
            </p>
          </div>

          <div
            className="sf-portfolio-tabs"
            role="tablist"
            aria-label="Filter estate projects"
          >
            {(
              [
                { id: "all", label: "All Estates" },
                { id: "patio", label: "Patios & Fire" },
                { id: "pool", label: "Poolscapes" },
                { id: "entry", label: "Front Entries" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={portfolioFilter === tab.id}
                className={`sf-filter-pill${
                  portfolioFilter === tab.id ? " active" : ""
                }`}
                onClick={() => setPortfolioFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className={`sf-portfolio-grid${
              filteredPortfolio.length === 1 ? " is-single" : ""
            }`}
          >
            {filteredPortfolio.map((project) => (
              <article key={project.id} className="sf-portfolio-card">
                <button
                  type="button"
                  className="sf-portfolio-trigger"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.title}`}
                >
                  <div className="sf-portfolio-media">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />
                    <span className="sf-img-badge">{project.categoryLabel}</span>
                    <span className="sf-portfolio-inspect">
                      Inspect Estate <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="sf-portfolio-body">
                    <div className="sf-portfolio-loc">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.location}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="sf-portfolio-specs">
                      <span>{project.sqft}</span>
                      <span>{project.timeline}</span>
                      <span>{project.stone}</span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. 5-Step Landscape Architecture Process */}
      <section id="sf-process" className="sf-section">
        <div className="sf-wrap">
          <div className="sf-section-heading-wrap">
            <div className="sf-eyebrow-tag">
              <Ruler className="w-4 h-4" />
              Methodical Execution
            </div>
            <h2 className="sf-section-h2">
              The Stonefield Design-Build Framework
            </h2>
            <p className="sf-section-subtext">
              A structured roadmap ensuring your estate landscape is delivered
              on schedule, with transparent pricing and guild craftsmanship.
            </p>
          </div>

          <div className="sf-process-wrap">
            <div className="sf-process-line" aria-hidden="true"></div>
            <div className="sf-process-grid">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.step} className="sf-process-card">
                    <div className="sf-process-head">
                      <div className="sf-process-num">{step.step}</div>
                      <span className="sf-process-dur">{step.duration}</span>
                    </div>
                    <div className="sf-process-icon" aria-hidden="true">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Service Area & Soil Feasibility Validator */}
      <section id="sf-area" className="sf-section sf-section-alt">
        <div className="sf-wrap">
          <div className="sf-area-grid">
            <div>
              <div className="sf-eyebrow-tag">
                <MapPin className="w-4 h-4" />
                Central Indiana Coverage
              </div>
              <h2 className="sf-section-h2">
                Serving Indiana&apos;s Finest Neighborhoods
              </h2>
              <p className="sf-area-lead">
                Dedicated stone masonry and botanical crews across Marion,
                Hamilton, and Boone Counties. Click your community or enter a
                ZIP code to verify site-walk availability.
              </p>

              <div className="sf-community-grid">
                {serviceCommunities.map((city) => (
                  <button
                    key={city.name}
                    type="button"
                    className={`sf-community-chip${
                      areaInput === city.name ? " active" : ""
                    }`}
                    onClick={() => {
                      setAreaInput(city.name);
                      setAreaResult(
                        `${city.name} (${city.detail}) — ${city.bookingWindow}. Complimentary laser elevation & soil walk included.`
                      );
                    }}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <div>
                      <strong>{city.name}</strong>
                      <span>{city.detail}</span>
                    </div>
                  </button>
                ))}
              </div>

              <form onSubmit={handleAreaCheck} className="sf-area-form">
                <input
                  type="text"
                  placeholder="Enter Neighborhood or ZIP (e.g. 46032, Carmel)..."
                  value={areaInput}
                  onChange={(e) => setAreaInput(e.target.value)}
                  className="sf-input"
                />
                <button type="submit" className="sf-btn sf-btn-clay">
                  Check Schedule
                </button>
              </form>

              {areaResult && (
                <div className="sf-area-verified" role="status">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{areaResult}</span>
                </div>
              )}
            </div>

            <div className="sf-area-media">
              <img
                src={entryImg}
                alt="Carmel Indiana landscape architecture front entry"
                loading="lazy"
              />
              <div className="sf-area-media-caption">
                <span className="sf-pulse-dot" aria-hidden="true"></span>
                <span>
                  Carmel Design Studio • Now Scheduling Spring &amp; Summer Builds
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. 3D Master Plan Request Form */}
      <section id="sf-quote-form" className="sf-section">
        <div className="sf-wrap">
          <div className="sf-form-card">
            <div className="sf-form-grid">
              <div>
                <div className="sf-eyebrow-tag">
                  <Compass className="w-4 h-4" />
                  Initial Design Walk
                </div>
                <h2 className="sf-font-serif sf-form-heading">
                  Schedule Your 3D
                  <br />
                  <span>Master Plan Discovery</span>
                </h2>
                <p className="sf-form-lead">
                  Meet with our principal landscape architect at your estate. We
                  evaluate grades, drainage, sun paths, and stone textures to
                  craft your custom master plan.
                </p>

                <ul className="sf-form-perks">
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Laser elevation survey &amp; drainage feasibility</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complete 4K photorealistic 3D rendering package</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Itemized line-item proposal locked for 60 days</span>
                  </li>
                </ul>

                <a href="tel:3175550148" className="sf-studio-phone-card">
                  <span className="sf-studio-phone-ico" aria-hidden="true">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="sf-studio-phone-label">
                      Carmel Studio Direct Line
                    </div>
                    <div className="sf-studio-phone-num">(317) 555-0148</div>
                  </div>
                </a>
              </div>

              {/* Form Inputs */}
              <div>
                {scopeNotice && !formSubmitted && (
                  <div className="sf-scope-notice" role="status">
                    <Sparkles className="w-4 h-4" />
                    <span>
                      Your selected scope has been pre-filled below. Complete
                      your details to schedule your walk.
                    </span>
                    <button
                      type="button"
                      onClick={() => setScopeNotice(false)}
                      aria-label="Dismiss notice"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {formSubmitted ? (
                  <div className="sf-success-card" role="status">
                    <div className="sf-success-ico">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3>Master Plan Discovery Booked</h3>
                    <p>
                      Thank you, <strong>{formName || "Homeowner"}</strong>. Our
                      senior landscape architect has received your property
                      details and will contact you within{" "}
                      <strong>24 hours</strong>.
                    </p>
                    <button
                      type="button"
                      className="sf-btn sf-btn-outline"
                      onClick={() => {
                        setFormSubmitted(false);
                        setAttachedFile(null);
                      }}
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="sf-form-fields">
                    <div className="sf-form-2col">
                      <div className="sf-field">
                        <label htmlFor="sf-name">Full Name *</label>
                        <input
                          id="sf-name"
                          type="text"
                          required
                          placeholder="e.g. Jonathan Hayes"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="sf-input"
                        />
                      </div>
                      <div className="sf-field">
                        <label htmlFor="sf-phone">Phone Number *</label>
                        <input
                          id="sf-phone"
                          type="tel"
                          required
                          placeholder="e.g. (317) 555-0148"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          className="sf-input"
                        />
                      </div>
                    </div>

                    <div className="sf-form-2col">
                      <div className="sf-field">
                        <label htmlFor="sf-email">Email Address *</label>
                        <input
                          id="sf-email"
                          type="email"
                          required
                          placeholder="e.g. jonathan@example.com"
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          className="sf-input"
                        />
                      </div>
                      <div className="sf-field">
                        <label htmlFor="sf-city">
                          Property Location / City *
                        </label>
                        <input
                          id="sf-city"
                          type="text"
                          required
                          placeholder="e.g. Carmel, Zionsville, Meridian Hills"
                          value={formCity}
                          onChange={(e) => setFormCity(e.target.value)}
                          className="sf-input"
                        />
                      </div>
                    </div>

                    <div className="sf-field">
                      <label htmlFor="sf-notes">
                        Backyard Goals, Patio Size &amp; Vision
                      </label>
                      <textarea
                        id="sf-notes"
                        rows={3}
                        placeholder="Tell us about your stone preferences, outdoor kitchen, pool surround, or planting goals..."
                        value={formNotes}
                        onChange={(e) => setFormNotes(e.target.value)}
                        className="sf-input"
                      />
                    </div>

                    <div className="sf-field">
                      <label htmlFor="sf-plat-upload">
                        Attach Yard Photos or Plat Survey (Optional)
                      </label>
                      <div
                        className={`sf-dropzone${isDragOver ? " is-dragging" : ""}${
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
                          id="sf-plat-upload"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="sf-sr-only"
                          onChange={(e) => handleFileChange(e.target.files?.[0])}
                        />
                        {attachedFile ? (
                          <div className="sf-dropzone-file">
                            <div className="sf-dropzone-file-meta">
                              <FileText className="w-5 h-5" />
                              <div>
                                <strong>{attachedFile.name}</strong>
                                <span>{attachedFile.size} • Ready to attach</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              className="sf-dropzone-remove"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAttachedFile(null);
                                if (fileInputRef.current)
                                  fileInputRef.current.value = "";
                              }}
                              aria-label="Remove attached file"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <UploadCloud className="w-7 h-7 sf-dropzone-ico" />
                            <p className="sf-dropzone-title">
                              Drag &amp; drop yard photos or plat survey, or{" "}
                              <span>browse files</span>
                            </p>
                            <p className="sf-dropzone-hint">
                              Accepts PDF, JPG, PNG up to 25MB
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="sf-btn sf-btn-clay sf-btn-lg sf-btn-full"
                    >
                      Schedule 3D Master Plan Discovery
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQ Section */}
      <section id="sf-faq" className="sf-section sf-section-alt">
        <div className="sf-wrap">
          <div className="sf-section-heading-wrap">
            <div className="sf-eyebrow-tag">
              <HelpCircle className="w-4 h-4" />
              Homeowner FAQs
            </div>
            <h2 className="sf-section-h2">Frequently Asked Questions</h2>
            <p className="sf-section-subtext">
              Clear guidance on hardscape longevity, Indiana limestone care,
              drainage, and four-season planting architecture.
            </p>
          </div>

          <div className="sf-faq-list">
            {faqsList.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`sf-faq-box${isOpen ? " active" : ""}`}
                >
                  <button
                    type="button"
                    className="sf-faq-header"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5" />
                  </button>
                  <div className="sf-faq-panel" aria-hidden={!isOpen}>
                    <div className="sf-faq-body">{faq.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. Footer */}
      <footer className="sf-footer-block">
        <div className="sf-wrap">
          <div className="sf-footer-grid">
            <div className="sf-footer-col">
              <a
                href="#sf-top"
                className="sf-brand-box sf-footer-logo"
                onClick={(e) => scrollTo(e, "sf-top")}
              >
                <div className="sf-brand-logo-mark" aria-hidden="true">
                  <Leaf className="w-5 h-5" />
                </div>
                <div className="sf-brand-text">
                  <h2>STONEFIELD</h2>
                  <span>Landscapes • Architecture</span>
                </div>
              </a>
              <p className="sf-footer-about">
                Central Indiana&apos;s premier landscape architecture and
                natural stone masonry firm. Dedicated to timeless craftsmanship
                and 3-Year Master Warranties.
              </p>
              <div className="sf-footer-badge">
                Licensed &amp; Insured Indiana General Contractor
              </div>
            </div>

            <div className="sf-footer-col">
              <h4>Hardscape Capabilities</h4>
              <ul className="sf-footer-links">
                <li>
                  <a href="#sf-services" onClick={(e) => scrollTo(e, "sf-services")}>
                    Indiana Limestone Patios
                  </a>
                </li>
                <li>
                  <a href="#sf-services" onClick={(e) => scrollTo(e, "sf-services")}>
                    Poolside Stone Terraces
                  </a>
                </li>
                <li>
                  <a href="#sf-services" onClick={(e) => scrollTo(e, "sf-services")}>
                    Dry-Stack Retaining Walls
                  </a>
                </li>
                <li>
                  <a href="#sf-calculator" onClick={(e) => scrollTo(e, "sf-calculator")}>
                    Outdoor Kitchens &amp; Fire Pits
                  </a>
                </li>
                <li>
                  <a href="#sf-seasons" onClick={(e) => scrollTo(e, "sf-seasons")}>
                    Four-Season Botanical Gardens
                  </a>
                </li>
              </ul>
            </div>

            <div className="sf-footer-col">
              <h4>Interactive Studio</h4>
              <ul className="sf-footer-links">
                <li>
                  <a href="#sf-studio" onClick={(e) => scrollTo(e, "sf-studio")}>
                    Natural Stone Studio
                  </a>
                </li>
                <li>
                  <a href="#sf-seasons" onClick={(e) => scrollTo(e, "sf-seasons")}>
                    4-Season Bloom Calendar
                  </a>
                </li>
                <li>
                  <a
                    href="#sf-calculator"
                    onClick={(e) => scrollTo(e, "sf-calculator")}
                  >
                    Project Cost Estimator
                  </a>
                </li>
                <li>
                  <a
                    href="#sf-portfolio"
                    onClick={(e) => scrollTo(e, "sf-portfolio")}
                  >
                    Master Portfolio
                  </a>
                </li>
                <li>
                  <a href="#sf-faq" onClick={(e) => scrollTo(e, "sf-faq")}>
                    Landscape FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="sf-footer-col">
              <h4>Carmel Design Studio</h4>
              <div className="sf-footer-contacts">
                <div className="sf-footer-contact-row">
                  <MapPin className="w-4 h-4" />
                  <span>
                    11250 N Pennsylvania St, Suite 150
                    <br />
                    Carmel, IN 46032
                  </span>
                </div>
                <a href="tel:3175550148" className="sf-footer-contact-row">
                  <Phone className="w-4 h-4" />
                  <span>
                    Studio Direct: <strong>(317) 555-0148</strong>
                  </span>
                </a>
                <a
                  href="mailto:design@stonefieldlandscapes.com"
                  className="sf-footer-contact-row"
                >
                  <Mail className="w-4 h-4" />
                  <span>design@stonefieldlandscapes.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="sf-footer-bottom">
            <div>
              © {new Date().getFullYear()} Stonefield Landscapes Inc. All Rights
              Reserved.
            </div>
            <div className="sf-footer-legal">
              <a href="#sf-process" onClick={(e) => scrollTo(e, "sf-process")}>
                Design-Build Process
              </a>
              <a href="#sf-faq" onClick={(e) => scrollTo(e, "sf-faq")}>
                3-Year Warranty Guide
              </a>
              <a
                href="#sf-quote-form"
                onClick={(e) => scrollTo(e, "sf-quote-form")}
              >
                Book Site Walk
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Portfolio Case Study Modal */}
      {activeProject && (
        <div
          className="sf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sf-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="sf-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sf-modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="sf-modal-media">
              <img src={activeProject.image} alt={activeProject.title} />
              <span className="sf-img-badge">{activeProject.categoryLabel}</span>
            </div>
            <div className="sf-modal-body">
              <div className="sf-modal-meta">
                <span>
                  <MapPin className="w-3.5 h-3.5" />
                  {activeProject.location}
                </span>
                <span>
                  <Calendar className="w-3.5 h-3.5" />
                  {activeProject.timeline}
                </span>
                <span>
                  <Ruler className="w-3.5 h-3.5" />
                  {activeProject.sqft}
                </span>
              </div>
              <h3 id="sf-modal-title" className="sf-font-serif">
                {activeProject.title}
              </h3>
              <p className="sf-modal-summary">{activeProject.summary}</p>
              <div className="sf-modal-highlights">
                <div className="sf-micro-label">
                  Stonecraft &amp; Botanical Execution ({activeProject.stone})
                </div>
                <ul>
                  {activeProject.highlights.map((h, i) => (
                    <li key={i}>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sf-modal-actions">
                <button
                  type="button"
                  className="sf-btn sf-btn-clay"
                  onClick={() =>
                    jumpToFormWithScope(
                      `Interested in an estate project inspired by "${activeProject.title}" (${activeProject.stone}, ${activeProject.sqft}).`,
                      activeProject.location
                    )
                  }
                >
                  Design a Similar Estate
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  className="sf-btn sf-btn-outline"
                  onClick={() => setActiveProject(null)}
                >
                  Back to Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StonefieldLandscapes;

const css = `
/* ==========================================================================
   Stonefield Landscapes — Editorial Limestone & Botanical Estate System
   Complete Original, Light Mood, Dark Mood, Preset & Custom BG Support
   ========================================================================== */

@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

.sf-site,
.sf-drawer-menu {
  /* Core Accents (Burnished Terracotta Clay + Botanical Sage) */
  --sf-accent: #b45309;
  --sf-accent-hover: #92400e;
  --sf-accent-bright: #f59e0b;
  --sf-accent-soft: rgba(180, 83, 9, 0.1);
  --sf-accent-border: rgba(180, 83, 9, 0.34);
  --sf-accent-glow: rgba(180, 83, 9, 0.24);
  --sf-sage: #15803d;
  --sf-sage-bright: #4ade80;
  --sf-sage-soft: rgba(21, 128, 61, 0.12);
  --sf-sage-border: rgba(21, 128, 61, 0.3);

  /* Semantic Surfaces (Author Original: Warm Indiana Limestone) */
  --sf-bg-page: #f9f7f2;
  --sf-bg-alt: #f1ece1;
  --sf-bg-card: #ffffff;
  --sf-bg-subtle: #f6f2e8;
  --sf-bg-hover: #ece5d6;
  --sf-text-primary: #1a241b;
  --sf-text-secondary: #3c4a3e;
  --sf-text-muted: #5d6c5f;
  --sf-border: rgba(34, 49, 36, 0.11);
  --sf-border-strong: rgba(34, 49, 36, 0.22);
  --sf-shadow-sm: 0 6px 22px rgba(20, 29, 21, 0.05);
  --sf-shadow-md: 0 18px 46px rgba(20, 29, 21, 0.08);
  --sf-shadow-lg: 0 28px 64px rgba(20, 29, 21, 0.14);

  /* Header & Topbar */
  --sf-topbar-bg: #141d15;
  --sf-topbar-text: #cbd5e1;
  --sf-topbar-border: rgba(255, 255, 255, 0.09);
  --sf-header-bg: rgba(249, 247, 242, 0.92);
  --sf-header-bg-scrolled: rgba(249, 247, 242, 0.98);

  /* Contrast Architectural Panels (Stone Preview, Botanical Band, Readout, Footer) */
  --sf-botanical-bg: #141d15;
  --sf-botanical-card: #1b281d;
  --sf-botanical-inset: rgba(0, 0, 0, 0.28);
  --sf-botanical-text: #f8fafc;
  --sf-botanical-muted: #cbd5e1;
  --sf-botanical-border: rgba(255, 255, 255, 0.12);
  --sf-botanical-accent: #fcd34d;

  --sf-drawer-bg: #141d15;
  --sf-drawer-surface: #0f1710;
  --sf-drawer-text: #f8fafc;
  --sf-drawer-muted: #cbd5e1;
  --sf-drawer-border: rgba(255, 255, 255, 0.1);

  --sf-footer-bg: #141d15;
  --sf-footer-heading: #ffffff;
  --sf-footer-text: #cbd5e1;
  --sf-footer-muted: #94a3b8;
  --sf-footer-border: rgba(255, 255, 255, 0.1);

  --sf-success-bg: #ecfdf5;
  --sf-success-border: #86efac;
  --sf-success-text: #065f46;
}

.sf-site {
  background-color: var(--sf-bg-page);
  color: var(--sf-text-primary);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  overflow-x: clip;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.sf-site * {
  box-sizing: border-box;
}

.sf-site a {
  text-decoration: none;
  color: inherit;
}

.sf-site :is(a, button, input, textarea, [tabindex]):focus-visible {
  outline: 2px solid var(--sf-accent);
  outline-offset: 2px;
}

.sf-sr-only {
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

.sf-font-serif {
  font-family: 'Cormorant Garamond', Georgia, serif;
}

.sf-wrap {
  width: min(1320px, calc(100% - 64px));
  margin-inline: auto;
}

@media (max-width: 640px) {
  .sf-wrap {
    width: calc(100% - 32px);
  }
}

@keyframes sfPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.12); }
}

@keyframes sfFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes sfSlideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

@keyframes sfModalPop {
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.sf-pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sf-sage-bright);
  box-shadow: 0 0 10px rgba(74, 222, 128, 0.7);
  animation: sfPulse 2.2s infinite;
  display: inline-block;
  flex-shrink: 0;
}

/* ==========================================================================
   1. TOP RIBBON & STICKY HEADER
   ========================================================================== */
.sf-top-ribbon {
  background: var(--sf-topbar-bg);
  color: var(--sf-topbar-text);
  border-bottom: 1px solid var(--sf-topbar-border);
  padding: 8px 0;
  font-size: 0.78rem;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.sf-top-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.sf-top-left,
.sf-top-right {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.sf-top-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(74, 222, 128, 0.13);
  border: 1px solid rgba(74, 222, 128, 0.3);
  padding: 2px 11px;
  border-radius: 9999px;
  color: var(--sf-sage-bright);
  font-weight: 700;
  font-size: 0.73rem;
}

.sf-top-service-text {
  opacity: 0.85;
  font-weight: 500;
}

.sf-top-phone {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 800;
  color: var(--sf-botanical-accent);
  transition: opacity 0.2s ease;
}

.sf-top-phone:hover {
  opacity: 0.82;
}

.sf-header-bar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--sf-header-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--sf-border);
  transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.sf-header-bar.scrolled {
  background: var(--sf-header-bg-scrolled);
  box-shadow: var(--sf-shadow-sm);
}

.sf-nav-flex {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.sf-brand-box {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.sf-brand-logo-mark {
  width: 42px;
  height: 42px;
  background: linear-gradient(135deg, #223124 0%, #141d15 100%);
  color: var(--sf-sage-bright);
  border: 1px solid rgba(74, 222, 128, 0.35);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(20, 29, 21, 0.2);
  flex-shrink: 0;
}

.sf-logo-sm {
  width: 36px;
  height: 36px;
}

.sf-brand-text h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--sf-text-primary);
  margin: 0;
  line-height: 1;
  letter-spacing: 0.02em;
}

.sf-brand-text span {
  font-size: 0.625rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.17em;
  color: var(--sf-accent);
  display: block;
  margin-top: 2px;
}

.sf-nav-pill-container {
  display: flex;
  align-items: center;
  gap: 2px;
  background: var(--sf-bg-subtle);
  border: 1px solid var(--sf-border);
  padding: 4px;
  border-radius: 9999px;
}

.sf-nav-link-btn {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--sf-text-muted);
  padding: 7px 14px;
  border-radius: 9999px;
  transition: background-color 0.2s ease, color 0.2s ease;
  white-space: nowrap;
}

.sf-nav-link-btn:hover {
  color: var(--sf-text-primary);
  background: var(--sf-bg-card);
}

.sf-nav-link-btn.active {
  color: #ffffff;
  background: var(--sf-accent);
  font-weight: 700;
  box-shadow: 0 3px 12px var(--sf-accent-glow);
}

.sf-nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.sf-hamburger-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  border: 1px solid var(--sf-border);
  background: var(--sf-bg-card);
  color: var(--sf-text-primary);
  cursor: pointer;
}

/* Mobile Slide-Out Drawer */
.sf-drawer-root {
  position: fixed;
  inset: 0;
  z-index: 99999;
}

.sf-drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 16, 10, 0.72);
  backdrop-filter: blur(6px);
  animation: sfFadeIn 0.22s ease;
}

.sf-drawer-menu {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(360px, 88vw);
  background: var(--sf-drawer-bg);
  color: var(--sf-drawer-text);
  border-left: 1px solid var(--sf-drawer-border);
  z-index: 100001;
  display: flex;
  flex-direction: column;
  animation: sfSlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.5);
}

.sf-drawer-header {
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--sf-drawer-border);
  background: var(--sf-drawer-surface);
}

.sf-drawer-header .sf-brand-text h2 {
  color: var(--sf-drawer-text);
  font-size: 1.2rem;
}

.sf-drawer-close {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid var(--sf-drawer-border);
  background: transparent;
  color: var(--sf-drawer-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sf-drawer-body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-grow: 1;
  overflow-y: auto;
}

.sf-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--sf-drawer-muted);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.sf-drawer-link:hover,
.sf-drawer-link.active {
  background: var(--sf-accent-soft);
  color: var(--sf-drawer-text);
}

.sf-drawer-link.active {
  border-left: 3px solid var(--sf-accent);
  color: var(--sf-accent-bright);
  font-weight: 700;
}

.sf-drawer-footer {
  padding: 18px 20px;
  border-top: 1px solid var(--sf-drawer-border);
  background: var(--sf-drawer-surface);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sf-drawer-call {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px;
  border-radius: 10px;
  border: 1px solid var(--sf-drawer-border);
  color: var(--sf-drawer-text);
  font-size: 0.875rem;
  font-weight: 700;
}

/* ==========================================================================
   BUTTONS
   ========================================================================== */
.sf-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-weight: 700;
  border-radius: 10px;
  font-size: 0.9375rem;
  padding: 13px 24px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  white-space: nowrap;
  line-height: 1.1;
}

.sf-btn-full {
  width: 100%;
}

.sf-btn-clay {
  background: linear-gradient(135deg, var(--sf-accent) 0%, var(--sf-accent-hover) 100%);
  color: #ffffff;
  box-shadow: 0 6px 20px var(--sf-accent-glow);
}

.sf-btn-clay:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 26px var(--sf-accent-glow);
  filter: brightness(1.06);
}

.sf-btn-hero-ghost {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.34);
  color: #ffffff;
  backdrop-filter: blur(8px);
}

.sf-btn-hero-ghost:hover {
  background: rgba(255, 255, 255, 0.18);
  border-color: #ffffff;
  transform: translateY(-2px);
}

.sf-btn-outline {
  background: var(--sf-bg-subtle);
  border: 1px solid var(--sf-border-strong);
  color: var(--sf-text-primary);
}

.sf-btn-outline:hover {
  background: var(--sf-bg-hover);
  border-color: var(--sf-accent);
  transform: translateY(-1px);
}

.sf-btn-sm {
  padding: 9px 17px;
  font-size: 0.8125rem;
}

.sf-btn-lg {
  padding: 15px 30px;
  font-size: 1rem;
}

/* ==========================================================================
   3. HERO SECTION
   ========================================================================== */
.sf-hero-container {
  position: relative;
  min-height: 620px;
  display: flex;
  align-items: center;
  background: #141d15;
  color: #ffffff;
  overflow: hidden;
  padding: 76px 0;
}

.sf-hero-bg-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.52;
  filter: saturate(1.1);
}

.sf-hero-shade-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    96deg,
    rgba(14, 23, 15, 0.94) 0%,
    rgba(14, 23, 15, 0.78) 50%,
    rgba(14, 23, 15, 0.42) 84%,
    rgba(14, 23, 15, 0.3) 100%
  );
}

.sf-hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(290px, 0.8fr);
  gap: 44px;
  align-items: end;
}

.sf-hero-content-block {
  max-width: 680px;
}

.sf-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.24);
  backdrop-filter: blur(8px);
  color: #fde68a;
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 22px;
}

.sf-hero-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(3rem, 5vw, 4.7rem);
  font-weight: 700;
  line-height: 1.03;
  letter-spacing: -0.01em;
  margin: 0 0 22px;
  color: #ffffff;
}

.sf-hero-title span {
  color: #fcd34d;
  font-style: italic;
}

.sf-hero-lead {
  font-size: 1.08rem;
  color: #e2e8f0;
  line-height: 1.72;
  margin: 0 0 34px;
  max-width: 590px;
}

.sf-hero-btn-row {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.sf-hero-aside {
  display: flex;
  justify-content: flex-end;
}

.sf-hero-award-card {
  width: 100%;
  max-width: 390px;
  background: rgba(16, 25, 17, 0.86);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.48);
}

.sf-hero-award-top {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  margin-bottom: 16px;
}

.sf-hero-award-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(252, 211, 77, 0.14);
  border: 1px solid rgba(252, 211, 77, 0.35);
  color: #fcd34d;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sf-hero-award-title {
  font-size: 0.92rem;
  font-weight: 800;
  color: #ffffff;
}

.sf-hero-award-sub {
  font-size: 0.75rem;
  color: #cbd5e1;
  margin-top: 2px;
}

.sf-hero-award-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.sf-hero-award-grid > div {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 10px 8px;
  text-align: center;
}

.sf-hero-award-grid strong {
  display: block;
  font-size: 0.9rem;
  font-weight: 800;
  color: #ffffff;
}

.sf-hero-award-grid span {
  display: block;
  font-size: 0.68rem;
  color: #cbd5e1;
  margin-top: 2px;
}

.sf-hero-award-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8125rem;
  font-weight: 700;
  color: #fcd34d;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

/* ==========================================================================
   4. STATS BANNER
   ========================================================================== */
.sf-stats-row {
  background: var(--sf-bg-card);
  border-bottom: 1px solid var(--sf-border);
  box-shadow: var(--sf-shadow-sm);
}

.sf-stats-flex {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.sf-stat-unit {
  padding: 28px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-right: 1px solid var(--sf-border);
}

.sf-stat-unit:last-child {
  border-right: none;
}

.sf-stat-ico {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--sf-accent-soft);
  color: var(--sf-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sf-stat-unit h3 {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--sf-text-primary);
  line-height: 1;
  margin: 0 0 4px;
  font-variant-numeric: tabular-nums;
}

.sf-stat-unit p {
  font-size: 0.73rem;
  font-weight: 700;
  color: var(--sf-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}

/* ==========================================================================
   COMMON SECTION STYLES
   ========================================================================== */
.sf-section {
  padding: 92px 0;
  background: var(--sf-bg-page);
  transition: background-color 0.25s ease;
}

.sf-section-alt {
  background: var(--sf-bg-alt);
}

.sf-section-botanical {
  background: var(--sf-botanical-bg);
  color: var(--sf-botanical-text);
}

.sf-section-heading-wrap {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 52px;
}

.sf-eyebrow-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--sf-accent);
  text-transform: uppercase;
  letter-spacing: 0.09em;
  margin-bottom: 12px;
}

.sf-section-botanical .sf-eyebrow-tag {
  color: var(--sf-botanical-accent);
}

.sf-section-h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.25rem, 3.8vw, 3.15rem);
  font-weight: 700;
  color: var(--sf-text-primary);
  letter-spacing: -0.01em;
  line-height: 1.1;
  margin: 0 0 14px;
}

.sf-section-botanical .sf-section-h2 {
  color: var(--sf-botanical-text);
}

.sf-section-subtext {
  font-size: 1.02rem;
  color: var(--sf-text-muted);
  line-height: 1.7;
  margin: 0;
}

.sf-section-botanical .sf-section-subtext {
  color: var(--sf-botanical-muted);
}

.sf-micro-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--sf-text-muted);
  margin-bottom: 12px;
}

.sf-check-ico {
  color: var(--sf-accent);
  flex-shrink: 0;
}

/* ==========================================================================
   5. NATURAL STONE STUDIO
   ========================================================================== */
.sf-stone-studio-card {
  background: var(--sf-bg-card);
  border-radius: 24px;
  border: 1px solid var(--sf-border);
  box-shadow: var(--sf-shadow-md);
  padding: 40px;
}

.sf-stone-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: stretch;
}

.sf-stone-swatch-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.sf-stone-swatch-btn {
  background: var(--sf-bg-subtle);
  border: 1.5px solid var(--sf-border);
  border-radius: 14px;
  padding: 14px;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  align-items: center;
  gap: 13px;
  text-align: left;
}

.sf-stone-swatch-btn:hover {
  border-color: var(--sf-accent-border);
  background: var(--sf-bg-hover);
}

.sf-stone-swatch-btn.active {
  background: var(--sf-accent-soft);
  border-color: var(--sf-accent);
  box-shadow: 0 0 0 1px var(--sf-accent);
}

.sf-stone-color-block {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  flex-shrink: 0;
  border: 1px solid rgba(0, 0, 0, 0.16);
  box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.3);
}

.sf-stone-swatch-info {
  min-width: 0;
  flex: 1;
}

.sf-stone-swatch-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.sf-stone-swatch-info h4 {
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--sf-text-primary);
  margin: 0 0 2px;
}

.sf-stone-swatch-info span {
  font-size: 0.74rem;
  color: var(--sf-text-muted);
  display: block;
}

.sf-stone-bestfor {
  padding-top: 18px;
  border-top: 1px solid var(--sf-border);
}

.sf-tag-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.sf-soft-pill {
  padding: 5px 12px;
  border-radius: 9999px;
  background: var(--sf-bg-subtle);
  border: 1px solid var(--sf-border);
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--sf-text-secondary);
}

/* Stone Spec Preview Box */
.sf-stone-preview-box {
  background: var(--sf-botanical-card);
  color: var(--sf-botanical-text);
  border: 1px solid var(--sf-botanical-border);
  border-radius: 20px;
  padding: 32px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.sf-stone-preview-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--sf-accent), var(--sf-botanical-accent));
}

.sf-stone-preview-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.sf-stone-preview-swatch {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  border: 2px solid var(--sf-botanical-border);
  flex-shrink: 0;
}

.sf-preview-kicker {
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--sf-botanical-accent);
}

.sf-preview-title {
  font-size: 1.7rem;
  font-weight: 700;
  color: var(--sf-botanical-text);
  margin: 2px 0 0;
  line-height: 1.12;
}

.sf-preview-desc {
  font-size: 0.875rem;
  color: var(--sf-botanical-muted);
  line-height: 1.65;
  margin: 0 0 20px;
}

.sf-sri-meter {
  background: var(--sf-botanical-inset);
  border: 1px solid var(--sf-botanical-border);
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 18px;
}

.sf-sri-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.76rem;
  margin-bottom: 8px;
  color: var(--sf-botanical-muted);
}

.sf-sri-row strong {
  color: var(--sf-botanical-text);
}

.sf-sri-track {
  height: 6px;
  border-radius: 9999px;
  background: rgba(128, 128, 128, 0.25);
  overflow: hidden;
}

.sf-sri-fill {
  height: 100%;
  border-radius: 9999px;
  background: linear-gradient(90deg, var(--sf-accent), var(--sf-sage-bright));
  transition: width 0.35s ease;
}

.sf-spec-table {
  margin-bottom: 22px;
}

.sf-stone-spec-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--sf-botanical-border);
  font-size: 0.8125rem;
}

.sf-stone-spec-row span {
  color: var(--sf-botanical-muted);
}

.sf-stone-spec-row strong {
  color: var(--sf-botanical-text);
  text-align: right;
}

/* ==========================================================================
   6. FOUR-SEASON BLOOM CALENDAR
   ========================================================================== */
.sf-season-tabs {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.sf-season-btn {
  background: var(--sf-botanical-card);
  border: 1px solid var(--sf-botanical-border);
  color: var(--sf-botanical-muted);
  padding: 10px 18px;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.sf-season-months {
  font-size: 0.72rem;
  opacity: 0.75;
  font-weight: 600;
}

.sf-season-btn:hover {
  color: var(--sf-botanical-text);
  border-color: var(--sf-accent-border);
}

.sf-season-btn.active {
  background: var(--sf-accent);
  border-color: var(--sf-accent);
  color: #ffffff;
  box-shadow: 0 6px 18px var(--sf-accent-glow);
}

.sf-season-btn.active .sf-season-months {
  opacity: 0.92;
}

.sf-season-card {
  max-width: 880px;
  margin: 0 auto;
  padding: 36px;
  border-radius: 22px;
  background: var(--sf-botanical-card);
  border: 1px solid var(--sf-botanical-border);
  box-shadow: var(--sf-shadow-lg);
}

.sf-season-card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.sf-season-kicker {
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--sf-botanical-accent);
}

.sf-season-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--sf-botanical-text);
  margin: 4px 0 0;
  line-height: 1.1;
}

.sf-season-meta-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.sf-zone-badge {
  font-size: 0.73rem;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 9999px;
  background: var(--sf-sage-soft);
  border: 1px solid var(--sf-sage-border);
  color: var(--sf-sage-bright);
}

.sf-palette-dots {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.sf-palette-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
}

.sf-season-desc {
  font-size: 0.96rem;
  color: var(--sf-botanical-muted);
  line-height: 1.72;
  margin: 0 0 22px;
}

.sf-species-box {
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--sf-botanical-inset);
  border: 1px solid var(--sf-botanical-border);
  margin-bottom: 22px;
}

.sf-species-label {
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--sf-botanical-accent);
  margin-bottom: 12px;
}

.sf-species-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sf-species-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid var(--sf-botanical-border);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--sf-botanical-text);
}

.sf-species-chip svg {
  color: var(--sf-sage-bright);
}

.sf-season-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 18px;
  border-top: 1px solid var(--sf-botanical-border);
  font-size: 0.84rem;
}

.sf-season-care {
  color: var(--sf-botanical-muted);
}

.sf-season-care strong {
  color: var(--sf-botanical-text);
}

.sf-inline-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: var(--sf-botanical-accent);
  font-weight: 800;
  font-size: 0.85rem;
  cursor: pointer;
  padding: 0;
}

.sf-inline-cta:hover {
  text-decoration: underline;
}

/* ==========================================================================
   7. INTERACTIVE BUDGET CALCULATOR
   ========================================================================== */
.sf-calculator-box {
  background: var(--sf-bg-card);
  border: 1px solid var(--sf-border);
  border-radius: 24px;
  padding: 40px;
  box-shadow: var(--sf-shadow-md);
}

.sf-calc-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.22fr) minmax(300px, 0.78fr);
  gap: 40px;
  align-items: stretch;
}

.sf-calc-controls {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.sf-calc-chip-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 11px;
}

.sf-calc-chip {
  background: var(--sf-bg-subtle);
  border: 1.5px solid var(--sf-border);
  border-radius: 12px;
  padding: 13px 15px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sf-calc-chip:hover {
  border-color: var(--sf-accent-border);
  background: var(--sf-bg-hover);
}

.sf-calc-chip.active {
  border-color: var(--sf-accent);
  background: var(--sf-accent-soft);
  box-shadow: 0 0 0 1px var(--sf-accent);
}

.sf-chip-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.sf-chip-name {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--sf-text-primary);
}

.sf-chip-rate {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--sf-accent);
}

.sf-slider-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.sf-slider-header .sf-micro-label {
  margin-bottom: 0;
}

.sf-sqft-pill {
  font-size: 0.875rem;
  font-weight: 800;
  color: var(--sf-accent);
  background: var(--sf-accent-soft);
  border: 1px solid var(--sf-accent-border);
  padding: 3px 11px;
  border-radius: 9999px;
  font-variant-numeric: tabular-nums;
}

.sf-range-slider {
  width: 100%;
  height: 8px;
  border-radius: 9999px;
  background: var(--sf-bg-hover);
  accent-color: var(--sf-accent);
  cursor: pointer;
  margin-bottom: 12px;
}

.sf-preset-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.sf-preset-btn {
  background: var(--sf-bg-subtle);
  border: 1.5px solid var(--sf-border);
  border-radius: 10px;
  padding: 8px 6px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.sf-preset-btn strong {
  display: block;
  font-size: 0.8125rem;
  color: var(--sf-text-primary);
}

.sf-preset-btn span {
  display: block;
  font-size: 0.68rem;
  color: var(--sf-text-muted);
}

.sf-preset-btn.active {
  background: var(--sf-accent-soft);
  border-color: var(--sf-accent);
}

.sf-upgrade-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.sf-upgrade-pill {
  background: var(--sf-bg-subtle);
  border: 1.5px solid var(--sf-border);
  border-radius: 12px;
  padding: 12px 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 11px;
  text-align: left;
  transition: all 0.2s ease;
}

.sf-upgrade-pill:hover {
  border-color: var(--sf-accent-border);
}

.sf-upgrade-pill.checked {
  border-color: var(--sf-accent);
  background: var(--sf-accent-soft);
}

.sf-upgrade-icon {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--sf-bg-card);
  border: 1px solid var(--sf-border);
  color: var(--sf-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sf-upgrade-copy {
  flex: 1;
  min-width: 0;
}

.sf-upgrade-copy strong {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--sf-text-primary);
  line-height: 1.25;
}

.sf-upgrade-copy span {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--sf-accent);
  margin-top: 2px;
}

.sf-upgrade-check {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1.5px solid var(--sf-border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #ffffff;
}

.sf-upgrade-pill.checked .sf-upgrade-check {
  background: var(--sf-accent);
  border-color: var(--sf-accent);
}

/* Calculator Summary Readout */
.sf-calc-readout {
  background: var(--sf-botanical-card);
  color: var(--sf-botanical-text);
  border: 1px solid var(--sf-botanical-border);
  border-radius: 20px;
  padding: 32px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.sf-calc-readout::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--sf-accent), var(--sf-botanical-accent));
}

.sf-readout-price {
  font-size: clamp(1.85rem, 2.6vw, 2.35rem);
  font-weight: 900;
  color: var(--sf-botanical-text);
  margin: 10px 0 4px;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}

.sf-readout-price span {
  color: var(--sf-botanical-accent);
}

.sf-readout-sub {
  font-size: 0.8rem;
  color: var(--sf-botanical-muted);
  margin: 0 0 18px;
}

.sf-breakdown-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 18px;
}

.sf-breakdown-grid > div {
  background: var(--sf-botanical-inset);
  border: 1px solid var(--sf-botanical-border);
  border-radius: 10px;
  padding: 10px 6px;
}

.sf-breakdown-grid span {
  display: block;
  font-size: 0.66rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--sf-botanical-muted);
}

.sf-breakdown-grid strong {
  display: block;
  font-size: 0.84rem;
  font-weight: 800;
  color: var(--sf-botanical-text);
  margin-top: 2px;
}

.sf-readout-list {
  list-style: none;
  text-align: left;
  padding: 16px 0;
  margin: 0 0 22px;
  border-top: 1px solid var(--sf-botanical-border);
  border-bottom: 1px solid var(--sf-botanical-border);
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 0.8rem;
  color: var(--sf-botanical-muted);
}

.sf-readout-list li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sf-readout-list li svg {
  color: var(--sf-botanical-accent);
  flex-shrink: 0;
}

/* ==========================================================================
   8. CAPABILITIES & 9. MASTER PORTFOLIO
   ========================================================================== */
.sf-services-grid,
.sf-portfolio-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.sf-portfolio-grid.is-single {
  grid-template-columns: minmax(0, 560px);
  justify-content: center;
}

.sf-service-card,
.sf-portfolio-card {
  background: var(--sf-bg-card);
  border-radius: 20px;
  border: 1px solid var(--sf-border);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--sf-shadow-sm);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease;
}

.sf-service-card:hover,
.sf-portfolio-card:hover {
  transform: translateY(-5px);
  border-color: var(--sf-accent);
  box-shadow: var(--sf-shadow-md);
}

.sf-service-frame,
.sf-portfolio-media {
  height: 230px;
  position: relative;
  overflow: hidden;
  width: 100%;
}

.sf-service-frame img,
.sf-portfolio-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.sf-service-card:hover .sf-service-frame img,
.sf-portfolio-card:hover .sf-portfolio-media img {
  transform: scale(1.06);
}

.sf-img-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(20, 29, 21, 0.84);
  backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 5px 12px;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 700;
}

.sf-service-body {
  padding: 26px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.sf-service-body h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--sf-text-primary);
  margin: 0 0 8px;
}

.sf-service-body p {
  color: var(--sf-text-muted);
  font-size: 0.9rem;
  line-height: 1.62;
  margin: 0 0 18px;
}

.sf-feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--sf-text-secondary);
}

.sf-feature-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.sf-feature-list li svg {
  color: var(--sf-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.sf-service-cta {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--sf-border);
  background: transparent;
  border-left: none;
  border-right: none;
  border-bottom: none;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.875rem;
  font-weight: 800;
  color: var(--sf-accent);
  cursor: pointer;
  padding-left: 0;
  padding-right: 0;
  transition: gap 0.2s ease;
}

.sf-service-cta:hover {
  gap: 11px;
}

/* Portfolio Tabs & Cards */
.sf-portfolio-tabs {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.sf-filter-pill {
  padding: 9px 18px;
  border-radius: 9999px;
  background: var(--sf-bg-card);
  border: 1px solid var(--sf-border);
  color: var(--sf-text-secondary);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.sf-filter-pill:hover {
  border-color: var(--sf-accent-border);
  color: var(--sf-text-primary);
}

.sf-filter-pill.active {
  background: var(--sf-accent);
  border-color: var(--sf-accent);
  color: #ffffff;
  box-shadow: 0 4px 14px var(--sf-accent-glow);
}

.sf-portfolio-trigger {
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

.sf-portfolio-inspect {
  position: absolute;
  bottom: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(20, 29, 21, 0.84);
  backdrop-filter: blur(8px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 5px 12px;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease;
}

.sf-portfolio-card:hover .sf-portfolio-inspect {
  background: var(--sf-accent);
  border-color: var(--sf-accent);
}

.sf-portfolio-body {
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.sf-portfolio-loc {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--sf-text-muted);
  margin-bottom: 6px;
}

.sf-portfolio-loc svg {
  color: var(--sf-accent);
}

.sf-portfolio-body h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--sf-text-primary);
  margin: 0 0 8px;
  line-height: 1.18;
}

.sf-portfolio-body p {
  font-size: 0.86rem;
  color: var(--sf-text-muted);
  line-height: 1.6;
  margin: 0 0 16px;
}

.sf-portfolio-specs {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--sf-border);
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sf-portfolio-specs span {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--sf-bg-subtle);
  border: 1px solid var(--sf-border);
  color: var(--sf-text-secondary);
}

/* ==========================================================================
   10. 5-STEP PROCESS ROADMAP
   ========================================================================== */
.sf-process-wrap {
  position: relative;
}

.sf-process-line {
  position: absolute;
  top: 42px;
  left: 60px;
  right: 60px;
  height: 2px;
  background: linear-gradient(90deg, var(--sf-accent-border), var(--sf-border-strong), var(--sf-accent-border));
  z-index: 0;
}

.sf-process-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 18px;
}

.sf-process-card {
  background: var(--sf-bg-card);
  border: 1px solid var(--sf-border);
  border-radius: 18px;
  padding: 22px 18px;
  box-shadow: var(--sf-shadow-sm);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.sf-process-card:hover {
  transform: translateY(-4px);
  border-color: var(--sf-accent);
}

.sf-process-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.sf-process-num {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--sf-accent-soft);
  color: var(--sf-accent);
  font-weight: 800;
  font-size: 0.82rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sf-process-dur {
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--sf-text-muted);
  background: var(--sf-bg-subtle);
  border: 1px solid var(--sf-border);
  padding: 3px 8px;
  border-radius: 9999px;
}

.sf-process-icon {
  color: var(--sf-accent);
  margin-bottom: 10px;
}

.sf-process-card h4 {
  font-size: 0.98rem;
  font-weight: 800;
  color: var(--sf-text-primary);
  margin: 0 0 6px;
}

.sf-process-card p {
  font-size: 0.8rem;
  color: var(--sf-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* ==========================================================================
   11. SERVICE AREA & VALIDATOR
   ========================================================================== */
.sf-area-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 48px;
  align-items: center;
}

.sf-area-lead {
  font-size: 0.95rem;
  color: var(--sf-text-muted);
  line-height: 1.7;
  margin: 0 0 22px;
}

.sf-community-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 22px;
}

.sf-community-chip {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 13px;
  border-radius: 12px;
  background: var(--sf-bg-card);
  border: 1.5px solid var(--sf-border);
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.sf-community-chip svg {
  color: var(--sf-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.sf-community-chip strong {
  display: block;
  font-size: 0.84rem;
  font-weight: 800;
  color: var(--sf-text-primary);
}

.sf-community-chip span {
  display: block;
  font-size: 0.72rem;
  color: var(--sf-text-muted);
}

.sf-community-chip:hover {
  border-color: var(--sf-accent-border);
}

.sf-community-chip.active {
  background: var(--sf-accent-soft);
  border-color: var(--sf-accent);
}

.sf-area-form {
  display: flex;
  gap: 10px;
}

.sf-area-verified {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--sf-success-bg);
  border: 1px solid var(--sf-success-border);
  color: var(--sf-success-text);
  font-size: 0.82rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 9px;
}

.sf-area-media {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid var(--sf-border);
  box-shadow: var(--sf-shadow-lg);
}

.sf-area-media img {
  width: 100%;
  display: block;
  object-fit: cover;
}

.sf-area-media-caption {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  padding: 12px 15px;
  border-radius: 12px;
  background: rgba(20, 29, 21, 0.86);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #f8fafc;
  font-size: 0.78rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* ==========================================================================
   12. MASTER PLAN FORM
   ========================================================================== */
.sf-form-card {
  background: var(--sf-bg-card);
  border: 1px solid var(--sf-border);
  border-radius: 24px;
  padding: 46px;
  box-shadow: var(--sf-shadow-md);
}

.sf-form-grid {
  display: grid;
  grid-template-columns: 0.88fr 1.12fr;
  gap: 48px;
  align-items: start;
}

.sf-form-heading {
  font-size: clamp(2rem, 3.2vw, 2.75rem);
  font-weight: 700;
  color: var(--sf-text-primary);
  line-height: 1.1;
  margin: 0 0 16px;
}

.sf-form-heading span {
  color: var(--sf-accent);
  font-style: italic;
}

.sf-form-lead {
  font-size: 0.94rem;
  color: var(--sf-text-muted);
  line-height: 1.7;
  margin: 0 0 22px;
}

.sf-form-perks {
  list-style: none;
  padding: 0;
  margin: 0 0 26px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.sf-form-perks li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--sf-text-secondary);
}

.sf-form-perks li svg {
  color: var(--sf-accent);
  flex-shrink: 0;
}

.sf-studio-phone-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 15px 18px;
  border-radius: 14px;
  background: var(--sf-bg-subtle);
  border: 1px solid var(--sf-border);
  transition: border-color 0.2s ease;
}

.sf-studio-phone-card:hover {
  border-color: var(--sf-accent);
}

.sf-studio-phone-ico {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--sf-accent-soft);
  color: var(--sf-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sf-studio-phone-label {
  font-size: 0.74rem;
  color: var(--sf-text-muted);
  font-weight: 600;
}

.sf-studio-phone-num {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--sf-text-primary);
}

.sf-scope-notice {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--sf-accent-soft);
  border: 1px solid var(--sf-accent-border);
  color: var(--sf-text-primary);
  font-size: 0.82rem;
  font-weight: 600;
  margin-bottom: 18px;
}

.sf-scope-notice svg {
  color: var(--sf-accent);
  flex-shrink: 0;
}

.sf-scope-notice button {
  margin-left: auto;
  background: transparent;
  border: none;
  color: var(--sf-text-muted);
  cursor: pointer;
}

.sf-form-fields {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sf-form-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.sf-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sf-field label {
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--sf-text-secondary);
}

.sf-input {
  width: 100%;
  background: var(--sf-bg-subtle);
  border: 1.5px solid var(--sf-border);
  border-radius: 10px;
  padding: 12px 15px;
  font-size: 0.9375rem;
  font-family: inherit;
  color: var(--sf-text-primary);
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.sf-input::placeholder {
  color: var(--sf-text-muted);
  opacity: 0.8;
}

.sf-input:focus {
  border-color: var(--sf-accent);
  background: var(--sf-bg-card);
  box-shadow: 0 0 0 3px var(--sf-accent-soft);
}

.sf-dropzone {
  border: 2px dashed var(--sf-border-strong);
  border-radius: 14px;
  padding: 20px;
  text-align: center;
  background: var(--sf-bg-subtle);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.sf-dropzone:hover,
.sf-dropzone.is-dragging {
  border-color: var(--sf-accent);
  background: var(--sf-accent-soft);
}

.sf-dropzone.has-file {
  border-style: solid;
  border-color: var(--sf-accent-border);
  text-align: left;
  padding: 13px 15px;
}

.sf-dropzone-ico {
  color: var(--sf-accent);
  margin: 0 auto 8px;
  display: block;
}

.sf-dropzone-title {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--sf-text-secondary);
  margin: 0;
}

.sf-dropzone-title span {
  color: var(--sf-accent);
  text-decoration: underline;
  font-weight: 700;
}

.sf-dropzone-hint {
  font-size: 0.74rem;
  color: var(--sf-text-muted);
  margin: 4px 0 0;
}

.sf-dropzone-file {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.sf-dropzone-file-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.sf-dropzone-file-meta svg {
  color: var(--sf-accent);
  flex-shrink: 0;
}

.sf-dropzone-file-meta strong {
  display: block;
  font-size: 0.85rem;
  color: var(--sf-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sf-dropzone-file-meta span {
  display: block;
  font-size: 0.72rem;
  color: var(--sf-text-muted);
}

.sf-dropzone-remove {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--sf-border);
  background: var(--sf-bg-card);
  color: var(--sf-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sf-success-card {
  background: var(--sf-success-bg);
  border: 1px solid var(--sf-success-border);
  border-radius: 18px;
  padding: 36px 28px;
  text-align: center;
}

.sf-success-ico {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--sf-sage-soft);
  color: var(--sf-success-text);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 14px;
}

.sf-success-card h3 {
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--sf-text-primary);
  margin: 0 0 8px;
}

.sf-success-card p {
  font-size: 0.9rem;
  color: var(--sf-text-secondary);
  margin: 0 0 22px;
}

/* ==========================================================================
   13. FAQ ACCORDION
   ========================================================================== */
.sf-faq-list {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sf-faq-box {
  background: var(--sf-bg-card);
  border: 1px solid var(--sf-border);
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.sf-faq-box.active {
  border-color: var(--sf-accent);
  box-shadow: var(--sf-shadow-sm);
}

.sf-faq-header {
  width: 100%;
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  border: none;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--sf-text-primary);
  cursor: pointer;
  text-align: left;
  gap: 16px;
}

.sf-faq-header svg {
  color: var(--sf-accent);
  transition: transform 0.28s ease;
  flex-shrink: 0;
}

.sf-faq-box.active .sf-faq-header svg {
  transform: rotate(180deg);
}

.sf-faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.28s ease;
}

.sf-faq-box.active .sf-faq-panel {
  grid-template-rows: 1fr;
}

.sf-faq-body {
  overflow: hidden;
  padding: 0 24px;
  color: var(--sf-text-muted);
  font-size: 0.9375rem;
  line-height: 1.7;
}

.sf-faq-box.active .sf-faq-body {
  padding-bottom: 22px;
}

/* ==========================================================================
   14. FOOTER
   ========================================================================== */
.sf-footer-block {
  background: var(--sf-footer-bg);
  color: var(--sf-footer-text);
  border-top: 1px solid var(--sf-footer-border);
  padding: 72px 0 98px;
}

.sf-footer-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.9fr 0.9fr 1.25fr;
  gap: 44px;
  margin-bottom: 52px;
}

.sf-footer-logo {
  margin-bottom: 16px;
}

.sf-footer-logo .sf-brand-text h2 {
  color: var(--sf-footer-heading);
}

.sf-footer-about {
  font-size: 0.85rem;
  color: var(--sf-footer-muted);
  line-height: 1.68;
  margin: 0 0 16px;
  max-width: 330px;
}

.sf-footer-badge {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 800;
  color: var(--sf-botanical-accent);
  background: var(--sf-accent-soft);
  border: 1px solid var(--sf-accent-border);
  padding: 5px 11px;
  border-radius: 8px;
}

.sf-footer-col h4 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--sf-footer-heading);
  margin: 0 0 16px;
}

.sf-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.84rem;
  color: var(--sf-footer-muted);
}

.sf-footer-links a:hover {
  color: var(--sf-botanical-accent);
}

.sf-footer-contacts {
  display: flex;
  flex-direction: column;
  gap: 11px;
  font-size: 0.84rem;
  color: var(--sf-footer-text);
}

.sf-footer-contact-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.sf-footer-contact-row svg {
  color: var(--sf-botanical-accent);
  flex-shrink: 0;
  margin-top: 3px;
}

.sf-footer-bottom {
  padding-top: 26px;
  border-top: 1px solid var(--sf-footer-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 0.8rem;
  color: var(--sf-footer-muted);
}

.sf-footer-legal {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.sf-footer-legal a:hover {
  color: var(--sf-footer-heading);
}

/* ==========================================================================
   PORTFOLIO CASE STUDY MODAL
   ========================================================================== */
.sf-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(10, 16, 10, 0.74);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: sfFadeIn 0.2s ease;
}

.sf-modal-card {
  position: relative;
  width: min(740px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: var(--sf-bg-card);
  color: var(--sf-text-primary);
  border: 1px solid var(--sf-border-strong);
  border-radius: 22px;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.45);
  animation: sfModalPop 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.sf-modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 5;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(20, 29, 21, 0.78);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sf-modal-close:hover {
  background: var(--sf-accent);
}

.sf-modal-media {
  position: relative;
  height: 280px;
  overflow: hidden;
}

.sf-modal-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sf-modal-body {
  padding: 28px 30px 30px;
}

.sf-modal-meta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--sf-text-muted);
  margin-bottom: 10px;
}

.sf-modal-meta span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.sf-modal-meta svg {
  color: var(--sf-accent);
}

.sf-modal-body h3 {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--sf-text-primary);
  margin: 0 0 10px;
}

.sf-modal-summary {
  font-size: 0.94rem;
  color: var(--sf-text-secondary);
  line-height: 1.68;
  margin: 0 0 20px;
}

.sf-modal-highlights {
  background: var(--sf-bg-subtle);
  border: 1px solid var(--sf-border);
  border-radius: 14px;
  padding: 18px 20px;
  margin-bottom: 22px;
}

.sf-modal-highlights ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 0.86rem;
  color: var(--sf-text-secondary);
}

.sf-modal-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
}

.sf-modal-highlights li svg {
  color: var(--sf-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.sf-modal-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* ==========================================================================
   THEME PRESET ACCENT SYNC
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-drawer-menu {
  --sf-accent: var(--theme-accent-primary, #b45309);
  --sf-accent-hover: var(--theme-accent-primary-hover, #92400e);
  --sf-accent-bright: var(--theme-accent-secondary, var(--theme-accent-primary, #f59e0b));
  --sf-accent-soft: var(--theme-accent-primary-light, rgba(180, 83, 9, 0.12));
  --sf-accent-border: color-mix(in srgb, var(--theme-accent-primary, #b45309) 42%, transparent);
  --sf-accent-glow: var(--theme-accent-glow, rgba(180, 83, 9, 0.25));
  --sf-botanical-accent: var(--theme-accent-secondary, var(--theme-accent-primary, #fcd34d));
}

/* ==========================================================================
   LIGHT MOOD (LUMINOUS LIMESTONE & SAGE PALETTE)
   ========================================================================== */
html.light .sf-site,
:root[data-theme-mood="light"] .sf-site,
html.light .sf-drawer-menu,
:root[data-theme-mood="light"] .sf-drawer-menu {
  --sf-bg-page: var(--theme-bg-base, #f9f7f2);
  --sf-bg-alt: var(--theme-bg-card, #f1ece1);
  --sf-bg-card: var(--theme-bg-surface, #ffffff);
  --sf-bg-subtle: var(--theme-bg-card, #f5f1e7);
  --sf-bg-hover: var(--theme-bg-card-hover, #e8e1d2);
  --sf-text-primary: var(--theme-text-primary, #1a241b);
  --sf-text-secondary: var(--theme-text-secondary, #3c4a3e);
  --sf-text-muted: var(--theme-text-muted, #5d6c5f);
  --sf-border: var(--theme-border, rgba(34, 49, 36, 0.11));

  --sf-topbar-bg: var(--theme-bg-card, #efeae0);
  --sf-topbar-text: var(--theme-text-secondary, #3c4a3e);
  --sf-topbar-border: var(--theme-border, rgba(34, 49, 36, 0.1));
  --sf-header-bg: color-mix(in srgb, var(--theme-bg-surface, #ffffff) 92%, transparent);
  --sf-header-bg-scrolled: var(--theme-bg-surface, #ffffff);

  /* Light-harmonized botanical & readout panels */
  --sf-botanical-bg: var(--theme-bg-card, #edf2ec);
  --sf-botanical-card: var(--theme-bg-surface, #ffffff);
  --sf-botanical-inset: var(--theme-bg-base, #f7f9f6);
  --sf-botanical-text: var(--theme-text-primary, #1a241b);
  --sf-botanical-muted: var(--theme-text-secondary, #4a594c);
  --sf-botanical-border: var(--theme-border, rgba(34, 49, 36, 0.12));
  --sf-botanical-accent: var(--sf-accent);

  --sf-drawer-bg: var(--theme-bg-surface, #ffffff);
  --sf-drawer-surface: var(--theme-bg-card, #f5f1e7);
  --sf-drawer-text: var(--theme-text-primary, #1a241b);
  --sf-drawer-muted: var(--theme-text-secondary, #4a594c);
  --sf-drawer-border: var(--theme-border, rgba(34, 49, 36, 0.12));

  --sf-footer-bg: var(--theme-bg-card, #efeae0);
  --sf-footer-heading: var(--theme-text-primary, #1a241b);
  --sf-footer-text: var(--theme-text-secondary, #3c4a3e);
  --sf-footer-muted: var(--theme-text-muted, #5d6c5f);
  --sf-footer-border: var(--theme-border, rgba(34, 49, 36, 0.11));

  --sf-sage-bright: #15803d;
  color-scheme: light;
}

html.light .sf-site .sf-species-chip,
:root[data-theme-mood="light"] .sf-site .sf-species-chip {
  background: var(--sf-bg-card);
}

/* ==========================================================================
   DARK MOOD (NOCTURNAL BOTANICAL SLATE)
   ========================================================================== */
html.dark .sf-site,
:root[data-theme-mood="dark"] .sf-site,
html.dark .sf-drawer-menu,
:root[data-theme-mood="dark"] .sf-drawer-menu {
  --sf-bg-page: var(--theme-bg-base, #0c130d);
  --sf-bg-alt: var(--theme-bg-surface, #111b13);
  --sf-bg-card: var(--theme-bg-card, #162218);
  --sf-bg-subtle: var(--theme-bg-surface, #121c14);
  --sf-bg-hover: var(--theme-bg-card-hover, #1e2e21);
  --sf-text-primary: var(--theme-text-primary, #f4f7f4);
  --sf-text-secondary: var(--theme-text-secondary, #cbd5ce);
  --sf-text-muted: var(--theme-text-muted, #94a398);
  --sf-border: var(--theme-border, rgba(255, 255, 255, 0.11));
  --sf-border-strong: rgba(255, 255, 255, 0.22);
  --sf-shadow-sm: 0 8px 24px rgba(0, 0, 0, 0.3);
  --sf-shadow-md: 0 20px 50px rgba(0, 0, 0, 0.45);
  --sf-shadow-lg: 0 28px 64px rgba(0, 0, 0, 0.58);

  --sf-topbar-bg: var(--theme-bg-base, #080e09);
  --sf-topbar-text: var(--theme-text-secondary, #cbd5ce);
  --sf-topbar-border: var(--theme-border, rgba(255, 255, 255, 0.1));
  --sf-header-bg: color-mix(in srgb, var(--theme-bg-surface, #111b13) 92%, transparent);
  --sf-header-bg-scrolled: var(--theme-bg-surface, #111b13);

  --sf-botanical-bg: var(--theme-bg-surface, #0f1810);
  --sf-botanical-card: var(--theme-bg-base, #0b120c);
  --sf-botanical-inset: rgba(255, 255, 255, 0.04);
  --sf-botanical-text: var(--theme-text-primary, #f4f7f4);
  --sf-botanical-muted: var(--theme-text-secondary, #cbd5ce);
  --sf-botanical-border: var(--sf-accent-border);
  --sf-botanical-accent: var(--sf-accent-bright);

  --sf-drawer-bg: var(--theme-bg-surface, #111b13);
  --sf-drawer-surface: var(--theme-bg-base, #0c130d);
  --sf-drawer-text: var(--theme-text-primary, #f4f7f4);
  --sf-drawer-muted: var(--theme-text-muted, #94a398);
  --sf-drawer-border: var(--theme-border, rgba(255, 255, 255, 0.1));

  --sf-footer-bg: var(--theme-bg-base, #080e09);
  --sf-footer-heading: var(--theme-text-primary, #f4f7f4);
  --sf-footer-text: var(--theme-text-secondary, #cbd5ce);
  --sf-footer-muted: var(--theme-text-muted, #94a398);
  --sf-footer-border: var(--theme-border, rgba(255, 255, 255, 0.1));

  --sf-success-bg: rgba(16, 185, 129, 0.14);
  --sf-success-border: rgba(52, 211, 153, 0.38);
  --sf-success-text: #6ee7b7;

  color-scheme: dark;
}

/* ==========================================================================
   CUSTOM BACKGROUND MODE
   ========================================================================== */
[data-theme-bg-mode="custom"] .sf-site {
  --sf-bg-page: var(--theme-bg-base);
  --sf-bg-alt: var(--theme-bg-card);
  --sf-bg-card: var(--theme-bg-surface);
  --sf-bg-subtle: var(--theme-bg-card);
  --sf-bg-hover: var(--theme-bg-card-hover);
  --sf-text-primary: var(--theme-text-primary);
  --sf-text-secondary: var(--theme-text-secondary);
  --sf-text-muted: var(--theme-text-muted);
  --sf-border: var(--theme-border);
  --sf-botanical-bg: var(--theme-bg-card);
  --sf-botanical-card: var(--theme-bg-surface);
  --sf-botanical-text: var(--theme-text-primary);
  --sf-botanical-muted: var(--theme-text-secondary);
  --sf-botanical-border: var(--theme-border);
  --sf-footer-bg: var(--theme-bg-card);
  --sf-footer-heading: var(--theme-text-primary);
  --sf-footer-text: var(--theme-text-secondary);
  --sf-footer-muted: var(--theme-text-muted);
  --sf-footer-border: var(--theme-border);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1180px) {
  .sf-nav-pill-container {
    display: none;
  }
  .sf-hamburger-btn {
    display: inline-flex;
  }
  .sf-process-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .sf-process-line {
    display: none;
  }
}

@media (max-width: 1024px) {
  .sf-hero-grid,
  .sf-stone-grid,
  .sf-calc-grid,
  .sf-area-grid,
  .sf-form-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .sf-hero-aside {
    justify-content: flex-start;
  }
  .sf-services-grid,
  .sf-portfolio-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .sf-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .sf-section {
    padding: 68px 0;
  }
  .sf-top-service-text,
  .sf-nav-cta-btn {
    display: none;
  }
  .sf-stats-flex {
    grid-template-columns: repeat(2, 1fr);
  }
  .sf-stat-unit {
    border-bottom: 1px solid var(--sf-border);
  }
  .sf-stat-unit:nth-child(2n) {
    border-right: none;
  }
  .sf-stat-unit:nth-last-child(-n + 2) {
    border-bottom: none;
  }
  .sf-services-grid,
  .sf-portfolio-grid,
  .sf-process-grid,
  .sf-footer-grid,
  .sf-stone-swatch-list,
  .sf-calc-chip-grid,
  .sf-upgrade-grid,
  .sf-community-grid,
  .sf-form-2col {
    grid-template-columns: 1fr;
  }
  .sf-preset-row {
    grid-template-columns: repeat(2, 1fr);
  }
  .sf-stone-studio-card,
  .sf-calculator-box,
  .sf-form-card,
  .sf-season-card {
    padding: 24px;
  }
  .sf-area-form {
    flex-direction: column;
  }
}

@media (max-width: 520px) {
  .sf-hero-container {
    padding: 56px 0;
    min-height: auto;
  }
  .sf-hero-btn-row {
    flex-direction: column;
  }
  .sf-hero-btn-row .sf-btn {
    width: 100%;
  }
  .sf-breakdown-grid,
  .sf-hero-award-grid {
    grid-template-columns: 1fr;
  }
  .sf-modal-media {
    height: 210px;
  }
  .sf-modal-body {
    padding: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sf-site *,
  .sf-site *::before,
  .sf-site *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;
