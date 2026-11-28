import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  CloudRain,
  Eye,
  FileCheck2,
  Hammer,
  HelpCircle,
  Home,
  Layers,
  Menu,
  Phone,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  UploadCloud,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { imageUrl } from "../../assets/images";

// Asset Image Resolvers
const heroImg =
  imageUrl("Construction/summitroof/hero.webp") ||
  "/images/Construction/summitroof/hero.webp";
const homeImg =
  imageUrl("Construction/summitroof/home.webp") ||
  "/images/Construction/summitroof/home.webp";
const inspectionImg =
  imageUrl("Construction/summitroof/inspection.webp") ||
  "/images/Construction/summitroof/inspection.webp";
const repairImg =
  imageUrl("Construction/summitroof/repair.webp") ||
  "/images/Construction/summitroof/repair.webp";
const replacementImg =
  imageUrl("Construction/summitroof/replacement.webp") ||
  "/images/Construction/summitroof/replacement.webp";
const roofImg =
  imageUrl("Construction/summitroof/roof.webp") ||
  "/images/Construction/summitroof/roof.webp";
const stormRepairImg =
  imageUrl("Construction/summitroof/stromrepair.webp") ||
  "/images/Construction/summitroof/stromrepair.webp";
const supportImg =
  imageUrl("Construction/summitroof/support.webp") ||
  "/images/Construction/summitroof/support.webp";
const teamImg =
  imageUrl("Construction/summitroof/team.webp") ||
  "/images/Construction/summitroof/team.webp";

// Nav Items
const navItems = [
  { label: "Roof Anatomy", id: "sr-anatomy" },
  { label: "Before & After", id: "sr-compare" },
  { label: "Hail Diagnostic", id: "sr-hail" },
  { label: "Color Studio", id: "sr-colors" },
  { label: "Cost Estimator", id: "sr-estimator" },
  { label: "Services", id: "sr-services" },
  { label: "Process", id: "sr-process" },
  { label: "FAQs", id: "sr-faq" },
];

// 6-Layer Roof Anatomy System
const roofLayers = [
  {
    id: 1,
    name: "Structural Decking (CDX Plywood)",
    tag: "Substrate Layer",
    desc: "1/2-inch CDX plywood or OSB sheathing that forms the structural foundation. We inspect and replace all rot, water stains, and sagging sheets before installing underlayment.",
    badge: "Structural Base",
    specs: [
      "Meets TN IRC Building Code",
      "H-Clip expansion spacing",
      "Galvanized 8d ring shank nails",
    ],
  },
  {
    id: 2,
    name: "GAF WeatherWatch® Leak Barrier",
    tag: "Ice & Water Shield",
    desc: "Self-sealing SBS-modified asphalt membrane installed in valleys, eaves, rakes, and chimney flashings to prevent wind-driven rain and ice dam backups from penetrating.",
    badge: "Waterproof Shield",
    specs: [
      "100% waterproof adhesion",
      "Self-seals around fastener penetrations",
      "ASTM D1970 certified",
    ],
  },
  {
    id: 3,
    name: "TigerPaw® Synthetic Underlayment",
    tag: "Breathing Membrane",
    desc: "High-traction spunbound polypropylene synthetic underlayment that repels moisture while allowing internal attic moisture vapors to escape cleanly.",
    badge: "Vapor Control",
    specs: [
      "10x stronger than felt paper",
      "UV-stabilized for 180 days",
      "Class A fire rating",
    ],
  },
  {
    id: 4,
    name: "Pro-Start® Wind Starter Strips",
    tag: "Perimeter Lock",
    desc: "Factory-applied DuraGrip™ adhesive starter courses that lock the perimeter shingles tight against extreme upward wind shear along the roof edges.",
    badge: "130 MPH Wind Lock",
    specs: [
      "Prevents shingle blow-off",
      "Pre-cut clean edge alignment",
      "Meets high-velocity hurricane zones",
    ],
  },
  {
    id: 5,
    name: "Timberline HDZ® LayerLock Shingles",
    tag: "Primary Armor",
    desc: "Architectural shingles with StrikeZone™ nailing area and LayerLock™ dual-phase mechanical bond for maximum wind and impact resistance.",
    badge: "Lifetime Defense",
    specs: [
      "Class A Fire Resistance",
      "StainGuard Plus™ Algae Defense",
      "50-Year Non-Prorated Warranty",
    ],
  },
  {
    id: 6,
    name: "Cobra® Attic Ridge Ventilation",
    tag: "Attic Exhaust",
    desc: "Continuous ridge vent combined with TimberTex® premium ridge caps to exhaust scorching summer attic heat and prevent winter condensation rot.",
    badge: "Thermal Balance",
    specs: [
      "Low-profile architectural fit",
      "Exceeds 1:150 intake/exhaust ratio",
      "Prevents mold & roof deck warp",
    ],
  },
];

// Shingle Color Visualizer Palette
const shingleColors = [
  {
    id: "charcoal",
    name: "Charcoal Black",
    hex: "#23272d",
    type: "Architectural HDZ",
    popular: true,
    desc: "Deep, rich obsidian shadowlines providing striking contrast on light stone and brick homes.",
  },
  {
    id: "weathered_wood",
    name: "Weathered Wood",
    hex: "#4b443c",
    type: "Architectural HDZ",
    popular: true,
    desc: "Natural earthy brown and slate blend that complements classic Tennessee estates and craftsman homes.",
  },
  {
    id: "pewter_gray",
    name: "Pewter Gray",
    hex: "#5c6570",
    type: "Architectural HDZ",
    popular: false,
    desc: "Sophisticated cool gray tones for modern architectural aesthetics and cool color palettes.",
  },
  {
    id: "barkwood",
    name: "Barkwood Rustic",
    hex: "#594235",
    type: "Architectural HDZ",
    popular: false,
    desc: "Warm cedar-shake aesthetic with deep timber depth and rugged dimensional shadowlines.",
  },
  {
    id: "copper_metal",
    name: "Appalachian Copper",
    hex: "#a35322",
    type: "24-Ga Standing Seam",
    popular: false,
    desc: "Ultra-premium architectural metal with lifelong anti-corrosion coating and energy-reflective glaze.",
  },
];

// Hail & Wind Diagnostic Tiers
const hailTiers = [
  {
    size: '0.75" (Dime / Penny)',
    wind: "40–50 MPH",
    risk: "Low / Cosmetic",
    severity: "low" as const,
    prob: "25% Claim Approval",
    desc: "Light granule loss on older shingles. Minor gutter spatter. Recommended for 21-point check to verify sealant strip intactness.",
  },
  {
    size: '1.25" (Half Dollar)',
    wind: "50–65 MPH",
    risk: "Moderate Structural",
    severity: "moderate" as const,
    prob: "75% Claim Approval",
    desc: "Fractured fiberglass matting beneath granules, bruised asphalt cores, and dented soft metal roof vents. Insurance inspection advised.",
  },
  {
    size: '1.75" (Golf Ball)',
    wind: "65–80 MPH",
    risk: "Severe Damage",
    severity: "severe" as const,
    prob: "95% Claim Approval",
    desc: "Punctured shingles, cracked underlayment, shattered ridge caps, and dented AC fins. High risk of immediate internal water infiltration.",
  },
  {
    size: '2.50"+ (Tennis / Baseball)',
    wind: "80+ MPH",
    risk: "Catastrophic Emergency",
    severity: "critical" as const,
    prob: "100% Full Replacement",
    desc: "Severe deck penetration, shattered tile/shingles, and total flashing tear-away. Requires immediate 24/7 emergency tarp dispatch.",
  },
];

// Cost Estimator Services
const costServices = [
  { id: "hdz_shingles", name: "GAF Timberline HDZ® Replacement", rate: 460 },
  { id: "class4_impact", name: "Class 4 Hail Impact Armored System", rate: 570 },
  { id: "standing_seam", name: "24-Gauge Standing Seam Metal Roof", rate: 890 },
  { id: "commercial_tpo", name: "Commercial 60-mil Heat-Welded TPO", rate: 540 },
];

// FAQs
const faqsList = [
  {
    q: "How do I know if my roof has hail damage after a Tennessee storm?",
    a: "Hail damage is rarely visible from the ground unless shingles are completely missing. Hailstones strike shingles and fracture the internal fiberglass mat without tearing the surface immediately. Over the next 3-6 months, granules fall off, exposing the bare asphalt to UV rays and creating active leaks. Our free 4K drone scan catches micro-bruises immediately.",
  },
  {
    q: "Does Summit Roof Co. handle the insurance claim paperwork?",
    a: "Yes. Our licensed claims specialists document every damaged shingle, soft metal vent, gutter, and window screen with photos and write itemized line-item estimates using Xactimate® (the exact software insurance adjusters use). We meet your adjuster on the roof to ensure 100% of required code upgrades are approved.",
  },
  {
    q: "What makes the GAF Master Elite® Golden Pledge® warranty different?",
    a: "Only 2% of roofers in North America achieve GAF Master Elite status. The Golden Pledge warranty is backed directly by GAF (not just the contractor) and covers 100% of material defects non-prorated for 50 years, plus 25 years of full workmanship coverage including factory quality audits.",
  },
  {
    q: "How fast is emergency leak response during severe weather?",
    a: "We maintain dedicated 24/7 emergency storm response teams across Nashville, Franklin, Gallatin, Hendersonville, and Murfreesboro with average on-site arrival under 60 minutes for emergency tarping and water intrusion stops.",
  },
];

export function SummitRoofCo() {
  const [activeLayer, setActiveLayer] = useState(roofLayers[4]);
  const [selectedColor, setSelectedColor] = useState(shingleColors[0]);
  const [activeHail, setActiveHail] = useState(hailTiers[1]);

  // Comparison Slider State (0 to 100)
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);

  // Estimator State
  const [estService, setEstService] = useState("hdz_shingles");
  const [estSquares, setEstSquares] = useState(32);

  // Nav scroll state
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("sr-anatomy");

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on ESC key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Form State
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formAddress, setFormAddress] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 200) {
        setActiveNav("");
        return;
      }
      const threshold = 180;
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

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  // Slider Mouse/Touch Handlers
  const handleSliderMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    handleSliderMove(e.clientX, e.currentTarget.getBoundingClientRect());
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    handleSliderMove(
      e.touches[0].clientX,
      e.currentTarget.getBoundingClientRect()
    );
  };

  // Estimator Calculation
  const calculatedBudget = useMemo(() => {
    const srv = costServices.find((s) => s.id === estService) || costServices[0];
    const total = estSquares * srv.rate;
    const min = Math.round((total * 0.94) / 250) * 250;
    const max = Math.round((total * 1.08) / 250) * 250;
    return {
      name: srv.name,
      min: min.toLocaleString(),
      max: max.toLocaleString(),
    };
  }, [estService, estSquares]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="sr-site" id="sr-top">
      <style>{css}</style>

      {/* 1. Top Emergency Dispatch Bar */}
      <div className="sr-dispatch-bar">
        <div className="sr-wrap sr-dispatch-content">
          <div className="flex items-center gap-3">
            <span className="sr-dispatch-tag">
              <span className="sr-pulse-dot"></span>
              24/7 Rapid Storm &amp; Leak Dispatch Active
            </span>
            <span className="hidden md:inline text-xs sr-text-muted">
              State General Contractor License: TN #68492 • GAF Master Elite® #ME40918
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="hidden sm:inline sr-text-secondary">
              Middle Tennessee Command Center
            </span>
            <a href="tel:8333657663" className="sr-dispatch-phone">
              <Phone className="w-3.5 h-3.5" /> (833) 365-ROOF (7663)
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Header */}
      <header className={`sr-header-nav${scrolled ? " scrolled" : ""}`}>
        <div className="sr-wrap sr-nav-container">
          <a
            href="#sr-top"
            className="sr-brand-logo"
            onClick={(e) => scrollTo(e, "sr-top")}
          >
            <div className="sr-logo-icon">
              <Shield className="w-6 h-6" />
            </div>
            <div className="sr-brand-text">
              <h2>SUMMIT ROOF CO.</h2>
              <span>Alpine Armor Systems</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="sr-nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeNav === item.id ? "active" : ""}
                onClick={(e) => scrollTo(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="sr-nav-actions">
            <a
              href="#sr-inspection-form"
              className="sr-btn sr-btn-copper sr-btn-sm sr-nav-cta"
              onClick={(e) => scrollTo(e, "sr-inspection-form")}
            >
              Free 4K Drone Inspection
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              className="sr-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay Backdrop */}
      {menuOpen && (
        <div
          className="sr-mobile-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-In Drawer */}
      <div
        className={`sr-mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="sr-mobile-drawer-header">
          <div className="sr-brand-logo">
            <div className="sr-logo-icon">
              <Shield className="w-6 h-6" />
            </div>
            <div className="sr-brand-text">
              <h2>SUMMIT ROOF CO.</h2>
              <span>Alpine Armor Systems</span>
            </div>
          </div>
          <button
            type="button"
            className="sr-drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="sr-mobile-nav">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`sr-mobile-nav-link${activeNav === item.id ? " active" : ""}`}
              onClick={(e) => scrollTo(e, item.id)}
            >
              {item.label}
              <ArrowRight className="w-4 h-4" />
            </a>
          ))}
        </nav>

        <div className="sr-mobile-drawer-footer">
          <a
            href="#sr-inspection-form"
            className="sr-btn sr-btn-copper"
            style={{ width: "100%" }}
            onClick={(e) => scrollTo(e, "sr-inspection-form")}
          >
            Free 4K Drone Inspection
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="tel:8333657663"
            className="sr-btn sr-btn-ghost"
            style={{ width: "100%" }}
          >
            <Phone className="w-4 h-4" />
            (833) 365-ROOF — 24/7 Hotline
          </a>
        </div>
      </div>

      {/* 3. Hero Section (Obsidian & Alpine Copper / Clean Alpine Light) */}
      <section className="sr-hero-split">
        <img
          src={heroImg}
          alt="Architectural roof installation in Middle Tennessee"
          className="sr-hero-bg-photo"
        />
        <div className="sr-hero-grid-overlay"></div>
        <div className="sr-wrap">
          <div className="sr-hero-content-wrap">
            <div>
              <div className="sr-eyebrow-badge">
                <ShieldCheck className="w-4 h-4" />
                GAF Master Elite® Certified Contractor
              </div>
              <h1 className="sr-hero-h1">
                Engineered for storms. <br />
                <span>Crafted for generations.</span>
              </h1>
              <p className="sr-hero-lead">
                Middle Tennessee&apos;s premier architectural roofing contractor.
                Specializing in 4K aerial drone forensics, seamless insurance
                claim negotiation, and 50-year non-prorated roof armor.
              </p>
              <div className="sr-hero-actions-row">
                <a
                  href="#sr-inspection-form"
                  className="sr-btn sr-btn-copper sr-btn-lg"
                  onClick={(e) => scrollTo(e, "sr-inspection-form")}
                >
                  <Camera className="w-5 h-5" />
                  Free 4K Drone Inspection
                </a>
                <a
                  href="#sr-anatomy"
                  className="sr-btn sr-btn-ghost sr-btn-lg"
                  onClick={(e) => scrollTo(e, "sr-anatomy")}
                >
                  <Layers className="w-5 h-5" />
                  Explore 6-Layer Anatomy
                </a>
              </div>

              {/* Trust Matrix */}
              <div className="sr-trust-matrix">
                <div className="sr-trust-item">
                  <Star className="w-4 h-4 sr-icon-gold fill-current" />
                  <span>5.0 Star Rated (450+ Reviews)</span>
                </div>
                <div className="sr-trust-item">
                  <Award className="w-4 h-4 sr-icon-accent" />
                  <span>50-Yr Golden Pledge®</span>
                </div>
                <div className="sr-trust-item">
                  <Clock3 className="w-4 h-4 sr-icon-emerald" />
                  <span>&lt; 60m Storm Dispatch</span>
                </div>
              </div>
            </div>

            {/* Quick Diagnostic Card in Hero */}
            <div className="sr-hero-card">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold uppercase tracking-widest sr-text-accent">
                  Storm Damage Diagnostic
                </span>
                <span className="sr-status-pill">Live Dispatch</span>
              </div>
              <h3 className="sr-font-display text-xl sr-text-primary font-bold mb-2">
                Middle TN Storm Assessment
              </h3>
              <p className="text-xs sr-text-secondary mb-5 leading-relaxed">
                Hail storms in Nashville, Franklin, and Gallatin frequently cause
                hidden fiberglass mat fractures that lead to interior leaks.
              </p>
              <div className="sr-hero-metrics-list">
                <div className="sr-hero-metric-row">
                  <span>Current Hail Threat Level:</span>
                  <strong className="sr-text-accent">Severe (Spring/Summer)</strong>
                </div>
                <div className="sr-hero-metric-row">
                  <span>Inspection Wait Time:</span>
                  <strong className="sr-text-emerald">&lt; 24 Hours Guaranteed</strong>
                </div>
                <div className="sr-hero-metric-row">
                  <span>Zero Out-Of-Pocket Scope:</span>
                  <strong className="sr-text-primary">Full Insurance Billing</strong>
                </div>
              </div>
              <a
                href="#sr-inspection-form"
                className="sr-btn sr-btn-copper w-full"
                onClick={(e) => scrollTo(e, "sr-inspection-form")}
              >
                Schedule On-Roof Inspection
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive 6-Layer Roof Anatomy Explorer */}
      <section id="sr-anatomy" className="sr-section-block slate-bg">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <Layers className="w-4 h-4" />
              Structural Engineering
            </div>
            <h2 className="sr-section-heading">Interactive 6-Layer Roof Anatomy</h2>
            <p className="sr-section-subtitle">
              A complete roofing system is much more than shingles. Click through
              each engineered layer to see how Summit builds storm-proof armor for
              your home.
            </p>
          </div>

          <div className="sr-anatomy-box">
            <div className="sr-anatomy-grid">
              {/* Layer Selection Column */}
              <div className="sr-layer-list">
                {roofLayers.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    className={`sr-layer-item ${
                      activeLayer.id === layer.id ? "active" : ""
                    }`}
                    onClick={() => setActiveLayer(layer)}
                  >
                    <div className="sr-layer-number">{layer.id}</div>
                    <div className="sr-layer-content">
                      <h4>{layer.name}</h4>
                      <p>{layer.tag}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Active Layer Deep Dive Box */}
              <div className="sr-layer-display">
                <div className="sr-layer-display-badge">
                  <ShieldCheck className="w-4 h-4" />
                  {activeLayer.badge}
                </div>
                <h3>{activeLayer.name}</h3>
                <p>{activeLayer.desc}</p>

                <div className="sr-layer-specs-wrap">
                  <div className="text-xs font-bold uppercase tracking-wider sr-text-accent mb-3">
                    Engineered Specifications:
                  </div>
                  <ul className="space-y-2 text-xs sr-text-secondary">
                    {activeLayer.specs.map((spec, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-4 h-4 sr-icon-emerald shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Before & After Storm Restoration Slider */}
      <section id="sr-compare" className="sr-section-block">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <Eye className="w-4 h-4" />
              Real Transformations
            </div>
            <h2 className="sr-section-heading">
              Interactive Before &amp; After Comparison
            </h2>
            <p className="sr-section-subtitle">
              Drag the center slider left and right to inspect how Summit
              transformed this wind-damaged, leaking Hendersonville roof into a
              lifetime GAF architectural system.
            </p>
          </div>

          <div
            className="sr-comparison-container"
            onMouseDown={() => (isDragging.current = true)}
            onMouseUp={() => (isDragging.current = false)}
            onMouseLeave={() => (isDragging.current = false)}
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
          >
            {/* After Image (Full background) */}
            <img
              src={roofImg}
              alt="After roof restoration by Summit Roof Co."
              className="sr-comp-img"
            />
            <div className="sr-comp-tag after">After: Lifetime GAF HDZ</div>

            {/* Before Image (Clipped overlay) */}
            <div
              className="sr-comp-overlay"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={stormRepairImg}
                alt="Before storm damage roof"
                className="sr-comp-img"
                style={{ width: "960px", maxWidth: "none" }}
              />
              <div className="sr-comp-tag before">
                Before: Hail &amp; Wind Damage
              </div>
            </div>

            {/* Vertical Divider Bar */}
            <div
              className="sr-comp-divider"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="sr-comp-handle">
                <span className="text-xs font-bold">⇄</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-6 text-xs sr-text-muted">
            👈 Drag or click across the image to reveal before &amp; after
            comparison 👉
          </div>
        </div>
      </section>

      {/* 6. Interactive Storm Hail Threat Diagnostic */}
      <section id="sr-hail" className="sr-section-block slate-bg">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <CloudRain className="w-4 h-4" />
              Storm Threat Matrix
            </div>
            <h2 className="sr-section-heading">
              Hail Diameter &amp; Wind Threat Meter
            </h2>
            <p className="sr-section-subtitle">
              Select the estimated hailstone size from your recent storm to
              evaluate your structural risk and insurance approval probability.
            </p>
          </div>

          <div className="sr-threat-box">
            <div className="sr-threat-scale">
              {hailTiers.map((tier, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`sr-threat-card ${
                    activeHail.size === tier.size ? "active" : ""
                  }`}
                  onClick={() => setActiveHail(tier)}
                >
                  <div className="text-xs font-bold sr-text-muted mb-1">
                    Hail Diameter
                  </div>
                  <div className="text-base font-extrabold sr-text-primary mb-2">
                    {tier.size}
                  </div>
                  <div className="sr-threat-wind-pill">Wind: {tier.wind}</div>
                  <div className={`text-xs font-bold sr-risk-${tier.severity}`}>
                    {tier.risk}
                  </div>
                </button>
              ))}
            </div>

            {/* Diagnostic Output */}
            <div className="sr-hail-output">
              <div>
                <div className="text-xs font-bold sr-text-muted uppercase tracking-wider mb-1">
                  Selected Storm Profile:
                </div>
                <h4 className="text-xl font-bold sr-text-primary mb-1">
                  {activeHail.size}
                </h4>
                <p className="text-xs sr-text-accent font-semibold">
                  {activeHail.wind} Wind Shear
                </p>
              </div>

              <div>
                <div className="text-xs font-bold sr-text-muted uppercase tracking-wider mb-1">
                  Insurance Claim Probability:
                </div>
                <div className="text-2xl font-black sr-text-emerald">
                  {activeHail.prob}
                </div>
                <p className="text-xs sr-text-secondary mt-1">{activeHail.desc}</p>
              </div>

              <div className="text-right md:text-center">
                <a
                  href="#sr-inspection-form"
                  className="sr-btn sr-btn-copper w-full"
                  onClick={(e) => scrollTo(e, "sr-inspection-form")}
                >
                  Schedule Drone Verification
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Architectural Color Studio */}
      <section id="sr-colors" className="sr-section-block">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <Sparkles className="w-4 h-4" />
              Design Studio
            </div>
            <h2 className="sr-section-heading">
              Architectural Shingle Color Studio
            </h2>
            <p className="sr-section-subtitle">
              Explore high-definition shingle colorways engineered to elevate your
              curb appeal while reflecting harsh summer thermal heat.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Color Details Card */}
            <div className="sr-color-panel">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="sr-color-preview-dot"
                  style={{ backgroundColor: selectedColor.hex }}
                ></div>
                <div>
                  <h3 className="text-2xl font-bold sr-text-primary">
                    {selectedColor.name}
                  </h3>
                  <p className="text-xs sr-text-accent font-semibold">
                    {selectedColor.type}
                  </p>
                </div>
              </div>
              <p className="text-sm sr-text-secondary leading-relaxed mb-6">
                {selectedColor.desc}
              </p>

              <div className="sr-color-specs-grid">
                <div>
                  <span className="sr-text-muted block">Algae Protection:</span>
                  <strong className="sr-text-primary">
                    StainGuard Plus™ 25-Yr
                  </strong>
                </div>
                <div>
                  <span className="sr-text-muted block">Wind Rating:</span>
                  <strong className="sr-text-primary">130 MPH Unlimited</strong>
                </div>
                <div>
                  <span className="sr-text-muted block">Fire Rating:</span>
                  <strong className="sr-text-primary">Class A (Highest)</strong>
                </div>
                <div>
                  <span className="sr-text-muted block">Solar Reflectance:</span>
                  <strong className="sr-text-primary">Cool Roof Rated</strong>
                </div>
              </div>

              <div className="text-xs font-bold uppercase tracking-wider sr-text-muted mb-3">
                Select Color Profile:
              </div>
              <div className="sr-color-selector-grid">
                {shingleColors.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    className={`sr-color-swatch-btn ${
                      selectedColor.id === color.id ? "active" : ""
                    }`}
                    onClick={() => setSelectedColor(color)}
                  >
                    <div
                      className="sr-swatch-circle"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <span className="text-xs font-bold sr-text-primary text-center">
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Photo Card */}
            <div className="sr-color-photo-frame">
              <img
                src={homeImg}
                alt="Luxury estate roof installation by Summit Roof Co."
                className="w-full h-[420px] object-cover"
              />
              <div className="sr-color-photo-caption">
                <div className="flex justify-between items-center text-xs">
                  <span>
                    Selected Palette: <strong>{selectedColor.name}</strong>
                  </span>
                  <span className="sr-caption-accent font-bold">
                    50-Yr Warranty
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Reimagined Cost Estimator */}
      <section id="sr-estimator" className="sr-section-block slate-bg">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <Calculator className="w-4 h-4" />
              Instant Pre-Con Pricing
            </div>
            <h2 className="sr-section-heading">
              Roof Replacement Cost Calculator
            </h2>
            <p className="sr-section-subtitle">
              Adjust your target roof size and material specification to get a
              transparent ballpark calculation.
            </p>
          </div>

          <div className="sr-estimator-dark">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-8">
                {/* Service Selection */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider sr-text-secondary block mb-3">
                    1. Select Material System:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {costServices.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        className={`sr-est-option-btn ${
                          estService === s.id ? "active" : ""
                        }`}
                        onClick={() => setEstService(s.id)}
                      >
                        <div className="text-sm font-bold sr-text-primary mb-1">
                          {s.name}
                        </div>
                        <div className="text-xs sr-text-accent font-semibold">
                          From ${s.rate}/Square
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Square Footage Slider */}
                <div>
                  <div className="flex justify-between items-center mb-3 gap-2 flex-wrap">
                    <label
                      htmlFor="sr-squares-range"
                      className="text-xs font-bold uppercase tracking-wider sr-text-secondary"
                    >
                      2. Estimated Roof Size (Squares):
                    </label>
                    <span className="text-base font-extrabold sr-text-accent">
                      {estSquares} Squares (~{(estSquares * 100).toLocaleString()}{" "}
                      Sq Ft)
                    </span>
                  </div>
                  <input
                    id="sr-squares-range"
                    type="range"
                    min="15"
                    max="75"
                    step="1"
                    value={estSquares}
                    onChange={(e) => setEstSquares(Number(e.target.value))}
                    className="sr-range-slider"
                  />
                  <div className="flex justify-between text-[11px] sr-text-muted mt-2">
                    <span>15 Squares (Townhome)</span>
                    <span>32 Squares (Avg Home)</span>
                    <span>50 Squares (Large Estate)</span>
                    <span>75+ Squares (Commercial)</span>
                  </div>
                </div>
              </div>

              {/* Estimate Calculation Result Card */}
              <div className="lg:col-span-5 sr-est-result-card">
                <div className="text-xs font-extrabold uppercase tracking-widest sr-text-accent mb-2">
                  Estimated Ballpark Range
                </div>
                <div className="text-3xl sm:text-4xl font-black sr-text-primary my-3">
                  ${calculatedBudget.min} - ${calculatedBudget.max}
                </div>
                <p className="text-xs sr-text-muted mb-6">
                  {calculatedBudget.name} • {estSquares} Squares
                </p>

                <ul className="sr-est-result-list">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 sr-icon-emerald shrink-0" />
                    <span>Complete 1-day tear-off and haul-away</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 sr-icon-emerald shrink-0" />
                    <span>GAF WeatherWatch® Ice &amp; Water Barrier</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 sr-icon-emerald shrink-0" />
                    <span>50-Year Non-Prorated Lifetime Warranty</span>
                  </li>
                </ul>

                <a
                  href="#sr-inspection-form"
                  className="sr-btn sr-btn-copper w-full"
                  onClick={(e) => {
                    scrollTo(e, "sr-inspection-form");
                    setFormNotes(
                      `Estimator Scope: ${calculatedBudget.name} (${estSquares} Squares) | $${calculatedBudget.min} - $${calculatedBudget.max}`
                    );
                  }}
                >
                  Apply Scope to Free Inspection
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Core Roofing Services Grid */}
      <section id="sr-services" className="sr-section-block">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <Wrench className="w-4 h-4" />
              Complete Roofing Capabilities
            </div>
            <h2 className="sr-section-heading">
              Full-Spectrum Exterior Services
            </h2>
            <p className="sr-section-subtitle">
              From emergency midnight leak stops to large-scale commercial flat
              roof restorations.
            </p>
          </div>

          <div className="sr-services-obsidian-grid">
            <div className="sr-service-obsidian-card">
              <div className="sr-service-img-frame">
                <img
                  src={replacementImg}
                  alt="Architectural shingle replacement"
                />
              </div>
              <div className="sr-service-card-body">
                <Home className="w-6 h-6 sr-icon-accent" />
                <h3>Full Roof Replacement</h3>
                <p>
                  Complete tear-off with GAF Timberline HDZ® lifetime
                  architectural shingles and 130 MPH wind lock.
                </p>
                <a
                  href="#sr-inspection-form"
                  onClick={(e) => scrollTo(e, "sr-inspection-form")}
                  className="sr-service-link"
                >
                  Book Free Assessment <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="sr-service-obsidian-card">
              <div className="sr-service-img-frame">
                <img src={stormRepairImg} alt="Hail and storm damage repair" />
              </div>
              <div className="sr-service-card-body">
                <Hammer className="w-6 h-6 sr-icon-accent" />
                <h3>Storm &amp; Hail Claims</h3>
                <p>
                  Free 4K drone damage reports, Xactimate® line-item writing, and
                  on-roof meeting with insurance adjusters.
                </p>
                <a
                  href="#sr-inspection-form"
                  onClick={(e) => scrollTo(e, "sr-inspection-form")}
                  className="sr-service-link"
                >
                  Start Claim Advocacy <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="sr-service-obsidian-card">
              <div className="sr-service-img-frame">
                <img src={repairImg} alt="Emergency leak detection" />
              </div>
              <div className="sr-service-card-body">
                <Zap className="w-6 h-6 sr-icon-accent" />
                <h3>Emergency Leak Tarping</h3>
                <p>
                  24/7 rapid dispatch across Middle Tennessee with under
                  60-minute emergency tarp response.
                </p>
                <a href="tel:8333657663" className="sr-service-link">
                  Call Emergency Line <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="sr-service-obsidian-card">
              <div className="sr-service-img-frame">
                <img src={teamImg} alt="Commercial TPO installation" />
              </div>
              <div className="sr-service-card-body">
                <Building2 className="w-6 h-6 sr-icon-accent" />
                <h3>Commercial Flat TPO</h3>
                <p>
                  60-mil energy-reflective white TPO, tapered ISO board drainage,
                  and 20-year manufacturer NDL warranties.
                </p>
                <a
                  href="#sr-inspection-form"
                  onClick={(e) => scrollTo(e, "sr-inspection-form")}
                  className="sr-service-link"
                >
                  Commercial Bid Request <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="sr-service-obsidian-card">
              <div className="sr-service-img-frame">
                <img src={inspectionImg} alt="Comprehensive roof inspection" />
              </div>
              <div className="sr-service-card-body">
                <ClipboardCheck className="w-6 h-6 sr-icon-accent" />
                <h3>21-Point Drone Scans</h3>
                <p>
                  Detailed high-resolution photo certificates assessing decking,
                  flashings, chimneys, and attic ventilation.
                </p>
                <a
                  href="#sr-inspection-form"
                  onClick={(e) => scrollTo(e, "sr-inspection-form")}
                  className="sr-service-link"
                >
                  Schedule Drone Scan <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="sr-service-obsidian-card">
              <div className="sr-service-img-frame">
                <img src={supportImg} alt="Insurance claims advocacy" />
              </div>
              <div className="sr-service-card-body">
                <FileCheck2 className="w-6 h-6 sr-icon-accent" />
                <h3>Claims Advocacy</h3>
                <p>
                  Ensuring full coverage for all municipal building code upgrades
                  with zero out-of-pocket beyond deductible.
                </p>
                <a
                  href="#sr-inspection-form"
                  onClick={(e) => scrollTo(e, "sr-inspection-form")}
                  className="sr-service-link"
                >
                  Claims Consultation <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. 5-Step Process Timeline */}
      <section id="sr-process" className="sr-section-block slate-bg">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <CheckCircle2 className="w-4 h-4" />
              Methodical Execution
            </div>
            <h2 className="sr-section-heading">
              Our 5-Step Storm Restoration Flow
            </h2>
            <p className="sr-section-subtitle">
              From our first 4K drone scan to registering your 50-year Golden
              Pledge warranty, we guarantee total transparency.
            </p>
          </div>

          <div className="sr-timeline-grid">
            <div className="sr-timeline-card">
              <div className="sr-step-hex">01</div>
              <h4>Free 4K Drone Scan</h4>
              <p>
                We photograph every elevation, shingle line, and soft metal vent
                with high-resolution aerial sensors.
              </p>
            </div>
            <div className="sr-timeline-card">
              <div className="sr-step-hex">02</div>
              <h4>Xactimate® Report</h4>
              <p>
                We write line-item estimates using standard insurance pricing to
                ensure full replacement approval.
              </p>
            </div>
            <div className="sr-timeline-card">
              <div className="sr-step-hex">03</div>
              <h4>Adjuster Walk</h4>
              <p>
                Our claims specialist walks the roof alongside your adjuster to
                point out all code upgrade items.
              </p>
            </div>
            <div className="sr-timeline-card">
              <div className="sr-step-hex">04</div>
              <h4>1-Day Installation</h4>
              <p>
                Factory-certified crews install the complete 6-layer system with
                magnetic yard sweeps.
              </p>
            </div>
            <div className="sr-timeline-card">
              <div className="sr-step-hex">05</div>
              <h4>50-Yr Warranty</h4>
              <p>
                We deliver your certificate of completion and register your
                non-prorated manufacturer warranty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Multi-Step Free Drone Inspection Form */}
      <section id="sr-inspection-form" className="sr-section-block">
        <div className="sr-wrap">
          <div className="sr-dark-form-card">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <div className="sr-eyebrow-badge">
                  <Camera className="w-4 h-4" />
                  No-Obligation Assessment
                </div>
                <h2 className="sr-font-display text-3xl font-extrabold sr-text-primary mb-4">
                  Schedule Your Free <br />
                  <span className="sr-text-accent">4K Drone Inspection</span>
                </h2>
                <p className="sr-text-secondary text-sm leading-relaxed mb-6">
                  Fill out your property details. A certified roofing inspector
                  will deploy an aerial drone to capture 4K high-res photos and
                  provide an itemized report within 24 hours.
                </p>

                <div className="space-y-3.5 text-xs sr-text-secondary mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 sr-icon-emerald shrink-0" />
                    <span>Complimentary aerial 4K damage forensics report</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 sr-icon-emerald shrink-0" />
                    <span>
                      Xactimate® insurance claim assistance with zero obligation
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 sr-icon-emerald shrink-0" />
                    <span>
                      GAF Master Elite® 50-Year Non-Prorated Warranty options
                    </span>
                  </div>
                </div>

                <a href="tel:8333657663" className="sr-form-hotline-box">
                  <Phone className="w-7 h-7 sr-icon-accent shrink-0" />
                  <div>
                    <div className="text-xs sr-text-muted">
                      24/7 Middle TN Dispatch Line:
                    </div>
                    <div className="text-base font-bold sr-text-primary">
                      (833) 365-7663 (ROOF)
                    </div>
                  </div>
                </a>
              </div>

              {/* Form Input Side */}
              <div className="lg:col-span-7">
                {formSubmitted ? (
                  <div className="sr-success-panel">
                    <div className="sr-success-icon-ring">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold sr-text-primary mb-2">
                      Inspection Request Dispatched!
                    </h3>
                    <p className="sr-text-secondary text-sm mb-6">
                      Thank you, <strong>{formName || "Homeowner"}</strong>. Our
                      drone inspection pilot has received your property details
                      and will contact you within <strong>2 hours</strong> to
                      confirm timing.
                    </p>
                    <button
                      type="button"
                      className="sr-btn sr-btn-ghost"
                      onClick={() => setFormSubmitted(false)}
                    >
                      Submit Another Address
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="sr-form-label">Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Thomas Anderson"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="sr-input-dark"
                        />
                      </div>
                      <div>
                        <label className="sr-form-label">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. (615) 555-0198"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          className="sr-input-dark"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="sr-form-label">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. thomas@example.com"
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          className="sr-input-dark"
                        />
                      </div>
                      <div>
                        <label className="sr-form-label">
                          Property Address / City *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 104 Crestview Dr, Gallatin, TN"
                          value={formAddress}
                          onChange={(e) => setFormAddress(e.target.value)}
                          className="sr-input-dark"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="sr-form-label">
                        Current Roof Issues &amp; Scope Details
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about active leaks, recent hail storms, insurance adjuster dates, or age of roof..."
                        value={formNotes}
                        onChange={(e) => setFormNotes(e.target.value)}
                        className="sr-input-dark"
                      />
                    </div>

                    <div>
                      <label className="sr-form-label">
                        Attach Roof Photos or Insurance Paperwork (Optional)
                      </label>
                      <label className="sr-upload-dropzone">
                        <UploadCloud className="w-8 h-8 sr-icon-accent mx-auto mb-2" />
                        <p className="text-xs sr-text-secondary font-medium">
                          Drag &amp; drop photos or adjuster estimates, or{" "}
                          <span className="sr-text-accent underline">
                            browse files
                          </span>
                        </p>
                        <p className="text-[11px] sr-text-muted mt-1">
                          Accepts PDF, JPG, PNG up to 25MB
                        </p>
                        <input type="file" className="hidden" />
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="sr-btn sr-btn-copper sr-btn-lg w-full mt-2"
                    >
                      Dispatch Free Drone Inspection
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ Section */}
      <section id="sr-faq" className="sr-section-block slate-bg">
        <div className="sr-wrap">
          <div className="sr-section-title-wrap">
            <div className="sr-eyebrow-badge">
              <HelpCircle className="w-4 h-4" />
              Contractor Guidance
            </div>
            <h2 className="sr-section-heading">Frequently Asked Questions</h2>
            <p className="sr-section-subtitle">
              Clear, transparent answers about storm damage claims, roofing
              warranties, and Middle Tennessee building codes.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {faqsList.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`sr-faq-dark-item ${isOpen ? "active" : ""}`}
                >
                  <button
                    type="button"
                    className="sr-faq-btn-dark"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5" />
                  </button>
                  {isOpen && <div className="sr-faq-body-dark">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="sr-footer">
        <div className="sr-wrap">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="sr-brand-logo mb-4">
                <div className="sr-logo-icon">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="sr-brand-text">
                  <h2>SUMMIT ROOF CO.</h2>
                  <span>Alpine Armor Systems</span>
                </div>
              </div>
              <p className="text-xs sr-text-muted leading-relaxed mb-4">
                Middle Tennessee&apos;s premier architectural roofing and storm
                restoration contractor. GAF Master Elite® certified.
              </p>
              <div className="text-xs sr-text-accent font-bold">
                Tennessee General Contractor License #68492
              </div>
            </div>

            <div>
              <h4 className="sr-footer-heading">Engineered Solutions</h4>
              <ul className="sr-footer-links">
                <li>
                  <a
                    href="#sr-services"
                    onClick={(e) => scrollTo(e, "sr-services")}
                  >
                    Architectural Shingles
                  </a>
                </li>
                <li>
                  <a
                    href="#sr-services"
                    onClick={(e) => scrollTo(e, "sr-services")}
                  >
                    Standing Seam Metal Roofs
                  </a>
                </li>
                <li>
                  <a
                    href="#sr-services"
                    onClick={(e) => scrollTo(e, "sr-services")}
                  >
                    Hail Damage Claims Advocacy
                  </a>
                </li>
                <li>
                  <a
                    href="#sr-services"
                    onClick={(e) => scrollTo(e, "sr-services")}
                  >
                    Emergency Leak Tarping
                  </a>
                </li>
                <li>
                  <a
                    href="#sr-services"
                    onClick={(e) => scrollTo(e, "sr-services")}
                  >
                    Commercial TPO &amp; EPDM
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="sr-footer-heading">Interactive Tools</h4>
              <ul className="sr-footer-links">
                <li>
                  <a
                    href="#sr-anatomy"
                    onClick={(e) => scrollTo(e, "sr-anatomy")}
                  >
                    6-Layer Roof Anatomy
                  </a>
                </li>
                <li>
                  <a
                    href="#sr-compare"
                    onClick={(e) => scrollTo(e, "sr-compare")}
                  >
                    Before &amp; After Slider
                  </a>
                </li>
                <li>
                  <a href="#sr-hail" onClick={(e) => scrollTo(e, "sr-hail")}>
                    Hail Threat Meter
                  </a>
                </li>
                <li>
                  <a
                    href="#sr-colors"
                    onClick={(e) => scrollTo(e, "sr-colors")}
                  >
                    Shingle Color Studio
                  </a>
                </li>
                <li>
                  <a
                    href="#sr-estimator"
                    onClick={(e) => scrollTo(e, "sr-estimator")}
                  >
                    Cost Calculator
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="sr-footer-heading">Middle TN Headquarters</h4>
              <div className="space-y-2 text-xs sr-text-secondary">
                <p>
                  📍 500 Mainstream Drive, Suite 300
                  <br />
                  Nashville, TN 37228
                </p>
                <p>
                  📞 24/7 Hotline:{" "}
                  <strong className="sr-text-primary">(833) 365-7663</strong>
                </p>
                <p>✉️ claims@summitroofco.com</p>
              </div>
            </div>
          </div>

          <div className="sr-footer-bottom">
            <div>
              © {new Date().getFullYear()} Summit Roof Co. LLC. All Rights
              Reserved.
            </div>
            <div className="flex gap-6 flex-wrap">
              <a href="#sr-faq" onClick={(e) => scrollTo(e, "sr-faq")}>
                Privacy Policy
              </a>
              <a href="#sr-faq" onClick={(e) => scrollTo(e, "sr-faq")}>
                Terms of Service
              </a>
              <a href="#sr-faq" onClick={(e) => scrollTo(e, "sr-faq")}>
                GAF Golden Pledge® Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default SummitRoofCo;

const css = `
/* Summit Roof Co. - Alpine Copper & Obsidian Slate Design System
   Complete Original, Dark Mood, Light Mood, Preset & Custom BG Support */

@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,700&display=swap');

.sr-site {
  /* Base Dark / Original Palette */
  --sr-bg-obsidian: #080c14;
  --sr-bg-deep: #04070c;
  --sr-bg-slate: #0e1622;
  --sr-bg-elevated: #141f2e;
  --sr-bg-card: #121c2b;
  --sr-bg-inset: #090f18;
  --sr-bg-glass: rgba(14, 22, 34, 0.86);
  --sr-bg-surface-soft: rgba(255, 255, 255, 0.04);
  --sr-bg-surface-hover: rgba(255, 255, 255, 0.08);
  --sr-header-bg: rgba(8, 12, 20, 0.92);
  --sr-header-bg-scrolled: rgba(8, 12, 20, 0.98);
  --sr-hero-bg: radial-gradient(circle at 80% 20%, #172438 0%, #080c14 70%);
  --sr-grid-line: rgba(255, 255, 255, 0.035);
  --sr-input-bg: rgba(8, 12, 20, 0.85);
  --sr-slider-track: #1e293b;

  /* Alpine Copper Accents */
  --sr-copper: #e06824;
  --sr-copper-light: #f78d48;
  --sr-copper-text: #fb923c;
  --sr-copper-dark: #b84e12;
  --sr-copper-soft: rgba(224, 104, 36, 0.14);
  --sr-copper-glow: rgba(224, 104, 36, 0.28);

  /* Semantic Status & Risk Accents */
  --sr-gold: #fbbf24;
  --sr-emerald: #10b981;
  --sr-emerald-text: #34d399;
  --sr-emerald-soft: rgba(16, 185, 129, 0.16);
  --sr-emerald-border: rgba(16, 185, 129, 0.35);
  --sr-success-bg: rgba(6, 78, 59, 0.35);
  --sr-risk-low: #facc15;
  --sr-risk-moderate: #fb923c;
  --sr-risk-severe: #f97316;
  --sr-risk-critical: #f87171;

  /* Borders & Shadows */
  --sr-border-subtle: rgba(255, 255, 255, 0.09);
  --sr-border-strong: rgba(255, 255, 255, 0.18);
  --sr-border-copper: rgba(224, 104, 36, 0.38);
  --sr-border-active: #e06824;
  --sr-shadow-card: 0 20px 55px rgba(0, 0, 0, 0.45);
  --sr-shadow-elevated: 0 24px 60px rgba(0, 0, 0, 0.58);

  /* Typography */
  --sr-text-primary: #f8fafc;
  --sr-text-secondary: #cbd5e1;
  --sr-text-muted: #94a3b8;
  --sr-logo-icon-bg: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  --sr-layer-num-bg: #1e293b;
  --sr-layer-num-text: #f8fafc;
  --sr-ghost-bg: rgba(255, 255, 255, 0.06);
  --sr-ghost-hover: rgba(255, 255, 255, 0.14);

  background-color: var(--sr-bg-obsidian);
  color: var(--sr-text-primary);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  overflow-x: clip;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.sr-site * {
  box-sizing: border-box;
}

.sr-site a {
  text-decoration: none;
  color: inherit;
}

.sr-font-display {
  font-family: 'Cinzel', Georgia, serif;
}

/* Semantic Text & Icon Utilities */
.sr-text-primary { color: var(--sr-text-primary); }
.sr-text-secondary { color: var(--sr-text-secondary); }
.sr-text-muted { color: var(--sr-text-muted); }
.sr-text-accent { color: var(--sr-copper-text); }
.sr-text-emerald { color: var(--sr-emerald-text); }
.sr-icon-accent { color: var(--sr-copper-text); }
.sr-icon-emerald { color: var(--sr-emerald-text); }
.sr-icon-gold { color: var(--sr-gold); }
.sr-risk-low { color: var(--sr-risk-low); }
.sr-risk-moderate { color: var(--sr-risk-moderate); }
.sr-risk-severe { color: var(--sr-risk-severe); }
.sr-risk-critical { color: var(--sr-risk-critical); }

.sr-wrap {
  width: min(1400px, calc(100% - 64px));
  margin-inline: auto;
}

@media (max-width: 640px) {
  .sr-wrap {
    width: calc(100% - 32px);
  }
}

/* Animations */
@keyframes copperPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.1); }
}

.sr-pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sr-copper);
  box-shadow: 0 0 12px var(--sr-copper);
  animation: copperPulse 2s infinite;
  display: inline-block;
}

/* Top Dispatch Banner */
.sr-dispatch-bar {
  background: var(--sr-bg-deep);
  border-bottom: 1px solid var(--sr-border-subtle);
  padding: 9px 0;
  font-size: 0.8125rem;
  color: var(--sr-text-secondary);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sr-dispatch-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.sr-dispatch-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--sr-copper-soft);
  border: 1px solid var(--sr-border-copper);
  padding: 3px 10px;
  border-radius: 6px;
  color: var(--sr-copper-text);
  font-weight: 700;
  font-size: 0.75rem;
}

.sr-dispatch-phone {
  color: var(--sr-copper-text);
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: opacity 0.2s ease;
}

.sr-dispatch-phone:hover {
  opacity: 0.85;
}

/* Sticky Header */
.sr-header-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--sr-header-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--sr-border-subtle);
  transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.sr-header-nav.scrolled {
  background: var(--sr-header-bg-scrolled);
  box-shadow: var(--sr-shadow-card);
}

.sr-nav-container {
  height: 84px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sr-brand-logo {
  display: flex;
  align-items: center;
  gap: 14px;
}

.sr-logo-icon {
  width: 44px;
  height: 44px;
  background: var(--sr-logo-icon-bg);
  border: 1px solid var(--sr-border-copper);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--sr-copper);
  box-shadow: 0 4px 16px var(--sr-copper-glow);
  flex-shrink: 0;
}

.sr-brand-text h2 {
  font-family: 'Cinzel', serif;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1;
  color: var(--sr-text-primary);
  margin: 0;
}

.sr-brand-text span {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--sr-copper-text);
}

.sr-nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
}

.sr-nav-links a {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--sr-text-secondary);
  transition: color 0.2s ease;
  position: relative;
  padding: 8px 0;
}

.sr-nav-links a:hover,
.sr-nav-links a.active {
  color: var(--sr-text-primary);
}

.sr-nav-links a.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--sr-copper), var(--sr-copper-light));
  border-radius: 2px;
}

/* Custom Buttons */
.sr-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-weight: 700;
  border-radius: 8px;
  font-size: 0.9375rem;
  padding: 13px 26px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
  line-height: 1;
}

.sr-btn-copper {
  background: linear-gradient(135deg, var(--sr-copper) 0%, var(--sr-copper-dark) 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 4px 20px var(--sr-copper-glow);
}

.sr-btn-copper:hover {
  background: linear-gradient(135deg, var(--sr-copper-light) 0%, var(--sr-copper) 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 30px var(--sr-copper-glow);
}

.sr-btn-ghost {
  background: var(--sr-ghost-bg);
  border: 1px solid var(--sr-border-strong);
  color: var(--sr-text-primary);
}

.sr-btn-ghost:hover {
  background: var(--sr-ghost-hover);
  border-color: var(--sr-border-copper);
  transform: translateY(-2px);
}

.sr-btn-sm {
  padding: 9px 18px;
  font-size: 0.8125rem;
}

.sr-btn-lg {
  padding: 16px 34px;
  font-size: 1rem;
}

.sr-nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.sr-hamburger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--sr-bg-surface-soft);
  border: 1px solid var(--sr-border-copper);
  color: var(--sr-text-primary);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.sr-hamburger:hover {
  background: var(--sr-copper-soft);
  border-color: var(--sr-copper);
}

.sr-mobile-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  z-index: 98;
  animation: srFadeIn 0.22s ease;
}

@keyframes srFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.sr-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(380px, 90vw);
  background: var(--sr-bg-obsidian);
  color: var(--sr-text-primary);
  border-left: 1px solid var(--sr-border-copper);
  z-index: 99;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease;
}

.sr-mobile-drawer.is-open {
  transform: translateX(0);
  box-shadow: -24px 0 70px rgba(0, 0, 0, 0.55);
}

.sr-mobile-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--sr-border-subtle);
  flex-shrink: 0;
}

.sr-drawer-close {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--sr-bg-surface-soft);
  border: 1px solid var(--sr-border-subtle);
  color: var(--sr-text-primary);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.sr-drawer-close:hover {
  background: var(--sr-copper-soft);
  border-color: var(--sr-border-copper);
}

.sr-mobile-nav {
  flex: 1;
  overflow-y: auto;
  padding: 16px 0;
  display: flex;
  flex-direction: column;
}

.sr-mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 24px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--sr-text-secondary);
  border-bottom: 1px solid var(--sr-border-subtle);
  transition: all 0.18s ease;
}

.sr-mobile-nav-link svg {
  opacity: 0.4;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.sr-mobile-nav-link:hover {
  color: var(--sr-text-primary);
  background: var(--sr-bg-surface-soft);
}

.sr-mobile-nav-link.active {
  color: var(--sr-copper-text);
  border-left: 3px solid var(--sr-copper);
  padding-left: 21px;
  background: var(--sr-copper-soft);
}

.sr-mobile-nav-link:hover svg,
.sr-mobile-nav-link.active svg {
  opacity: 1;
  transform: translateX(3px);
}

.sr-mobile-drawer-footer {
  padding: 24px;
  border-top: 1px solid var(--sr-border-subtle);
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-shrink: 0;
}

/* Dramatic Hero Section */
.sr-hero-split {
  position: relative;
  min-height: 680px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--sr-hero-bg);
  border-bottom: 1px solid var(--sr-border-subtle);
}

.sr-hero-bg-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.28;
  mix-blend-mode: luminosity;
  filter: contrast(1.2) brightness(0.8);
  pointer-events: none;
}

.sr-hero-grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--sr-grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--sr-grid-line) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
  pointer-events: none;
}

.sr-hero-content-wrap {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 64px;
  align-items: center;
  padding: 80px 0;
}

.sr-eyebrow-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--sr-copper-soft);
  border: 1px solid var(--sr-border-copper);
  color: var(--sr-copper-text);
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-bottom: 24px;
}

.sr-hero-h1 {
  font-family: 'Cinzel', serif;
  font-size: clamp(2.6rem, 4.2vw, 4.2rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: var(--sr-text-primary);
  margin-bottom: 24px;
}

.sr-hero-h1 span {
  background: linear-gradient(135deg, var(--sr-copper-text) 0%, var(--sr-copper) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.sr-hero-lead {
  font-size: 1.125rem;
  color: var(--sr-text-secondary);
  line-height: 1.75;
  margin-bottom: 36px;
  max-width: 620px;
}

.sr-hero-actions-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.sr-trust-matrix {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding-top: 24px;
  border-top: 1px solid var(--sr-border-subtle);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--sr-text-secondary);
}

.sr-trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Quick Diagnostic Card inside Hero */
.sr-hero-card {
  background: var(--sr-bg-glass);
  border: 1px solid var(--sr-border-copper);
  border-radius: 20px;
  padding: 32px;
  box-shadow: var(--sr-shadow-elevated);
  backdrop-filter: blur(16px);
  position: relative;
}

.sr-hero-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--sr-copper), var(--sr-gold));
  border-radius: 20px 20px 0 0;
}

.sr-status-pill {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--sr-emerald-soft);
  color: var(--sr-emerald-text);
  border: 1px solid var(--sr-emerald-border);
}

.sr-hero-metrics-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.78rem;
  margin-bottom: 24px;
  color: var(--sr-text-secondary);
}

.sr-hero-metric-row {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--sr-bg-surface-soft);
  border: 1px solid var(--sr-border-subtle);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

/* Section Header */
.sr-section-block {
  padding: 96px 0;
  position: relative;
  background-color: var(--sr-bg-obsidian);
  transition: background-color 0.25s ease;
}

.sr-section-block.slate-bg {
  background-color: var(--sr-bg-slate);
}

.sr-section-title-wrap {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 56px;
}

.sr-section-heading {
  font-family: 'Cinzel', serif;
  font-size: clamp(2.1rem, 3.4vw, 3rem);
  font-weight: 800;
  color: var(--sr-text-primary);
  letter-spacing: -0.01em;
  margin-bottom: 16px;
}

.sr-section-subtitle {
  font-size: 1.05rem;
  color: var(--sr-text-secondary);
  line-height: 1.7;
}

/* 1. Interactive Roof Anatomy Exploded View */
.sr-anatomy-box {
  background: var(--sr-bg-elevated);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 24px;
  padding: 44px;
  box-shadow: var(--sr-shadow-card);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sr-anatomy-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 44px;
  align-items: center;
}

.sr-layer-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sr-layer-item {
  width: 100%;
  text-align: left;
  font-family: inherit;
  background: var(--sr-bg-surface-soft);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 12px;
  padding: 15px 18px;
  cursor: pointer;
  transition: all 0.22s ease;
  display: flex;
  align-items: center;
  gap: 16px;
}

.sr-layer-item:hover {
  background: var(--sr-bg-surface-hover);
  border-color: var(--sr-border-copper);
}

.sr-layer-item.active {
  background: var(--sr-copper-soft);
  border-color: var(--sr-copper);
  box-shadow: 0 0 20px var(--sr-copper-glow);
}

.sr-layer-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--sr-layer-num-bg);
  color: var(--sr-layer-num-text);
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8125rem;
  flex-shrink: 0;
}

.sr-layer-item.active .sr-layer-number {
  background: var(--sr-copper);
  color: #ffffff;
}

.sr-layer-content h4 {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--sr-text-primary);
  margin: 0 0 2px 0;
}

.sr-layer-content p {
  font-size: 0.8125rem;
  color: var(--sr-text-muted);
  margin: 0;
}

.sr-layer-display {
  background: var(--sr-bg-inset);
  border: 1px solid var(--sr-border-copper);
  border-radius: 20px;
  padding: 36px;
  position: relative;
  overflow: hidden;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sr-layer-display-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--sr-copper-soft);
  border: 1px solid var(--sr-border-copper);
  color: var(--sr-copper-text);
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: 6px;
  margin-bottom: 16px;
}

.sr-layer-display h3 {
  font-family: 'Cinzel', serif;
  font-size: 1.7rem;
  color: var(--sr-text-primary);
  margin-bottom: 14px;
}

.sr-layer-display p {
  font-size: 0.9375rem;
  color: var(--sr-text-secondary);
  line-height: 1.7;
  margin-bottom: 24px;
}

.sr-layer-specs-wrap {
  padding-top: 16px;
  border-top: 1px solid var(--sr-border-subtle);
}

/* 2. Interactive Before / After Comparison Slider */
.sr-comparison-container {
  max-width: 960px;
  margin: 0 auto;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  user-select: none;
  box-shadow: var(--sr-shadow-elevated);
  border: 1px solid var(--sr-border-subtle);
  height: 480px;
}

.sr-comp-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sr-comp-overlay {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  overflow: hidden;
}

.sr-comp-divider {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #ffffff;
  box-shadow: 0 0 16px rgba(0, 0, 0, 0.8);
  cursor: ew-resize;
}

.sr-comp-handle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--sr-copper);
  color: #ffffff;
  border: 3px solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.sr-comp-tag {
  position: absolute;
  top: 20px;
  background: rgba(4, 7, 12, 0.86);
  backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.sr-comp-tag.before { left: 20px; border-left: 3px solid #ef4444; }
.sr-comp-tag.after { right: 20px; border-right: 3px solid var(--sr-emerald); }

/* 3. Interactive Storm & Hail Threat Meter */
.sr-threat-box {
  background: var(--sr-bg-card);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 24px;
  padding: 40px;
  box-shadow: var(--sr-shadow-card);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sr-threat-scale {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin: 0 0 28px;
}

.sr-threat-card {
  font-family: inherit;
  background: var(--sr-bg-elevated);
  border: 1.5px solid var(--sr-border-subtle);
  border-radius: 14px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
}

.sr-threat-card:hover {
  border-color: var(--sr-border-copper);
}

.sr-threat-card.active {
  border-color: var(--sr-copper);
  background: var(--sr-copper-soft);
  box-shadow: 0 0 22px var(--sr-copper-glow);
}

.sr-threat-wind-pill {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--sr-bg-surface-soft);
  border: 1px solid var(--sr-border-subtle);
  color: var(--sr-copper-text);
  margin-bottom: 10px;
  display: inline-block;
}

.sr-hail-output {
  padding: 28px 32px;
  border-radius: 16px;
  background: var(--sr-bg-inset);
  border: 1px solid var(--sr-border-subtle);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  align-items: center;
}

/* 4. Interactive Color & Material Customizer */
.sr-color-panel {
  padding: 32px;
  border-radius: 20px;
  background: var(--sr-bg-card);
  border: 1px solid var(--sr-border-subtle);
  box-shadow: var(--sr-shadow-card);
}

.sr-color-preview-dot {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--sr-border-strong);
  flex-shrink: 0;
}

.sr-color-specs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  font-size: 0.78rem;
  padding-top: 16px;
  border-top: 1px solid var(--sr-border-subtle);
  margin-bottom: 24px;
}

.sr-color-selector-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}

.sr-color-swatch-btn {
  background: var(--sr-bg-elevated);
  border: 1.5px solid var(--sr-border-subtle);
  border-radius: 12px;
  padding: 14px 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.sr-color-swatch-btn:hover {
  border-color: var(--sr-border-copper);
}

.sr-color-swatch-btn.active {
  border-color: var(--sr-copper);
  background: var(--sr-copper-soft);
  box-shadow: 0 0 0 1px var(--sr-copper);
}

.sr-swatch-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--sr-border-strong);
}

.sr-color-photo-frame {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--sr-shadow-elevated);
  border: 1px solid var(--sr-border-subtle);
}

.sr-color-photo-caption {
  position: absolute;
  bottom: 16px;
  left: 16px;
  right: 16px;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(7, 11, 18, 0.84);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

.sr-caption-accent {
  color: var(--sr-copper-light);
}

/* 5. Estimator Reimagined */
.sr-estimator-dark {
  background: var(--sr-bg-elevated);
  border: 1px solid var(--sr-border-copper);
  border-radius: 24px;
  padding: 44px;
  box-shadow: var(--sr-shadow-card);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sr-est-option-btn {
  padding: 16px;
  border-radius: 12px;
  text-align: left;
  border: 1.5px solid var(--sr-border-subtle);
  background: var(--sr-bg-card);
  cursor: pointer;
  transition: all 0.2s ease;
}

.sr-est-option-btn:hover {
  border-color: var(--sr-border-copper);
}

.sr-est-option-btn.active {
  background: var(--sr-copper-soft);
  border-color: var(--sr-copper);
  box-shadow: 0 6px 20px var(--sr-copper-glow);
}

.sr-range-slider {
  width: 100%;
  height: 8px;
  background: var(--sr-slider-track);
  border-radius: 9999px;
  cursor: pointer;
  accent-color: var(--sr-copper);
}

.sr-est-result-card {
  padding: 32px;
  border-radius: 20px;
  background: var(--sr-bg-inset);
  border: 1px solid var(--sr-border-copper);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.sr-est-result-list {
  list-style: none;
  padding: 16px 0;
  margin: 0 0 24px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.78rem;
  color: var(--sr-text-secondary);
  border-top: 1px solid var(--sr-border-subtle);
  border-bottom: 1px solid var(--sr-border-subtle);
}

/* Services Grid */
.sr-services-obsidian-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.sr-service-obsidian-card {
  background: var(--sr-bg-card);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--sr-shadow-card);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
}

.sr-service-obsidian-card:hover {
  transform: translateY(-6px);
  border-color: var(--sr-border-copper);
  box-shadow: var(--sr-shadow-elevated);
}

.sr-service-img-frame {
  height: 220px;
  position: relative;
  overflow: hidden;
}

.sr-service-img-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.sr-service-obsidian-card:hover .sr-service-img-frame img {
  transform: scale(1.06);
}

.sr-service-card-body {
  padding: 26px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.sr-service-card-body h3 {
  font-family: 'Cinzel', serif;
  font-size: 1.28rem;
  color: var(--sr-text-primary);
  margin: 12px 0 8px;
}

.sr-service-card-body p {
  color: var(--sr-text-secondary);
  font-size: 0.9125rem;
  line-height: 1.62;
  margin-bottom: 20px;
}

.sr-service-link {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 800;
  color: var(--sr-copper-text);
  transition: gap 0.2s ease;
}

.sr-service-link:hover {
  gap: 10px;
}

/* Process Timeline */
.sr-timeline-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.sr-timeline-card {
  background: var(--sr-bg-card);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 16px;
  padding: 26px 20px;
  box-shadow: var(--sr-shadow-card);
  transition: all 0.22s ease;
  position: relative;
}

.sr-timeline-card:hover {
  border-color: var(--sr-copper);
  transform: translateY(-4px);
}

.sr-step-hex {
  width: 40px;
  height: 40px;
  background: var(--sr-copper);
  color: #ffffff;
  font-weight: 800;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9375rem;
  margin-bottom: 18px;
}

.sr-timeline-card h4 {
  font-family: 'Cinzel', serif;
  font-size: 1.1rem;
  color: var(--sr-text-primary);
  margin-bottom: 8px;
}

.sr-timeline-card p {
  font-size: 0.8125rem;
  color: var(--sr-text-secondary);
  line-height: 1.55;
}

/* Form Container */
.sr-dark-form-card {
  background: var(--sr-bg-elevated);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 24px;
  padding: 46px;
  box-shadow: var(--sr-shadow-card);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sr-form-hotline-box {
  padding: 16px 18px;
  border-radius: 14px;
  background: var(--sr-bg-inset);
  border: 1px solid var(--sr-border-subtle);
  display: flex;
  align-items: center;
  gap: 14px;
  transition: border-color 0.2s ease;
}

.sr-form-hotline-box:hover {
  border-color: var(--sr-border-copper);
}

.sr-form-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--sr-text-muted);
  margin-bottom: 6px;
}

.sr-input-dark {
  width: 100%;
  background: var(--sr-input-bg);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 8px;
  padding: 13px 16px;
  color: var(--sr-text-primary);
  font-family: inherit;
  font-size: 0.9375rem;
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.sr-input-dark::placeholder {
  color: var(--sr-text-muted);
  opacity: 0.8;
}

.sr-input-dark:focus {
  border-color: var(--sr-copper);
  box-shadow: 0 0 0 3px var(--sr-copper-glow);
}

.sr-upload-dropzone {
  display: block;
  border: 1.5px dashed var(--sr-border-strong);
  border-radius: 12px;
  padding: 22px;
  text-align: center;
  background: var(--sr-bg-inset);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.sr-upload-dropzone:hover {
  border-color: var(--sr-copper);
  background: var(--sr-copper-soft);
}

.sr-success-panel {
  background: var(--sr-success-bg);
  border: 1px solid var(--sr-emerald-border);
  border-radius: 18px;
  padding: 36px 28px;
  text-align: center;
}

.sr-success-icon-ring {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--sr-emerald-soft);
  color: var(--sr-emerald-text);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

/* FAQ Accordion */
.sr-faq-dark-item {
  background: var(--sr-bg-card);
  border: 1px solid var(--sr-border-subtle);
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 14px;
  box-shadow: var(--sr-shadow-card);
  transition: all 0.2s ease;
}

.sr-faq-dark-item.active {
  border-color: var(--sr-copper);
}

.sr-faq-btn-dark {
  width: 100%;
  padding: 22px 26px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: none;
  border: none;
  color: var(--sr-text-primary);
  font-size: 1.04rem;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
  gap: 16px;
}

.sr-faq-btn-dark svg {
  color: var(--sr-copper);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.sr-faq-dark-item.active .sr-faq-btn-dark svg {
  transform: rotate(180deg);
}

.sr-faq-body-dark {
  padding: 0 26px 24px;
  color: var(--sr-text-secondary);
  font-size: 0.9375rem;
  line-height: 1.7;
}

/* Footer */
.sr-footer {
  background: var(--sr-bg-deep);
  border-top: 1px solid var(--sr-border-subtle);
  padding: 68px 0 96px;
  color: var(--sr-text-secondary);
  font-size: 0.875rem;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.sr-footer-heading {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--sr-text-primary);
  margin: 0 0 16px;
}

.sr-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 0.78rem;
  color: var(--sr-text-secondary);
}

.sr-footer-links a:hover {
  color: var(--sr-copper-text);
}

.sr-footer-bottom {
  padding-top: 28px;
  border-top: 1px solid var(--sr-border-subtle);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 0.78rem;
  color: var(--sr-text-muted);
}

.sr-footer-bottom a:hover {
  color: var(--sr-text-primary);
}

/* =====================================================================
   THEME SELECTOR & ACCENT PRESET INTEGRATION
   ===================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .sr-site {
  --sr-copper: var(--theme-accent-primary, #e06824);
  --sr-copper-light: var(--theme-accent-secondary, var(--theme-accent-primary, #f78d48));
  --sr-copper-text: var(--theme-accent-primary, #f78d48);
  --sr-copper-dark: var(--theme-accent-primary-hover, #b84e12);
  --sr-copper-soft: var(--theme-accent-primary-light, rgba(224, 104, 36, 0.14));
  --sr-copper-glow: var(--theme-accent-glow, rgba(224, 104, 36, 0.28));
  --sr-border-copper: color-mix(in srgb, var(--theme-accent-primary, #e06824) 42%, transparent);
}

/* =====================================================================
   LIGHT MOOD (CLEAN ALPINE LIGHT PALETTE)
   ===================================================================== */
html.light .sr-site,
body.light .sr-site,
[data-theme-mood="light"] .sr-site,
:root[data-theme-mood="light"] .sr-site {
  --sr-bg-obsidian: var(--theme-bg-base, #f4f7fb);
  --sr-bg-deep: var(--theme-bg-card, #e9eff7);
  --sr-bg-slate: var(--theme-bg-card, #ebf1f8);
  --sr-bg-elevated: var(--theme-bg-surface, #ffffff);
  --sr-bg-card: var(--theme-bg-surface, #ffffff);
  --sr-bg-inset: var(--theme-bg-base, #f4f7fb);
  --sr-bg-glass: rgba(255, 255, 255, 0.94);
  --sr-bg-surface-soft: #f1f5f9;
  --sr-bg-surface-hover: #e2e8f0;
  --sr-header-bg: color-mix(in srgb, var(--theme-bg-surface, #ffffff) 92%, transparent);
  --sr-header-bg-scrolled: var(--theme-bg-surface, #ffffff);
  --sr-hero-bg: radial-gradient(circle at 80% 20%, #dbeafe 0%, var(--theme-bg-base, #f4f7fb) 70%);
  --sr-grid-line: rgba(15, 23, 42, 0.045);
  --sr-input-bg: #ffffff;
  --sr-slider-track: #cbd5e1;

  --sr-copper-text: #c2410c;
  --sr-copper-soft: rgba(224, 104, 36, 0.1);
  --sr-border-copper: rgba(224, 104, 36, 0.35);

  --sr-gold: #d97706;
  --sr-emerald-text: #047857;
  --sr-emerald-soft: rgba(16, 185, 129, 0.14);
  --sr-emerald-border: rgba(5, 150, 105, 0.35);
  --sr-success-bg: #ecfdf5;
  --sr-risk-low: #b45309;
  --sr-risk-moderate: #c2410c;
  --sr-risk-severe: #dc2626;
  --sr-risk-critical: #b91c1c;

  --sr-border-subtle: var(--theme-border, rgba(15, 23, 42, 0.1));
  --sr-border-strong: rgba(15, 23, 42, 0.2);
  --sr-shadow-card: 0 10px 32px rgba(15, 23, 42, 0.07);
  --sr-shadow-elevated: 0 20px 50px rgba(15, 23, 42, 0.12);

  --sr-text-primary: var(--theme-text-primary, #0f172a);
  --sr-text-secondary: var(--theme-text-secondary, #334155);
  --sr-text-muted: var(--theme-text-muted, #64748b);
  --sr-logo-icon-bg: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
  --sr-layer-num-bg: #e2e8f0;
  --sr-layer-num-text: #0f172a;
  --sr-ghost-bg: #ffffff;
  --sr-ghost-hover: #f1f5f9;

  color-scheme: light;
}

html.light .sr-site .sr-hero-bg-photo,
:root[data-theme-mood="light"] .sr-site .sr-hero-bg-photo {
  opacity: 0.12;
  mix-blend-mode: multiply;
  filter: contrast(1.05) brightness(1.05);
}

/* Preserve preset accent color in light mode */
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="light"] .sr-site,
html.light[data-theme-preset]:not([data-theme-preset="original"]) .sr-site {
  --sr-copper-text: var(--theme-accent-primary, #c2410c);
  --sr-copper-soft: var(--theme-accent-primary-light, rgba(224, 104, 36, 0.1));
  --sr-border-copper: color-mix(in srgb, var(--theme-accent-primary, #e06824) 38%, transparent);
}

/* =====================================================================
   DARK MOOD (OBSIDIAN SLATE & IMMERSIVE DARK PRESET HARMONIZATION)
   ===================================================================== */
html.dark .sr-site,
body.dark .sr-site,
[data-theme-mood="dark"] .sr-site,
:root[data-theme-mood="dark"] .sr-site {
  --sr-bg-obsidian: var(--theme-bg-base, #080c14);
  --sr-bg-deep: var(--theme-bg-base, #05080f);
  --sr-bg-slate: var(--theme-bg-surface, #0e1622);
  --sr-bg-elevated: var(--theme-bg-card, #141f2e);
  --sr-bg-card: var(--theme-bg-card, #121c2b);
  --sr-bg-inset: var(--theme-bg-base, #090f18);
  --sr-bg-glass: color-mix(in srgb, var(--theme-bg-surface, #0e1622) 88%, transparent);
  --sr-bg-surface-soft: rgba(255, 255, 255, 0.045);
  --sr-bg-surface-hover: var(--theme-bg-card-hover, rgba(255, 255, 255, 0.09));
  --sr-header-bg: color-mix(in srgb, var(--theme-bg-base, #080c14) 90%, transparent);
  --sr-header-bg-scrolled: color-mix(in srgb, var(--theme-bg-base, #080c14) 97%, transparent);
  --sr-hero-bg: radial-gradient(circle at 80% 20%, var(--theme-bg-card, #172438) 0%, var(--theme-bg-base, #080c14) 72%);
  --sr-input-bg: var(--theme-bg-base, #080c14);
  --sr-slider-track: rgba(255, 255, 255, 0.14);

  --sr-text-primary: var(--theme-text-primary, #f8fafc);
  --sr-text-secondary: var(--theme-text-secondary, #cbd5e1);
  --sr-text-muted: var(--theme-text-muted, #94a3b8);
  --sr-border-subtle: var(--theme-border, rgba(255, 255, 255, 0.09));
  --sr-border-strong: rgba(255, 255, 255, 0.18);
  --sr-logo-icon-bg: var(--theme-bg-card, #141f2e);

  color-scheme: dark;
}

/* =====================================================================
   CUSTOM BACKGROUND MODE (Handles both Dark and Light custom hexes)
   ===================================================================== */
[data-theme-bg-mode="custom"] .sr-site {
  --sr-bg-obsidian: var(--theme-bg-base);
  --sr-bg-deep: var(--theme-bg-card);
  --sr-bg-slate: var(--theme-bg-card);
  --sr-bg-elevated: var(--theme-bg-surface);
  --sr-bg-card: var(--theme-bg-surface);
  --sr-bg-inset: var(--theme-bg-base);
  --sr-bg-glass: color-mix(in srgb, var(--theme-bg-surface) 92%, transparent);
  --sr-header-bg: color-mix(in srgb, var(--theme-bg-surface) 92%, transparent);
  --sr-header-bg-scrolled: var(--theme-bg-surface);
  --sr-hero-bg: var(--theme-bg-base);
  --sr-input-bg: var(--theme-bg-base);
  --sr-text-primary: var(--theme-text-primary);
  --sr-text-secondary: var(--theme-text-secondary);
  --sr-text-muted: var(--theme-text-muted);
  --sr-border-subtle: var(--theme-border);
}

/* =====================================================================
   RESPONSIVE BREAKPOINTS
   ===================================================================== */
@media (max-width: 1280px) {
  .sr-nav-links {
    gap: 16px;
  }
  .sr-nav-links a {
    font-size: 0.8125rem;
  }
}

@media (max-width: 1100px) {
  .sr-nav-links {
    gap: 12px;
  }
}

@media (max-width: 1024px) {
  .sr-hero-content-wrap,
  .sr-anatomy-grid,
  .sr-hail-output {
    grid-template-columns: 1fr;
  }
  .sr-services-obsidian-grid,
  .sr-timeline-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .sr-threat-scale {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 920px) {
  .sr-nav-links,
  .sr-nav-cta {
    display: none;
  }
  .sr-hamburger {
    display: flex;
  }
  .sr-nav-container {
    height: 68px;
  }
}

@media (max-width: 768px) {
  .sr-services-obsidian-grid,
  .sr-timeline-grid,
  .sr-threat-scale,
  .sr-trust-matrix {
    grid-template-columns: 1fr;
  }
  .sr-anatomy-box,
  .sr-estimator-dark,
  .sr-dark-form-card,
  .sr-threat-box {
    padding: 24px;
  }
  .sr-comparison-container {
    height: 340px;
  }
}

@media (max-width: 480px) {
  .sr-section-block {
    padding: 64px 0;
  }
  .sr-hero-content-wrap {
    padding: 56px 0;
  }
  .sr-hero-h1 {
    font-size: clamp(2rem, 8vw, 2.75rem);
  }
  .sr-hero-actions-row {
    flex-direction: column;
  }
  .sr-hero-actions-row .sr-btn {
    width: 100%;
    justify-content: center;
  }
}
`;
