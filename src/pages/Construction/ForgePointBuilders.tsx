import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  FileText,
  HardHat,
  Home,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  UploadCloud,
  Users,
  X,
} from "lucide-react";
import { imageUrl } from "../../assets/images";

// Asset Image Resolvers
const heroImg =
  imageUrl("Construction/forgepoint/hero.webp") ||
  "/images/Construction/forgepoint/hero.webp";
const customBuildImg =
  imageUrl("Construction/forgepoint/custombuild.webp") ||
  "/images/Construction/forgepoint/custombuild.webp";
const renovationImg =
  imageUrl("Construction/forgepoint/homerenovations.webp") ||
  "/images/Construction/forgepoint/homerenovations.webp";
const commercialImg =
  imageUrl("Construction/forgepoint/commercial.webp") ||
  "/images/Construction/forgepoint/commercial.webp";
const projectDocImg =
  imageUrl("Construction/forgepoint/project.webp") ||
  "/images/Construction/forgepoint/project.webp";
const estimatesImg =
  imageUrl("Construction/forgepoint/estimates.webp") ||
  "/images/Construction/forgepoint/estimates.webp";
const image01Img =
  imageUrl("Construction/forgepoint/image01.webp") ||
  "/images/Construction/forgepoint/image01.webp";
const image02Img =
  imageUrl("Construction/forgepoint/image02.webp") ||
  "/images/Construction/forgepoint/image02.webp";
const image03Img =
  imageUrl("Construction/forgepoint/image03.webp") ||
  "/images/Construction/forgepoint/image03.webp";
const image04Img =
  imageUrl("Construction/forgepoint/image04.webp") ||
  "/images/Construction/forgepoint/image04.webp";

// Navigation links (strictly aligned with DOM section order for accurate scroll-spy)
const navItems = [
  { label: "Services", id: "fp-services" },
  { label: "Cost Estimator", id: "fp-estimator" },
  { label: "Projects", id: "fp-projects" },
  { label: "Our Process", id: "fp-process" },
  { label: "Owner Portal", id: "fp-documentation" },
  { label: "Reviews", id: "fp-reviews" },
  { label: "FAQs", id: "fp-faq" },
];

// Balanced 6-service catalog (3x2 desktop, 2x3 tablet, 1x6 mobile)
const servicesData = [
  {
    title: "Ground-Up Custom Builds",
    scopeValue: "Ground-Up Custom Home",
    text: "Bespoke Texas Hill Country and modern architectural residences engineered with structural precision.",
    image: customBuildImg,
    icon: Home,
    badge: "New Construction",
    features: [
      "Architectural limestone & timber framing",
      "Expansive floor-to-ceiling glass engineering",
      "High-performance envelope & spray foam insulation",
      "Dedicated full-time on-site superintendent",
    ],
  },
  {
    title: "Whole-Home Renovations",
    scopeValue: "Whole-Home Renovation",
    text: "Masterful kitchen transformations, primary suite additions, and complete architectural remodels.",
    image: renovationImg,
    icon: HardHat,
    badge: "Renovation",
    features: [
      "Custom white oak & walnut millwork",
      "Marble & quartzite waterfall island installations",
      "Structural load-bearing wall removals",
      "Turnkey interior design coordination",
    ],
  },
  {
    title: "Commercial & Tenant Spaces",
    scopeValue: "Commercial & Tenant Buildout",
    text: "Functional, inspiring commercial headquarters, boutique retail buildouts, and medical offices.",
    image: commercialImg,
    icon: Building2,
    badge: "Commercial",
    features: [
      "Acoustic timber slat ceilings & glass partitions",
      "Polished concrete & commercial utility drops",
      "ADA compliance & expedited municipal permitting",
      "Strict zero-interruption milestone delivery",
    ],
  },
  {
    title: "Outdoor Living & Casitas",
    scopeValue: "Guest Casita / Outdoor Living",
    text: "Resort-caliber Hill Country pavilions, detached guest casitas, summer kitchens, and negative-edge pools.",
    image: image01Img,
    icon: Sun,
    badge: "Outdoor Architecture",
    features: [
      "Cantilevered cedar & blackened steel pavilions",
      "Turnkey detached guest houses & studios",
      "Built-in outdoor kitchens & limestone fireplaces",
      "Integrated landscape & drainage engineering",
    ],
  },
  {
    title: "Digital Project Documentation",
    scopeValue: "Ground-Up Custom Home",
    text: "Centralized client dashboard with daily progress logs, 4K site photography, and live Gantt schedules.",
    image: projectDocImg,
    icon: FileText,
    badge: "Transparency",
    features: [
      "Daily digital jobsite logs & 3D BIM models",
      "Real-time budget tracking & change orders",
      "Direct communication with build leads",
      "Cloud-accessible 10-year warranty archive",
    ],
  },
  {
    title: "Transparent Pre-Con Estimates",
    scopeValue: "Ground-Up Custom Home",
    text: "Detailed line-item budgeting with fixed allowances so you never encounter hidden surprises.",
    image: estimatesImg,
    icon: Calculator,
    badge: "Planning",
    features: [
      "Itemized trade contractor bidding",
      "Structural engineering & soils feasibility",
      "Material lead-time & procurement mapping",
      "100% price certainty guarantee",
    ],
  },
];

interface ProjectItem {
  type: string;
  category: "custom" | "renovation" | "commercial";
  scopeValue: string;
  title: string;
  place: string;
  image: string;
  specs: string[];
  desc: string;
  timeline: string;
  sqft: string;
  highlights: string[];
}

// Projects data (6 balanced items -> 3x2 grid on All, 2-col centered on filtered)
const projectsData: ProjectItem[] = [
  {
    type: "CUSTOM HOME",
    category: "custom",
    scopeValue: "Ground-Up Custom Home",
    title: "The Overlook Modern Farmhouse",
    place: "Austin, TX (West Lake Hills)",
    image: image01Img,
    specs: ["5,800 Sq Ft", "Limestone & Timber", "12-Month Build"],
    timeline: "12 Months • Completed On Schedule",
    sqft: "5,800 Sq Ft",
    desc: "A modern Hill Country estate featuring standing seam metal rooflines, native Texas limestone, and an infinity-edge negative basin pool.",
    highlights: [
      "Hand-selected Lueders limestone masonry & Douglas fir beams",
      "Pocketing 24-foot thermally broken steel sliding glass doors",
      "Integrated rainwater harvesting & 16kW solar microgrid",
    ],
  },
  {
    type: "RENOVATION",
    category: "renovation",
    scopeValue: "Whole-Home Renovation",
    title: "Barton Creek Estate Transformation",
    place: "West Lake Hills, TX",
    image: image02Img,
    specs: ["4,200 Sq Ft", "Chef's Kitchen", "6-Month Delivery"],
    timeline: "6 Months • Zero Change-Order Overruns",
    sqft: "4,200 Sq Ft",
    desc: "Complete interior overhaul featuring custom rift-sawn white oak millwork, Calacatta marble waterfall surfaces, and open-concept vaulted ceilings.",
    highlights: [
      "Load-bearing steel beam retrofit opening the entire main living wing",
      "Custom rift-sawn white oak cabinetry with concealed scullery",
      "Whole-home Lutron lighting & architectural HVAC zoning",
    ],
  },
  {
    type: "COMMERCIAL",
    category: "commercial",
    scopeValue: "Commercial & Tenant Buildout",
    title: "Nexus Global Corporate Buildout",
    place: "Round Rock, TX",
    image: image03Img,
    specs: ["18,000 Sq Ft", "Acoustic Slats", "8-Wk Cutover"],
    timeline: "14 Weeks • Strict 8-Week Cutover",
    sqft: "18,000 Sq Ft",
    desc: "Bespoke commercial headquarters buildout with collaborative glass meeting suites, underfloor power distribution, and architectural timber features.",
    highlights: [
      "Acoustic white-oak baffle ceilings rated NRC 0.85 across open studios",
      "Double-glazed executive boardrooms with seamless AV integration",
      "Zero-downtime phased occupancy handoff with city CO ahead of date",
    ],
  },
  {
    type: "COMMERCIAL",
    category: "commercial",
    scopeValue: "Commercial & Tenant Buildout",
    title: "Atelier Boutique Showroom",
    place: "Austin, TX (South Congress)",
    image: image04Img,
    specs: ["3,500 Sq Ft", "Custom Brass", "Retail Fitout"],
    timeline: "10 Weeks • Turnkey Retail Delivery",
    sqft: "3,500 Sq Ft",
    desc: "Luxury retail showroom featuring blackened steel framed storefronts, polished terrazzo flooring, and integrated ambient cove lighting.",
    highlights: [
      "Hand-poured Venetian terrazzo floor with brass divider inlays",
      "Custom blackened-steel display armatures & museum-grade track lighting",
      "Expedited City of Austin historic-district commercial permitting",
    ],
  },
  {
    type: "CUSTOM HOME",
    category: "custom",
    scopeValue: "Ground-Up Custom Home",
    title: "Hill Country Pavilion House",
    place: "Dripping Springs, TX",
    image: heroImg,
    specs: ["7,200 Sq Ft", "Architectural Glass", "Solar Integrated"],
    timeline: "14 Months • 10-Yr Structural Warranty",
    sqft: "7,200 Sq Ft",
    desc: "Expansive contemporary residence blending into the rugged landscape with deep cantilevered cedar overhangs and structural steel moment frames.",
    highlights: [
      "18-foot cantilevered steel roof decks framing panoramic canyon views",
      "Detached 950 sq ft guest casita & resort pool house",
      "Pier-and-beam engineered foundation tailored to limestone karst terrain",
    ],
  },
  {
    type: "RENOVATION",
    category: "renovation",
    scopeValue: "Kitchen & Living Remodel",
    title: "Rollingwood Modern Kitchen & Living",
    place: "Rollingwood, TX",
    image: renovationImg,
    specs: ["3,100 Sq Ft", "Sub-Zero Suite", "Zero Punch-List"],
    timeline: "5 Months • Zero Punch-List Final Walk",
    sqft: "3,100 Sq Ft",
    desc: "Chef-grade luxury kitchen renovation with hidden walk-in scullery pantry, integrated Sub-Zero refrigeration, and bespoke brass accents.",
    highlights: [
      "Book-matched Taj Mahal quartzite slabs across dual chef islands",
      "Hidden walk-in prep scullery with wine column & espresso station",
      "Wide-plank European white oak flooring seamlessly laced throughout",
    ],
  },
];

// Estimator Scopes
const estimatorProjectTypes = [
  {
    id: "custom_home",
    label: "Ground-Up Custom Home",
    scopeValue: "Ground-Up Custom Home",
    baseSqFt: 420,
    timeline: "11–15 Months",
  },
  {
    id: "whole_renovation",
    label: "Whole-Home Renovation",
    scopeValue: "Whole-Home Renovation",
    baseSqFt: 240,
    timeline: "6–9 Months",
  },
  {
    id: "kitchen_living",
    label: "Kitchen & Living Remodel",
    scopeValue: "Kitchen & Living Remodel",
    baseSqFt: 185,
    timeline: "4–6 Months",
  },
  {
    id: "commercial_build",
    label: "Commercial Buildout",
    scopeValue: "Commercial & Tenant Buildout",
    baseSqFt: 210,
    timeline: "3–6 Months",
  },
];

const squareFootTiers = [
  { id: "2500", label: "2,500 Sq Ft", value: 2500 },
  { id: "4000", label: "4,000 Sq Ft", value: 4000 },
  { id: "6000", label: "6,000 Sq Ft", value: 6000 },
  { id: "8500", label: "8,500 Sq Ft", value: 8500 },
];

const finishTiers = [
  {
    id: "standard",
    label: "Architectural Select",
    sub: "Curated custom specs",
    multiplier: 1.0,
  },
  {
    id: "luxury",
    label: "Bespoke Luxury",
    sub: "Custom millwork & stone",
    multiplier: 1.25,
  },
  {
    id: "ultra",
    label: "Showcase Estate",
    sub: "Architectural glass & steel",
    multiplier: 1.5,
  },
];

// 5-Step Process
const processSteps = [
  {
    title: "Discovery & Site Walk",
    duration: "Weeks 1–2",
    text: "We evaluate your homesite, topography, tree surveys, and architectural vision to establish clear feasibility.",
    icon: Users,
  },
  {
    title: "Line-Item Estimation",
    duration: "Weeks 3–5",
    text: "You receive an honest, transparent estimate with trade contractor bids and zero hidden contingencies.",
    icon: Calculator,
  },
  {
    title: "Pre-Con & Permitting",
    duration: "Weeks 6–12",
    text: "We finalize architectural selections, structural engineering approvals, and municipal city permits.",
    icon: ClipboardList,
  },
  {
    title: "Precision Construction",
    duration: "Active Build",
    text: "Your dedicated full-time superintendent oversees daily execution with continuous 4K portal photo updates.",
    icon: HardHat,
  },
  {
    title: "Walkthrough & Warranty",
    duration: "10-Yr Coverage",
    text: "We complete a zero-punch-list final inspection and hand over your digital home manual & 10-year warranty.",
    icon: CheckCircle2,
  },
];

// Testimonials
const testimonials = [
  {
    quote:
      "ForgePoint Builders delivered our dream Hill Country home with exceptional craftsmanship and complete communication. Their daily digital portal kept us informed every single morning.",
    name: "Emily & David Richardson",
    place: "West Lake Hills, TX",
    project: "Custom Residence • 5,800 Sq Ft",
    initials: "ER",
  },
  {
    quote:
      "Our 18,000 SF corporate office buildout was completed exactly on schedule. The line-item documentation and transparent change-order process was the best I've experienced in commercial building.",
    name: "Michael Torres",
    place: "Director of Real Estate, Nexus Global",
    project: "Commercial HQ • 18,000 Sq Ft",
    initials: "MT",
  },
  {
    quote:
      "From architectural limestone sourcing to the custom white oak cabinetry, the attention to detail was unmatched. We couldn't be happier with our whole-home renovation.",
    name: "Sarah & Robert Lewis",
    place: "Barton Creek, Austin",
    project: "Estate Renovation • 4,200 Sq Ft",
    initials: "SL",
  },
];

// FAQs
const faqs = [
  {
    q: "What is the typical timeline for a ground-up custom home build in Central Texas?",
    a: "A custom luxury home typically takes between 10 to 14 months from foundation pour to completion, depending on square footage, architectural complexity, and site topography. Pre-construction planning and permitting usually takes 8–12 weeks.",
  },
  {
    q: "How does ForgePoint ensure estimates stay on budget?",
    a: "We operate on guaranteed fixed-price contracts or transparent cost-plus agreements with detailed trade-by-trade bids. Every allowance (cabinets, tile, fixtures) is clearly itemized before groundbreaking so you never encounter surprise overages.",
  },
  {
    q: "Can you build on our existing lot or assist with land feasibility?",
    a: "Yes. We frequently conduct complimentary site walks before land purchase to inspect tree ordinances, septic and utility availability, slope grading, and building setback envelopes in Austin, West Lake, Dripping Springs, and Travis/Hays counties.",
  },
  {
    q: "What warranty coverage does ForgePoint provide?",
    a: "Every ForgePoint home is backed by a 1-year comprehensive cosmetic craftsmanship warranty, a 2-year mechanical, electrical, and plumbing distribution warranty, and a 10-year major structural warranty.",
  },
];

function formatCompactDollars(amount: number): string {
  if (amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(2)}M`;
  }
  return `$${Math.round(amount / 1000)}K`;
}

export function ForgePointBuilders() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("fp-services");
  const [isScrolled, setIsScrolled] = useState(false);

  // Estimator state
  const [selectedProjectType, setSelectedProjectType] = useState("custom_home");
  const [sqFtValue, setSqFtValue] = useState<number>(4000);
  const [selectedFinish, setSelectedFinish] = useState("luxury");
  const [scopeAppliedBanner, setScopeAppliedBanner] = useState(false);

  // Project Filter & Case Study Modal state
  const [activeTab, setActiveTab] = useState<"all" | "custom" | "renovation" | "commercial">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formProjectType, setFormProjectType] = useState("Ground-Up Custom Home");
  const [formNotes, setFormNotes] = useState("");
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Lock body scroll while mobile menu or project modal is open
  useEffect(() => {
    if (menuOpen || selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, selectedProject]);

  // Close drawer / modal on ESC key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll spy for sticky nav
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      if (window.scrollY < 260) {
        setActiveSection(navItems[0].id);
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection(navItems[navItems.length - 1].id);
        return;
      }

      const threshold = 160;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  // Estimator calculation
  const calculatedEstimate = useMemo(() => {
    const p =
      estimatorProjectTypes.find((item) => item.id === selectedProjectType) ||
      estimatorProjectTypes[0];
    const f =
      finishTiers.find((item) => item.id === selectedFinish) || finishTiers[1];

    const perSqFt = Math.round(p.baseSqFt * f.multiplier);
    const baseCost = sqFtValue * perSqFt;
    const min = Math.round((baseCost * 0.94) / 10000) * 10000;
    const max = Math.round((baseCost * 1.08) / 10000) * 10000;

    return {
      type: p.label,
      scopeValue: p.scopeValue,
      timeline: p.timeline,
      sqFtFormatted: `${sqFtValue.toLocaleString()} Sq Ft`,
      finish: f.label,
      perSqFt,
      minCompact: formatCompactDollars(min),
      maxCompact: formatCompactDollars(max),
      minFull: min.toLocaleString(),
      maxFull: max.toLocaleString(),
    };
  }, [selectedProjectType, sqFtValue, selectedFinish]);

  const applyEstimateToForm = () => {
    setFormProjectType(calculatedEstimate.scopeValue);
    setFormNotes(
      `Estimated Scope: ${calculatedEstimate.type} (${calculatedEstimate.sqFtFormatted}, ${calculatedEstimate.finish}) | Ballpark: $${calculatedEstimate.minFull} – $${calculatedEstimate.maxFull} (~$${calculatedEstimate.perSqFt}/SF)`
    );
    setFormSubmitted(false);
    setScopeAppliedBanner(true);
    const contactEl = document.getElementById("fp-contact");
    if (contactEl) {
      const y = contactEl.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const applyProjectToForm = (project: ProjectItem) => {
    setSelectedProject(null);
    setFormProjectType(project.scopeValue);
    setFormNotes(
      `Interested in a build similar to "${project.title}" (${project.sqft}, ${project.place}).`
    );
    setFormSubmitted(false);
    setScopeAppliedBanner(true);
    const contactEl = document.getElementById("fp-contact");
    if (contactEl) {
      const y = contactEl.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const projectCounts = useMemo(
    () => ({
      all: projectsData.length,
      custom: projectsData.filter((p) => p.category === "custom").length,
      renovation: projectsData.filter((p) => p.category === "renovation").length,
      commercial: projectsData.filter((p) => p.category === "commercial").length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeTab === "all") return projectsData;
    return projectsData.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const handleFileSelection = (file: File | undefined) => {
    if (!file) return;
    const mb = file.size / (1024 * 1024);
    const sizeLabel =
      mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setAttachedFile({ name: file.name, size: sizeLabel });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setScopeAppliedBanner(false);
  };

  return (
    <div className="fp-site" id="fp-home">
      <style>{css}</style>

      {/* 1. Top Builder Status Bar */}
      <div className="fp-topbar">
        <div className="fp-wrap fp-topbar-content">
          <div className="fp-topbar-left">
            <span className="fp-topbar-pill">
              <span className="fp-pulse-dot" aria-hidden="true"></span>
              Central Texas License: TX-GC #884920
            </span>
            <span className="fp-topbar-region">
              Serving Austin, West Lake Hills, Rollingwood &amp; Dripping Springs
            </span>
          </div>
          <div className="fp-topbar-right">
            <span className="fp-topbar-studio">Austin Design-Build Studio</span>
            <a href="tel:5125550198" className="fp-topbar-phone">
              <Phone className="w-3.5 h-3.5" />
              (512) 555-0198
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Header */}
      <header className={`fp-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="fp-wrap fp-nav">
          <a
            href="#fp-home"
            className="fp-logo"
            onClick={(e) => scrollTo(e, "fp-home")}
          >
            <div className="fp-logo-mark" aria-hidden="true">
              F
            </div>
            <div className="fp-logo-text">
              ForgePoint
              <br />
              <span>Builders</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="fp-nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
                onClick={(e) => scrollTo(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="fp-nav-actions">
            <a
              href="#fp-contact"
              className="fp-btn fp-btn-primary fp-btn-sm fp-nav-cta"
              onClick={(e) => scrollTo(e, "fp-contact")}
            >
              Request Consultation
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              className="fp-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {menuOpen && (
        <div
          className="fp-mobile-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fp-mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
      >
        <div className="fp-mobile-drawer-header">
          <div className="fp-logo">
            <div className="fp-logo-mark" aria-hidden="true">
              F
            </div>
            <div className="fp-logo-text">
              ForgePoint
              <br />
              <span>Builders</span>
            </div>
          </div>
          <button
            type="button"
            className="fp-drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="fp-mobile-nav">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`fp-mobile-nav-link${activeSection === item.id ? " active" : ""}`}
              onClick={(e) => scrollTo(e, item.id)}
            >
              <span>{item.label}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          ))}
        </nav>
        <div className="fp-mobile-drawer-footer">
          <a
            href="#fp-contact"
            className="fp-btn fp-btn-primary fp-btn-full"
            onClick={(e) => scrollTo(e, "fp-contact")}
          >
            Request Consultation
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="fp-mobile-contact-info">
            <a href="tel:5125550198" className="fp-mobile-phone">
              <Phone className="w-4 h-4" />
              (512) 555-0198
            </a>
          </div>
        </div>
      </aside>

      {/* 3. Hero Section */}
      <section className="fp-hero">
        <img
          src={heroImg}
          alt="Architectural modern Texas custom luxury residence at twilight"
          className="fp-hero-bg-img"
        />
        <div className="fp-hero-overlay" aria-hidden="true"></div>
        <div className="fp-wrap fp-hero-grid">
          <div className="fp-hero-content">
            <div className="fp-hero-eyebrow">
              <ShieldCheck className="w-4 h-4" />
              Premier General Contractor • Central Texas
            </div>
            <h1 className="fp-hero-title">
              Built right,
              <br />
              documented clearly,
              <br />
              <span>finished with pride.</span>
            </h1>
            <p className="fp-hero-desc">
              Custom luxury homes, whole-estate transformations, and commercial
              buildouts. Delivered with guaranteed line-item estimates, daily
              cloud photo logs, and uncompromising Texas craftsmanship.
            </p>
            <div className="fp-hero-actions">
              <a
                href="#fp-estimator"
                className="fp-btn fp-btn-primary fp-btn-lg"
                onClick={(e) => scrollTo(e, "fp-estimator")}
              >
                <Calculator className="w-5 h-5" />
                Pre-Con Budget Estimator
              </a>
              <a
                href="#fp-projects"
                className="fp-btn fp-btn-hero-outline fp-btn-lg"
                onClick={(e) => scrollTo(e, "fp-projects")}
              >
                Explore Portfolio
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Anchored Architectural Credentials Card (never overlaps hero copy) */}
          <div className="fp-hero-aside">
            <div className="fp-hero-proof-card">
              <div className="fp-hero-proof-top">
                <div className="fp-hero-proof-icon">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="fp-hero-proof-title">100% On-Time Completion</div>
                  <div className="fp-hero-proof-sub">
                    Austin Business Journal Top Custom Builder
                  </div>
                </div>
              </div>
              <div className="fp-hero-proof-metrics">
                <div>
                  <strong>14 Active</strong>
                  <span>Hill Country Sites</span>
                </div>
                <div>
                  <strong>$0 Hidden</strong>
                  <span>Allowance Overages</span>
                </div>
                <div>
                  <strong>4K Daily</strong>
                  <span>Owner Portal Logs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Stats Ribbon */}
      <section className="fp-stats-ribbon" aria-label="Company track record">
        <div className="fp-wrap fp-stats-grid">
          <div className="fp-stat-cell">
            <div className="fp-stat-icon">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="fp-stat-info">
              <h3>18+</h3>
              <p>Years of Experience</p>
            </div>
          </div>

          <div className="fp-stat-cell">
            <div className="fp-stat-icon">
              <HardHat className="w-6 h-6" />
            </div>
            <div className="fp-stat-info">
              <h3>450+</h3>
              <p>Projects Completed</p>
            </div>
          </div>

          <div className="fp-stat-cell">
            <div className="fp-stat-icon">
              <Award className="w-6 h-6" />
            </div>
            <div className="fp-stat-info">
              <h3>10-Yr</h3>
              <p>Structural Warranty</p>
            </div>
          </div>

          <div className="fp-stat-cell">
            <div className="fp-stat-icon">
              <Clock3 className="w-6 h-6" />
            </div>
            <div className="fp-stat-info">
              <h3>98%</h3>
              <p>On-Time Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Services Grid (Balanced 6-card 3x2 layout) */}
      <section id="fp-services" className="fp-section fp-section-alt">
        <div className="fp-wrap">
          <div className="fp-section-head">
            <div className="fp-eyebrow-tag">
              <Layers className="w-4 h-4" />
              General Contracting Services
            </div>
            <h2 className="fp-section-title">Built for How You Live and Work</h2>
            <p className="fp-section-desc">
              Comprehensive residential and commercial construction capabilities
              backed by structured project management and transparent
              communication.
            </p>
          </div>

          <div className="fp-services-grid">
            {servicesData.map((service, idx) => (
              <article key={idx} className="fp-service-card">
                <div className="fp-service-img-wrap">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <div className="fp-service-badge">{service.badge}</div>
                </div>
                <div className="fp-service-body">
                  <div className="fp-service-title-row">
                    <span className="fp-service-icon-pill" aria-hidden="true">
                      <service.icon className="w-4 h-4" />
                    </span>
                    <h3>{service.title}</h3>
                  </div>
                  <p>{service.text}</p>
                  <ul className="fp-service-bullets">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx}>
                        <Check className="w-4 h-4" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#fp-contact"
                    className="fp-service-cta"
                    onClick={(e) => {
                      scrollTo(e, "fp-contact");
                      setFormProjectType(service.scopeValue);
                    }}
                  >
                    <span>Discuss This Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Pre-Con Budget Estimator */}
      <section id="fp-estimator" className="fp-section">
        <div className="fp-wrap">
          <div className="fp-section-head">
            <div className="fp-eyebrow-tag">
              <Calculator className="w-4 h-4" />
              Pre-Construction Calculator
            </div>
            <h2 className="fp-section-title">Interactive Project Budget Estimator</h2>
            <p className="fp-section-desc">
              Model realistic Central Texas construction ranges by project type,
              exact target square footage, and architectural finish tier.
            </p>
          </div>

          <div className="fp-estimator-card">
            <div className="fp-estimator-layout">
              <div className="fp-estimator-controls">
                {/* 1. Project Type */}
                <div>
                  <div className="fp-control-label">1. Project Category</div>
                  <div className="fp-chips-grid">
                    {estimatorProjectTypes.map((type) => {
                      const isActive = selectedProjectType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          aria-pressed={isActive}
                          className={`fp-chip-btn${isActive ? " is-active" : ""}`}
                          onClick={() => setSelectedProjectType(type.id)}
                        >
                          <div className="fp-chip-head">
                            <span className="fp-chip-title">{type.label}</span>
                            {isActive && <Check className="w-3.5 h-3.5 fp-chip-check" />}
                          </div>
                          <span className="fp-chip-sub">From ${type.baseSqFt}/SF</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Square Footage (Presets + Interactive Slider) */}
                <div>
                  <div className="fp-control-label-row">
                    <span className="fp-control-label">2. Target Square Footage</span>
                    <span className="fp-sqft-readout">
                      {sqFtValue.toLocaleString()} Sq Ft
                    </span>
                  </div>
                  <div className="fp-slider-wrap">
                    <input
                      type="range"
                      min={1500}
                      max={10000}
                      step={250}
                      value={sqFtValue}
                      onChange={(e) => setSqFtValue(Number(e.target.value))}
                      aria-label="Target square footage"
                      className="fp-range-slider"
                    />
                    <div className="fp-slider-scale">
                      <span>1,500 SF</span>
                      <span>5,000 SF</span>
                      <span>10,000 SF</span>
                    </div>
                  </div>
                  <div className="fp-chips-grid fp-chips-compact">
                    {squareFootTiers.map((sq) => {
                      const isActive = sqFtValue === sq.value;
                      return (
                        <button
                          key={sq.id}
                          type="button"
                          aria-pressed={isActive}
                          className={`fp-chip-btn fp-chip-sm${isActive ? " is-active" : ""}`}
                          onClick={() => setSqFtValue(sq.value)}
                        >
                          <span className="fp-chip-title">{sq.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Finish Level */}
                <div>
                  <div className="fp-control-label">3. Architectural Finish Tier</div>
                  <div className="fp-chips-grid fp-chips-3">
                    {finishTiers.map((f) => {
                      const isActive = selectedFinish === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          aria-pressed={isActive}
                          className={`fp-chip-btn${isActive ? " is-active" : ""}`}
                          onClick={() => setSelectedFinish(f.id)}
                        >
                          <div className="fp-chip-head">
                            <span className="fp-chip-title">{f.label}</span>
                            {isActive && <Check className="w-3.5 h-3.5 fp-chip-check" />}
                          </div>
                          <span className="fp-chip-sub">{f.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Estimate Calculation Display */}
              <div className="fp-estimator-display">
                <div className="fp-est-kicker">Estimated Construction Range</div>
                <div className="fp-price-val">
                  {calculatedEstimate.minCompact} <span>–</span>{" "}
                  {calculatedEstimate.maxCompact}
                </div>
                <div className="fp-price-exact">
                  ${calculatedEstimate.minFull} – ${calculatedEstimate.maxFull}
                </div>

                <div className="fp-est-summary-pills">
                  <div className="fp-est-pill">
                    <span>Rate</span>
                    <strong>~${calculatedEstimate.perSqFt}/SF</strong>
                  </div>
                  <div className="fp-est-pill">
                    <span>Est. Schedule</span>
                    <strong>{calculatedEstimate.timeline}</strong>
                  </div>
                </div>

                <ul className="fp-included-list">
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Dedicated Full-Time On-Site Superintendent</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Guaranteed Line-Item Trade Contractor Bidding</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Daily Cloud Progress Logs &amp; Milestone Tracking</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>10-Year Major Structural Warranty Package</span>
                  </li>
                </ul>

                <button
                  type="button"
                  className="fp-btn fp-btn-primary fp-btn-full"
                  onClick={applyEstimateToForm}
                >
                  Apply Scope to Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="fp-est-footnote">
                  Ballpark index for Austin / Hill Country • Final fixed price confirmed after site walk
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Filterable Projects Gallery (with interactive Case Study Modal) */}
      <section id="fp-projects" className="fp-section fp-section-showcase">
        <div className="fp-wrap">
          <div className="fp-section-head">
            <div className="fp-eyebrow-tag">
              <Ruler className="w-4 h-4" />
              Featured Installations
            </div>
            <h2 className="fp-section-title">
              Quality You Can See. Results That Last.
            </h2>
            <p className="fp-section-desc">
              Explore our completed custom homes, whole-house architectural
              renovations, and commercial spaces across Austin and Central Texas.
              Select any build to inspect specifications.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="fp-projects-tabs" role="tablist" aria-label="Filter projects">
            {(
              [
                { id: "all", label: "All Projects", count: projectCounts.all },
                { id: "custom", label: "Custom Homes", count: projectCounts.custom },
                { id: "renovation", label: "Renovations", count: projectCounts.renovation },
                { id: "commercial", label: "Commercial Spaces", count: projectCounts.commercial },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`fp-tab-btn${activeTab === tab.id ? " is-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>{tab.label}</span>
                <span className="fp-tab-count">{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Projects Grid (3-col for All, balanced 2-col for filtered subsets) */}
          <div
            className={`fp-projects-grid${
              filteredProjects.length <= 2 ? " is-two-col" : ""
            }`}
          >
            {filteredProjects.map((project, idx) => (
              <article key={idx} className="fp-project-card">
                <button
                  type="button"
                  className="fp-project-card-btn"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect case study for ${project.title}`}
                >
                  <div className="fp-project-thumb">
                    <img src={project.image} alt={project.title} loading="lazy" />
                    <div className="fp-project-type-tag">{project.type}</div>
                    <span className="fp-project-inspect-pill">
                      Inspect Build
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="fp-project-body">
                    <div className="fp-project-loc">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.place}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="fp-project-desc">{project.desc}</p>
                    <div className="fp-project-spec-chips">
                      {project.specs.map((sp, sIdx) => (
                        <span key={sIdx} className="fp-spec-badge">
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 5-Step Process Section */}
      <section id="fp-process" className="fp-section">
        <div className="fp-wrap">
          <div className="fp-section-head">
            <div className="fp-eyebrow-tag">
              <ClipboardList className="w-4 h-4" />
              Methodical Execution
            </div>
            <h2 className="fp-section-title">A Clear Process. A Better Experience.</h2>
            <p className="fp-section-desc">
              From our first site consultation to handing over your keys, our
              5-step framework eliminates guesswork and ensures total visibility.
            </p>
          </div>

          <div className="fp-process-wrap">
            <div className="fp-process-track" aria-hidden="true"></div>
            <div className="fp-process-grid">
              {processSteps.map((step, idx) => (
                <div key={idx} className="fp-process-card">
                  <div className="fp-process-top">
                    <div className="fp-step-num">0{idx + 1}</div>
                    <span className="fp-step-duration">{step.duration}</span>
                  </div>
                  <div className="fp-process-icon" aria-hidden="true">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Digital Documentation & Client Portal Featurette */}
      <section id="fp-documentation" className="fp-section fp-section-alt">
        <div className="fp-wrap">
          <div className="fp-doc-grid">
            <div>
              <div className="fp-eyebrow-tag">
                <FileText className="w-4 h-4" />
                Client Dashboard Portal
              </div>
              <h2 className="fp-section-title">
                Clarity in Every Detail. Confidence at Every Step.
              </h2>
              <p className="fp-doc-lead">
                Building or remodeling your home shouldn&apos;t feel like a black
                box. Our cloud-based owner portal gives you 24/7 access to live
                jobsite photos, daily supervisor logs, budget accounting, and
                delivery schedules.
              </p>

              <ul className="fp-doc-checklist">
                {[
                  "Real-time daily site progress logs & 4K jobsite photos",
                  "Centralized architectural drawings, engineering permits & schedules",
                  "Transparent change orders with itemized trade cost sign-offs",
                  "Live budget tracking with zero hidden allowances",
                  "Direct messaging with your project manager and superintendent",
                ].map((text, i) => (
                  <li key={i}>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fp-doc-media">
              <img
                src={projectDocImg}
                alt="General Contractor Superintendent Reviewing 3D BIM Model On-Site"
                loading="lazy"
              />
              <div className="fp-doc-badge-bar">
                <span className="fp-pulse-dot" aria-hidden="true"></span>
                <span>Live Owner Portal • Daily Logs, Gantt Milestones &amp; Cost Sync</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Reviews & Testimonials */}
      <section id="fp-reviews" className="fp-section">
        <div className="fp-wrap">
          <div className="fp-section-head">
            <div className="fp-eyebrow-tag">
              <Star className="w-4 h-4" />
              Client Testimonials
            </div>
            <h2 className="fp-section-title">
              Trusted by Homeowners &amp; Businesses Alike
            </h2>
            <p className="fp-section-desc">
              Over 450 completed projects with a 99.4% client satisfaction rate
              across Central Texas.
            </p>
          </div>

          <div className="fp-testimonials-grid">
            {testimonials.map((t, idx) => (
              <article key={idx} className="fp-testimonial-card">
                <div>
                  <div className="fp-testimonial-top">
                    <div className="fp-stars-row" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="fp-verified-tag">{t.project}</span>
                  </div>
                  <p className="fp-quote-copy">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="fp-author-row">
                  <div className="fp-avatar" aria-hidden="true">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="fp-author-name">{t.name}</h4>
                    <p className="fp-author-place">{t.place}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Consultation & Quote Request Wizard */}
      <section id="fp-contact" className="fp-section fp-section-alt">
        <div className="fp-wrap">
          <div className="fp-form-wrapper">
            <div className="fp-form-grid">
              <div className="fp-contact-info">
                <div className="fp-eyebrow-tag">
                  <Mail className="w-4 h-4" />
                  Free Pre-Con Consultation
                </div>
                <h2 className="fp-contact-heading">
                  Ready to Build
                  <br />
                  <span>Something Great?</span>
                </h2>
                <p className="fp-contact-lead">
                  Schedule a complimentary site walk and architectural discovery
                  meeting with our principal builders. We&apos;ll review your
                  plans, budget, and lot feasibility.
                </p>

                <ul className="fp-contact-perks">
                  <li>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Complimentary homesite feasibility evaluation</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Itemized line-item budget review with zero surprises</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Direct access to master builders and project managers</span>
                  </li>
                </ul>

                <a href="tel:5125550198" className="fp-phone-callout">
                  <span className="fp-phone-callout-icon" aria-hidden="true">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="fp-phone-callout-label">
                      Direct Austin Office Line
                    </div>
                    <div className="fp-phone-callout-num">(512) 555-0198</div>
                  </div>
                </a>
              </div>

              {/* Form */}
              <div>
                {scopeAppliedBanner && !formSubmitted && (
                  <div className="fp-scope-banner" role="status">
                    <Sparkles className="w-4 h-4" />
                    <span>
                      Your selected scope has been pre-filled below. Add your
                      contact details to book your walkthrough.
                    </span>
                    <button
                      type="button"
                      onClick={() => setScopeAppliedBanner(false)}
                      aria-label="Dismiss notice"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {formSubmitted ? (
                  <div className="fp-success-box" role="status">
                    <div className="fp-success-icon">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3>Consultation Request Received</h3>
                    <p>
                      Thank you, <strong>{formName || "Client"}</strong>. One of
                      our senior construction managers will contact you within{" "}
                      <strong>24 hours</strong> to schedule your site discovery
                      meeting.
                    </p>
                    <button
                      type="button"
                      className="fp-btn fp-btn-secondary"
                      onClick={() => {
                        setFormSubmitted(false);
                        setAttachedFile(null);
                      }}
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit}>
                    <div className="fp-form-row-2">
                      <div className="fp-field-group">
                        <label htmlFor="fp-name">Full Name *</label>
                        <input
                          id="fp-name"
                          type="text"
                          required
                          placeholder="e.g. David Reynolds"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="fp-input"
                        />
                      </div>
                      <div className="fp-field-group">
                        <label htmlFor="fp-phone">Phone Number *</label>
                        <input
                          id="fp-phone"
                          type="tel"
                          required
                          placeholder="e.g. (512) 555-0198"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          className="fp-input"
                        />
                      </div>
                    </div>

                    <div className="fp-form-row-2">
                      <div className="fp-field-group">
                        <label htmlFor="fp-email">Email Address *</label>
                        <input
                          id="fp-email"
                          type="email"
                          required
                          placeholder="e.g. david@example.com"
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          className="fp-input"
                        />
                      </div>
                      <div className="fp-field-group">
                        <label htmlFor="fp-type">Project Scope *</label>
                        <select
                          id="fp-type"
                          value={formProjectType}
                          onChange={(e) => setFormProjectType(e.target.value)}
                          className="fp-select"
                        >
                          <option value="Ground-Up Custom Home">
                            Ground-Up Custom Home
                          </option>
                          <option value="Whole-Home Renovation">
                            Whole-Home Renovation
                          </option>
                          <option value="Kitchen & Living Remodel">
                            Kitchen &amp; Living Remodel
                          </option>
                          <option value="Commercial & Tenant Buildout">
                            Commercial &amp; Tenant Buildout
                          </option>
                          <option value="Guest Casita / Outdoor Living">
                            Guest Casita / Outdoor Living
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="fp-field-group">
                      <label htmlFor="fp-notes">
                        Project Location, Lot Details &amp; Vision
                      </label>
                      <textarea
                        id="fp-notes"
                        rows={3}
                        placeholder="Tell us about your homesite, target square footage, or timeline..."
                        value={formNotes}
                        onChange={(e) => setFormNotes(e.target.value)}
                        className="fp-textarea"
                      />
                    </div>

                    <div className="fp-field-group">
                      <label htmlFor="fp-blueprint-upload">
                        Attach Blueprints or Site Surveys (Optional)
                      </label>
                      <div
                        className={`fp-dropzone${isDragActive ? " is-dragging" : ""}${
                          attachedFile ? " has-file" : ""
                        }`}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragActive(true);
                        }}
                        onDragLeave={() => setIsDragActive(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragActive(false);
                          handleFileSelection(e.dataTransfer.files?.[0]);
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label="Upload architectural blueprints or site survey"
                      >
                        <input
                          ref={fileInputRef}
                          id="fp-blueprint-upload"
                          type="file"
                          accept=".pdf,.dwg,.jpg,.jpeg,.png"
                          className="fp-sr-only"
                          onChange={(e) => handleFileSelection(e.target.files?.[0])}
                        />
                        {attachedFile ? (
                          <div className="fp-dropzone-file">
                            <div className="fp-dropzone-file-meta">
                              <FileText className="w-5 h-5" />
                              <div>
                                <strong>{attachedFile.name}</strong>
                                <span>{attachedFile.size} • Ready to attach</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              className="fp-dropzone-remove"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAttachedFile(null);
                                if (fileInputRef.current) {
                                  fileInputRef.current.value = "";
                                }
                              }}
                              aria-label="Remove attached file"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <UploadCloud className="w-7 h-7 fp-dropzone-icon" />
                            <p className="fp-dropzone-title">
                              Drag &amp; drop architectural drawings, or{" "}
                              <span>browse files</span>
                            </p>
                            <p className="fp-dropzone-hint">
                              Accepts PDF, DWG, JPG, PNG up to 25MB
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="fp-btn fp-btn-primary fp-btn-lg fp-btn-full"
                    >
                      Schedule Discovery Consultation
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ Accordion */}
      <section id="fp-faq" className="fp-section">
        <div className="fp-wrap">
          <div className="fp-section-head">
            <div className="fp-eyebrow-tag">
              <ClipboardList className="w-4 h-4" />
              General Contracting FAQ
            </div>
            <h2 className="fp-section-title">Frequently Asked Questions</h2>
            <p className="fp-section-desc">
              Clear, honest answers about building, budgeting, permitting, and
              timelines in Central Texas.
            </p>
          </div>

          <div className="fp-faq-list">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`fp-faq-card${isOpen ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="fp-faq-btn"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5" />
                  </button>
                  <div className="fp-faq-panel" aria-hidden={!isOpen}>
                    <div className="fp-faq-body">{faq.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="fp-footer">
        <div className="fp-wrap">
          <div className="fp-footer-grid">
            <div className="fp-footer-col">
              <a
                href="#fp-home"
                className="fp-logo fp-footer-logo"
                onClick={(e) => scrollTo(e, "fp-home")}
              >
                <div className="fp-logo-mark" aria-hidden="true">
                  F
                </div>
                <div className="fp-logo-text">
                  ForgePoint
                  <br />
                  <span>Builders</span>
                </div>
              </a>
              <p className="fp-footer-about">
                Premier general contracting and custom architectural building.
                Dedicated to structural integrity, transparent budgeting, and
                lasting craftsmanship across Central Texas.
              </p>
              <div className="fp-footer-license">
                Texas General Contractor License #884920
              </div>
            </div>

            <div className="fp-footer-col">
              <h4>Build Capabilities</h4>
              <ul className="fp-footer-links">
                <li>
                  <a href="#fp-services" onClick={(e) => scrollTo(e, "fp-services")}>
                    Custom Luxury Homes
                  </a>
                </li>
                <li>
                  <a href="#fp-services" onClick={(e) => scrollTo(e, "fp-services")}>
                    Whole-Home Renovations
                  </a>
                </li>
                <li>
                  <a href="#fp-services" onClick={(e) => scrollTo(e, "fp-services")}>
                    Commercial Tenant Buildouts
                  </a>
                </li>
                <li>
                  <a href="#fp-services" onClick={(e) => scrollTo(e, "fp-services")}>
                    Outdoor Living &amp; Casitas
                  </a>
                </li>
                <li>
                  <a href="#fp-estimator" onClick={(e) => scrollTo(e, "fp-estimator")}>
                    Pre-Con Feasibility Walks
                  </a>
                </li>
              </ul>
            </div>

            <div className="fp-footer-col">
              <h4>Quick Navigation</h4>
              <ul className="fp-footer-links">
                <li>
                  <a href="#fp-estimator" onClick={(e) => scrollTo(e, "fp-estimator")}>
                    Budget Estimator
                  </a>
                </li>
                <li>
                  <a href="#fp-projects" onClick={(e) => scrollTo(e, "fp-projects")}>
                    Completed Work Gallery
                  </a>
                </li>
                <li>
                  <a href="#fp-process" onClick={(e) => scrollTo(e, "fp-process")}>
                    Our 5-Step Process
                  </a>
                </li>
                <li>
                  <a
                    href="#fp-documentation"
                    onClick={(e) => scrollTo(e, "fp-documentation")}
                  >
                    Owner Portal
                  </a>
                </li>
                <li>
                  <a href="#fp-faq" onClick={(e) => scrollTo(e, "fp-faq")}>
                    Contractor FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="fp-footer-col">
              <h4>Studio &amp; Contact</h4>
              <div className="fp-footer-contact-list">
                <div className="fp-footer-contact-item">
                  <MapPin className="w-4 h-4" />
                  <span>
                    ForgePoint Design &amp; Build Center
                    <br />
                    3200 West Lake Dr, Suite 400
                    <br />
                    Austin, TX 78746
                  </span>
                </div>
                <a href="tel:5125550198" className="fp-footer-contact-item">
                  <Phone className="w-4 h-4" />
                  <span>
                    Austin Studio: <strong>(512) 555-0198</strong>
                  </span>
                </a>
                <a
                  href="mailto:inquiry@forgepointbuilders.com"
                  className="fp-footer-contact-item"
                >
                  <Mail className="w-4 h-4" />
                  <span>inquiry@forgepointbuilders.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="fp-footer-bottom">
            <div>
              © {new Date().getFullYear()} ForgePoint Builders Corp. All rights
              reserved.
            </div>
            <div className="fp-footer-legal">
              <a href="#fp-documentation" onClick={(e) => scrollTo(e, "fp-documentation")}>
                Documentation Standards
              </a>
              <a href="#fp-faq" onClick={(e) => scrollTo(e, "fp-faq")}>
                10-Yr Warranty Terms
              </a>
              <a href="#fp-contact" onClick={(e) => scrollTo(e, "fp-contact")}>
                Schedule Site Walk
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          className="fp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fp-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="fp-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="fp-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="fp-modal-media">
              <img src={selectedProject.image} alt={selectedProject.title} />
              <span className="fp-project-type-tag">{selectedProject.type}</span>
            </div>
            <div className="fp-modal-body">
              <div className="fp-modal-meta">
                <span>
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedProject.place}
                </span>
                <span>
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedProject.timeline}
                </span>
              </div>
              <h3 id="fp-modal-title">{selectedProject.title}</h3>
              <p className="fp-modal-desc">{selectedProject.desc}</p>

              <div className="fp-modal-highlights">
                <div className="fp-modal-highlights-title">
                  Architectural Scope &amp; Craftsmanship
                </div>
                <ul>
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="fp-modal-actions">
                <button
                  type="button"
                  className="fp-btn fp-btn-primary"
                  onClick={() => applyProjectToForm(selectedProject)}
                >
                  Request Similar Build
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  className="fp-btn fp-btn-secondary"
                  onClick={() => setSelectedProject(null)}
                >
                  Back to Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ForgePointBuilders;

const css = `
  /* ==========================================================================
     ForgePoint Builders — Architectural General Contracting Design System
     Full Light, Dark, Original, Preset Accent & Custom Background Support
     ========================================================================== */

  .fp-site {
    /* Core Brand Accents */
    --fp-accent: #ea580c;
    --fp-accent-hover: #c2410c;
    --fp-accent-bright: #f97316;
    --fp-accent-soft: rgba(234, 88, 12, 0.11);
    --fp-accent-border: rgba(234, 88, 12, 0.35);
    --fp-accent-glow: rgba(234, 88, 12, 0.28);

    /* Semantic Surface & Text Tokens (Author Original Default) */
    --fp-bg-page: #fbf9f5;
    --fp-bg-alt: #f3ede3;
    --fp-bg-card: #ffffff;
    --fp-bg-subtle: #f7f3ec;
    --fp-bg-hover: #efe8dc;
    --fp-text-primary: #0f172a;
    --fp-text-secondary: #334155;
    --fp-text-muted: #5b6779;
    --fp-border: rgba(15, 23, 42, 0.1);
    --fp-border-strong: rgba(15, 23, 42, 0.18);
    --fp-shadow-sm: 0 4px 20px rgba(15, 23, 42, 0.04);
    --fp-shadow-md: 0 18px 44px rgba(15, 23, 42, 0.08);
    --fp-shadow-lg: 0 24px 60px rgba(15, 23, 42, 0.14);

    /* Architectural Chrome & Contrast Bands (Original uses deep navy) */
    --fp-topbar-bg: #071320;
    --fp-topbar-text: #cbd5e1;
    --fp-topbar-border: rgba(255, 255, 255, 0.1);
    --fp-topbar-pill-bg: rgba(255, 255, 255, 0.07);
    --fp-topbar-pill-text: #f8fafc;

    --fp-header-bg: rgba(12, 32, 49, 0.94);
    --fp-header-text: #ffffff;
    --fp-header-muted: #cbd5e1;
    --fp-header-border: rgba(255, 255, 255, 0.1);

    --fp-drawer-bg: #071320;
    --fp-drawer-text: #f8fafc;
    --fp-drawer-muted: #94a3b8;
    --fp-drawer-border: rgba(255, 255, 255, 0.1);

    /* Showcase Band (#fp-projects) */
    --fp-showcase-bg: #071320;
    --fp-showcase-card: #0f2438;
    --fp-showcase-text: #f8fafc;
    --fp-showcase-muted: #cbd5e1;
    --fp-showcase-border: rgba(255, 255, 255, 0.11);
    --fp-showcase-chip-bg: rgba(255, 255, 255, 0.08);

    /* Estimator Readout Card */
    --fp-readout-bg: #0c2031;
    --fp-readout-surface: rgba(255, 255, 255, 0.07);
    --fp-readout-text: #ffffff;
    --fp-readout-muted: #cbd5e1;
    --fp-readout-border: rgba(255, 255, 255, 0.12);

    /* Footer */
    --fp-footer-bg: #071320;
    --fp-footer-text: #cbd5e1;
    --fp-footer-heading: #ffffff;
    --fp-footer-muted: #94a3b8;
    --fp-footer-border: rgba(255, 255, 255, 0.1);

    /* Step / Avatar contrast badge */
    --fp-badge-dark-bg: #0c2031;
    --fp-badge-dark-text: #ffffff;

    /* Success semantic state */
    --fp-success-bg: #ecfdf5;
    --fp-success-border: #86efac;
    --fp-success-icon-bg: #d1fae5;
    --fp-success-icon-color: #059669;

    color: var(--fp-text-primary);
    background-color: var(--fp-bg-page);
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    overflow-x: clip;
    line-height: 1.6;
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  .fp-site * {
    box-sizing: border-box;
  }

  .fp-site a {
    text-decoration: none;
    color: inherit;
  }

  .fp-site :is(a, button, input, select, textarea, [tabindex]):focus-visible {
    outline: 2px solid var(--fp-accent);
    outline-offset: 2px;
  }

  .fp-sr-only {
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

  .fp-wrap {
    width: min(1320px, calc(100% - 64px));
    margin-inline: auto;
  }

  @media (max-width: 640px) {
    .fp-wrap {
      width: calc(100% - 32px);
    }
  }

  /* Animations */
  @keyframes fpPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.15); opacity: 0.65; }
  }

  @keyframes fpFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes fpModalPop {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .fp-pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #10b981;
    box-shadow: 0 0 10px rgba(16, 185, 129, 0.75);
    animation: fpPulse 2.2s infinite;
    display: inline-block;
    flex-shrink: 0;
  }

  /* ==========================================================================
     1. TOP BUILDER STATUS BAR
     ========================================================================== */
  .fp-topbar {
    background: var(--fp-topbar-bg);
    color: var(--fp-topbar-text);
    border-bottom: 1px solid var(--fp-topbar-border);
    font-size: 0.8125rem;
    padding: 9px 0;
    transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
  }

  .fp-topbar-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .fp-topbar-left,
  .fp-topbar-right {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
  }

  .fp-topbar-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--fp-topbar-pill-bg);
    border: 1px solid var(--fp-topbar-border);
    padding: 3px 11px;
    border-radius: 9999px;
    color: var(--fp-topbar-pill-text);
    font-weight: 600;
    font-size: 0.75rem;
  }

  .fp-topbar-region {
    font-size: 0.75rem;
    opacity: 0.85;
  }

  .fp-topbar-studio {
    font-size: 0.75rem;
    font-weight: 600;
    opacity: 0.85;
  }

  .fp-topbar-phone {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8125rem;
    font-weight: 800;
    color: var(--fp-accent-bright);
    transition: opacity 0.2s ease;
  }

  .fp-topbar-phone:hover {
    opacity: 0.85;
  }

  /* ==========================================================================
     2. STICKY HEADER & MOBILE DRAWER
     ========================================================================== */
  .fp-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: var(--fp-header-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--fp-header-border);
    color: var(--fp-header-text);
    transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .fp-header.is-scrolled {
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }

  .fp-nav {
    height: 78px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .fp-logo {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-size: 1.2rem;
    font-weight: 800;
    color: var(--fp-header-text);
    letter-spacing: -0.02em;
    flex-shrink: 0;
  }

  .fp-logo-mark {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--fp-accent) 0%, var(--fp-accent-hover) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 1.35rem;
    font-weight: 900;
    box-shadow: 0 4px 14px var(--fp-accent-glow);
    flex-shrink: 0;
  }

  .fp-logo-text {
    line-height: 1.08;
  }

  .fp-logo-text span {
    color: var(--fp-accent-bright);
    font-weight: 600;
    font-size: 0.92rem;
  }

  .fp-nav-links {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .fp-nav-links a {
    color: var(--fp-header-muted);
    font-size: 0.875rem;
    font-weight: 600;
    transition: color 0.2s ease;
    position: relative;
    padding: 8px 0;
    white-space: nowrap;
  }

  .fp-nav-links a:hover,
  .fp-nav-links a.active {
    color: var(--fp-header-text);
  }

  .fp-nav-links a.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--fp-accent);
    border-radius: 2px;
  }

  .fp-nav-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
  }

  .fp-hamburger {
    display: none;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: var(--fp-topbar-pill-bg);
    border: 1px solid var(--fp-header-border);
    color: var(--fp-header-text);
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .fp-mobile-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(2, 6, 23, 0.62);
    backdrop-filter: blur(4px);
    z-index: 98;
    animation: fpFadeIn 0.2s ease;
  }

  .fp-mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(360px, 88vw);
    background: var(--fp-drawer-bg);
    color: var(--fp-drawer-text);
    border-left: 1px solid var(--fp-drawer-border);
    z-index: 99;
    display: flex;
    flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease;
  }

  .fp-mobile-drawer.is-open {
    transform: translateX(0);
    box-shadow: -20px 0 60px rgba(0, 0, 0, 0.45);
  }

  .fp-mobile-drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 22px;
    border-bottom: 1px solid var(--fp-drawer-border);
  }

  .fp-mobile-drawer .fp-logo {
    color: var(--fp-drawer-text);
  }

  .fp-drawer-close {
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: transparent;
    border: 1px solid var(--fp-drawer-border);
    color: var(--fp-drawer-text);
    cursor: pointer;
  }

  .fp-mobile-nav {
    flex: 1;
    overflow-y: auto;
    padding: 12px 0;
    display: flex;
    flex-direction: column;
  }

  .fp-mobile-nav-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 24px;
    font-size: 0.975rem;
    font-weight: 700;
    color: var(--fp-drawer-muted);
    border-bottom: 1px solid var(--fp-drawer-border);
    transition: background-color 0.18s ease, color 0.18s ease;
  }

  .fp-mobile-nav-link:hover,
  .fp-mobile-nav-link.active {
    color: var(--fp-drawer-text);
    background: var(--fp-accent-soft);
  }

  .fp-mobile-nav-link.active {
    color: var(--fp-accent-bright);
    border-left: 3px solid var(--fp-accent);
    padding-left: 21px;
  }

  .fp-mobile-drawer-footer {
    padding: 20px 22px;
    border-top: 1px solid var(--fp-drawer-border);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .fp-mobile-contact-info {
    display: flex;
    justify-content: center;
  }

  .fp-mobile-phone {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--fp-accent-bright);
  }

  /* ==========================================================================
     BUTTONS
     ========================================================================== */
  .fp-btn {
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

  .fp-btn-full {
    width: 100%;
  }

  .fp-btn-primary {
    background: var(--fp-accent);
    color: #ffffff;
    box-shadow: 0 6px 20px var(--fp-accent-glow);
  }

  .fp-btn-primary:hover {
    background: var(--fp-accent-hover);
    transform: translateY(-2px);
    box-shadow: 0 10px 26px var(--fp-accent-glow);
  }

  .fp-btn-hero-outline {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.35);
    backdrop-filter: blur(8px);
  }

  .fp-btn-hero-outline:hover {
    background: rgba(255, 255, 255, 0.16);
    border-color: #ffffff;
    transform: translateY(-2px);
  }

  .fp-btn-secondary {
    background: var(--fp-bg-subtle);
    color: var(--fp-text-primary);
    border: 1px solid var(--fp-border-strong);
  }

  .fp-btn-secondary:hover {
    background: var(--fp-bg-hover);
    transform: translateY(-1px);
  }

  .fp-btn-sm {
    padding: 10px 18px;
    font-size: 0.8125rem;
  }

  .fp-btn-lg {
    padding: 15px 30px;
    font-size: 1rem;
  }

  /* ==========================================================================
     3. HERO SECTION
     ========================================================================== */
  .fp-hero {
    position: relative;
    min-height: 620px;
    display: flex;
    align-items: center;
    color: #ffffff;
    overflow: hidden;
    background: #071320;
    padding: 76px 0;
  }

  .fp-hero-bg-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.02);
  }

  .fp-hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      95deg,
      rgba(7, 19, 32, 0.94) 0%,
      rgba(7, 19, 32, 0.82) 48%,
      rgba(7, 19, 32, 0.45) 82%,
      rgba(7, 19, 32, 0.3) 100%
    );
  }

  .fp-hero-grid {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
    gap: 40px;
    align-items: end;
  }

  .fp-hero-content {
    max-width: 680px;
  }

  .fp-hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.22);
    backdrop-filter: blur(8px);
    color: #ffffff;
    font-size: 0.75rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 7px 14px;
    border-radius: 9999px;
    margin-bottom: 22px;
  }

  .fp-hero-eyebrow svg {
    color: var(--fp-accent-bright);
  }

  .fp-hero-title {
    font-size: clamp(2.5rem, 4.4vw, 4.1rem);
    font-weight: 900;
    line-height: 1.07;
    letter-spacing: -0.035em;
    margin: 0 0 22px;
    color: #ffffff;
  }

  .fp-hero-title span {
    color: var(--fp-accent-bright);
  }

  .fp-hero-desc {
    font-size: 1.075rem;
    color: #e2e8f0;
    line-height: 1.72;
    margin: 0 0 34px;
    max-width: 600px;
  }

  .fp-hero-actions {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
  }

  .fp-hero-aside {
    display: flex;
    justify-content: flex-end;
  }

  .fp-hero-proof-card {
    width: 100%;
    max-width: 390px;
    background: rgba(7, 19, 32, 0.84);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 18px;
    padding: 22px;
    box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
  }

  .fp-hero-proof-top {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-bottom: 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    margin-bottom: 16px;
  }

  .fp-hero-proof-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: var(--fp-accent-soft);
    border: 1px solid var(--fp-accent-border);
    color: var(--fp-accent-bright);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .fp-hero-proof-title {
    font-size: 0.9375rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.25;
  }

  .fp-hero-proof-sub {
    font-size: 0.75rem;
    color: #cbd5e1;
    margin-top: 2px;
  }

  .fp-hero-proof-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .fp-hero-proof-metrics > div {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    padding: 10px 8px;
    text-align: center;
  }

  .fp-hero-proof-metrics strong {
    display: block;
    font-size: 0.875rem;
    font-weight: 800;
    color: #ffffff;
  }

  .fp-hero-proof-metrics span {
    display: block;
    font-size: 0.6875rem;
    color: #cbd5e1;
    margin-top: 2px;
  }

  /* ==========================================================================
     4. STATS RIBBON
     ========================================================================== */
  .fp-stats-ribbon {
    background: var(--fp-bg-card);
    border-bottom: 1px solid var(--fp-border);
    box-shadow: var(--fp-shadow-sm);
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .fp-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
  }

  .fp-stat-cell {
    padding: 28px 24px;
    display: flex;
    align-items: center;
    gap: 16px;
    border-right: 1px solid var(--fp-border);
  }

  .fp-stat-cell:last-child {
    border-right: none;
  }

  .fp-stat-icon {
    width: 50px;
    height: 50px;
    border-radius: 12px;
    background: var(--fp-accent-soft);
    color: var(--fp-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .fp-stat-info h3 {
    font-size: 1.75rem;
    font-weight: 900;
    color: var(--fp-text-primary);
    line-height: 1;
    margin: 0 0 4px;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
  }

  .fp-stat-info p {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--fp-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin: 0;
  }

  /* ==========================================================================
     SECTION LAYOUT COMMON
     ========================================================================== */
  .fp-section {
    padding: 92px 0;
    background: var(--fp-bg-page);
    color: var(--fp-text-primary);
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  .fp-section-alt {
    background: var(--fp-bg-alt);
  }

  .fp-section-showcase {
    background: var(--fp-showcase-bg);
    color: var(--fp-showcase-text);
  }

  .fp-section-head {
    text-align: center;
    max-width: 680px;
    margin: 0 auto 54px;
  }

  .fp-eyebrow-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.78rem;
    font-weight: 800;
    color: var(--fp-accent);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 12px;
  }

  .fp-section-showcase .fp-eyebrow-tag {
    color: var(--fp-accent-bright);
  }

  .fp-section-title {
    font-size: clamp(1.9rem, 3.1vw, 2.65rem);
    font-weight: 900;
    letter-spacing: -0.03em;
    line-height: 1.14;
    margin: 0 0 14px;
    color: var(--fp-text-primary);
  }

  .fp-section-showcase .fp-section-title {
    color: var(--fp-showcase-text);
  }

  .fp-section-desc {
    font-size: 1.025rem;
    color: var(--fp-text-muted);
    line-height: 1.7;
    margin: 0;
  }

  .fp-section-showcase .fp-section-desc {
    color: var(--fp-showcase-muted);
  }

  /* ==========================================================================
     5. SERVICES GRID (6-card 3x2 balanced grid)
     ========================================================================== */
  .fp-services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  .fp-service-card {
    background: var(--fp-bg-card);
    border-radius: 18px;
    border: 1px solid var(--fp-border);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: var(--fp-shadow-sm);
    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
  }

  .fp-service-card:hover {
    transform: translateY(-5px);
    border-color: var(--fp-accent-border);
    box-shadow: var(--fp-shadow-md);
  }

  .fp-service-img-wrap {
    position: relative;
    height: 215px;
    overflow: hidden;
    background: var(--fp-bg-subtle);
  }

  .fp-service-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .fp-service-card:hover .fp-service-img-wrap img {
    transform: scale(1.05);
  }

  .fp-service-badge {
    position: absolute;
    top: 14px;
    left: 14px;
    background: rgba(7, 19, 32, 0.86);
    backdrop-filter: blur(8px);
    color: #ffffff;
    padding: 5px 11px;
    border-radius: 7px;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .fp-service-body {
    padding: 24px 26px 26px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .fp-service-title-row {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-bottom: 12px;
  }

  .fp-service-icon-pill {
    width: 34px;
    height: 34px;
    border-radius: 9px;
    background: var(--fp-accent-soft);
    color: var(--fp-accent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .fp-service-body h3 {
    font-size: 1.2rem;
    font-weight: 800;
    color: var(--fp-text-primary);
    margin: 0;
    line-height: 1.25;
  }

  .fp-service-body p {
    color: var(--fp-text-muted);
    font-size: 0.9125rem;
    line-height: 1.62;
    margin: 0 0 18px;
  }

  .fp-service-bullets {
    list-style: none;
    padding: 0;
    margin: 0 0 22px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    font-size: 0.85rem;
    color: var(--fp-text-secondary);
  }

  .fp-service-bullets li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }

  .fp-service-bullets li svg {
    color: var(--fp-accent);
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    margin-top: 3px;
  }

  .fp-service-cta {
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid var(--fp-border);
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.875rem;
    font-weight: 800;
    color: var(--fp-accent);
    transition: gap 0.2s ease, color 0.2s ease;
  }

  .fp-service-cta:hover {
    color: var(--fp-accent-hover);
    gap: 11px;
  }

  /* ==========================================================================
     6. INTERACTIVE PRE-CON COST ESTIMATOR
     ========================================================================== */
  .fp-estimator-card {
    background: var(--fp-bg-card);
    border-radius: 24px;
    border: 1px solid var(--fp-border);
    box-shadow: var(--fp-shadow-md);
    padding: 40px;
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .fp-estimator-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.22fr) minmax(300px, 0.78fr);
    gap: 40px;
    align-items: stretch;
  }

  .fp-estimator-controls {
    display: flex;
    flex-direction: column;
    gap: 26px;
    justify-content: center;
  }

  .fp-control-label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }

  .fp-control-label-row .fp-control-label {
    margin-bottom: 0;
  }

  .fp-control-label {
    font-size: 0.8125rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--fp-text-primary);
    margin-bottom: 12px;
  }

  .fp-sqft-readout {
    font-size: 0.9375rem;
    font-weight: 800;
    color: var(--fp-accent);
    background: var(--fp-accent-soft);
    border: 1px solid var(--fp-accent-border);
    padding: 3px 11px;
    border-radius: 9999px;
    font-variant-numeric: tabular-nums;
  }

  .fp-slider-wrap {
    margin-bottom: 14px;
  }

  .fp-range-slider {
    width: 100%;
    height: 8px;
    border-radius: 9999px;
    background: var(--fp-bg-hover);
    accent-color: var(--fp-accent);
    cursor: pointer;
  }

  .fp-slider-scale {
    display: flex;
    justify-content: space-between;
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--fp-text-muted);
    margin-top: 6px;
  }

  .fp-chips-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 11px;
  }

  .fp-chips-compact {
    grid-template-columns: repeat(4, 1fr);
  }

  .fp-chips-3 {
    grid-template-columns: repeat(3, 1fr);
  }

  .fp-chip-btn {
    background: var(--fp-bg-subtle);
    border: 1.5px solid var(--fp-border);
    border-radius: 12px;
    padding: 13px 15px;
    text-align: left;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .fp-chip-sm {
    padding: 10px 12px;
    align-items: center;
    text-align: center;
  }

  .fp-chip-btn:hover {
    border-color: var(--fp-accent-border);
    background: var(--fp-bg-hover);
  }

  .fp-chip-btn.is-active {
    background: var(--fp-accent-soft);
    border-color: var(--fp-accent);
    box-shadow: 0 0 0 1px var(--fp-accent);
  }

  .fp-chip-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
  }

  .fp-chip-check {
    color: var(--fp-accent);
    flex-shrink: 0;
  }

  .fp-chip-title {
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--fp-text-primary);
    line-height: 1.25;
  }

  .fp-chip-sub {
    font-size: 0.75rem;
    color: var(--fp-text-muted);
  }

  .fp-estimator-display {
    background: var(--fp-readout-bg);
    color: var(--fp-readout-text);
    border: 1px solid var(--fp-readout-border);
    border-radius: 20px;
    padding: 32px 28px;
    text-align: center;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .fp-estimator-display::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--fp-accent), var(--fp-accent-bright));
  }

  .fp-est-kicker {
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--fp-accent-bright);
  }

  .fp-price-val {
    font-size: clamp(1.9rem, 2.7vw, 2.5rem);
    font-weight: 900;
    color: var(--fp-readout-text);
    margin: 12px 0 4px;
    letter-spacing: -0.03em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  .fp-price-val span {
    color: var(--fp-accent-bright);
  }

  .fp-price-exact {
    font-size: 0.8125rem;
    color: var(--fp-readout-muted);
    font-variant-numeric: tabular-nums;
    margin-bottom: 18px;
  }

  .fp-est-summary-pills {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 18px;
  }

  .fp-est-pill {
    background: var(--fp-readout-surface);
    border: 1px solid var(--fp-readout-border);
    border-radius: 10px;
    padding: 10px 12px;
    text-align: center;
  }

  .fp-est-pill span {
    display: block;
    font-size: 0.6875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--fp-readout-muted);
  }

  .fp-est-pill strong {
    display: block;
    font-size: 0.9rem;
    font-weight: 800;
    color: var(--fp-readout-text);
    margin-top: 2px;
  }

  .fp-included-list {
    list-style: none;
    text-align: left;
    margin: 0 0 24px;
    padding: 16px 0;
    border-top: 1px solid var(--fp-readout-border);
    border-bottom: 1px solid var(--fp-readout-border);
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 0.84rem;
    color: var(--fp-readout-muted);
  }

  .fp-included-list li {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .fp-included-list li svg {
    color: var(--fp-accent-bright);
    flex-shrink: 0;
  }

  .fp-est-footnote {
    font-size: 0.72rem;
    color: var(--fp-readout-muted);
    margin: 12px 0 0;
    opacity: 0.85;
  }

  /* ==========================================================================
     7. FILTERABLE PROJECTS GALLERY
     ========================================================================== */
  .fp-projects-tabs {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 42px;
  }

  .fp-tab-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--fp-showcase-chip-bg);
    border: 1px solid var(--fp-showcase-border);
    color: var(--fp-showcase-muted);
    padding: 9px 18px;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  }

  .fp-tab-btn:hover {
    color: var(--fp-showcase-text);
    border-color: var(--fp-accent-border);
  }

  .fp-tab-btn.is-active {
    background: var(--fp-accent);
    border-color: var(--fp-accent);
    color: #ffffff;
    box-shadow: 0 6px 18px var(--fp-accent-glow);
  }

  .fp-tab-count {
    font-size: 0.72rem;
    font-weight: 800;
    padding: 1px 7px;
    border-radius: 9999px;
    background: rgba(128, 128, 128, 0.22);
  }

  .fp-tab-btn.is-active .fp-tab-count {
    background: rgba(255, 255, 255, 0.22);
    color: #ffffff;
  }

  .fp-projects-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 26px;
  }

  .fp-projects-grid.is-two-col {
    grid-template-columns: repeat(2, minmax(0, 480px));
    justify-content: center;
  }

  .fp-project-card {
    background: var(--fp-showcase-card);
    border: 1px solid var(--fp-showcase-border);
    border-radius: 18px;
    overflow: hidden;
    display: flex;
    transition: transform 0.28s ease, border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
  }

  .fp-project-card:hover {
    transform: translateY(-5px);
    border-color: var(--fp-accent);
    box-shadow: var(--fp-shadow-lg);
  }

  .fp-project-card-btn {
    width: 100%;
    padding: 0;
    margin: 0;
    border: none;
    background: transparent;
    color: inherit;
    text-align: left;
    font: inherit;
    cursor: pointer;
    display: flex;
    flex-direction: column;
  }

  .fp-project-thumb {
    position: relative;
    height: 235px;
    width: 100%;
    overflow: hidden;
  }

  .fp-project-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .fp-project-card:hover .fp-project-thumb img {
    transform: scale(1.06);
  }

  .fp-project-type-tag {
    position: absolute;
    top: 14px;
    left: 14px;
    background: rgba(7, 19, 32, 0.88);
    backdrop-filter: blur(8px);
    color: var(--fp-accent-bright);
    padding: 5px 10px;
    border-radius: 6px;
    font-size: 0.6875rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .fp-project-inspect-pill {
    position: absolute;
    bottom: 14px;
    right: 14px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: rgba(7, 19, 32, 0.85);
    backdrop-filter: blur(8px);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.18);
    padding: 5px 11px;
    border-radius: 9999px;
    font-size: 0.72rem;
    font-weight: 700;
    opacity: 0.92;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .fp-project-card:hover .fp-project-inspect-pill {
    background: var(--fp-accent);
    border-color: var(--fp-accent);
    transform: translateX(2px);
  }

  .fp-project-body {
    padding: 22px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .fp-project-loc {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.8125rem;
    color: var(--fp-showcase-muted);
    margin-bottom: 8px;
  }

  .fp-project-loc svg {
    color: var(--fp-accent-bright);
    flex-shrink: 0;
  }

  .fp-project-body h3 {
    font-size: 1.18rem;
    font-weight: 800;
    color: var(--fp-showcase-text);
    margin: 0 0 8px;
    line-height: 1.25;
  }

  .fp-project-desc {
    font-size: 0.865rem;
    color: var(--fp-showcase-muted);
    line-height: 1.6;
    margin: 0 0 18px;
  }

  .fp-project-spec-chips {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid var(--fp-showcase-border);
  }

  .fp-spec-badge {
    background: var(--fp-showcase-chip-bg);
    border: 1px solid var(--fp-showcase-border);
    padding: 3px 9px;
    border-radius: 6px;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--fp-showcase-muted);
  }

  /* ==========================================================================
     8. 5-STEP PROCESS ROADMAP
     ========================================================================== */
  .fp-process-wrap {
    position: relative;
  }

  .fp-process-track {
    position: absolute;
    top: 44px;
    left: 60px;
    right: 60px;
    height: 2px;
    background: linear-gradient(90deg, var(--fp-accent-border), var(--fp-border-strong), var(--fp-accent-border));
    z-index: 0;
  }

  .fp-process-grid {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 20px;
  }

  .fp-process-card {
    background: var(--fp-bg-card);
    border: 1px solid var(--fp-border);
    border-radius: 16px;
    padding: 24px 20px;
    box-shadow: var(--fp-shadow-sm);
    transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background-color 0.25s ease;
  }

  .fp-process-card:hover {
    transform: translateY(-4px);
    border-color: var(--fp-accent);
    box-shadow: var(--fp-shadow-md);
  }

  .fp-process-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 18px;
  }

  .fp-step-num {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: var(--fp-badge-dark-bg);
    color: var(--fp-badge-dark-text);
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8125rem;
    letter-spacing: 0.03em;
  }

  .fp-step-duration {
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--fp-text-muted);
    background: var(--fp-bg-subtle);
    border: 1px solid var(--fp-border);
    padding: 3px 8px;
    border-radius: 9999px;
  }

  .fp-process-icon {
    color: var(--fp-accent);
    margin-bottom: 12px;
  }

  .fp-process-card h3 {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--fp-text-primary);
    margin: 0 0 8px;
    line-height: 1.3;
  }

  .fp-process-card p {
    font-size: 0.835rem;
    color: var(--fp-text-muted);
    line-height: 1.58;
    margin: 0;
  }

  /* ==========================================================================
     9. DIGITAL DOCUMENTATION / OWNER PORTAL
     ========================================================================== */
  .fp-doc-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: center;
  }

  .fp-doc-lead {
    font-size: 1.025rem;
    color: var(--fp-text-muted);
    line-height: 1.75;
    margin: 0 0 28px;
  }

  .fp-doc-checklist {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .fp-doc-checklist li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--fp-text-secondary);
  }

  .fp-doc-checklist li svg {
    color: var(--fp-accent);
    flex-shrink: 0;
    margin-top: 2px;
  }

  .fp-doc-media {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid var(--fp-border);
    box-shadow: var(--fp-shadow-lg);
    background: var(--fp-bg-card);
  }

  .fp-doc-media img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
  }

  .fp-doc-badge-bar {
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(7, 19, 32, 0.88);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 12px;
    padding: 12px 16px;
    color: #f8fafc;
    font-size: 0.8rem;
    font-weight: 700;
  }

  /* ==========================================================================
     10. TESTIMONIALS
     ========================================================================== */
  .fp-testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  .fp-testimonial-card {
    background: var(--fp-bg-card);
    border: 1px solid var(--fp-border);
    border-radius: 20px;
    padding: 30px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: var(--fp-shadow-sm);
    transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
  }

  .fp-testimonial-card:hover {
    transform: translateY(-3px);
    border-color: var(--fp-accent-border);
  }

  .fp-testimonial-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 16px;
  }

  .fp-stars-row {
    display: flex;
    gap: 3px;
    color: var(--fp-accent-bright);
  }

  .fp-verified-tag {
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--fp-text-muted);
    background: var(--fp-bg-subtle);
    border: 1px solid var(--fp-border);
    padding: 3px 9px;
    border-radius: 9999px;
  }

  .fp-quote-copy {
    font-size: 0.95rem;
    color: var(--fp-text-primary);
    line-height: 1.72;
    font-style: italic;
    margin: 0 0 24px;
  }

  .fp-author-row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-top: 16px;
    border-top: 1px solid var(--fp-border);
  }

  .fp-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--fp-accent-soft);
    border: 1.5px solid var(--fp-accent-border);
    color: var(--fp-accent);
    font-weight: 800;
    font-size: 0.875rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .fp-author-name {
    font-size: 0.9125rem;
    font-weight: 800;
    color: var(--fp-text-primary);
    margin: 0;
  }

  .fp-author-place {
    font-size: 0.78rem;
    color: var(--fp-text-muted);
    margin: 2px 0 0;
  }

  /* ==========================================================================
     11. CONSULTATION & QUOTE REQUEST FORM
     ========================================================================== */
  .fp-form-wrapper {
    background: var(--fp-bg-card);
    border: 1px solid var(--fp-border);
    border-radius: 24px;
    padding: 46px;
    box-shadow: var(--fp-shadow-md);
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .fp-form-grid {
    display: grid;
    grid-template-columns: 0.88fr 1.12fr;
    gap: 52px;
    align-items: start;
  }

  .fp-contact-heading {
    font-size: clamp(1.9rem, 3vw, 2.5rem);
    font-weight: 900;
    color: var(--fp-text-primary);
    line-height: 1.14;
    letter-spacing: -0.03em;
    margin: 0 0 18px;
  }

  .fp-contact-heading span {
    color: var(--fp-accent);
  }

  .fp-contact-lead {
    font-size: 0.975rem;
    color: var(--fp-text-muted);
    line-height: 1.7;
    margin: 0 0 24px;
  }

  .fp-contact-perks {
    list-style: none;
    padding: 0;
    margin: 0 0 28px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .fp-contact-perks li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--fp-text-secondary);
  }

  .fp-contact-perks li svg {
    color: var(--fp-accent);
    flex-shrink: 0;
  }

  .fp-phone-callout {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 18px;
    border-radius: 14px;
    background: var(--fp-bg-subtle);
    border: 1px solid var(--fp-border);
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .fp-phone-callout:hover {
    border-color: var(--fp-accent-border);
    background: var(--fp-bg-hover);
  }

  .fp-phone-callout-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: var(--fp-accent-soft);
    color: var(--fp-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .fp-phone-callout-label {
    font-size: 0.75rem;
    color: var(--fp-text-muted);
    font-weight: 600;
  }

  .fp-phone-callout-num {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--fp-text-primary);
  }

  .fp-scope-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--fp-accent-soft);
    border: 1px solid var(--fp-accent-border);
    color: var(--fp-text-primary);
    font-size: 0.825rem;
    font-weight: 600;
    margin-bottom: 18px;
  }

  .fp-scope-banner svg {
    color: var(--fp-accent);
    flex-shrink: 0;
  }

  .fp-scope-banner button {
    margin-left: auto;
    background: transparent;
    border: none;
    color: var(--fp-text-muted);
    cursor: pointer;
    padding: 2px;
    display: inline-flex;
  }

  .fp-form-row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .fp-field-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 18px;
  }

  .fp-field-group label {
    font-size: 0.78rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.045em;
    color: var(--fp-text-secondary);
  }

  .fp-input,
  .fp-select,
  .fp-textarea {
    width: 100%;
    background: var(--fp-bg-subtle);
    border: 1.5px solid var(--fp-border);
    border-radius: 10px;
    padding: 12px 15px;
    font-size: 0.9375rem;
    font-family: inherit;
    color: var(--fp-text-primary);
    outline: none;
    transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  }

  .fp-input::placeholder,
  .fp-textarea::placeholder {
    color: var(--fp-text-muted);
    opacity: 0.8;
  }

  .fp-input:focus,
  .fp-select:focus,
  .fp-textarea:focus {
    border-color: var(--fp-accent);
    background: var(--fp-bg-card);
    box-shadow: 0 0 0 3px var(--fp-accent-soft);
  }

  .fp-select option {
    background: var(--fp-bg-card);
    color: var(--fp-text-primary);
  }

  /* Functional Dropzone */
  .fp-dropzone {
    border: 2px dashed var(--fp-border-strong);
    border-radius: 14px;
    padding: 22px 18px;
    text-align: center;
    background: var(--fp-bg-subtle);
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .fp-dropzone:hover,
  .fp-dropzone.is-dragging {
    border-color: var(--fp-accent);
    background: var(--fp-accent-soft);
  }

  .fp-dropzone.has-file {
    border-style: solid;
    border-color: var(--fp-accent-border);
    text-align: left;
    padding: 14px 16px;
  }

  .fp-dropzone-icon {
    color: var(--fp-accent);
    margin: 0 auto 8px;
    display: block;
  }

  .fp-dropzone-title {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--fp-text-secondary);
    margin: 0;
  }

  .fp-dropzone-title span {
    color: var(--fp-accent);
    text-decoration: underline;
    font-weight: 700;
  }

  .fp-dropzone-hint {
    font-size: 0.75rem;
    color: var(--fp-text-muted);
    margin: 4px 0 0;
  }

  .fp-dropzone-file {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .fp-dropzone-file-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .fp-dropzone-file-meta svg {
    color: var(--fp-accent);
    flex-shrink: 0;
  }

  .fp-dropzone-file-meta strong {
    display: block;
    font-size: 0.875rem;
    color: var(--fp-text-primary);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .fp-dropzone-file-meta span {
    display: block;
    font-size: 0.75rem;
    color: var(--fp-text-muted);
  }

  .fp-dropzone-remove {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    border: 1px solid var(--fp-border);
    background: var(--fp-bg-card);
    color: var(--fp-text-muted);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
  }

  .fp-dropzone-remove:hover {
    color: var(--fp-text-primary);
    border-color: var(--fp-accent-border);
  }

  .fp-success-box {
    background: var(--fp-success-bg);
    border: 1px solid var(--fp-success-border);
    border-radius: 18px;
    padding: 36px 28px;
    text-align: center;
    animation: fpFadeIn 0.25s ease;
  }

  .fp-success-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--fp-success-icon-bg);
    color: var(--fp-success-icon-color);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
  }

  .fp-success-box h3 {
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--fp-text-primary);
    margin: 0 0 10px;
  }

  .fp-success-box p {
    font-size: 0.925rem;
    color: var(--fp-text-secondary);
    margin: 0 0 24px;
    line-height: 1.65;
  }

  /* ==========================================================================
     12. FAQ ACCORDION
     ========================================================================== */
  .fp-faq-list {
    max-width: 840px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .fp-faq-card {
    background: var(--fp-bg-card);
    border: 1px solid var(--fp-border);
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.2s ease, background-color 0.25s ease, box-shadow 0.2s ease;
  }

  .fp-faq-card.is-open {
    border-color: var(--fp-accent);
    box-shadow: var(--fp-shadow-sm);
  }

  .fp-faq-btn {
    width: 100%;
    padding: 20px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: transparent;
    border: none;
    font-size: 1.02rem;
    font-weight: 800;
    color: var(--fp-text-primary);
    cursor: pointer;
    text-align: left;
    gap: 16px;
  }

  .fp-faq-btn svg {
    color: var(--fp-accent);
    transition: transform 0.28s ease;
    flex-shrink: 0;
  }

  .fp-faq-card.is-open .fp-faq-btn svg {
    transform: rotate(180deg);
  }

  .fp-faq-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.28s ease;
  }

  .fp-faq-card.is-open .fp-faq-panel {
    grid-template-rows: 1fr;
  }

  .fp-faq-body {
    overflow: hidden;
    padding: 0 24px;
    color: var(--fp-text-muted);
    font-size: 0.9375rem;
    line-height: 1.72;
  }

  .fp-faq-card.is-open .fp-faq-body {
    padding-bottom: 22px;
  }

  /* ==========================================================================
     13. FOOTER (extra bottom clearance for floating ShowcaseToolbar)
     ========================================================================== */
  .fp-footer {
    background: var(--fp-footer-bg);
    color: var(--fp-footer-text);
    border-top: 1px solid var(--fp-footer-border);
    padding: 76px 0 98px;
    transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
  }

  .fp-footer-logo {
    color: var(--fp-footer-heading);
    margin-bottom: 16px;
  }

  .fp-footer-grid {
    display: grid;
    grid-template-columns: 1.35fr 0.9fr 0.9fr 1.25fr;
    gap: 44px;
    margin-bottom: 52px;
  }

  .fp-footer-about {
    font-size: 0.885rem;
    color: var(--fp-footer-muted);
    line-height: 1.68;
    margin: 0 0 18px;
    max-width: 340px;
  }

  .fp-footer-license {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 800;
    color: var(--fp-accent-bright);
    background: var(--fp-accent-soft);
    border: 1px solid var(--fp-accent-border);
    padding: 5px 11px;
    border-radius: 8px;
  }

  .fp-footer-col h4 {
    font-size: 0.84rem;
    font-weight: 800;
    color: var(--fp-footer-heading);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin: 0 0 18px;
  }

  .fp-footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 11px;
    font-size: 0.875rem;
    color: var(--fp-footer-muted);
  }

  .fp-footer-links a:hover {
    color: var(--fp-accent-bright);
  }

  .fp-footer-contact-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 0.875rem;
    color: var(--fp-footer-text);
  }

  .fp-footer-contact-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    transition: color 0.2s ease;
  }

  .fp-footer-contact-item svg {
    color: var(--fp-accent-bright);
    flex-shrink: 0;
    margin-top: 3px;
  }

  a.fp-footer-contact-item:hover {
    color: var(--fp-accent-bright);
  }

  .fp-footer-bottom {
    padding-top: 28px;
    border-top: 1px solid var(--fp-footer-border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 0.8125rem;
    color: var(--fp-footer-muted);
  }

  .fp-footer-legal {
    display: flex;
    align-items: center;
    gap: 22px;
    flex-wrap: wrap;
  }

  .fp-footer-legal a:hover {
    color: var(--fp-footer-heading);
  }

  /* ==========================================================================
     PROJECT CASE STUDY MODAL
     ========================================================================== */
  .fp-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 110;
    background: rgba(2, 6, 23, 0.72);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fpFadeIn 0.2s ease;
  }

  .fp-modal-card {
    position: relative;
    width: min(760px, 100%);
    max-height: 90vh;
    overflow-y: auto;
    background: var(--fp-bg-card);
    color: var(--fp-text-primary);
    border: 1px solid var(--fp-border-strong);
    border-radius: 22px;
    box-shadow: 0 32px 80px rgba(0, 0, 0, 0.45);
    animation: fpModalPop 0.24s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .fp-modal-close {
    position: absolute;
    top: 14px;
    right: 14px;
    z-index: 5;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.24);
    background: rgba(7, 19, 32, 0.78);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .fp-modal-close:hover {
    background: var(--fp-accent);
  }

  .fp-modal-media {
    position: relative;
    height: 290px;
    overflow: hidden;
  }

  .fp-modal-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .fp-modal-body {
    padding: 28px 30px 30px;
  }

  .fp-modal-meta {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: wrap;
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--fp-text-muted);
    margin-bottom: 10px;
  }

  .fp-modal-meta span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .fp-modal-meta svg {
    color: var(--fp-accent);
  }

  .fp-modal-body h3 {
    font-size: 1.55rem;
    font-weight: 900;
    color: var(--fp-text-primary);
    margin: 0 0 10px;
    letter-spacing: -0.02em;
  }

  .fp-modal-desc {
    font-size: 0.95rem;
    color: var(--fp-text-secondary);
    line-height: 1.68;
    margin: 0 0 22px;
  }

  .fp-modal-highlights {
    background: var(--fp-bg-subtle);
    border: 1px solid var(--fp-border);
    border-radius: 14px;
    padding: 18px 20px;
    margin-bottom: 24px;
  }

  .fp-modal-highlights-title {
    font-size: 0.76rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--fp-text-primary);
    margin-bottom: 12px;
  }

  .fp-modal-highlights ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 0.885rem;
    color: var(--fp-text-secondary);
  }

  .fp-modal-highlights li {
    display: flex;
    align-items: flex-start;
    gap: 9px;
  }

  .fp-modal-highlights li svg {
    color: var(--fp-accent);
    flex-shrink: 0;
    margin-top: 2px;
  }

  .fp-modal-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  /* ==========================================================================
     THEME SELECTOR ACCENT PRESET OVERRIDES
     ========================================================================== */
  :root[data-theme-preset]:not([data-theme-preset="original"]) .fp-site {
    --fp-accent: var(--theme-accent-primary, #ea580c);
    --fp-accent-hover: var(--theme-accent-primary-hover, #c2410c);
    --fp-accent-bright: var(--theme-accent-secondary, var(--theme-accent-primary, #f97316));
    --fp-accent-soft: var(--theme-accent-primary-light, rgba(234, 88, 12, 0.12));
    --fp-accent-border: color-mix(in srgb, var(--theme-accent-primary, #ea580c) 42%, transparent);
    --fp-accent-glow: var(--theme-accent-glow, rgba(234, 88, 12, 0.3));
  }

  /* ==========================================================================
     DARK MOOD OVERRIDES (Explicit Dark Mode & Dark Presets)
     ========================================================================== */
  html.dark .fp-site,
  :root[data-theme-mood="dark"] .fp-site {
    --fp-bg-page: var(--theme-bg-base, #07111d);
    --fp-bg-alt: var(--theme-bg-surface, #0c1929);
    --fp-bg-card: var(--theme-bg-card, #112136);
    --fp-bg-subtle: var(--theme-bg-surface, #0d1c2e);
    --fp-bg-hover: var(--theme-bg-card-hover, #172c47);
    --fp-text-primary: var(--theme-text-primary, #f8fafc);
    --fp-text-secondary: var(--theme-text-secondary, #cbd5e1);
    --fp-text-muted: var(--theme-text-muted, #94a3b8);
    --fp-border: var(--theme-border, rgba(255, 255, 255, 0.11));
    --fp-border-strong: rgba(255, 255, 255, 0.2);
    --fp-shadow-sm: 0 8px 24px rgba(0, 0, 0, 0.28);
    --fp-shadow-md: 0 20px 48px rgba(0, 0, 0, 0.42);
    --fp-shadow-lg: 0 28px 64px rgba(0, 0, 0, 0.55);

    --fp-topbar-bg: var(--theme-bg-base, #050c15);
    --fp-topbar-text: var(--theme-text-secondary, #cbd5e1);
    --fp-topbar-border: var(--theme-border, rgba(255, 255, 255, 0.1));
    --fp-topbar-pill-bg: rgba(255, 255, 255, 0.07);
    --fp-topbar-pill-text: var(--theme-text-primary, #f8fafc);

    --fp-header-bg: color-mix(in srgb, var(--theme-bg-surface, #0c1929) 92%, transparent);
    --fp-header-text: var(--theme-text-primary, #f8fafc);
    --fp-header-muted: var(--theme-text-secondary, #cbd5e1);
    --fp-header-border: var(--theme-border, rgba(255, 255, 255, 0.1));

    --fp-drawer-bg: var(--theme-bg-surface, #0c1929);
    --fp-drawer-text: var(--theme-text-primary, #f8fafc);
    --fp-drawer-muted: var(--theme-text-muted, #94a3b8);
    --fp-drawer-border: var(--theme-border, rgba(255, 255, 255, 0.1));

    --fp-showcase-bg: var(--theme-bg-surface, #0a1524);
    --fp-showcase-card: var(--theme-bg-card, #112136);
    --fp-showcase-text: var(--theme-text-primary, #f8fafc);
    --fp-showcase-muted: var(--theme-text-secondary, #cbd5e1);
    --fp-showcase-border: var(--theme-border, rgba(255, 255, 255, 0.11));
    --fp-showcase-chip-bg: rgba(255, 255, 255, 0.07);

    /* Distinct elevated surface inside dark estimator card */
    --fp-readout-bg: var(--theme-bg-base, #07111d);
    --fp-readout-surface: rgba(255, 255, 255, 0.06);
    --fp-readout-text: var(--theme-text-primary, #f8fafc);
    --fp-readout-muted: var(--theme-text-secondary, #cbd5e1);
    --fp-readout-border: var(--fp-accent-border);

    --fp-footer-bg: var(--theme-bg-base, #050c15);
    --fp-footer-text: var(--theme-text-secondary, #cbd5e1);
    --fp-footer-heading: var(--theme-text-primary, #f8fafc);
    --fp-footer-muted: var(--theme-text-muted, #94a3b8);
    --fp-footer-border: var(--theme-border, rgba(255, 255, 255, 0.1));

    --fp-badge-dark-bg: var(--fp-accent-soft);
    --fp-badge-dark-text: var(--fp-accent-bright);

    --fp-success-bg: rgba(16, 185, 129, 0.12);
    --fp-success-border: rgba(16, 185, 129, 0.35);
    --fp-success-icon-bg: rgba(16, 185, 129, 0.2);
    --fp-success-icon-color: #34d399;

    color-scheme: dark;
  }

  /* ==========================================================================
     LIGHT MOOD OVERRIDES (Full Luminous Architectural Light Mode)
     ========================================================================== */
  html.light .fp-site,
  :root[data-theme-mood="light"] .fp-site {
    --fp-bg-page: var(--theme-bg-base, #fbf9f5);
    --fp-bg-alt: var(--theme-bg-card, #f3efe8);
    --fp-bg-card: var(--theme-bg-surface, #ffffff);
    --fp-bg-subtle: var(--theme-bg-card, #f5f2ec);
    --fp-bg-hover: var(--theme-bg-card-hover, #eae4d9);
    --fp-text-primary: var(--theme-text-primary, #0f172a);
    --fp-text-secondary: var(--theme-text-secondary, #334155);
    --fp-text-muted: var(--theme-text-muted, #5b6779);
    --fp-border: var(--theme-border, rgba(15, 23, 42, 0.1));
    --fp-border-strong: rgba(15, 23, 42, 0.18);

    /* Crisp Light Topbar, Header & Mobile Drawer */
    --fp-topbar-bg: var(--theme-bg-card, #f1ece3);
    --fp-topbar-text: var(--theme-text-secondary, #334155);
    --fp-topbar-border: var(--theme-border, rgba(15, 23, 42, 0.09));
    --fp-topbar-pill-bg: var(--theme-bg-surface, #ffffff);
    --fp-topbar-pill-text: var(--theme-text-primary, #0f172a);

    --fp-header-bg: color-mix(in srgb, var(--theme-bg-surface, #ffffff) 92%, transparent);
    --fp-header-text: var(--theme-text-primary, #0f172a);
    --fp-header-muted: var(--theme-text-secondary, #475569);
    --fp-header-border: var(--theme-border, rgba(15, 23, 42, 0.1));

    --fp-drawer-bg: var(--theme-bg-surface, #ffffff);
    --fp-drawer-text: var(--theme-text-primary, #0f172a);
    --fp-drawer-muted: var(--theme-text-muted, #475569);
    --fp-drawer-border: var(--theme-border, rgba(15, 23, 42, 0.1));

    /* Luminous Light Showcase Band (#fp-projects) */
    --fp-showcase-bg: var(--theme-bg-card, #f3efe8);
    --fp-showcase-card: var(--theme-bg-surface, #ffffff);
    --fp-showcase-text: var(--theme-text-primary, #0f172a);
    --fp-showcase-muted: var(--theme-text-secondary, #475569);
    --fp-showcase-border: var(--theme-border, rgba(15, 23, 42, 0.1));
    --fp-showcase-chip-bg: var(--theme-bg-base, #f8fafc);

    /* Crisp Light-Harmonized Estimator Readout */
    --fp-readout-bg: var(--theme-bg-base, #f8fafc);
    --fp-readout-surface: var(--theme-bg-surface, #ffffff);
    --fp-readout-text: var(--theme-text-primary, #0f172a);
    --fp-readout-muted: var(--theme-text-secondary, #475569);
    --fp-readout-border: var(--fp-accent-border);

    /* Light Architectural Footer */
    --fp-footer-bg: var(--theme-bg-card, #f1ece3);
    --fp-footer-text: var(--theme-text-secondary, #334155);
    --fp-footer-heading: var(--theme-text-primary, #0f172a);
    --fp-footer-muted: var(--theme-text-muted, #5b6779);
    --fp-footer-border: var(--theme-border, rgba(15, 23, 42, 0.1));

    --fp-badge-dark-bg: #0f172a;
    --fp-badge-dark-text: #ffffff;

    color-scheme: light;
  }

  /* Ensure darker accent contrast on light surfaces for topbar phone, license & readout */
  html.light .fp-site .fp-topbar-phone,
  :root[data-theme-mood="light"] .fp-site .fp-topbar-phone,
  html.light .fp-site .fp-est-kicker,
  :root[data-theme-mood="light"] .fp-site .fp-est-kicker,
  html.light .fp-site .fp-price-val span,
  :root[data-theme-mood="light"] .fp-site .fp-price-val span,
  html.light .fp-site .fp-included-list li svg,
  :root[data-theme-mood="light"] .fp-site .fp-included-list li svg,
  html.light .fp-site .fp-section-showcase .fp-eyebrow-tag,
  :root[data-theme-mood="light"] .fp-site .fp-section-showcase .fp-eyebrow-tag,
  html.light .fp-site .fp-project-loc svg,
  :root[data-theme-mood="light"] .fp-site .fp-project-loc svg,
  html.light .fp-site .fp-footer-license,
  :root[data-theme-mood="light"] .fp-site .fp-footer-license,
  html.light .fp-site .fp-footer-contact-item svg,
  :root[data-theme-mood="light"] .fp-site .fp-footer-contact-item svg,
  html.light .fp-site .fp-logo-text span,
  :root[data-theme-mood="light"] .fp-site .fp-logo-text span {
    color: var(--fp-accent);
  }

  html.light .fp-site .fp-header.is-scrolled,
  :root[data-theme-mood="light"] .fp-site .fp-header.is-scrolled {
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  }

  /* ==========================================================================
     CUSTOM BACKGROUND MODE SAFETY (Respects dark OR light custom hexes)
     ========================================================================== */
  [data-theme-bg-mode="custom"] .fp-site {
    --fp-bg-page: var(--theme-bg-base);
    --fp-bg-alt: var(--theme-bg-card);
    --fp-bg-card: var(--theme-bg-surface);
    --fp-bg-subtle: var(--theme-bg-card);
    --fp-bg-hover: var(--theme-bg-card-hover);
    --fp-text-primary: var(--theme-text-primary);
    --fp-text-secondary: var(--theme-text-secondary);
    --fp-text-muted: var(--theme-text-muted);
    --fp-border: var(--theme-border);
    --fp-showcase-bg: var(--theme-bg-card);
    --fp-showcase-card: var(--theme-bg-surface);
    --fp-showcase-text: var(--theme-text-primary);
    --fp-showcase-muted: var(--theme-text-secondary);
    --fp-showcase-border: var(--theme-border);
    --fp-footer-bg: var(--theme-bg-card);
    --fp-footer-text: var(--theme-text-secondary);
    --fp-footer-heading: var(--theme-text-primary);
    --fp-footer-muted: var(--theme-text-muted);
    --fp-footer-border: var(--theme-border);
  }

  /* ==========================================================================
     RESPONSIVE BREAKPOINTS
     ========================================================================== */
  @media (max-width: 1200px) {
    .fp-nav-links {
      gap: 16px;
    }
    .fp-nav-links a {
      font-size: 0.84rem;
    }
    .fp-process-grid {
      grid-template-columns: repeat(3, 1fr);
    }
    .fp-process-track {
      display: none;
    }
  }

  @media (max-width: 1024px) {
    .fp-hero-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .fp-hero-aside {
      justify-content: flex-start;
    }
    .fp-estimator-layout,
    .fp-form-grid,
    .fp-doc-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .fp-services-grid,
    .fp-projects-grid,
    .fp-projects-grid.is-two-col,
    .fp-testimonials-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .fp-footer-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 920px) {
    .fp-nav-links,
    .fp-nav-cta {
      display: none;
    }
    .fp-hamburger {
      display: inline-flex;
    }
    .fp-nav {
      height: 68px;
    }
    .fp-topbar-region,
    .fp-topbar-studio {
      display: none;
    }
  }

  @media (max-width: 768px) {
    .fp-section {
      padding: 72px 0;
    }
    .fp-stats-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .fp-stat-cell {
      border-bottom: 1px solid var(--fp-border);
    }
    .fp-stat-cell:nth-child(2n) {
      border-right: none;
    }
    .fp-stat-cell:nth-last-child(-n + 2) {
      border-bottom: none;
    }
    .fp-services-grid,
    .fp-projects-grid,
    .fp-projects-grid.is-two-col,
    .fp-process-grid,
    .fp-testimonials-grid,
    .fp-footer-grid,
    .fp-form-row-2,
    .fp-chips-3 {
      grid-template-columns: 1fr;
    }
    .fp-chips-compact {
      grid-template-columns: repeat(2, 1fr);
    }
    .fp-estimator-card,
    .fp-form-wrapper {
      padding: 24px;
    }
    .fp-modal-media {
      height: 220px;
    }
    .fp-modal-body {
      padding: 22px;
    }
  }

  @media (max-width: 520px) {
    .fp-chips-grid {
      grid-template-columns: 1fr;
    }
    .fp-chips-compact {
      grid-template-columns: repeat(2, 1fr);
    }
    .fp-hero {
      padding: 56px 0;
      min-height: auto;
    }
    .fp-hero-actions {
      flex-direction: column;
    }
    .fp-hero-actions .fp-btn {
      width: 100%;
    }
    .fp-hero-proof-metrics {
      grid-template-columns: 1fr;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .fp-site *,
    .fp-site *::before,
    .fp-site *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
