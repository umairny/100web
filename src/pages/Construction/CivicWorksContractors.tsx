import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  Activity,
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Compass,
  Cpu,
  FileSpreadsheet,
  Gauge,
  HelpCircle,
  Menu,
  Phone,
  Ruler,
  Shield,
  ShieldCheck,
  Truck,
  UploadCloud,
  X,
  Zap,
} from "lucide-react";
import { imageUrl } from "../../assets/images";

// Asset Image Resolvers
const heroImg =
  imageUrl("Construction/civicworks/hero.webp") ||
  "/images/Construction/civicworks/hero.webp";
const roadImg =
  imageUrl("Construction/civicworks/road.webp") ||
  "/images/Construction/civicworks/road.webp";
const waterImg =
  imageUrl("Construction/civicworks/water.webp") ||
  "/images/Construction/civicworks/water.webp";
const bridgeImg =
  imageUrl("Construction/civicworks/bridge.webp") ||
  "/images/Construction/civicworks/bridge.webp";

// Nav items
const navItems = [
  { label: "CAD Stations", id: "cw-stations" },
  { label: "Schedule Matrix", id: "cw-fasttrack" },
  { label: "Fleet Telemetry", id: "cw-fleet" },
  { label: "Capabilities", id: "cw-capabilities" },
  { label: "Megaprojects", id: "cw-projects" },
  { label: "DOT Credentials", id: "cw-credentials" },
  { label: "Procurement FAQ", id: "cw-faq" },
];

// 1. Station-by-Station CAD Chainage Profile
const corridorStations = [
  {
    station: "STA 0+00",
    title: "Interstate Interchange & Flyover Ramp",
    elevation: "ELEV +742.80'",
    chainage: "Milepost 0.00",
    subgrade: "Lime Stabilized Class 1 (98.5% Proctor)",
    utilities: "138kV Transmission Vault Relocated",
    inspection: "DOT Sign-Off #DOT-401-PASS",
    desc: "Post-tensioned concrete structural flyover with 160-ton precast Florida I-beams and MSE mechanically stabilized earth retaining walls.",
  },
  {
    station: "STA 14+20",
    title: '60" Precast Concrete Box Culvert',
    elevation: "ELEV +729.10'",
    chainage: "Milepost 0.27",
    subgrade: "Crushed Riprap & Geotextile Bedding",
    utilities: "Live Stream Flow Diversion Active",
    inspection: "EPA / USACE Permit Verified",
    desc: "Dual 12'x8' precast storm culverts engineered for 100-year hydraulic storm events with energy dissipator wingwalls.",
  },
  {
    station: "STA 28+50",
    title: '48" Zinc-Coated Water Transmission Main',
    elevation: "ELEV +736.40'",
    chainage: "Milepost 0.54",
    subgrade: "Washed Granular Aggregate Bedding",
    utilities: "AWWA C151 Class 350 Ductile Iron",
    inspection: "Hydrostatic 250 PSI Test PASSED",
    desc: "Deep trench laser-guided excavation with active wellpoint dewatering and automated cathodic protection sensors.",
  },
  {
    station: "STA 42+00",
    title: "Superpave Paving & ITS Fiber Gantry",
    elevation: "ELEV +751.20'",
    chainage: "Milepost 0.80",
    subgrade: '10" Graded Aggregate Base (100% Proctor)',
    utilities: "96-Strand Single-Mode DOT Fiber Duct",
    inspection: "Nuclear Density Gauge 99.1% Density",
    desc: "Continuous asphalt paving train with polymer-modified FC-9.5 wearing surface and dynamic electronic message gantries.",
  },
  {
    station: "STA 52+80",
    title: "Grade-Separated Railroad Overpass",
    elevation: "ELEV +768.90'",
    chainage: "Milepost 1.00 (Corridor End)",
    subgrade: "Driven Steel HP 14x89 Foundation Piles",
    utilities: "Class 1 Railroad Signal Coordination",
    inspection: "FRA / AREMA Structural Approval",
    desc: "Heavy structural steel plate girder overpass span erected under live 24/7 rail corridor telemetry monitoring.",
  },
];

// 2. Heavy Machine Fleet Telemetry
const heavyFleet = [
  {
    id: "dozer",
    model: "Caterpillar D8T LGP Bulldozer",
    role: "Mass Grading & Subgrade Trimming",
    gps: "3D Trimble GNSS Dual-Receiver",
    accuracy: "±0.015 ft Automated Blade Deviation",
    telemetry: "Active 428 HP • Tier 4 Final",
  },
  {
    id: "miller",
    model: "Wirtgen W 220 Fi Cold Profiler",
    role: "Full-Width Asphalt Cold Milling",
    gps: "Level Pro Plus Automatic Grade System",
    accuracy: `8' 2" Milling Width • 13" Depth in Single Pass`,
    telemetry: "Active 801 HP • Real-Time Vacuum Extraction",
  },
  {
    id: "paver",
    model: "Vögele Super 2000-3i Asphalt Paver",
    role: "Superpave Highway Surface Lifts",
    gps: "Niveltronic Plus 3D Laser Screed Control",
    accuracy: "Up to 36 ft Paving Width • 1,200 Tons/Hr",
    telemetry: "Electric Heated Screed • Zero Segregation",
  },
  {
    id: "crane",
    model: "Tadano Demag CC 3800-1 Crane",
    role: "Heavy Structural Bridge Girder Lifts",
    gps: "Load Moment Indicator (LMI) Active",
    accuracy: "715-Ton Capacity • 472 ft Max Tip Height",
    telemetry: "Wind Speed Safety Interlock Active",
  },
];

// 3. Fast-Track Scope Options
const fastTrackScopes = [
  {
    id: "arterial",
    name: "Arterial Highway & Corridor Widening",
    baseMonths: 18,
    fastMonths: 11,
    baseCost: 32000000,
  },
  {
    id: "bridge",
    name: "Multi-Span Structural Bridge Replacement",
    baseMonths: 14,
    fastMonths: 8,
    baseCost: 24000000,
  },
  {
    id: "trunkline",
    name: "Deep Trench Utility & Water Interceptor",
    baseMonths: 12,
    fastMonths: 7,
    baseCost: 18500000,
  },
  {
    id: "site_megaproject",
    name: "Civic Logistics & Regional Stormwater Basin",
    baseMonths: 16,
    fastMonths: 9,
    baseCost: 28000000,
  },
];

// 4. Featured Megaprojects
const megaprojects = [
  {
    name: "I-94 Northern Gateway Reconstruction",
    agency: "State Dept. of Transportation",
    contract: "$58.4M",
    fastTrack: "Completed 74 Days Early",
    stats: "12.8 Lane Miles • 240,000 Tons Superpave • 3 Flyovers",
    image: roadImg,
  },
  {
    name: "Tri-County Raw Water Interceptor",
    agency: "Regional Water Supply Board",
    contract: "$36.2M",
    fastTrack: "Zero Customer Outage Recorded",
    stats: '38,000 LF 54" Ductile Iron • 12 Microtunnel Crossings',
    image: waterImg,
  },
  {
    name: "Canyon River Memorial Bridge",
    agency: "County Transportation Authority",
    contract: "$26.8M",
    fastTrack: "Accelerated Weekend Deck Replacement",
    stats: "820-ft Steel Truss Span • 8,400 PSI High-Early Concrete",
    image: bridgeImg,
  },
  {
    name: "Metropolitan Civic Logistics Campus",
    agency: "Port & Airport Authority",
    contract: "$44.5M",
    fastTrack: "LEED Gold Certified Site Civil",
    stats: "680,000 CY Mass Excavation • 35-Acre Stormwater Lagoon",
    image: heroImg,
  },
];

// FAQs
const faqsList = [
  {
    q: "How does CivicWorks mitigate liquidated damages on high-profile public works?",
    a: "We deploy dual-shift 24/7 fast-track operations with pre-purchased critical path materials, automated 3D GPS machine fleets, and in-house asphalt plants to eliminate supply bottlenecks and routinely claim early completion incentives.",
  },
  {
    q: "What is your certified single-project and aggregate surety bond capacity?",
    a: "CivicWorks is backed by Treasury-listed (A+ rated) sureties with single-project bonding up to $75,000,000 and an aggregate bonding facility of $250,000,000+.",
  },
  {
    q: "Are all projects certified for Buy America and Davis-Bacon compliance?",
    a: "Yes. Every steel heat number, aggregate quarry certification, and certified weekly payroll is managed through automated compliance auditing software meeting 100% of federal FHWA and state DOT requirements.",
  },
  {
    q: "Can CivicWorks perform emergency disaster road & bridge repairs?",
    a: "Our heavy disaster response division maintains a 2-hour mobilization SLA for emergency culvert washouts, bridge structural strikes, water main ruptures, and post-storm route clearing.",
  },
];

export function CivicWorksContractors() {
  const [activeStation, setActiveStation] = useState(corridorStations[0]);
  const [activeScope, setActiveScope] = useState(fastTrackScopes[0]);
  const [acceleratedMode, setAcceleratedMode] = useState(true);

  // Nav & Drawer State
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("cw-stations");

  // RFP Form State
  const [rfpAgency, setRfpAgency] = useState("");
  const [rfpContact, setRfpContact] = useState("");
  const [rfpEmail, setRfpEmail] = useState("");
  const [rfpCode, setRfpCode] = useState("");
  const [rfpNotes, setRfpNotes] = useState("");
  const [rfpSubmitted, setRfpSubmitted] = useState(false);

  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (window.scrollY < 200) {
        setActiveNav(navItems[0].id);
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 70
      ) {
        setActiveNav(navItems[navItems.length - 1].id);
        return;
      }

      const threshold = 180;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          setActiveNav(navItems[i].id);
          return;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMenuOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActiveNav(id);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  // Schedule & Savings Calculation
  const scheduleMetrics = useMemo(() => {
    const monthsSaved = activeScope.baseMonths - activeScope.fastMonths;
    const daysSaved = monthsSaved * 30;
    const motSavings = daysSaved * 3200;
    const dotBonus = daysSaved * 12500;
    const totalBenefit = motSavings + dotBonus;

    return {
      duration: acceleratedMode
        ? `${activeScope.fastMonths} Months`
        : `${activeScope.baseMonths} Months`,
      daysSaved: acceleratedMode
        ? `${daysSaved} Days Faster`
        : "Standard Timeline",
      motSavings: `$${(motSavings / 1000000).toFixed(2)}M`,
      dotBonus: `$${(dotBonus / 1000000).toFixed(2)}M`,
      totalBenefit: `$${(totalBenefit / 1000000).toFixed(2)}M`,
    };
  }, [activeScope, acceleratedMode]);

  const handleRfpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRfpSubmitted(true);
  };

  return (
    <div className="cw-site" id="cw-top">
      <style>{css}</style>

      {/* 1. Sticky Header */}
      <header className={`cw-header${scrolled ? " scrolled" : ""}`}>
        <div className="cw-wrap cw-header-inner">
          <a
            href="#cw-top"
            className="cw-brand-link"
            onClick={(e) => scrollTo(e, "cw-top")}
          >
            <div className="cw-brand-box">CW</div>
            <h2 className="cw-brand-title">CIVICWORKS</h2>
          </a>

          {/* Desktop Nav Links */}
          <nav className="cw-nav-links" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`cw-nav-item${isActive ? " active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => scrollTo(e, item.id)}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="cw-header-actions">
            <a
              href="#cw-rfp-portal"
              className="cw-cta-btn"
              onClick={(e) => scrollTo(e, "cw-rfp-portal")}
            >
              Submit RFP
            </a>

            <button
              type="button"
              className="cw-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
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
          <div className="cw-drawer-root">
            <div
              className="cw-drawer-backdrop"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div
              className="cw-drawer-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Civil Engineering Menu"
            >
              <div className="cw-drawer-header">
                <div className="flex items-center gap-3">
                  <div className="cw-brand-box cw-brand-box-sm">CW</div>
                  <div>
                    <h2 className="cw-drawer-title">CIVICWORKS</h2>
                    <span className="cw-drawer-sub">Terminal Menu</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="cw-drawer-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="cw-drawer-body">
                {navItems.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`cw-drawer-link${isActive ? " active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => scrollTo(e, item.id)}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 cw-drawer-arrow" />
                    </a>
                  );
                })}
              </div>

              <div className="cw-drawer-footer">
                <a href="tel:8005559400" className="cw-drawer-phone">
                  <Phone className="w-4 h-4 cw-accent-text" />
                  <span>Heavy Civil Desk: (800) 555-9400</span>
                </a>
                <a
                  href="#cw-rfp-portal"
                  className="cw-btn cw-btn-neon w-full"
                  onClick={(e) => scrollTo(e, "cw-rfp-portal")}
                >
                  Submit RFP Plan Set
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 3. Hero Section (Blueprint Terminal Aesthetic) */}
      <section className="cw-hero-terminal">
        <img
          src={heroImg}
          alt="Heavy civil roadway and municipal infrastructure by CivicWorks"
          className="cw-hero-bg"
        />
        <div className="cw-hero-blueprint-grid"></div>
        <div className="cw-hero-shade"></div>
        <div className="cw-wrap">
          <div className="cw-hero-inner">
            <div className="cw-tag-badge">
              <Activity className="w-3.5 h-3.5" />
              DOT Prequalified General Contractor • $250M Surety Bonding Line
            </div>
            <h1 className="cw-hero-h1">
              Heavy civil engineering <br />
              <span>built for public impact.</span>
            </h1>
            <p className="cw-hero-p">
              We engineer and construct arterial highway corridors, structural
              multi-span bridges, and deep-trench water interceptors with 24/7
              fast-track acceleration and zero bond defaults.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="#cw-stations"
                className="cw-btn cw-btn-neon cw-btn-lg"
                onClick={(e) => scrollTo(e, "cw-stations")}
              >
                <Compass className="w-5 h-5" />
                Inspect CAD Station Chainage
              </a>
              <a
                href="#cw-fasttrack"
                className="cw-btn cw-btn-outline cw-btn-lg"
                onClick={(e) => scrollTo(e, "cw-fasttrack")}
              >
                <Calculator className="w-5 h-5" />
                Accelerated Schedule Matrix
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Industrial Telemetry Metric HUD */}
      <section className="cw-hud-bar">
        <div className="cw-wrap cw-hud-grid">
          <div className="cw-hud-stat">
            <div className="cw-hud-icon">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3>0.61</h3>
              <p>OSHA EMR Safety Score</p>
            </div>
          </div>

          <div className="cw-hud-stat">
            <div className="cw-hud-icon">
              <CircleDollarSign className="w-6 h-6" />
            </div>
            <div>
              <h3>$250M+</h3>
              <p>Surety Bonding Line</p>
            </div>
          </div>

          <div className="cw-hud-stat">
            <div className="cw-hud-icon">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3>320+</h3>
              <p>GPS Heavy Fleet Units</p>
            </div>
          </div>

          <div className="cw-hud-stat">
            <div className="cw-hud-icon">
              <Gauge className="w-6 h-6" />
            </div>
            <div>
              <h3>100%</h3>
              <p>On-Time DOT Record</p>
            </div>
          </div>

          <div className="cw-hud-stat">
            <div className="cw-hud-icon">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3>$750M+</h3>
              <p>Public Projects Built</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive CAD Station Chainage Profile */}
      <section id="cw-stations" className="cw-section">
        <div className="cw-wrap">
          <div className="cw-section-head">
            <div className="cw-section-eyebrow">
              <Ruler className="w-4 h-4" />
              CAD Chainage Profile (Milepost 0.00 – 1.00)
            </div>
            <h2 className="cw-section-title">
              Interactive Corridor Station Viewer
            </h2>
            <p className="cw-section-desc text-sm max-w-2xl mx-auto">
              Select corridor stations along the 1-mile project alignment to
              inspect laser grade elevations, subterranean utility clearances,
              and QA/QC inspection sign-offs.
            </p>
          </div>

          <div className="cw-station-card">
            {/* Station Horizontal Rail */}
            <div className="cw-station-track">
              {corridorStations.map((st) => (
                <button
                  key={st.station}
                  type="button"
                  className={`cw-station-btn${
                    activeStation.station === st.station ? " active" : ""
                  }`}
                  onClick={() => setActiveStation(st)}
                >
                  <div className="cw-font-stencil text-sm font-black">
                    {st.station}
                  </div>
                  <div className="text-[11px] opacity-80 font-mono">
                    {st.chainage}
                  </div>
                </button>
              ))}
            </div>

            {/* Station Telemetry Display */}
            <div className="cw-station-grid">
              <div>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span className="cw-station-badge">
                    {activeStation.station}
                  </span>
                  <span className="font-mono text-xs cw-muted-text">
                    Chainage: {activeStation.chainage} • Datum Elevation:{" "}
                    {activeStation.elevation}
                  </span>
                </div>
                <h3 className="cw-font-stencil text-3xl font-black cw-primary-text mb-3">
                  {activeStation.title}
                </h3>
                <p className="cw-secondary-text text-sm mb-6 leading-relaxed">
                  {activeStation.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="cw-spec-inset-box">
                    <span className="cw-muted-text block mb-1">
                      Subgrade &amp; Foundation:
                    </span>
                    <strong className="cw-primary-text">
                      {activeStation.subgrade}
                    </strong>
                  </div>
                  <div className="cw-spec-inset-box">
                    <span className="cw-muted-text block mb-1">
                      Utility / Conflict Status:
                    </span>
                    <strong className="cw-accent-text">
                      {activeStation.utilities}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Inspector QC Sign-off Card */}
              <div className="cw-station-telemetry-box">
                <div className="cw-qc-head">
                  <span>DOT Station QC Log</span>
                  <BadgeCheck className="w-4 h-4" />
                </div>
                <div className="cw-telemetry-row">
                  <span className="cw-muted-text">Station ID:</span>
                  <strong className="cw-primary-text">
                    {activeStation.station}
                  </strong>
                </div>
                <div className="cw-telemetry-row">
                  <span className="cw-muted-text">Surface Elevation:</span>
                  <strong className="cw-accent-text">
                    {activeStation.elevation}
                  </strong>
                </div>
                <div className="cw-telemetry-row">
                  <span className="cw-muted-text">Compliance Code:</span>
                  <strong className="cw-pass-text">
                    {activeStation.inspection}
                  </strong>
                </div>
                <div className="cw-telemetry-row">
                  <span className="cw-muted-text">GPS Tolerance:</span>
                  <strong className="cw-primary-text">
                    ±0.015 ft (Trimble 3D)
                  </strong>
                </div>

                <a
                  href="#cw-rfp-portal"
                  className="cw-btn cw-btn-neon w-full mt-4 !text-xs !py-2.5"
                  onClick={(e) => {
                    scrollTo(e, "cw-rfp-portal");
                    setRfpNotes(
                      `Requesting CAD Alignment Profiles for: ${activeStation.station} - ${activeStation.title}`
                    );
                  }}
                >
                  Download Alignment Plan Sets
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Accelerated Schedule & Incentive Matrix */}
      <section id="cw-fasttrack" className="cw-section cw-section-paper">
        <div className="cw-wrap">
          <div className="cw-section-head">
            <div className="cw-section-eyebrow">
              <Zap className="w-4 h-4" />
              Contract Schedule Engineering
            </div>
            <h2 className="cw-section-title">
              24/7 Fast-Track Schedule &amp; Incentive Matrix
            </h2>
            <p className="cw-section-desc text-sm max-w-2xl mx-auto">
              Compare standard linear construction schedules against
              CivicWorks&apos; 24/7 dual-shift accelerated operations to
              quantify liquidated damage mitigation and early completion
              bonuses.
            </p>
          </div>

          <div className="cw-fasttrack-card">
            <div className="cw-calc-grid">
              <div className="space-y-6">
                <div>
                  <div className="cw-paper-label">
                    1. Select Public Works Scope Category:
                  </div>
                  <div className="cw-scope-selector">
                    {fastTrackScopes.map((sc) => (
                      <button
                        key={sc.id}
                        type="button"
                        className={`cw-scope-chip${
                          activeScope.id === sc.id ? " active" : ""
                        }`}
                        onClick={() => setActiveScope(sc)}
                      >
                        <div className="cw-scope-name">{sc.name}</div>
                        <div className="cw-scope-timeline">
                          Baseline: {sc.baseMonths} Mos • Fast-Track:{" "}
                          {sc.fastMonths} Mos
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Schedule Toggle */}
                <div>
                  <div className="cw-paper-label">
                    2. Shift &amp; Crew Mobilization Mode:
                  </div>
                  <div className="flex gap-3 flex-col sm:flex-row">
                    <button
                      type="button"
                      className={`cw-shift-btn${
                        acceleratedMode ? " is-active" : ""
                      }`}
                      onClick={() => setAcceleratedMode(true)}
                    >
                      ⚡ 24/7 Dual-Shift Accelerated Fast-Track
                    </button>
                    <button
                      type="button"
                      className={`cw-shift-btn${
                        !acceleratedMode ? " is-active" : ""
                      }`}
                      onClick={() => setAcceleratedMode(false)}
                    >
                      Standard Single-Shift Schedule
                    </button>
                  </div>
                </div>
              </div>

              {/* Incentive Metrics Display */}
              <div className="cw-scorecard-panel">
                <div className="cw-scorecard-tag">
                  Accelerated Impact Scorecard
                </div>
                <div className="cw-font-stencil cw-scorecard-duration">
                  {scheduleMetrics.duration}
                </div>
                <div className="cw-scorecard-highlight">
                  {scheduleMetrics.daysSaved}
                </div>

                <div className="cw-scorecard-rows">
                  <div className="flex justify-between">
                    <span>Traffic (MOT) Cost Savings:</span>
                    <strong>{scheduleMetrics.motSavings}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>DOT Early Bonus Potential:</span>
                    <strong className="cw-scorecard-accent">
                      {scheduleMetrics.dotBonus}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Public Value Saved:</span>
                    <strong className="cw-scorecard-pass">
                      {scheduleMetrics.totalBenefit}
                    </strong>
                  </div>
                </div>

                <a
                  href="#cw-rfp-portal"
                  className="cw-btn cw-btn-neon w-full !text-xs"
                  onClick={(e) => {
                    scrollTo(e, "cw-rfp-portal");
                    setRfpNotes(
                      `Fast-Track Request: ${activeScope.name} | Accelerated Target: ${scheduleMetrics.duration} (${scheduleMetrics.daysSaved})`
                    );
                  }}
                >
                  Request Fast-Track Feasibility Plan
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Heavy Equipment Telemetry HUD */}
      <section id="cw-fleet" className="cw-section blueprint-mode">
        <div className="cw-wrap">
          <div className="cw-section-head">
            <div className="cw-section-eyebrow">
              <Cpu className="w-4 h-4" />
              Machine Control Fleet
            </div>
            <h2 className="cw-section-title">
              GPS-Guided Machine Control Fleet
            </h2>
            <p className="cw-section-desc text-sm max-w-2xl mx-auto">
              Our 320+ unit fleet operates with real-time 3D CAD grade
              telemetry, continuous compaction monitoring, and telematics
              dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {heavyFleet.map((fleet) => (
              <div key={fleet.id} className="cw-fleet-card">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-bold cw-accent-text">
                    {fleet.role}
                  </span>
                  <span className="cw-fleet-badge">Live Telemetry</span>
                </div>
                <h4 className="cw-font-stencil text-2xl font-black cw-primary-text mb-3">
                  {fleet.model}
                </h4>
                <div className="cw-fleet-specs">
                  <div>
                    GNSS: <strong className="cw-primary-text">{fleet.gps}</strong>
                  </div>
                  <div>
                    Tolerance:{" "}
                    <strong className="cw-accent-text">{fleet.accuracy}</strong>
                  </div>
                </div>
                <div className="text-xs font-mono cw-muted-text">
                  Rating: {fleet.telemetry}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Core Capabilities Grid */}
      <section id="cw-capabilities" className="cw-section">
        <div className="cw-wrap">
          <div className="cw-section-head">
            <div className="cw-section-eyebrow">
              <Building2 className="w-4 h-4" />
              Turnkey Heavy Civil
            </div>
            <h2 className="cw-section-title">
              Municipal &amp; Civil Capabilities
            </h2>
            <p className="cw-section-desc text-sm max-w-2xl mx-auto">
              Self-performing complex civil scopes with internal asphalt
              batching, stone quarries, and heavy crane logistics.
            </p>
          </div>

          <div className="cw-capabilities-grid">
            <div className="cw-cap-box">
              <div className="cw-cap-frame">
                <img src={roadImg} alt="Heavy highway paving" />
              </div>
              <div className="cw-cap-body">
                <h3>Highway &amp; Arterials</h3>
                <p>
                  Multi-lane interstate widening, Superpave asphalt placement,
                  concrete barrier walls, and intelligent signalization.
                </p>
                <div className="mt-auto font-mono text-xs cw-accent-text font-bold">
                  DOT Prequalified Class A
                </div>
              </div>
            </div>

            <div className="cw-cap-box">
              <div className="cw-cap-frame">
                <img src={waterImg} alt="Deep utility trenching" />
              </div>
              <div className="cw-cap-body">
                <h3>Water &amp; Interceptors</h3>
                <p>
                  Large-diameter zinc ductile iron transmission mains, sanitary
                  interceptors, pump stations, and storm culverts.
                </p>
                <div className="mt-auto font-mono text-xs cw-accent-text font-bold">
                  AWWA / EPA Standards
                </div>
              </div>
            </div>

            <div className="cw-cap-box">
              <div className="cw-cap-frame">
                <img src={bridgeImg} alt="Structural bridge construction" />
              </div>
              <div className="cw-cap-body">
                <h3>Bridge &amp; Structures</h3>
                <p>
                  Post-tensioned concrete spans, driven H-piles, bridge deck
                  hydrodemolition, and railroad overpasses.
                </p>
                <div className="mt-auto font-mono text-xs cw-accent-text font-bold">
                  AASHTO Structural Specs
                </div>
              </div>
            </div>

            <div className="cw-cap-box">
              <div className="cw-cap-frame">
                <img src={heroImg} alt="Municipal earthwork" />
              </div>
              <div className="cw-cap-body">
                <h3>Site Civil &amp; Basins</h3>
                <p>
                  Mass grading, 3D GPS laser excavation, regional stormwater
                  retention lakes, and airport logistics pads.
                </p>
                <div className="mt-auto font-mono text-xs cw-accent-text font-bold">
                  LEED Site Prequalified
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Featured Megaprojects */}
      <section id="cw-projects" className="cw-section blueprint-mode">
        <div className="cw-wrap">
          <div className="cw-section-head">
            <div className="cw-section-eyebrow">
              <Award className="w-4 h-4" />
              Public Records
            </div>
            <h2 className="cw-section-title">Major Civil Case Studies</h2>
            <p className="cw-section-desc text-sm max-w-2xl mx-auto">
              Delivered on-spec, under budget, and with stellar audit compliance
              for state and federal transportation boards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {megaprojects.map((proj, idx) => (
              <div key={idx} className="cw-project-card group">
                <div className="h-60 relative overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="cw-proj-badge">{proj.contract}</div>
                  <div className="cw-proj-fasttrack">{proj.fastTrack}</div>
                </div>

                <div className="p-6">
                  <div className="text-xs font-mono cw-accent-text font-bold mb-1">
                    Agency: {proj.agency}
                  </div>
                  <h3 className="cw-font-stencil text-2xl font-black cw-primary-text mb-2">
                    {proj.name}
                  </h3>
                  <p className="cw-proj-stats">{proj.stats}</p>
                  <a
                    href="#cw-rfp-portal"
                    className="text-xs font-mono font-bold cw-accent-text hover:underline"
                    onClick={(e) => scrollTo(e, "cw-rfp-portal")}
                  >
                    View DOT Verification Record →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. DOT Prequalification Credentials */}
      <section id="cw-credentials" className="cw-section">
        <div className="cw-wrap">
          <div className="cw-section-head">
            <div className="cw-section-eyebrow">
              <ShieldCheck className="w-4 h-4" />
              Surety &amp; Safety Compliance
            </div>
            <h2 className="cw-section-title">Prequalification Matrix</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { title: "DOT Unlimited", subtitle: "State General Contractor" },
              { title: "0.61 EMR", subtitle: "OSHA VPP Star Safety" },
              { title: "$250M Surety", subtitle: "Treasury-Listed A+ Bond" },
              { title: "Buy America", subtitle: "100% Domestic Traceability" },
              { title: "Davis-Bacon", subtitle: "Certified Payroll Audited" },
              { title: "APWA Member", subtitle: "Public Works Association" },
            ].map((cred, idx) => (
              <div key={idx} className="cw-cred-card">
                <Shield className="w-7 h-7 cw-accent-text mx-auto mb-2" />
                <div className="font-bold cw-primary-text text-sm mb-1">
                  {cred.title}
                </div>
                <div className="text-[11px] cw-muted-text">{cred.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. RFP / IFB Plan Submission Portal */}
      <section id="cw-rfp-portal" className="cw-section cw-section-paper">
        <div className="cw-wrap">
          <div className="cw-rfp-card">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <div className="cw-section-eyebrow">
                  <FileSpreadsheet className="w-4 h-4" />
                  Estimating Gateway
                </div>
                <h2 className="cw-font-stencil text-3xl sm:text-4xl font-black cw-paper-heading mb-4 leading-tight">
                  Submit RFP Plan Sets <br />
                  <span className="cw-paper-accent">&amp; Bid Documents</span>
                </h2>
                <p className="cw-paper-muted text-sm leading-relaxed mb-6">
                  Our Chief Estimator reviews municipal capital improvement plan
                  sets, quantity takeoffs, and engineering specifications with
                  24-hour bid bond verification.
                </p>

                <div className="space-y-3 font-mono text-xs cw-paper-secondary mb-8">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 cw-paper-accent shrink-0" />
                    <span>
                      Instant $75M single-project bid bond pre-clearance
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 cw-paper-accent shrink-0" />
                    <span>
                      Complete itemized unit-price schedule of values
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 cw-paper-accent shrink-0" />
                    <span>DBE &amp; Small Business participation commitment</span>
                  </div>
                </div>

                <div className="cw-rfp-contact-box">
                  <div className="cw-paper-muted">Estimating Hotline Direct:</div>
                  <div className="text-base font-bold cw-paper-heading mt-0.5">
                    (800) 555-9400
                  </div>
                  <div className="text-[11px] cw-paper-muted mt-1">
                    bids@civicworkscontractors.com
                  </div>
                </div>
              </div>

              {/* Submission Form */}
              <div className="lg:col-span-7">
                {rfpSubmitted ? (
                  <div className="cw-rfp-success">
                    <div className="cw-rfp-success-icon">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold cw-paper-heading mb-2">
                      RFP Documents Logged!
                    </h3>
                    <p className="cw-paper-muted text-xs mb-6">
                      Thank you,{" "}
                      <strong>{rfpContact || "Procurement Officer"}</strong> (
                      {rfpAgency || "Agency"}). Our estimating desk has
                      registered RFP #{rfpCode || "CW-BID"} and will confirm
                      review within <strong>2 hours</strong>.
                    </p>
                    <button
                      type="button"
                      className="cw-btn cw-btn-neon !text-xs"
                      onClick={() => setRfpSubmitted(false)}
                    >
                      Submit Another Document Set
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRfpSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="cw-paper-label">
                          Agency / Municipality *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. State DOT, Regional Water Authority"
                          value={rfpAgency}
                          onChange={(e) => setRfpAgency(e.target.value)}
                          className="cw-input-field"
                        />
                      </div>
                      <div>
                        <label className="cw-paper-label">
                          RFP / Contract Number *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. DOT-2026-HWY-108"
                          value={rfpCode}
                          onChange={(e) => setRfpCode(e.target.value)}
                          className="cw-input-field"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="cw-paper-label">
                          Contact Name &amp; Title *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. David Vance, PE"
                          value={rfpContact}
                          onChange={(e) => setRfpContact(e.target.value)}
                          className="cw-input-field"
                        />
                      </div>
                      <div>
                        <label className="cw-paper-label">
                          Official Agency Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. dvance@dot.state.gov"
                          value={rfpEmail}
                          onChange={(e) => setRfpEmail(e.target.value)}
                          className="cw-input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="cw-paper-label">
                        Scope Summary &amp; Milestone Timeline
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Provide details on linear footage, tonnage, box culvert counts, or bid closing deadline..."
                        value={rfpNotes}
                        onChange={(e) => setRfpNotes(e.target.value)}
                        className="cw-input-field"
                      />
                    </div>

                    <div>
                      <label className="cw-paper-label">
                        Upload Plan Sheets, CAD, or Specs (Optional)
                      </label>
                      <label className="cw-upload-box">
                        <UploadCloud className="w-8 h-8 cw-paper-accent mx-auto mb-2" />
                        <p className="text-xs cw-paper-secondary font-mono font-bold">
                          Drag &amp; drop PDF plan sets, ZIP files, or DWG CAD
                          sheets
                        </p>
                        <p className="text-[10px] cw-paper-muted mt-1 font-mono">
                          Max file size 150MB
                        </p>
                        <input type="file" className="hidden" />
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="cw-btn cw-btn-neon cw-btn-lg w-full mt-2"
                    >
                      Transmit RFP for Engineering Takeoff
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Procurement FAQs */}
      <section id="cw-faq" className="cw-section">
        <div className="cw-wrap">
          <div className="cw-section-head">
            <div className="cw-section-eyebrow">
              <HelpCircle className="w-4 h-4" />
              Procurement Inquiries
            </div>
            <h2 className="cw-section-title">Procurement &amp; Agency FAQs</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {faqsList.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`cw-faq-box${isOpen ? " active" : ""}`}
                >
                  <button
                    type="button"
                    className="cw-faq-btn cw-font-stencil"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 cw-faq-chevron${
                        isOpen ? " rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && <div className="cw-faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="cw-footer-block">
        <div className="cw-wrap">
          <div className="cw-footer-grid">
            <div className="cw-footer-col">
              <div className="cw-brand-link mb-4">
                <div className="cw-brand-box">CW</div>
                <div>
                  <h2 className="cw-brand-title">CIVICWORKS</h2>
                  <span className="text-[10px] cw-muted-text font-mono tracking-wider block">
                    HEAVY CIVIL INFRASTRUCTURE
                  </span>
                </div>
              </div>
              <p className="text-xs cw-muted-text leading-relaxed mb-4 font-mono">
                Prequalified municipal general contractor and heavy civil
                engineering builder. $250M aggregate surety line with 0.61 EMR
                safety record.
              </p>
              <div className="text-xs cw-accent-text font-mono font-bold">
                DOT Vendor ID #CW-99201 • Buy America Certified
              </div>
            </div>

            <div className="cw-footer-col">
              <h4>Infrastructure Scopes</h4>
              <ul className="cw-footer-links font-mono">
                <li>
                  <a
                    href="#cw-capabilities"
                    onClick={(e) => scrollTo(e, "cw-capabilities")}
                  >
                    Heavy Highway Paving
                  </a>
                </li>
                <li>
                  <a
                    href="#cw-capabilities"
                    onClick={(e) => scrollTo(e, "cw-capabilities")}
                  >
                    Deep Water Interceptors
                  </a>
                </li>
                <li>
                  <a
                    href="#cw-capabilities"
                    onClick={(e) => scrollTo(e, "cw-capabilities")}
                  >
                    Structural Bridge Spans
                  </a>
                </li>
                <li>
                  <a
                    href="#cw-capabilities"
                    onClick={(e) => scrollTo(e, "cw-capabilities")}
                  >
                    Mass Site Logistics
                  </a>
                </li>
                <li>
                  <a
                    href="#cw-capabilities"
                    onClick={(e) => scrollTo(e, "cw-capabilities")}
                  >
                    ITS Traffic Signalization
                  </a>
                </li>
              </ul>
            </div>

            <div className="cw-footer-col">
              <h4>Technical Systems</h4>
              <ul className="cw-footer-links font-mono">
                <li>
                  <a
                    href="#cw-stations"
                    onClick={(e) => scrollTo(e, "cw-stations")}
                  >
                    CAD Station Chainage Profile
                  </a>
                </li>
                <li>
                  <a
                    href="#cw-fasttrack"
                    onClick={(e) => scrollTo(e, "cw-fasttrack")}
                  >
                    24/7 Fast-Track Schedule Matrix
                  </a>
                </li>
                <li>
                  <a href="#cw-fleet" onClick={(e) => scrollTo(e, "cw-fleet")}>
                    GPS Machine Telemetry
                  </a>
                </li>
                <li>
                  <a
                    href="#cw-credentials"
                    onClick={(e) => scrollTo(e, "cw-credentials")}
                  >
                    Prequalification Matrix
                  </a>
                </li>
                <li>
                  <a href="#cw-faq" onClick={(e) => scrollTo(e, "cw-faq")}>
                    Procurement FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="cw-footer-col">
              <h4>Dispatch &amp; Headquarters</h4>
              <div className="space-y-2 text-xs cw-muted-text font-mono">
                <p>
                  📍 4400 Civic Infrastructure Parkway
                  <br />
                  Heavy Industrial Logistics Hub
                </p>
                <p>
                  📞 Estimating Desk:{" "}
                  <strong className="cw-primary-text">(800) 555-9400</strong>
                </p>
                <p>✉️ bids@civicworkscontractors.com</p>
              </div>
            </div>
          </div>

          <div className="cw-footer-bottom">
            <div>
              © {new Date().getFullYear()} CivicWorks Contractors Inc. All
              Rights Reserved.
            </div>
            <div className="flex gap-6 flex-wrap">
              <a href="#cw-credentials" onClick={(e) => scrollTo(e, "cw-credentials")}>
                Safety Charter
              </a>
              <a href="#cw-credentials" onClick={(e) => scrollTo(e, "cw-credentials")}>
                DBE Compliance
              </a>
              <a href="#cw-rfp-portal" onClick={(e) => scrollTo(e, "cw-rfp-portal")}>
                Surety Certificate
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const css = `
  /* ==========================================================================
     CIVICWORKS CONTRACTORS — HEAVY CIVIL & FULL LIGHT/DARK THEME ENGINE
     ========================================================================== */
  @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,600;0,700;0,800;1,700&family=Space+Grotesk:wght@500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

  .cw-site,
  .cw-drawer-menu {
    /* Primary Accent Tokens (Author Default: High-Vis Safety Chartreuse) */
    --cw-accent:            #d4ff00;
    --cw-accent-hover:      #b8de00;
    --cw-accent-text:       #d4ff00;
    --cw-accent-contrast:   #0c0e11;
    --cw-accent-soft:       rgba(212, 255, 0, 0.12);
    --cw-accent-border:     rgba(212, 255, 0, 0.36);
    --cw-accent-glow:       rgba(212, 255, 0, 0.3);

    /* Dark / Author Default Surfaces */
    --cw-bg-base:           #0c0e11;
    --cw-bg-surface:        #14171d;
    --cw-bg-panel:          #1b2028;
    --cw-bg-inset:          #0a0d11;
    --cw-bg-blueprint:      #0b1522;
    --cw-bg-blueprint-card: #122033;
    --cw-bg-footer:         #08090c;
    --cw-hud-bg:            #0f1217;
    --cw-header-bg:         rgba(12, 14, 17, 0.94);

    /* Dark / Author Default Text & Borders */
    --cw-text-primary:      #f3f5f8;
    --cw-text-secondary:    #cbd5e1;
    --cw-text-muted:        #94a3b8;
    --cw-border:            #28303d;
    --cw-border-subtle:     rgba(255, 255, 255, 0.1);
    --cw-pass-text:         #34d399;
    --cw-badge-info-bg:     rgba(30, 58, 138, 0.45);
    --cw-badge-info-text:   #93c5fd;
    --cw-badge-info-border: rgba(59, 130, 246, 0.4);

    /* Author Default "Blueprint Paper" Contrast Sections (#cw-fasttrack, #cw-rfp-portal) */
    --cw-paper-bg:          #f3f5f8;
    --cw-paper-card:        #ffffff;
    --cw-paper-inset:       #f1f5f9;
    --cw-paper-border:      #cbd5e1;
    --cw-paper-heading:     #0f141c;
    --cw-paper-secondary:   #334155;
    --cw-paper-muted:       #526071;
    --cw-paper-accent:      #004488;
    --cw-paper-accent-contrast: #ffffff;
    --cw-paper-accent-soft: rgba(0, 68, 136, 0.09);
    --cw-paper-input-bg:    #ffffff;
    --cw-paper-success-bg:  #ecfdf5;
    --cw-paper-success-bdr: #86efac;
    --cw-paper-success-ico: #047857;

    /* Scorecard Panel inside Schedule Matrix */
    --cw-score-bg:          #0b1522;
    --cw-score-text:        #ffffff;
    --cw-score-muted:       #94a3b8;
    --cw-score-border:      rgba(59, 130, 246, 0.32);
    --cw-score-accent:      #d4ff00;
    --cw-score-pass:        #34d399;
    --cw-score-divider:     rgba(255, 255, 255, 0.12);

    /* Hero Tokens */
    --cw-hero-bg:           #080a0d;
    --cw-hero-text:         #ffffff;
    --cw-hero-muted:        #cbd5e1;
    --cw-hero-grid:         rgba(0, 180, 216, 0.08);
    --cw-hero-shade:        linear-gradient(90deg, rgba(8, 10, 13, 0.97) 0%, rgba(8, 10, 13, 0.84) 48%, rgba(8, 10, 13, 0.45) 82%, rgba(8, 10, 13, 0.22) 100%);
    --cw-shadow-card:       0 20px 50px rgba(0, 0, 0, 0.45);
  }

  .cw-site {
    background-color: var(--cw-bg-base);
    color: var(--cw-text-primary);
    font-family: 'Space Grotesk', system-ui, -apple-system, sans-serif;
    line-height: 1.55;
    overflow-x: clip;
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  .cw-site * {
    box-sizing: border-box;
  }

  .cw-site a {
    text-decoration: none;
    color: inherit;
  }

  .cw-primary-text { color: var(--cw-text-primary); }
  .cw-secondary-text { color: var(--cw-text-secondary); }
  .cw-muted-text { color: var(--cw-text-muted); }
  .cw-accent-text { color: var(--cw-accent-text); }
  .cw-pass-text { color: var(--cw-pass-text); }

  .cw-paper-heading { color: var(--cw-paper-heading); }
  .cw-paper-secondary { color: var(--cw-paper-secondary); }
  .cw-paper-muted { color: var(--cw-paper-muted); }
  .cw-paper-accent { color: var(--cw-paper-accent); }

  .cw-font-stencil {
    font-family: 'Chakra Petch', sans-serif;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .cw-wrap {
    width: min(1400px, calc(100% - 64px));
    margin-inline: auto;
  }

  @media (max-width: 640px) {
    .cw-wrap {
      width: calc(100% - 32px);
    }
  }

  /* ==========================================================================
     HEADER & NAVIGATION
     ========================================================================== */
  .cw-header {
    position: sticky;
    top: 0;
    z-index: 100;
    width: 100%;
    background: var(--cw-header-bg);
    border-bottom: 1px solid var(--cw-border);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .cw-header-inner {
    height: 62px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .cw-brand-link {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .cw-brand-box {
    width: 34px;
    height: 34px;
    background: var(--cw-accent);
    color: var(--cw-accent-contrast);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Chakra Petch', sans-serif;
    font-weight: 900;
    font-size: 0.95rem;
    transform: skewX(-6deg);
    flex-shrink: 0;
    box-shadow: 0 0 12px var(--cw-accent-glow);
  }

  .cw-brand-box-sm {
    width: 30px;
    height: 30px;
    font-size: 0.85rem;
  }

  .cw-brand-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 1.2rem;
    font-weight: 900;
    color: var(--cw-text-primary);
    margin: 0;
    line-height: 1;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .cw-nav-links {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .cw-nav-item {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 0.8125rem;
    font-weight: 700;
    color: var(--cw-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding: 6px 14px;
    border-radius: 9999px;
    transition: all 0.2s ease;
    position: relative;
    display: inline-flex;
    align-items: center;
  }

  .cw-nav-item:hover {
    color: var(--cw-accent-text);
    background: var(--cw-accent-soft);
  }

  .cw-nav-item.active {
    color: var(--cw-accent-text);
    background: var(--cw-accent-soft);
    font-weight: 800;
    box-shadow: inset 0 0 0 1px var(--cw-accent-border);
  }

  .cw-nav-item.active::after {
    content: '';
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 14px;
    height: 2px;
    border-radius: 9999px;
    background-color: var(--cw-accent-text);
  }

  .cw-header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
  }

  .cw-cta-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: 'Chakra Petch', sans-serif;
    font-weight: 800;
    border-radius: 4px;
    font-size: 0.8125rem;
    height: 38px;
    padding: 0 18px;
    background: var(--cw-accent);
    color: var(--cw-accent-contrast);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    white-space: nowrap;
    box-shadow: 0 0 14px var(--cw-accent-glow);
    transition: background-color 0.15s ease, transform 0.15s ease;
  }

  .cw-cta-btn:hover {
    background: var(--cw-accent-hover);
    transform: translateY(-1px);
  }

  .cw-menu-toggle {
    display: none;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 4px;
    border: 1px solid var(--cw-border);
    background: var(--cw-bg-surface);
    color: var(--cw-text-primary);
    cursor: pointer;
  }

  @media (max-width: 1023px) {
    .cw-nav-links { display: none; }
    .cw-menu-toggle { display: flex; }
  }

  @media (max-width: 520px) {
    .cw-cta-btn { display: none; }
  }

  /* ==========================================================================
     MOBILE PORTAL DRAWER
     ========================================================================== */
  .cw-drawer-root {
    position: fixed;
    inset: 0;
    z-index: 99999;
  }

  .cw-drawer-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(8, 10, 13, 0.78);
    backdrop-filter: blur(8px);
    z-index: 100000;
    cursor: pointer;
  }

  .cw-drawer-menu {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(360px, 86vw);
    background: var(--cw-bg-surface);
    color: var(--cw-text-primary);
    z-index: 100001;
    box-shadow: -15px 0 50px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    border-left: 3px solid var(--cw-accent);
  }

  .cw-drawer-header {
    padding: 18px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--cw-border);
  }

  .cw-drawer-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--cw-text-primary);
    margin: 0;
    line-height: 1.1;
  }

  .cw-drawer-sub {
    font-size: 0.7rem;
    font-family: 'Space Mono', monospace;
    color: var(--cw-text-muted);
  }

  .cw-drawer-close {
    width: 36px;
    height: 36px;
    border-radius: 6px;
    border: 1px solid var(--cw-border);
    background: transparent;
    color: var(--cw-text-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .cw-drawer-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex-grow: 1;
  }

  .cw-drawer-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-radius: 8px;
    font-family: 'Chakra Petch', sans-serif;
    font-size: 0.9375rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--cw-text-muted);
    transition: all 0.2s ease;
  }

  .cw-drawer-link:hover {
    background: var(--cw-accent-soft);
    color: var(--cw-accent-text);
  }

  .cw-drawer-link.active {
    background: var(--cw-accent-soft);
    border-left: 4px solid var(--cw-accent);
    color: var(--cw-accent-text);
    padding-left: 14px;
    font-weight: 800;
  }

  .cw-drawer-arrow {
    opacity: 0.55;
  }

  .cw-drawer-link.active .cw-drawer-arrow {
    opacity: 1;
    color: var(--cw-accent-text);
  }

  .cw-drawer-footer {
    padding: 20px;
    border-top: 1px solid var(--cw-border);
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: var(--cw-bg-panel);
  }

  .cw-drawer-phone {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px;
    border-radius: 6px;
    border: 1px solid var(--cw-border);
    background: var(--cw-bg-surface);
    color: var(--cw-text-primary);
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
  }

  /* ==========================================================================
     BUTTONS
     ========================================================================== */
  .cw-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-family: 'Chakra Petch', sans-serif;
    font-weight: 800;
    border-radius: 4px;
    font-size: 0.8125rem;
    padding: 11px 20px;
    cursor: pointer;
    border: 1px solid transparent;
    transition: all 0.2s ease;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    white-space: nowrap;
    line-height: 1;
  }

  .cw-btn-neon {
    background: var(--cw-accent);
    color: var(--cw-accent-contrast);
    box-shadow: 0 0 18px var(--cw-accent-glow);
  }

  .cw-btn-neon:hover {
    background: var(--cw-accent-hover);
    transform: translateY(-1px);
  }

  .cw-btn-outline {
    background: transparent;
    border: 1px solid var(--cw-border);
    color: var(--cw-hero-text);
  }

  .cw-btn-outline:hover {
    background: var(--cw-accent-soft);
    border-color: var(--cw-accent);
    color: var(--cw-accent-text);
    transform: translateY(-1px);
  }

  .cw-btn-lg {
    padding: 14px 28px;
    font-size: 0.9375rem;
  }

  /* ==========================================================================
     HERO & TELEMETRY HUD
     ========================================================================== */
  .cw-hero-terminal {
    position: relative;
    min-height: 680px;
    display: flex;
    align-items: center;
    background: var(--cw-hero-bg);
    color: var(--cw-hero-text);
    overflow: hidden;
    border-bottom: 1px solid var(--cw-border);
    padding-top: 40px;
  }

  .cw-hero-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.32;
    filter: contrast(1.15) grayscale(0.25);
  }

  .cw-hero-blueprint-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(var(--cw-hero-grid) 1px, transparent 1px),
      linear-gradient(90deg, var(--cw-hero-grid) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  .cw-hero-shade {
    position: absolute;
    inset: 0;
    background: var(--cw-hero-shade);
  }

  .cw-hero-inner {
    position: relative;
    z-index: 2;
    max-width: 820px;
    padding: 76px 0;
  }

  .cw-tag-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--cw-accent-soft);
    border: 1px solid var(--cw-accent-border);
    color: var(--cw-accent-text);
    padding: 6px 14px;
    border-radius: 4px;
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 24px;
  }

  .cw-hero-h1 {
    font-family: 'Chakra Petch', sans-serif;
    font-size: clamp(3rem, 6vw, 5.2rem);
    font-weight: 900;
    line-height: 0.96;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    margin-bottom: 24px;
    color: var(--cw-hero-text);
  }

  .cw-hero-h1 span {
    color: var(--cw-accent-text);
  }

  .cw-hero-p {
    font-size: 1.12rem;
    color: var(--cw-hero-muted);
    line-height: 1.75;
    margin-bottom: 36px;
  }

  .cw-hud-bar {
    background: var(--cw-hud-bg);
    border-bottom: 1px solid var(--cw-border);
  }

  .cw-hud-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
  }

  .cw-hud-stat {
    padding: 24px 20px;
    border-right: 1px solid var(--cw-border);
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .cw-hud-stat:last-child {
    border-right: none;
  }

  .cw-hud-icon {
    width: 44px;
    height: 44px;
    border-radius: 4px;
    background: var(--cw-accent-soft);
    color: var(--cw-accent-text);
    border: 1px solid var(--cw-accent-border);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .cw-hud-stat h3 {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 2rem;
    font-weight: 900;
    color: var(--cw-text-primary);
    line-height: 1;
    margin-bottom: 4px;
  }

  .cw-hud-stat p {
    font-family: 'Space Mono', monospace;
    font-size: 0.625rem;
    font-weight: 700;
    color: var(--cw-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin: 0;
  }

  /* ==========================================================================
     SECTIONS
     ========================================================================== */
  .cw-section {
    padding: 92px 0;
    position: relative;
    background: var(--cw-bg-base);
    color: var(--cw-text-primary);
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  .cw-section.blueprint-mode {
    background: var(--cw-bg-blueprint);
    color: var(--cw-text-primary);
  }

  .cw-section.cw-section-paper {
    background: var(--cw-paper-bg);
    color: var(--cw-paper-heading);
  }

  .cw-section-head {
    text-align: center;
    max-width: 780px;
    margin: 0 auto 56px;
  }

  .cw-section-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--cw-accent-text);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 12px;
  }

  .cw-section-paper .cw-section-eyebrow {
    color: var(--cw-paper-accent);
  }

  .cw-section-title {
    font-family: 'Chakra Petch', sans-serif;
    font-size: clamp(2.2rem, 4.2vw, 3.4rem);
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    line-height: 1.04;
    margin-bottom: 14px;
    color: var(--cw-text-primary);
  }

  .cw-section-paper .cw-section-title {
    color: var(--cw-paper-heading);
  }

  .cw-section-desc {
    color: var(--cw-text-muted);
  }

  .cw-section-paper .cw-section-desc {
    color: var(--cw-paper-muted);
  }

  /* ==========================================================================
     CAD STATION VIEWER
     ========================================================================== */
  .cw-station-card {
    background: var(--cw-bg-panel);
    border: 1px solid var(--cw-border);
    border-radius: 8px;
    box-shadow: var(--cw-shadow-card);
    padding: 40px;
  }

  .cw-station-track {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 14px;
    margin-bottom: 28px;
  }

  .cw-station-btn {
    background: var(--cw-bg-surface);
    border: 1px solid var(--cw-border);
    border-radius: 4px;
    padding: 12px 18px;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
    color: var(--cw-text-muted);
    text-align: left;
  }

  .cw-station-btn:hover {
    border-color: var(--cw-accent);
    color: var(--cw-text-primary);
  }

  .cw-station-btn.active {
    background: var(--cw-accent);
    border-color: var(--cw-accent);
    color: var(--cw-accent-contrast);
    box-shadow: 0 0 14px var(--cw-accent-glow);
    font-weight: 800;
  }

  .cw-station-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 36px;
    align-items: center;
  }

  .cw-station-badge {
    padding: 4px 10px;
    border-radius: 4px;
    background: var(--cw-accent-soft);
    border: 1px solid var(--cw-accent-border);
    color: var(--cw-accent-text);
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
  }

  .cw-spec-inset-box {
    padding: 14px;
    border-radius: 6px;
    background: var(--cw-bg-inset);
    border: 1px solid var(--cw-border);
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
  }

  .cw-station-telemetry-box {
    background: var(--cw-bg-inset);
    border: 1px solid var(--cw-border);
    border-radius: 6px;
    padding: 24px;
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
  }

  .cw-qc-head {
    font-size: 0.75rem;
    font-weight: 800;
    color: var(--cw-accent-text);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .cw-telemetry-row {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 0;
    border-bottom: 1px solid var(--cw-border);
  }

  /* ==========================================================================
     FAST-TRACK SCHEDULE MATRIX
     ========================================================================== */
  .cw-fasttrack-card {
    background: var(--cw-paper-card);
    color: var(--cw-paper-heading);
    border: 1px solid var(--cw-paper-border);
    border-radius: 8px;
    padding: 44px;
    box-shadow: var(--cw-shadow-card);
  }

  .cw-calc-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 44px;
    align-items: center;
  }

  .cw-paper-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--cw-paper-muted);
    font-family: 'Space Mono', monospace;
    margin-bottom: 10px;
  }

  .cw-scope-selector {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .cw-scope-chip {
    background: var(--cw-paper-inset);
    border: 1.5px solid var(--cw-paper-border);
    border-radius: 6px;
    padding: 15px;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: left;
  }

  .cw-scope-chip:hover {
    border-color: var(--cw-paper-accent);
  }

  .cw-scope-chip.active {
    border-color: var(--cw-paper-accent);
    background: var(--cw-paper-accent-soft);
    box-shadow: 0 0 0 1px var(--cw-paper-accent);
  }

  .cw-scope-name {
    font-weight: 700;
    color: var(--cw-paper-heading);
    font-size: 0.875rem;
    margin-bottom: 4px;
  }

  .cw-scope-timeline {
    font-size: 0.75rem;
    font-family: 'Space Mono', monospace;
    color: var(--cw-paper-accent);
  }

  .cw-shift-btn {
    flex: 1;
    padding: 13px 14px;
    border-radius: 6px;
    border: 1.5px solid var(--cw-paper-border);
    background: var(--cw-paper-inset);
    color: var(--cw-paper-secondary);
    font-size: 0.75rem;
    font-weight: 700;
    font-family: 'Space Mono', monospace;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .cw-shift-btn.is-active {
    background: var(--cw-paper-accent);
    border-color: var(--cw-paper-accent);
    color: var(--cw-paper-accent-contrast);
  }

  /* Scorecard Panel */
  .cw-scorecard-panel {
    padding: 32px;
    border-radius: 8px;
    background: var(--cw-score-bg);
    color: var(--cw-score-text);
    border: 1px solid var(--cw-score-border);
  }

  .cw-scorecard-tag {
    font-size: 0.72rem;
    font-family: 'Space Mono', monospace;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--cw-score-accent);
    margin-bottom: 8px;
  }

  .cw-scorecard-duration {
    font-size: 2.35rem;
    font-weight: 900;
    color: var(--cw-score-text);
    margin-bottom: 4px;
    line-height: 1.05;
  }

  .cw-scorecard-highlight {
    font-size: 0.78rem;
    font-family: 'Space Mono', monospace;
    font-weight: 700;
    color: var(--cw-score-accent);
    margin-bottom: 22px;
  }

  .cw-scorecard-rows {
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 0.76rem;
    font-family: 'Space Mono', monospace;
    padding: 16px 0;
    margin-bottom: 22px;
    border-top: 1px solid var(--cw-score-divider);
    border-bottom: 1px solid var(--cw-score-divider);
  }

  .cw-scorecard-rows span {
    color: var(--cw-score-muted);
  }

  .cw-scorecard-rows strong {
    color: var(--cw-score-text);
  }

  .cw-scorecard-rows .cw-scorecard-accent {
    color: var(--cw-score-accent);
  }

  .cw-scorecard-rows .cw-scorecard-pass {
    color: var(--cw-score-pass);
  }

  /* ==========================================================================
     FLEET, CAPABILITIES, MEGAPROJECTS & CREDENTIALS
     ========================================================================== */
  .cw-fleet-card {
    padding: 24px;
    border-radius: 6px;
    background: var(--cw-bg-blueprint-card);
    border: 1px solid var(--cw-border);
    transition: border-color 0.2s ease;
  }

  .cw-fleet-card:hover {
    border-color: var(--cw-accent);
  }

  .cw-fleet-badge {
    font-size: 0.65rem;
    font-family: 'Space Mono', monospace;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 4px;
    background: var(--cw-badge-info-bg);
    color: var(--cw-badge-info-text);
    border: 1px solid var(--cw-badge-info-border);
    white-space: nowrap;
  }

  .cw-fleet-specs {
    padding: 12px 14px;
    border-radius: 6px;
    background: var(--cw-bg-inset);
    border: 1px solid var(--cw-border);
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    color: var(--cw-text-secondary);
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-bottom: 12px;
  }

  .cw-capabilities-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }

  .cw-cap-box {
    background: var(--cw-bg-panel);
    border: 1px solid var(--cw-border);
    border-radius: 6px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .cw-cap-box:hover {
    transform: translateY(-5px);
    border-color: var(--cw-accent);
    box-shadow: var(--cw-shadow-card);
  }

  .cw-cap-frame {
    height: 200px;
    overflow: hidden;
  }

  .cw-cap-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .cw-cap-box:hover .cw-cap-frame img {
    transform: scale(1.06);
  }

  .cw-cap-body {
    padding: 22px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .cw-cap-body h3 {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 1.32rem;
    font-weight: 800;
    text-transform: uppercase;
    color: var(--cw-text-primary);
    margin: 4px 0 8px;
  }

  .cw-cap-body p {
    font-size: 0.8125rem;
    color: var(--cw-text-muted);
    line-height: 1.6;
    margin-bottom: 16px;
  }

  .cw-project-card {
    border-radius: 6px;
    background: var(--cw-bg-blueprint-card);
    border: 1px solid var(--cw-border);
    overflow: hidden;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .cw-project-card:hover {
    border-color: var(--cw-accent);
    box-shadow: var(--cw-shadow-card);
  }

  .cw-proj-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: var(--cw-accent);
    color: var(--cw-accent-contrast);
    font-weight: 900;
    font-size: 0.75rem;
    padding: 4px 10px;
    font-family: 'Space Mono', monospace;
    text-transform: uppercase;
    border-radius: 3px;
  }

  .cw-proj-fasttrack {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(8, 10, 13, 0.85);
    color: #ffffff;
    font-family: 'Space Mono', monospace;
    font-size: 0.72rem;
    padding: 4px 10px;
    border-radius: 3px;
  }

  .cw-proj-stats {
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    color: var(--cw-text-secondary);
    background: var(--cw-bg-inset);
    border: 1px solid var(--cw-border);
    padding: 10px 12px;
    border-radius: 4px;
    margin-bottom: 16px;
  }

  .cw-cred-card {
    padding: 20px 14px;
    border-radius: 6px;
    background: var(--cw-bg-panel);
    border: 1px solid var(--cw-border);
    text-align: center;
    font-family: 'Space Mono', monospace;
    transition: border-color 0.2s ease;
  }

  .cw-cred-card:hover {
    border-color: var(--cw-accent);
  }

  /* ==========================================================================
     RFP PORTAL FORM
     ========================================================================== */
  .cw-rfp-card {
    padding: 44px;
    border-radius: 8px;
    background: var(--cw-paper-card);
    border: 1px solid var(--cw-paper-border);
    box-shadow: var(--cw-shadow-card);
  }

  .cw-rfp-contact-box {
    padding: 16px;
    border-radius: 6px;
    background: var(--cw-paper-inset);
    border: 1px solid var(--cw-paper-border);
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
  }

  .cw-rfp-success {
    padding: 32px;
    border-radius: 8px;
    background: var(--cw-paper-success-bg);
    border: 1px solid var(--cw-paper-success-bdr);
    text-align: center;
    font-family: 'Space Mono', monospace;
  }

  .cw-rfp-success-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--cw-paper-success-ico) 16%, transparent);
    color: var(--cw-paper-success-ico);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 14px;
  }

  .cw-input-field {
    width: 100%;
    background: var(--cw-paper-input-bg);
    border: 1px solid var(--cw-paper-border);
    border-radius: 4px;
    padding: 13px 16px;
    font-size: 0.9375rem;
    font-family: inherit;
    color: var(--cw-paper-heading);
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .cw-input-field::placeholder {
    color: var(--cw-paper-muted);
    opacity: 0.78;
  }

  .cw-input-field:focus {
    border-color: var(--cw-paper-accent);
    box-shadow: 0 0 0 3px var(--cw-paper-accent-soft);
  }

  .cw-upload-box {
    display: block;
    border: 1.5px dashed var(--cw-paper-border);
    border-radius: 6px;
    padding: 24px;
    text-align: center;
    background: var(--cw-paper-inset);
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .cw-upload-box:hover {
    border-color: var(--cw-paper-accent);
    background: var(--cw-paper-accent-soft);
  }

  /* ==========================================================================
     FAQ & FOOTER
     ========================================================================== */
  .cw-faq-box {
    padding: 22px 24px;
    border-radius: 6px;
    background: var(--cw-bg-panel);
    border: 1px solid var(--cw-border);
    margin-bottom: 12px;
    transition: border-color 0.2s ease;
  }

  .cw-faq-box.active {
    border-color: var(--cw-accent);
  }

  .cw-faq-btn {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: transparent;
    border: 0;
    text-align: left;
    font-weight: 700;
    color: var(--cw-text-primary);
    font-size: 1rem;
    cursor: pointer;
    gap: 16px;
  }

  .cw-faq-chevron {
    color: var(--cw-accent-text);
    transition: transform 0.25s ease;
    flex-shrink: 0;
  }

  .cw-faq-answer {
    padding-top: 16px;
    margin-top: 16px;
    border-top: 1px solid var(--cw-border);
    font-size: 0.78rem;
    color: var(--cw-text-secondary);
    line-height: 1.7;
    font-family: 'Space Mono', monospace;
  }

  .cw-footer-block {
    background: var(--cw-bg-footer);
    color: var(--cw-text-muted);
    border-top: 1px solid var(--cw-border);
    padding: 76px 0 98px;
  }

  .cw-footer-grid {
    display: grid;
    grid-template-columns: 1.4fr 0.9fr 0.9fr 1.2fr;
    gap: 44px;
    margin-bottom: 52px;
  }

  .cw-footer-col h4 {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 1.2rem;
    font-weight: 800;
    color: var(--cw-text-primary);
    text-transform: uppercase;
    margin: 0 0 18px;
  }

  .cw-footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 11px;
    font-size: 0.84rem;
  }

  .cw-footer-links a:hover {
    color: var(--cw-accent-text);
  }

  .cw-footer-bottom {
    padding-top: 28px;
    border-top: 1px solid var(--cw-border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 0.75rem;
    font-family: 'Space Mono', monospace;
    color: var(--cw-text-muted);
  }

  .cw-footer-bottom a:hover {
    color: var(--cw-text-primary);
  }

  /* ==========================================================================
     THEME SELECTOR ACCENT PRESETS
     ========================================================================== */
  :root[data-theme-preset]:not([data-theme-preset="original"]) .cw-site,
  :root[data-theme-preset]:not([data-theme-preset="original"]) .cw-drawer-menu {
    --cw-accent:            var(--theme-accent-primary, #d4ff00);
    --cw-accent-hover:      var(--theme-accent-primary-hover, #a8cc00);
    --cw-accent-text:       var(--theme-accent-primary, #d4ff00);
    --cw-accent-contrast:   var(--theme-accent-contrast, #ffffff);
    --cw-accent-soft:       var(--theme-accent-primary-light, rgba(212, 255, 0, 0.12));
    --cw-accent-border:     color-mix(in srgb, var(--theme-accent-primary, #d4ff00) 42%, transparent);
    --cw-accent-glow:       var(--theme-accent-glow, rgba(212, 255, 0, 0.3));
    --cw-paper-accent:      var(--theme-accent-primary, #004488);
    --cw-paper-accent-soft: var(--theme-accent-primary-light, rgba(0, 68, 136, 0.1));
    --cw-score-accent:      var(--theme-accent-secondary, var(--theme-accent-primary, #d4ff00));
  }

  /* ==========================================================================
     DARK MOOD OVERRIDES (UNIFIED CONCRETE DARK ACROSS EVERY SECTION)
     ========================================================================== */
  html.dark .cw-site,
  :root[data-theme-mood="dark"] .cw-site,
  html.dark .cw-drawer-menu,
  :root[data-theme-mood="dark"] .cw-drawer-menu {
    --cw-bg-base:           var(--theme-bg-base, #0c0e11);
    --cw-bg-surface:        var(--theme-bg-surface, #14171d);
    --cw-bg-panel:          var(--theme-bg-card, #1b2028);
    --cw-bg-inset:          var(--theme-bg-base, #0a0d11);
    --cw-bg-blueprint:      var(--theme-bg-surface, #0d1624);
    --cw-bg-blueprint-card: var(--theme-bg-card, #142235);
    --cw-bg-footer:         var(--theme-bg-base, #08090c);
    --cw-hud-bg:            var(--theme-bg-surface, #0f1217);
    --cw-header-bg:         color-mix(in srgb, var(--theme-bg-base, #0c0e11) 92%, transparent);

    --cw-text-primary:      var(--theme-text-primary, #f3f5f8);
    --cw-text-secondary:    var(--theme-text-secondary, #cbd5e1);
    --cw-text-muted:        var(--theme-text-muted, #94a3b8);
    --cw-border:            var(--theme-border, #28303d);

    /* Adapt Paper Sections to Dark Concrete seamlessly in Dark Mode */
    --cw-paper-bg:          var(--theme-bg-base, #0c0e11);
    --cw-paper-card:        var(--theme-bg-card, #1b2028);
    --cw-paper-inset:       var(--theme-bg-surface, #131820);
    --cw-paper-border:      var(--theme-border, #28303d);
    --cw-paper-heading:     var(--theme-text-primary, #f3f5f8);
    --cw-paper-secondary:   var(--theme-text-secondary, #cbd5e1);
    --cw-paper-muted:       var(--theme-text-muted, #94a3b8);
    --cw-paper-accent:      var(--cw-accent-text);
    --cw-paper-accent-contrast: var(--cw-accent-contrast);
    --cw-paper-accent-soft: var(--cw-accent-soft);
    --cw-paper-input-bg:    var(--theme-bg-base, #0c0f15);
    --cw-paper-success-bg:  rgba(16, 185, 129, 0.14);
    --cw-paper-success-bdr: rgba(52, 211, 153, 0.38);
    --cw-paper-success-ico: #34d399;

    --cw-score-bg:          var(--theme-bg-base, #0a0f18);
    --cw-score-border:      var(--cw-accent-border);
    --cw-score-accent:      var(--cw-accent-text);

    color-scheme: dark;
  }

  /* ==========================================================================
     LIGHT MOOD OVERRIDES (AUTHORITATIVE MUNICIPAL BLUEPRINT LIGHT)
     ========================================================================== */
  html.light .cw-site,
  :root[data-theme-mood="light"] .cw-site,
  html.light .cw-drawer-menu,
  :root[data-theme-mood="light"] .cw-drawer-menu {
    /* High-contrast Municipal Blueprint Blue replaces unreadable neon yellow on white */
    --cw-accent:            #004488;
    --cw-accent-hover:      #003366;
    --cw-accent-text:       #004488;
    --cw-accent-contrast:   #ffffff;
    --cw-accent-soft:       rgba(0, 68, 136, 0.09);
    --cw-accent-border:     rgba(0, 68, 136, 0.28);
    --cw-accent-glow:       rgba(0, 68, 136, 0.2);

    --cw-bg-base:           var(--theme-bg-base, #f3f5f8);
    --cw-bg-surface:        var(--theme-bg-surface, #ffffff);
    --cw-bg-panel:          var(--theme-bg-surface, #ffffff);
    --cw-bg-inset:          var(--theme-bg-card, #eef2f7);
    --cw-bg-blueprint:      var(--theme-bg-card, #e8eef6);
    --cw-bg-blueprint-card: var(--theme-bg-surface, #ffffff);
    --cw-bg-footer:         var(--theme-bg-card, #e9eef5);
    --cw-hud-bg:            var(--theme-bg-surface, #ffffff);
    --cw-header-bg:         color-mix(in srgb, var(--theme-bg-surface, #ffffff) 94%, transparent);

    --cw-text-primary:      var(--theme-text-primary, #0f141c);
    --cw-text-secondary:    var(--theme-text-secondary, #334155);
    --cw-text-muted:        var(--theme-text-muted, #526071);
    --cw-border:            var(--theme-border, #cbd5e1);
    --cw-pass-text:         #047857;
    --cw-badge-info-bg:     rgba(0, 68, 136, 0.1);
    --cw-badge-info-text:   #004488;
    --cw-badge-info-border: rgba(0, 68, 136, 0.25);

    --cw-paper-bg:          var(--theme-bg-card, #ebeff5);
    --cw-paper-card:        var(--theme-bg-surface, #ffffff);
    --cw-paper-inset:       var(--theme-bg-base, #f4f6fa);
    --cw-paper-border:      var(--theme-border, #cbd5e1);
    --cw-paper-heading:     var(--theme-text-primary, #0f141c);
    --cw-paper-secondary:   var(--theme-text-secondary, #334155);
    --cw-paper-muted:       var(--theme-text-muted, #526071);
    --cw-paper-accent:      var(--cw-accent-text);
    --cw-paper-accent-contrast: var(--cw-accent-contrast);
    --cw-paper-accent-soft: var(--cw-accent-soft);
    --cw-paper-input-bg:    #ffffff;

    /* Light-harmonized Blueprint Scorecard */
    --cw-score-bg:          var(--theme-bg-base, #f4f7fb);
    --cw-score-text:        var(--theme-text-primary, #0f141c);
    --cw-score-muted:       var(--theme-text-muted, #526071);
    --cw-score-border:      var(--cw-accent-border);
    --cw-score-accent:      var(--cw-accent-text);
    --cw-score-pass:        #047857;
    --cw-score-divider:     var(--theme-border, #cbd5e1);

    /* Crisp Light Blueprint Hero */
    --cw-hero-bg:           #edf2f7;
    --cw-hero-text:         #0f141c;
    --cw-hero-muted:        #475569;
    --cw-hero-grid:         rgba(0, 68, 136, 0.08);
    --cw-hero-shade:        linear-gradient(90deg, rgba(237, 242, 247, 0.97) 0%, rgba(237, 242, 247, 0.88) 48%, rgba(237, 242, 247, 0.45) 82%, rgba(237, 242, 247, 0.15) 100%);
    --cw-shadow-card:       0 12px 34px rgba(15, 20, 28, 0.07);

    color-scheme: light;
  }

  /* Keep custom preset accent active when combined with Light Mode */
  :root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="light"] .cw-site,
  html.light[data-theme-preset]:not([data-theme-preset="original"]) .cw-site,
  :root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="light"] .cw-drawer-menu,
  html.light[data-theme-preset]:not([data-theme-preset="original"]) .cw-drawer-menu {
    --cw-accent:            var(--theme-accent-primary, #004488);
    --cw-accent-hover:      var(--theme-accent-primary-hover, #003366);
    --cw-accent-text:       var(--theme-accent-primary, #004488);
    --cw-accent-contrast:   var(--theme-accent-contrast, #ffffff);
    --cw-accent-soft:       var(--theme-accent-primary-light, rgba(0, 68, 136, 0.1));
    --cw-accent-border:     color-mix(in srgb, var(--theme-accent-primary, #004488) 35%, transparent);
    --cw-paper-accent:      var(--theme-accent-primary, #004488);
    --cw-score-accent:      var(--theme-accent-primary, #004488);
  }

  /* ==========================================================================
     CUSTOM BACKGROUND MODE
     ========================================================================== */
  [data-theme-bg-mode="custom"] .cw-site {
    --cw-bg-base:           var(--theme-bg-base);
    --cw-bg-surface:        var(--theme-bg-surface);
    --cw-bg-panel:          var(--theme-bg-surface);
    --cw-bg-inset:          var(--theme-bg-card);
    --cw-bg-blueprint:      var(--theme-bg-card);
    --cw-bg-blueprint-card: var(--theme-bg-surface);
    --cw-bg-footer:         var(--theme-bg-card);
    --cw-hud-bg:            var(--theme-bg-surface);
    --cw-header-bg:         color-mix(in srgb, var(--theme-bg-surface) 92%, transparent);
    --cw-text-primary:      var(--theme-text-primary);
    --cw-text-secondary:    var(--theme-text-secondary);
    --cw-text-muted:        var(--theme-text-muted);
    --cw-border:            var(--theme-border);
    --cw-paper-bg:          var(--theme-bg-card);
    --cw-paper-card:        var(--theme-bg-surface);
    --cw-paper-inset:       var(--theme-bg-base);
    --cw-paper-border:      var(--theme-border);
    --cw-paper-heading:     var(--theme-text-primary);
    --cw-paper-secondary:   var(--theme-text-secondary);
    --cw-paper-muted:       var(--theme-text-muted);
    --cw-paper-input-bg:    var(--theme-bg-base);
    --cw-score-bg:          var(--theme-bg-base);
    --cw-score-text:        var(--theme-text-primary);
    --cw-score-muted:       var(--theme-text-muted);
  }

  /* ==========================================================================
     RESPONSIVE BREAKPOINTS
     ========================================================================== */
  @media (max-width: 1200px) {
    .cw-hud-grid {
      grid-template-columns: repeat(3, 1fr);
    }
    .cw-capabilities-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .cw-footer-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 900px) {
    .cw-station-grid,
    .cw-calc-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .cw-hud-grid,
    .cw-capabilities-grid,
    .cw-footer-grid,
    .cw-scope-selector {
      grid-template-columns: 1fr;
    }
    .cw-station-card,
    .cw-fasttrack-card,
    .cw-rfp-card {
      padding: 24px;
    }
  }
`;

export default CivicWorksContractors;
