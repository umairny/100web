import React, { useEffect, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  Phone,
  ShieldCheck,
  Wrench,
  Clock,
  Droplet,
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  Calculator,
  ShieldAlert,
  Award,
  Zap,
  MapPin,
  Calendar,
  Sparkles,
  Building,
} from "lucide-react";

import { imageUrl } from "../../assets/images";

const fallbackBluepeak =
  imageUrl("Construction/bluepeak.webp") || "/images/Construction/bluepeak.webp";

// WebP Image Imports via imageUrl helper with fallback
const heroImg =
  imageUrl("Construction/bluepeak/hero.webp") || fallbackBluepeak;
const emergencyImg =
  imageUrl("Construction/bluepeak/emergency.webp") || fallbackBluepeak;
const repipeImg =
  imageUrl("Construction/bluepeak/repipe.webp") || fallbackBluepeak;
const commercialImg =
  imageUrl("Construction/bluepeak/commercial.webp") || fallbackBluepeak;
const waterheaterImg =
  imageUrl("Construction/bluepeak/waterheater.webp") || fallbackBluepeak;
const drainImg =
  imageUrl("Construction/bluepeak/drain.webp") || fallbackBluepeak;

const navItems = [
  { id: "bp-services", label: "Core Services" },
  { id: "bp-dispatch", label: "24/7 Emergency Desk" },
  { id: "bp-estimator", label: "Hydro Estimator" },
  { id: "bp-projects", label: "Recent Work" },
  { id: "bp-coverage", label: "Service Zones" },
  { id: "bp-warranty", label: "Guarantee" },
];

const coreServices = [
  {
    id: "emergency",
    title: "24/7 Rapid Emergency Response",
    desc: "30-minute rapid SLA for burst pipes, major leaks, gas shutoffs, and severe sewer backups.",
    img: emergencyImg,
    badge: "30-MIN DISPATCH",
  },
  {
    id: "repipe",
    title: "Whole-Home Whole-Facility Repipe",
    desc: "Premium PEX-a & Type-L copper piping upgrades with zero wall destruction technology.",
    img: repipeImg,
    badge: "25-YR WARRANTY",
  },
  {
    id: "waterheater",
    title: "Tankless & Hybrid Water Heaters",
    desc: "Endless hot water installation & repairs for Navien, Rinnai, and Rheem high-efficiency units.",
    img: waterheaterImg,
    badge: "98% EFFICIENCY",
  },
  {
    id: "commercial",
    title: "Commercial & High-Rise Plumbing",
    desc: "Boiler room systems, backflow prevention, hydro-jetting, and municipal water main tie-ins.",
    img: commercialImg,
    badge: "MASTER PLUMBER",
  },
  {
    id: "drain",
    title: "Hydro-Jetting & Sewer CCTV",
    desc: "4,000 PSI hydro-scrubbing with fiber-optic HD camera inspection and trenchless pipe lining.",
    img: drainImg,
    badge: "CCTV VERIFIED",
  },
  {
    id: "hero",
    title: "Gas Line Repair & Inspection",
    desc: "DOT certified gas pressure testing, leak detection, and earthquake shut-off valve installs.",
    img: heroImg,
    badge: "DOT CERTIFIED",
  },
];

const emergencyIssues = [
  {
    id: "burst",
    title: "Burst Pipe / Major Leak",
    eta: "15 - 25 Mins",
    code: "PRIORITY-1 RED",
  },
  {
    id: "heater",
    title: "Water Heater Breakdown",
    eta: "30 - 45 Mins",
    code: "PRIORITY-2 AMBER",
  },
  {
    id: "sewer",
    title: "Main Sewer Line Backup",
    eta: "20 - 35 Mins",
    code: "PRIORITY-1 RED",
  },
  {
    id: "gas",
    title: "Gas Smell / Line Leak",
    eta: "IMMEDIATE (15 Mins)",
    code: "HAZMAT HAZARD",
  },
];

const recentProjects = [
  {
    id: "repipe-project",
    title: "Whole-Home PEX-a Repipe Upgrade",
    location: "Oakridge Estate · 3,400 Sq Ft",
    scope:
      "Complete lead & galvanized pipe replacement with zero drywall destruction.",
    duration: "2-Day Turnaround",
    tag: "25-YR WARRANTY",
    img: repipeImg,
  },
  {
    id: "commercial-project",
    title: "Metropolitan Commercial Boiler Overhaul",
    location: "West Point Corporate Center · 18 Floors",
    scope:
      "Dual industrial gas boilers and master backflow certification with zero downtime.",
    duration: "Weekend Completion",
    tag: "COMMERCIAL SLA",
    img: commercialImg,
  },
  {
    id: "drain-project",
    title: "Municipal Hydro-Scrub & Trenchless CIPP",
    location: "Harbor Point Townhomes · 6 Units",
    scope: "4,000 PSI root removal and epoxy trenchless lining restoration.",
    duration: "Same-Day Return",
    tag: "HD CCTV VERIFIED",
    img: drainImg,
  },
  {
    id: "heater-project",
    title: "Cascade Hybrid Tankless Water System",
    location: "Riverside Athletic Club",
    scope:
      "Triple Navien NPE-240A2 condensing setup for continuous commercial peak draw.",
    duration: "48-Hour Deployment",
    tag: "ENERGY STAR 98%",
    img: waterheaterImg,
  },
];

const serviceZones = [
  {
    zone: "Downtown & Financial Center",
    eta: "15 Mins",
    trucks: "4 Units On Duty",
  },
  {
    zone: "Northside & Metropolitan Suburbs",
    eta: "20 Mins",
    trucks: "6 Units On Duty",
  },
  {
    zone: "Eastside Commercial District",
    eta: "25 Mins",
    trucks: "3 Units On Duty",
  },
  {
    zone: "Westside Waterfront & Marina",
    eta: "20 Mins",
    trucks: "5 Units On Duty",
  },
];

export function BluePeakPlumbing() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("bp-services");

  // Emergency Dispatcher State
  const [selectedIssue, setSelectedIssue] = useState(emergencyIssues[0]);
  const [phoneSubmitted, setPhoneSubmitted] = useState(false);
  const [dispatchPhone, setDispatchPhone] = useState("");

  // Hydro Estimator State
  const [serviceType, setServiceType] = useState("repipe");
  const [propertySize, setPropertySize] = useState("medium");
  const [isEmergency, setIsEmergency] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + 160;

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

      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveNav(navItems[i].id);
          return;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll & ESC close for mobile drawer
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActiveNav(id);
    setMenuOpen(false);
    if (id === "bp-top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: "smooth" });
    }
  };

  // Instant Cost Calculation
  const estimatedCost = useMemo(() => {
    let base = 350;
    if (serviceType === "repipe") base = 1800;
    if (serviceType === "heater") base = 1200;
    if (serviceType === "drain") base = 450;
    if (serviceType === "commercial") base = 2500;

    let multiplier = 1.0;
    if (propertySize === "medium") multiplier = 1.4;
    if (propertySize === "large") multiplier = 2.2;

    let total = Math.round(base * multiplier);
    if (isEmergency) total += 150;

    return total;
  }, [serviceType, propertySize, isEmergency]);

  return (
    <div className="bp-site" id="bp-top">
      <style>{css}</style>

      {/* 1. Classic Sticky Header */}
      <header className={`bp-header ${scrolled ? "scrolled" : ""}`}>
        <div className="bp-wrap bp-header-inner">
          <a
            href="#bp-top"
            className="bp-brand-link"
            onClick={(e) => scrollTo(e, "bp-top")}
          >
            <div className="bp-brand-icon-box">
              <Wrench className="w-5 h-5" />
            </div>
            <span className="bp-brand-title">
              BluePeak <span>Plumbing</span>
            </span>
          </a>

          <nav className="bp-nav-links" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`bp-nav-item ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => scrollTo(e, item.id)}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="bp-header-actions">
            <a href="tel:8005552583" className="bp-cta-btn">
              <Phone className="w-4 h-4" />
              (800) 555-BLUE
            </a>

            <button
              type="button"
              className="bp-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu Portal */}
      {menuOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="bp-drawer-root">
            <div
              className="bp-drawer-backdrop"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div
              className="bp-drawer-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Plumbing Navigation Menu"
            >
              <div className="bp-drawer-header">
                <div className="flex items-center gap-2">
                  <div className="bp-brand-icon-box bp-brand-icon-sm">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <span className="bp-drawer-title">BluePeak</span>
                </div>
                <button
                  type="button"
                  className="bp-drawer-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bp-drawer-body">
                {navItems.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`bp-drawer-link ${isActive ? "active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => scrollTo(e, item.id)}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 bp-drawer-arrow" />
                    </a>
                  );
                })}
              </div>

              <div className="bp-drawer-footer">
                <a href="tel:8005552583" className="bp-drawer-cta">
                  <Phone className="w-4 h-4" />
                  Call (800) 555-BLUE
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 3. Hero Section */}
      <section className="bp-hero-section">
        <div className="bp-wrap">
          <div className="bp-hero-grid">
            <div>
              <div className="bp-hero-badge">
                <ShieldCheck className="w-4 h-4" />
                24/7 EMERGENCY PLUMBING &amp; MECHANICAL EXPERTS
              </div>
              <h1 className="bp-hero-title">
                Peak Performance. <span>Reliable Flow.</span> Zero Leaks.
              </h1>
              <p className="bp-hero-p">
                From emergency burst pipe containment and hydro-jetting to
                whole-building repiping and tankless water heating
                systems—trusted by over 14,000 residential &amp; commercial
                properties.
              </p>

              <div className="bp-hero-cta-row">
                <a
                  href="#bp-dispatch"
                  className="bp-btn-primary"
                  onClick={(e) => scrollTo(e, "bp-dispatch")}
                >
                  <ShieldAlert className="w-5 h-5" />
                  Dispatch Emergency Plumber
                </a>

                <a
                  href="#bp-estimator"
                  className="bp-btn-secondary"
                  onClick={(e) => scrollTo(e, "bp-estimator")}
                >
                  <Calculator className="w-5 h-5 bp-calc-icon" />
                  Calculate Instant Cost
                </a>
              </div>
            </div>

            <div className="bp-hero-frame">
              <img src={heroImg} alt="BluePeak Plumbing Master Technician" />
              <div className="bp-hero-overlay-badge">
                <div className="bp-hero-clock-box">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="bp-hero-overlay-title">
                    Average Response Time: 22 Mins
                  </h4>
                  <p className="bp-hero-overlay-sub">
                    GPS-Tracked Mobile Fleet Active Nearby
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Stats HUD */}
      <section className="bp-stats-bar">
        <div className="bp-wrap">
          <div className="bp-stats-grid">
            <div className="bp-stat-card">
              <CheckCircle2 className="w-8 h-8 bp-stat-icon" />
              <div>
                <h3>14,200+</h3>
                <p>Jobs Completed</p>
              </div>
            </div>

            <div className="bp-stat-card">
              <Clock className="w-8 h-8 bp-stat-icon" />
              <div>
                <h3>30 Mins</h3>
                <p>Emergency SLA</p>
              </div>
            </div>

            <div className="bp-stat-card">
              <Award className="w-8 h-8 bp-stat-icon" />
              <div>
                <h3>25-Year</h3>
                <p>Repipe Warranty</p>
              </div>
            </div>

            <div className="bp-stat-card">
              <Sparkles className="w-8 h-8 bp-stat-icon" />
              <div>
                <h3>4.9 / 5.0</h3>
                <p>Google Verified Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Services Section */}
      <section id="bp-services" className="bp-section bp-section-surface">
        <div className="bp-wrap">
          <div className="bp-section-head">
            <span className="bp-eyebrow">
              <Wrench className="w-3.5 h-3.5" />
              COMPLETE HYDRO &amp; MECHANICAL CAPABILITIES
            </span>
            <h2 className="bp-section-title">Master Plumbing Solutions</h2>
          </div>

          <div className="bp-services-grid">
            {coreServices.map((service) => (
              <div key={service.id} className="bp-service-card">
                <div className="bp-service-img-wrap">
                  <img src={service.img} alt={service.title} />
                  <span className="bp-service-badge">{service.badge}</span>
                </div>
                <div className="bp-service-body">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a
                    href="#bp-estimator"
                    className="bp-service-link"
                    onClick={(e) => scrollTo(e, "bp-estimator")}
                  >
                    Request Service <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 24/7 Emergency Dispatcher Widget */}
      <section id="bp-dispatch" className="bp-section bp-section-alt">
        <div className="bp-wrap">
          <div className="bp-dispatcher-card">
            <div className="bp-dispatcher-grid">
              <div>
                <span className="bp-eyebrow">
                  <ShieldAlert className="w-4 h-4 bp-danger-icon" />
                  EMERGENCY DISPATCH DESK
                </span>
                <h2 className="bp-dispatcher-title">
                  Select Emergency Type for Instant Technician ETA
                </h2>
                <p className="bp-dispatcher-desc">
                  Our mobile hydro response vans are equipped with thermal
                  cameras, hydro-jetters, and pipe crimping systems.
                </p>

                <div className="bp-issue-list">
                  {emergencyIssues.map((issue) => {
                    const isSelected = selectedIssue.id === issue.id;
                    return (
                      <button
                        key={issue.id}
                        type="button"
                        className={`bp-issue-btn ${isSelected ? "active" : ""}`}
                        onClick={() => setSelectedIssue(issue)}
                      >
                        <div className="flex items-center gap-3">
                          <Droplet
                            className={`w-5 h-5 ${
                              isSelected
                                ? "bp-issue-icon-active"
                                : "bp-issue-icon"
                            }`}
                          />
                          <span className="bp-issue-title">{issue.title}</span>
                        </div>
                        <span className="bp-issue-badge">{issue.code}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bp-telemetry-box">
                <div className="bp-telemetry-head">
                  <span className="bp-telemetry-label">DISPATCH TELEMETRY</span>
                  <span className="bp-telemetry-ready">
                    <span className="bp-ready-dot" />
                    FLEET READY
                  </span>
                </div>

                <div className="mb-6">
                  <span className="bp-telemetry-label">Selected Emergency</span>
                  <h3 className="bp-telemetry-title">{selectedIssue.title}</h3>
                </div>

                <div className="bp-telemetry-eta-box">
                  <div>
                    <span className="bp-telemetry-label">ESTIMATED ETA</span>
                    <p className="bp-eta-value">{selectedIssue.eta}</p>
                  </div>
                  <div>
                    <span className="bp-telemetry-label">CALLOUT FEE</span>
                    <p className="bp-callout-value">$0 (Waived)</p>
                  </div>
                </div>

                {!phoneSubmitted ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setPhoneSubmitted(true);
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="tel"
                      required
                      placeholder="Enter Phone Number for Instant Callback"
                      value={dispatchPhone}
                      onChange={(e) => setDispatchPhone(e.target.value)}
                      className="bp-input bp-telemetry-input"
                    />
                    <button type="submit" className="bp-emergency-submit">
                      <Phone className="w-4 h-4" />
                      REQUEST IMMEDIATE CALL &amp; DISPATCH
                    </button>
                  </form>
                ) : (
                  <div className="bp-success-box" role="status">
                    <CheckCircle2 className="w-8 h-8 bp-success-icon mx-auto mb-2" />
                    <h4 className="bp-success-title">Dispatch Signal Sent!</h4>
                    <p className="bp-success-desc">
                      Technician calling {dispatchPhone} within 60 seconds.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Instant Hydro Quote Estimator */}
      <section id="bp-estimator" className="bp-section bp-section-surface">
        <div className="bp-wrap">
          <div className="bp-section-head">
            <span className="bp-eyebrow">
              <Calculator className="w-3.5 h-3.5" />
              TRANSPARENT PRICING CALCULATOR
            </span>
            <h2 className="bp-section-title">Instant Hydro Service Estimator</h2>
          </div>

          <div className="bp-estimator-card">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <label htmlFor="bp-service-select" className="bp-field-label">
                  Select Plumbing Service
                </label>
                <select
                  id="bp-service-select"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="bp-input"
                >
                  <option value="repipe">Whole-Home PEX / Copper Repipe</option>
                  <option value="heater">
                    Tankless Water Heater Installation
                  </option>
                  <option value="drain">Hydro-Jetting Drain Cleaning</option>
                  <option value="commercial">
                    Commercial Facility Maintenance
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="bp-size-select" className="bp-field-label">
                  Property Size / Scope
                </label>
                <select
                  id="bp-size-select"
                  value={propertySize}
                  onChange={(e) => setPropertySize(e.target.value)}
                  className="bp-input"
                >
                  <option value="small">
                    Small (1-2 Bathrooms / Under 1,500 sq ft)
                  </option>
                  <option value="medium">
                    Medium (3-4 Bathrooms / 1,500 - 3,000 sq ft)
                  </option>
                  <option value="large">
                    Large (5+ Bathrooms / Commercial Facility)
                  </option>
                </select>
              </div>
            </div>

            <label
              htmlFor="bp-emergency-check"
              className="bp-checkbox-card"
            >
              <input
                type="checkbox"
                id="bp-emergency-check"
                checked={isEmergency}
                onChange={(e) => setIsEmergency(e.target.checked)}
                className="bp-checkbox-input"
              />
              <span className="bp-checkbox-label">
                Requires 24/7 Priority Emergency Same-Day Service (+$150
                Priority Fee)
              </span>
            </label>

            <div className="bp-estimator-total-box">
              <div>
                <span className="bp-telemetry-label">
                  Estimated All-Inclusive Investment
                </span>
                <div className="bp-price-value">
                  ${estimatedCost.toLocaleString()}
                </div>
                <p className="bp-estimator-note">
                  Includes parts, master labor, pressure testing &amp; 25-yr
                  warranty
                </p>
              </div>

              {!quoteSubmitted ? (
                <button
                  type="button"
                  className="bp-schedule-btn"
                  onClick={() => setQuoteSubmitted(true)}
                >
                  <Calendar className="w-5 h-5" />
                  Lock In Estimate &amp; Schedule
                </button>
              ) : (
                <div className="bp-locked-pill" role="status">
                  ✓ Estimate Locked! Dispatch calling to confirm slot.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Recent Projects / Field Performance */}
      <section id="bp-projects" className="bp-section bp-section-alt">
        <div className="bp-wrap">
          <div className="bp-section-head">
            <span className="bp-eyebrow">
              <Building className="w-3.5 h-3.5" />
              VERIFIED RESIDENTIAL &amp; COMMERCIAL WORK
            </span>
            <h2 className="bp-section-title">Recent Project Proof</h2>
            <p className="bp-section-sub">
              Real installations completed with zero collateral damage, backed
              by official city inspection sign-offs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {recentProjects.map((project) => (
              <div key={project.id} className="bp-project-card">
                <div className="bp-project-img-box">
                  <img src={project.img} alt={project.title} />
                  <span className="bp-project-badge">{project.tag}</span>
                </div>
                <div className="bp-project-body">
                  <div className="bp-project-meta-row">
                    <span className="bp-project-location">
                      <MapPin className="w-3.5 h-3.5" />
                      {project.location}
                    </span>
                    <span className="bp-project-duration">
                      <Clock className="w-3 h-3" />
                      {project.duration}
                    </span>
                  </div>
                  <h3 className="bp-project-title">{project.title}</h3>
                  <p className="bp-project-desc">{project.scope}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Service Zones & Coverage Matrix */}
      <section id="bp-coverage" className="bp-section bp-section-contrast">
        <div className="bp-wrap">
          <div className="bp-section-head">
            <span className="bp-eyebrow">
              <MapPin className="w-3.5 h-3.5" />
              REGIONAL COVERAGE &amp; RESPONSE TIMES
            </span>
            <h2 className="bp-section-title">Active Service Zones</h2>
          </div>

          <div className="bp-zones-grid">
            {serviceZones.map((z, idx) => (
              <div key={idx} className="bp-zone-box">
                <MapPin className="w-8 h-8 bp-zone-icon mx-auto mb-3" />
                <h4 className="bp-zone-title">{z.zone}</h4>
                <p className="bp-zone-eta">ETA: {z.eta}</p>
                <p className="bp-zone-trucks">{z.trucks}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Warranty & Guarantees */}
      <section id="bp-warranty" className="bp-section bp-section-surface">
        <div className="bp-wrap">
          <div className="bp-section-head">
            <span className="bp-eyebrow">
              <ShieldCheck className="w-3.5 h-3.5" />
              PEAK PERFORMANCE GUARANTEE
            </span>
            <h2 className="bp-section-title">
              Why Property Owners Choose BluePeak
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bp-warranty-card">
              <ShieldCheck className="w-10 h-10 mb-4 bp-warranty-icon" />
              <h3 className="bp-warranty-title">100% Upfront Pricing</h3>
              <p className="bp-warranty-p">
                No hidden fees or surprise hourly markups. You know the exact
                flat-rate cost before any work begins.
              </p>
            </div>

            <div className="bp-warranty-card">
              <Award className="w-10 h-10 mb-4 bp-warranty-icon" />
              <h3 className="bp-warranty-title">Licensed Master Plumbers</h3>
              <p className="bp-warranty-p">
                Every technician is background-checked, drug-tested, and
                certified for residential &amp; commercial mechanical work.
              </p>
            </div>

            <div className="bp-warranty-card">
              <Zap className="w-10 h-10 mb-4 bp-warranty-icon" />
              <h3 className="bp-warranty-title">25-Year Warranty</h3>
              <p className="bp-warranty-p">
                Our repiping and major installations are backed by a written
                25-year transferrable labor &amp; materials guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Simple Clean Footer */}
      <footer className="bp-footer">
        <div className="bp-wrap">
          <div className="bp-footer-grid">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bp-brand-icon-box bp-brand-icon-sm">
                  <Wrench className="w-4 h-4" />
                </div>
                <span className="bp-footer-brand">BluePeak Plumbing</span>
              </div>
              <p className="bp-footer-about">
                Peak performance, reliable flow, and 24/7 rapid emergency hydro
                dispatch for residential &amp; commercial properties across the
                region.
              </p>
              <p className="bp-footer-license">
                Master Plumber Lic #BP-94021-S
              </p>
            </div>

            <div>
              <h4>Core Services</h4>
              <ul className="bp-footer-links">
                <li>
                  <a
                    href="#bp-services"
                    onClick={(e) => scrollTo(e, "bp-services")}
                  >
                    Emergency Repairs
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-services"
                    onClick={(e) => scrollTo(e, "bp-services")}
                  >
                    Whole-Home Repiping
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-services"
                    onClick={(e) => scrollTo(e, "bp-services")}
                  >
                    Tankless Water Heaters
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-services"
                    onClick={(e) => scrollTo(e, "bp-services")}
                  >
                    Commercial Plumbing
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-services"
                    onClick={(e) => scrollTo(e, "bp-services")}
                  >
                    Hydro-Jetting &amp; CCTV
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul className="bp-footer-links">
                <li>
                  <a
                    href="#bp-dispatch"
                    onClick={(e) => scrollTo(e, "bp-dispatch")}
                  >
                    Emergency Desk
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-estimator"
                    onClick={(e) => scrollTo(e, "bp-estimator")}
                  >
                    Instant Estimator
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-projects"
                    onClick={(e) => scrollTo(e, "bp-projects")}
                  >
                    Recent Work
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-coverage"
                    onClick={(e) => scrollTo(e, "bp-coverage")}
                  >
                    Service Zones
                  </a>
                </li>
                <li>
                  <a
                    href="#bp-warranty"
                    onClick={(e) => scrollTo(e, "bp-warranty")}
                  >
                    Our Guarantee
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Emergency Hotline</h4>
              <p className="bp-footer-hotline-copy">
                Available 24 Hours a Day, 7 Days a Week
              </p>
              <a href="tel:8005552583" className="bp-hotline-btn">
                <Phone className="w-4 h-4" /> (800) 555-BLUE
              </a>
            </div>
          </div>

          <div className="bp-footer-bottom">
            © {new Date().getFullYear()} BluePeak Plumbing Inc. All rights
            reserved. Registered Master Plumbers.
          </div>
        </div>
      </footer>
    </div>
  );
}

const css = `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,700&family=Outfit:wght@600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');

  /* ==========================================================================
     BLUEPEAK PLUMBING - SEMANTIC LIGHT, DARK, PRESET & CUSTOM THEME ENGINE
     ========================================================================== */
  .bp-site,
  .bp-drawer-menu {
    /* Brand Accent Tokens */
    --bp-accent:          #0052cc;
    --bp-accent-hover:    #0041a3;
    --bp-accent-text:     #0052cc;
    --bp-accent-bright:   #0099ff;
    --bp-accent-contrast: #ffffff;
    --bp-accent-soft:     rgba(0, 82, 204, 0.1);
    --bp-accent-border:   rgba(0, 82, 204, 0.28);
    --bp-accent-glow:     rgba(0, 153, 255, 0.28);

    /* Semantic Status Tokens */
    --bp-danger-bg:       #fef2f2;
    --bp-danger-border:   #fecaca;
    --bp-danger-text:     #dc2626;
    --bp-success-bg:      rgba(16, 185, 129, 0.14);
    --bp-success-border:  rgba(16, 185, 129, 0.42);
    --bp-success-text:    #34d399;

    /* Author Original Light Canvas & Surfaces */
    --bp-bg-page:         #f8fafc;
    --bp-bg-surface:      #ffffff;
    --bp-bg-alt:          #f1f5f9;
    --bp-bg-card:         #ffffff;
    --bp-bg-card-muted:   #f8fafc;
    --bp-border:          #e2e8f0;
    --bp-border-strong:   #cbd5e1;

    /* Typography */
    --bp-text-primary:    #0f172a;
    --bp-text-secondary:  #334155;
    --bp-text-muted:      #475569;

    /* Header & Hero */
    --bp-header-bg:       rgba(255, 255, 255, 0.94);
    --bp-header-border:   #e2e8f0;
    --bp-hero-bg:         linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);

    /* Author Original High-Contrast Navy Panels (Stats, Telemetry, Zones, Footer) */
    --bp-panel-bg:        #0a1424;
    --bp-panel-card:      #12213a;
    --bp-panel-input:     #0f1b30;
    --bp-panel-border:    rgba(255, 255, 255, 0.12);
    --bp-panel-heading:   #ffffff;
    --bp-panel-text:      #cbd5e1;
    --bp-panel-muted:     #94a3b8;
    --bp-panel-accent:    #38bdf8;
    --bp-panel-pass:      #4ade80;

    /* Drawer Tokens */
    --bp-drawer-bg:       #ffffff;
    --bp-drawer-footer:   #f8fafc;
    --bp-drawer-text:     #0f172a;
    --bp-drawer-muted:    #475569;
    --bp-drawer-border:   #e2e8f0;
  }

  .bp-site {
    background-color: var(--bp-bg-page);
    color: var(--bp-text-primary);
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    line-height: 1.6;
    overflow-x: clip;
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  .bp-site *,
  .bp-drawer-menu * {
    box-sizing: border-box;
  }

  .bp-site a {
    text-decoration: none;
    color: inherit;
  }

  .bp-wrap {
    width: min(1320px, calc(100% - 48px));
    margin-inline: auto;
  }

  @media (max-width: 640px) {
    .bp-wrap {
      width: calc(100% - 32px);
    }
  }

  /* ==========================================================================
     HEADER & NAVIGATION
     ========================================================================== */
  .bp-header {
    position: sticky;
    top: 0;
    z-index: 100;
    background: var(--bp-header-bg);
    border-bottom: 1px solid var(--bp-header-border);
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .bp-header.scrolled {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  }

  .bp-header-inner {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .bp-brand-link {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .bp-brand-icon-box {
    width: 34px;
    height: 34px;
    background: var(--bp-accent);
    color: var(--bp-accent-contrast);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 2px 8px var(--bp-accent-glow);
    transition: background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease;
  }

  .bp-brand-icon-sm {
    width: 32px;
    height: 32px;
  }

  .bp-brand-title {
    font-family: 'Outfit', sans-serif;
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--bp-text-primary);
    letter-spacing: -0.01em;
  }

  .bp-brand-title span {
    color: var(--bp-accent-text);
    font-weight: 600;
  }

  .bp-nav-links {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .bp-nav-item {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--bp-text-muted);
    padding: 7px 14px;
    border-radius: 9999px;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
  }

  .bp-nav-item:hover {
    color: var(--bp-accent-text);
    background: var(--bp-accent-soft);
  }

  .bp-nav-item.active {
    color: var(--bp-accent-text);
    background: var(--bp-accent-soft);
    font-weight: 700;
    box-shadow: inset 0 0 0 1px var(--bp-accent-border);
  }

  .bp-nav-item.active::after {
    content: '';
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 14px;
    height: 2.5px;
    border-radius: 9999px;
    background-color: var(--bp-accent-text);
  }

  .bp-header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
  }

  .bp-cta-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-weight: 700;
    border-radius: 8px;
    font-size: 0.8125rem;
    height: 38px;
    padding: 0 16px;
    background: var(--bp-accent);
    color: var(--bp-accent-contrast);
    white-space: nowrap;
    box-shadow: 0 2px 8px var(--bp-accent-glow);
    transition: background-color 0.18s ease, transform 0.18s ease;
  }

  .bp-cta-btn:hover {
    background: var(--bp-accent-hover);
    transform: translateY(-1px);
  }

  .bp-menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 8px;
    border: 1px solid var(--bp-border);
    background: var(--bp-bg-card);
    color: var(--bp-text-primary);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .bp-menu-toggle:hover {
    border-color: var(--bp-accent-text);
    color: var(--bp-accent-text);
  }

  @media (min-width: 1080px) {
    .bp-nav-links {
      display: flex;
    }
    .bp-menu-toggle {
      display: none;
    }
  }

  @media (max-width: 1079px) {
    .bp-nav-links {
      display: none;
    }
    .bp-menu-toggle {
      display: flex;
    }
  }

  @media (max-width: 520px) {
    .bp-cta-btn {
      display: none;
    }
  }

  /* ==========================================================================
     MOBILE PORTAL DRAWER
     ========================================================================== */
  .bp-drawer-root {
    position: fixed;
    inset: 0;
    z-index: 99999;
  }

  .bp-drawer-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(10, 20, 36, 0.72);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    z-index: 100000;
    cursor: pointer;
  }

  .bp-drawer-menu {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(340px, 86vw);
    height: 100dvh;
    background: var(--bp-drawer-bg);
    color: var(--bp-drawer-text);
    border-left: 1px solid var(--bp-drawer-border);
    z-index: 100001;
    box-shadow: -10px 0 40px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  }

  .bp-drawer-header {
    padding: 18px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--bp-drawer-border);
  }

  .bp-drawer-title {
    font-family: 'Outfit', sans-serif;
    font-weight: 800;
    font-size: 1.15rem;
    color: var(--bp-drawer-text);
  }

  .bp-drawer-close {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    border: 1px solid var(--bp-drawer-border);
    background: transparent;
    color: var(--bp-drawer-muted);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .bp-drawer-close:hover {
    color: var(--bp-drawer-text);
    border-color: var(--bp-accent-border);
  }

  .bp-drawer-body {
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex-grow: 1;
  }

  .bp-drawer-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 0.94rem;
    font-weight: 600;
    color: var(--bp-drawer-text);
    text-decoration: none;
    transition: all 0.2s ease;
  }

  .bp-drawer-arrow {
    color: var(--bp-drawer-muted);
    transition: transform 0.2s ease, color 0.2s ease;
  }

  .bp-drawer-link:hover {
    background: var(--bp-accent-soft);
    color: var(--bp-accent-text);
  }

  .bp-drawer-link.active {
    background: var(--bp-accent-soft);
    color: var(--bp-accent-text);
    font-weight: 700;
    border-left: 4px solid var(--bp-accent-text);
    padding-left: 14px;
  }

  .bp-drawer-link.active .bp-drawer-arrow {
    color: var(--bp-accent-text);
    transform: translateX(3px);
  }

  .bp-drawer-footer {
    padding: 18px 20px;
    border-top: 1px solid var(--bp-drawer-border);
    background: var(--bp-drawer-footer);
  }

  .bp-drawer-cta {
    width: 100%;
    padding: 13px 16px;
    border-radius: 10px;
    background: var(--bp-accent);
    color: var(--bp-accent-contrast);
    font-weight: 700;
    font-size: 0.92rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-decoration: none;
    transition: background-color 0.2s ease;
  }

  .bp-drawer-cta:hover {
    background: var(--bp-accent-hover);
  }

  /* ==========================================================================
     HERO SECTION
     ========================================================================== */
  .bp-hero-section {
    padding: 72px 0 92px;
    background: var(--bp-hero-bg);
    position: relative;
    transition: background 0.25s ease;
  }

  .bp-hero-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 48px;
    align-items: center;
  }

  .bp-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--bp-accent-soft);
    border: 1px solid var(--bp-accent-border);
    color: var(--bp-accent-text);
    padding: 6px 14px;
    border-radius: 9999px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
    margin-bottom: 24px;
  }

  .bp-hero-title {
    font-family: 'Outfit', sans-serif;
    font-size: clamp(2.7rem, 5vw, 4.1rem);
    font-weight: 900;
    line-height: 1.05;
    color: var(--bp-text-primary);
    letter-spacing: -0.02em;
    margin: 0 0 22px;
  }

  .bp-hero-title span {
    color: var(--bp-accent-text);
  }

  .bp-hero-p {
    font-size: 1.1rem;
    color: var(--bp-text-muted);
    line-height: 1.7;
    margin: 0 0 34px;
  }

  .bp-hero-cta-row {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
  }

  .bp-btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: var(--bp-accent);
    color: var(--bp-accent-contrast);
    font-weight: 700;
    font-size: 0.96rem;
    padding: 15px 28px;
    border-radius: 12px;
    box-shadow: 0 10px 24px var(--bp-accent-glow);
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .bp-btn-primary:hover {
    background: var(--bp-accent-hover);
    transform: translateY(-1px);
  }

  .bp-btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: var(--bp-bg-card);
    color: var(--bp-text-primary);
    border: 1px solid var(--bp-border-strong);
    font-weight: 700;
    font-size: 0.96rem;
    padding: 15px 24px;
    border-radius: 12px;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .bp-btn-secondary:hover {
    background: var(--bp-bg-card-muted);
    border-color: var(--bp-accent-border);
  }

  .bp-calc-icon {
    color: var(--bp-accent-text);
  }

  .bp-hero-frame {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 25px 60px rgba(10, 20, 36, 0.16);
    border: 1px solid var(--bp-border);
  }

  .bp-hero-frame img {
    width: 100%;
    height: 470px;
    object-fit: cover;
    display: block;
  }

  .bp-hero-overlay-badge {
    position: absolute;
    bottom: 20px;
    left: 20px;
    right: 20px;
    background: rgba(10, 20, 36, 0.9);
    backdrop-filter: blur(12px);
    color: #ffffff;
    padding: 18px 20px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .bp-hero-clock-box {
    background: var(--bp-accent);
    color: var(--bp-accent-contrast);
    padding: 12px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .bp-hero-overlay-title {
    font-weight: 700;
    font-size: 0.98rem;
    color: #ffffff;
    margin: 0;
  }

  .bp-hero-overlay-sub {
    font-size: 0.78rem;
    color: #cbd5e1;
    margin: 2px 0 0;
  }

  /* ==========================================================================
     STATS HUD
     ========================================================================== */
  .bp-stats-bar {
    background: var(--bp-panel-bg);
    color: var(--bp-panel-heading);
    padding: 32px 0;
    border-top: 1px solid var(--bp-panel-border);
    border-bottom: 1px solid var(--bp-panel-border);
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .bp-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }

  .bp-stat-card {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 16px;
    border-right: 1px solid var(--bp-panel-border);
  }

  .bp-stat-card:last-child {
    border-right: none;
  }

  .bp-stat-icon {
    color: var(--bp-panel-accent);
    flex-shrink: 0;
  }

  .bp-stat-card h3 {
    font-family: 'Outfit', sans-serif;
    font-size: 2rem;
    font-weight: 800;
    color: var(--bp-panel-heading);
    margin: 0;
    line-height: 1;
  }

  .bp-stat-card p {
    font-size: 0.8125rem;
    color: var(--bp-panel-muted);
    margin: 4px 0 0;
  }

  /* ==========================================================================
     COMMON SECTIONS
     ========================================================================== */
  .bp-section {
    padding: 92px 0;
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  .bp-section-surface {
    background: var(--bp-bg-surface);
  }

  .bp-section-alt {
    background: var(--bp-bg-alt);
  }

  .bp-section-contrast {
    background: var(--bp-panel-bg);
    color: var(--bp-panel-heading);
    border-top: 1px solid var(--bp-panel-border);
    border-bottom: 1px solid var(--bp-panel-border);
  }

  .bp-section-head {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 52px;
  }

  .bp-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--bp-accent-text);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 12px;
  }

  .bp-section-contrast .bp-eyebrow {
    color: var(--bp-panel-accent);
  }

  .bp-section-title {
    font-family: 'Outfit', sans-serif;
    font-size: clamp(2.1rem, 3.8vw, 3.1rem);
    font-weight: 800;
    color: var(--bp-text-primary);
    line-height: 1.1;
    letter-spacing: -0.01em;
    margin: 0;
  }

  .bp-section-contrast .bp-section-title {
    color: var(--bp-panel-heading);
  }

  .bp-section-sub {
    margin: 12px auto 0;
    max-width: 560px;
    font-size: 0.9rem;
    color: var(--bp-text-muted);
  }

  /* ==========================================================================
     CORE SERVICES GRID
     ========================================================================== */
  .bp-services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  .bp-service-card {
    background: var(--bp-bg-card);
    border-radius: 16px;
    border: 1px solid var(--bp-border);
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;
  }

  .bp-service-card:hover {
    transform: translateY(-5px);
    border-color: var(--bp-accent-text);
    box-shadow: 0 20px 40px var(--bp-accent-glow);
  }

  .bp-service-img-wrap {
    height: 220px;
    overflow: hidden;
    position: relative;
  }

  .bp-service-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .bp-service-card:hover .bp-service-img-wrap img {
    transform: scale(1.07);
  }

  .bp-service-badge {
    position: absolute;
    top: 14px;
    right: 14px;
    background: rgba(10, 20, 36, 0.86);
    backdrop-filter: blur(8px);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.35);
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 4px 11px;
    border-radius: 9999px;
  }

  .bp-service-body {
    padding: 24px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .bp-service-body h3 {
    font-family: 'Outfit', sans-serif;
    font-size: 1.28rem;
    font-weight: 800;
    color: var(--bp-text-primary);
    margin: 0 0 10px;
  }

  .bp-service-body p {
    font-size: 0.9rem;
    color: var(--bp-text-muted);
    line-height: 1.6;
    margin: 0 0 20px;
  }

  .bp-service-link {
    margin-top: auto;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--bp-accent-text);
    transition: opacity 0.18s ease;
  }

  .bp-service-link:hover {
    opacity: 0.82;
  }

  /* ==========================================================================
     EMERGENCY DISPATCHER WIDGET
     ========================================================================== */
  .bp-dispatcher-card {
    background: var(--bp-bg-card);
    border-radius: 20px;
    border: 1px solid var(--bp-border);
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.06);
    padding: 44px;
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .bp-dispatcher-grid {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 44px;
    align-items: center;
  }

  .bp-danger-icon {
    color: var(--bp-danger-text);
  }

  .bp-dispatcher-title {
    font-family: 'Outfit', sans-serif;
    font-size: clamp(1.7rem, 2.8vw, 2.1rem);
    font-weight: 800;
    color: var(--bp-text-primary);
    line-height: 1.18;
    margin: 0 0 12px;
  }

  .bp-dispatcher-desc {
    color: var(--bp-text-muted);
    font-size: 0.9rem;
    margin: 0 0 24px;
  }

  .bp-issue-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .bp-issue-btn {
    width: 100%;
    background: var(--bp-bg-card-muted);
    border: 1px solid var(--bp-border);
    border-radius: 12px;
    padding: 15px 16px;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: left;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .bp-issue-btn:hover {
    border-color: var(--bp-accent-text);
  }

  .bp-issue-btn.active {
    border-color: var(--bp-accent-text);
    background: var(--bp-accent-soft);
    box-shadow: 0 0 0 2px var(--bp-accent-border);
  }

  .bp-issue-icon {
    color: var(--bp-text-muted);
    flex-shrink: 0;
  }

  .bp-issue-icon-active {
    color: var(--bp-accent-text);
    flex-shrink: 0;
  }

  .bp-issue-title {
    font-weight: 700;
    color: var(--bp-text-primary);
    font-size: 0.9rem;
  }

  .bp-issue-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--bp-danger-text);
    background: var(--bp-danger-bg);
    border: 1px solid var(--bp-danger-border);
    padding: 4px 10px;
    border-radius: 6px;
    white-space: nowrap;
  }

  /* Telemetry Panel */
  .bp-telemetry-box {
    background: var(--bp-panel-bg);
    color: var(--bp-panel-heading);
    border: 1px solid var(--bp-panel-border);
    border-radius: 18px;
    padding: 32px;
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .bp-telemetry-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 16px;
    margin-bottom: 22px;
    border-bottom: 1px solid var(--bp-panel-border);
  }

  .bp-telemetry-label {
    display: block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--bp-panel-muted);
  }

  .bp-telemetry-ready {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--bp-panel-pass);
  }

  .bp-ready-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--bp-panel-pass);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--bp-panel-pass) 25%, transparent);
  }

  .bp-telemetry-title {
    font-family: 'Outfit', sans-serif;
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--bp-panel-heading);
    margin: 4px 0 0;
  }

  .bp-telemetry-eta-box {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    padding: 16px;
    border-radius: 12px;
    background: var(--bp-panel-card);
    border: 1px solid var(--bp-panel-border);
    margin-bottom: 22px;
  }

  .bp-eta-value {
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--bp-panel-accent);
    margin: 4px 0 0;
  }

  .bp-callout-value {
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--bp-panel-pass);
    margin: 4px 0 0;
  }

  .bp-telemetry-input {
    background: var(--bp-panel-input);
    color: var(--bp-panel-heading);
    border-color: var(--bp-panel-border);
  }

  .bp-telemetry-input::placeholder {
    color: var(--bp-panel-muted);
  }

  .bp-emergency-submit {
    width: 100%;
    background: #dc2626;
    color: #ffffff;
    font-weight: 700;
    padding: 14px 18px;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 0.86rem;
    box-shadow: 0 8px 20px rgba(220, 38, 38, 0.28);
    transition: background-color 0.18s ease, transform 0.18s ease;
  }

  .bp-emergency-submit:hover {
    background: #b91c1c;
    transform: translateY(-1px);
  }

  .bp-success-box {
    background: var(--bp-success-bg);
    border: 1px solid var(--bp-success-border);
    padding: 18px;
    border-radius: 12px;
    text-align: center;
  }

  .bp-success-icon {
    color: var(--bp-panel-pass);
  }

  .bp-success-title {
    font-weight: 700;
    font-size: 1rem;
    color: var(--bp-panel-heading);
    margin: 0;
  }

  .bp-success-desc {
    font-size: 0.8rem;
    color: var(--bp-panel-text);
    margin: 4px 0 0;
  }

  /* ==========================================================================
     INSTANT HYDRO ESTIMATOR
     ========================================================================== */
  .bp-estimator-card {
    max-width: 900px;
    margin: 0 auto;
    background: var(--bp-bg-card-muted);
    border: 1px solid var(--bp-border);
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.04);
  }

  .bp-field-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--bp-text-secondary);
    margin-bottom: 8px;
  }

  .bp-input {
    width: 100%;
    background: var(--bp-bg-card);
    border: 1px solid var(--bp-border-strong);
    border-radius: 10px;
    padding: 13px 16px;
    font-size: 0.9375rem;
    font-family: inherit;
    color: var(--bp-text-primary);
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
  }

  .bp-input:focus {
    border-color: var(--bp-accent-text);
    box-shadow: 0 0 0 3px var(--bp-accent-soft);
  }

  .bp-checkbox-card {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
    padding: 16px;
    background: var(--bp-bg-card);
    border: 1px solid var(--bp-border);
    border-radius: 12px;
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  .bp-checkbox-card:hover {
    border-color: var(--bp-accent-border);
  }

  .bp-checkbox-input {
    width: 18px;
    height: 18px;
    accent-color: var(--bp-accent);
    flex-shrink: 0;
    cursor: pointer;
  }

  .bp-checkbox-label {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--bp-text-primary);
  }

  .bp-estimator-total-box {
    background: var(--bp-panel-bg);
    color: var(--bp-panel-heading);
    border: 1px solid var(--bp-panel-border);
    padding: 30px;
    border-radius: 14px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .bp-price-value {
    font-family: 'Outfit', sans-serif;
    font-size: 2.6rem;
    font-weight: 900;
    color: var(--bp-panel-accent);
    line-height: 1.05;
    margin-top: 6px;
  }

  .bp-estimator-note {
    font-size: 0.78rem;
    color: var(--bp-panel-muted);
    margin: 6px 0 0;
  }

  .bp-schedule-btn {
    background: var(--bp-accent);
    color: var(--bp-accent-contrast);
    font-weight: 700;
    padding: 15px 28px;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.92rem;
    box-shadow: 0 8px 20px var(--bp-accent-glow);
    transition: background-color 0.18s ease, transform 0.18s ease;
  }

  .bp-schedule-btn:hover {
    background: var(--bp-accent-hover);
    transform: translateY(-1px);
  }

  .bp-locked-pill {
    background: var(--bp-success-bg);
    border: 1px solid var(--bp-success-border);
    color: var(--bp-panel-pass);
    padding: 12px 20px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.875rem;
    text-align: center;
  }

  /* ==========================================================================
     RECENT PROJECTS
     ========================================================================== */
  .bp-project-card {
    background: var(--bp-bg-card);
    border: 1px solid var(--bp-border);
    border-radius: 18px;
    overflow: hidden;
    transition: all 0.25s ease;
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
    display: flex;
    flex-direction: column;
  }

  .bp-project-card:hover {
    transform: translateY(-4px);
    border-color: var(--bp-accent-text);
    box-shadow: 0 20px 40px var(--bp-accent-glow);
  }

  .bp-project-img-box {
    position: relative;
    height: 240px;
    overflow: hidden;
  }

  .bp-project-img-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .bp-project-card:hover .bp-project-img-box img {
    transform: scale(1.06);
  }

  .bp-project-badge {
    position: absolute;
    top: 14px;
    right: 14px;
    background: rgba(10, 20, 36, 0.86);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.35);
    backdrop-filter: blur(8px);
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 4px 11px;
    border-radius: 9999px;
  }

  .bp-project-body {
    padding: 24px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .bp-project-meta-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 10px;
  }

  .bp-project-location {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.74rem;
    font-weight: 700;
    color: var(--bp-accent-text);
  }

  .bp-project-duration {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    font-weight: 600;
    background: var(--bp-bg-alt);
    border: 1px solid var(--bp-border);
    color: var(--bp-text-secondary);
    padding: 3px 9px;
    border-radius: 6px;
  }

  .bp-project-title {
    font-family: 'Outfit', sans-serif;
    font-size: 1.28rem;
    font-weight: 800;
    color: var(--bp-text-primary);
    margin: 0 0 8px;
  }

  .bp-project-desc {
    font-size: 0.88rem;
    color: var(--bp-text-muted);
    margin: 0;
  }

  /* ==========================================================================
     SERVICE ZONES & WARRANTY
     ========================================================================== */
  .bp-zones-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }

  .bp-zone-box {
    background: var(--bp-panel-card);
    border: 1px solid var(--bp-panel-border);
    border-radius: 14px;
    padding: 26px 22px;
    text-align: center;
    transition: all 0.25s ease;
  }

  .bp-zone-box:hover {
    border-color: var(--bp-panel-accent);
    transform: translateY(-4px);
  }

  .bp-zone-icon {
    color: var(--bp-panel-accent);
  }

  .bp-zone-title {
    font-family: 'Outfit', sans-serif;
    font-weight: 700;
    font-size: 1.08rem;
    color: var(--bp-panel-heading);
    margin: 0 0 8px;
  }

  .bp-zone-eta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--bp-panel-pass);
    margin: 0 0 4px;
  }

  .bp-zone-trucks {
    font-size: 0.78rem;
    color: var(--bp-panel-muted);
    margin: 0;
  }

  .bp-warranty-card {
    padding: 32px;
    background: var(--bp-bg-card-muted);
    border: 1px solid var(--bp-border);
    border-radius: 16px;
    transition: border-color 0.2s ease, transform 0.2s ease;
  }

  .bp-warranty-card:hover {
    border-color: var(--bp-accent-border);
    transform: translateY(-3px);
  }

  .bp-warranty-icon {
    color: var(--bp-accent-text);
  }

  .bp-warranty-title {
    font-family: 'Outfit', sans-serif;
    font-weight: 800;
    font-size: 1.25rem;
    color: var(--bp-text-primary);
    margin: 0 0 8px;
  }

  .bp-warranty-p {
    font-size: 0.9rem;
    color: var(--bp-text-muted);
    margin: 0;
  }

  /* ==========================================================================
     FOOTER
     ========================================================================== */
  .bp-footer {
    background: var(--bp-panel-bg);
    color: var(--bp-panel-muted);
    border-top: 1px solid var(--bp-panel-border);
    padding: 76px 0 96px;
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  .bp-footer-grid {
    display: grid;
    grid-template-columns: 1.4fr 0.9fr 0.9fr 1.2fr;
    gap: 44px;
    margin-bottom: 52px;
  }

  .bp-footer-brand {
    font-family: 'Outfit', sans-serif;
    font-weight: 800;
    font-size: 1.2rem;
    color: var(--bp-panel-heading);
  }

  .bp-footer-about {
    font-size: 0.875rem;
    color: var(--bp-panel-muted);
    line-height: 1.65;
    margin: 0 0 14px;
  }

  .bp-footer-license {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.74rem;
    color: var(--bp-panel-muted);
    margin: 0;
  }

  .bp-footer-grid h4 {
    font-family: 'Outfit', sans-serif;
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--bp-panel-heading);
    margin: 0 0 18px;
  }

  .bp-footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 11px;
    font-size: 0.875rem;
  }

  .bp-footer-links a {
    color: var(--bp-panel-muted);
    transition: color 0.18s ease;
  }

  .bp-footer-links a:hover {
    color: var(--bp-panel-accent);
  }

  .bp-footer-hotline-copy {
    font-size: 0.875rem;
    color: var(--bp-panel-text);
    margin: 0 0 14px;
  }

  .bp-hotline-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--bp-accent);
    color: var(--bp-accent-contrast);
    font-weight: 700;
    padding: 12px 22px;
    border-radius: 12px;
    font-size: 0.875rem;
    transition: background-color 0.18s ease, transform 0.18s ease;
  }

  .bp-hotline-btn:hover {
    background: var(--bp-accent-hover);
    transform: translateY(-1px);
  }

  .bp-footer-bottom {
    padding-top: 28px;
    border-top: 1px solid var(--bp-panel-border);
    text-align: center;
    font-size: 0.78rem;
    color: var(--bp-panel-muted);
  }

  /* ==========================================================================
     THEME PRESET ACCENT OVERRIDES
     ========================================================================== */
  :root[data-theme-preset]:not([data-theme-preset="original"]) .bp-site,
  :root[data-theme-preset]:not([data-theme-preset="original"]) .bp-drawer-menu {
    --bp-accent:          var(--theme-accent-primary, #0052cc);
    --bp-accent-hover:    var(--theme-accent-primary-hover, #0041a3);
    --bp-accent-text:     var(--theme-accent-primary, #0052cc);
    --bp-accent-bright:   var(--theme-accent-secondary, var(--theme-accent-primary, #0099ff));
    --bp-accent-contrast: var(--theme-accent-contrast, #ffffff);
    --bp-accent-soft:     var(--theme-accent-primary-light, rgba(0, 82, 204, 0.12));
    --bp-accent-border:   color-mix(in srgb, var(--theme-accent-primary, #0052cc) 36%, transparent);
    --bp-accent-glow:     var(--theme-accent-glow, rgba(0, 153, 255, 0.28));
    --bp-panel-accent:    var(--theme-accent-secondary, var(--theme-accent-primary, #38bdf8));
  }

  :root[data-theme-preset]:not([data-theme-preset="original"]) .bp-site .bp-service-badge,
  :root[data-theme-preset]:not([data-theme-preset="original"]) .bp-site .bp-project-badge {
    color: var(--bp-accent-bright);
    border-color: var(--bp-accent-border);
  }

  /* ==========================================================================
     LIGHT MOOD OVERRIDES (CLEAN AIRY LIGHT ACROSS ALL SECTIONS & PANELS)
     ========================================================================== */
  html.light .bp-site,
  :root[data-theme-mood="light"] .bp-site,
  html.light .bp-drawer-menu,
  :root[data-theme-mood="light"] .bp-drawer-menu {
    --bp-bg-page:         var(--theme-bg-base, #f8fafc);
    --bp-bg-surface:      var(--theme-bg-surface, #ffffff);
    --bp-bg-alt:          var(--theme-bg-card, #f1f5f9);
    --bp-bg-card:         var(--theme-bg-surface, #ffffff);
    --bp-bg-card-muted:   var(--theme-bg-card, #f8fafc);
    --bp-border:          var(--theme-border, #e2e8f0);
    --bp-border-strong:   #cbd5e1;

    --bp-text-primary:    var(--theme-text-primary, #0f172a);
    --bp-text-secondary:  var(--theme-text-secondary, #334155);
    --bp-text-muted:      var(--theme-text-muted, #475569);

    --bp-header-bg:       color-mix(in srgb, var(--theme-bg-surface, #ffffff) 94%, transparent);
    --bp-header-border:   var(--theme-border, #e2e8f0);
    --bp-hero-bg:         linear-gradient(180deg, var(--theme-bg-surface, #ffffff) 0%, var(--theme-bg-base, #f1f5f9) 100%);

    /* Light-Harmonized Panels (Stats, Telemetry, Estimator Total, Service Zones, Footer) */
    --bp-panel-bg:        var(--theme-bg-card, #eef4fb);
    --bp-panel-card:      var(--theme-bg-surface, #ffffff);
    --bp-panel-input:     var(--theme-bg-surface, #ffffff);
    --bp-panel-border:    var(--theme-border, #cbd5e1);
    --bp-panel-heading:   var(--theme-text-primary, #0f172a);
    --bp-panel-text:      var(--theme-text-secondary, #334155);
    --bp-panel-muted:     var(--theme-text-muted, #475569);
    --bp-panel-accent:    var(--bp-accent-text);
    --bp-panel-pass:      #047857;

    --bp-success-bg:      rgba(4, 120, 87, 0.1);
    --bp-success-border:  rgba(4, 120, 87, 0.35);

    --bp-drawer-bg:       var(--theme-bg-surface, #ffffff);
    --bp-drawer-footer:   var(--theme-bg-card, #f1f5f9);
    --bp-drawer-text:     var(--theme-text-primary, #0f172a);
    --bp-drawer-muted:    var(--theme-text-muted, #475569);
    --bp-drawer-border:   var(--theme-border, #e2e8f0);

    color-scheme: light;
  }

  /* ==========================================================================
     DARK MOOD OVERRIDES (HIGH-CONTRAST DEEP HYDRO DARK)
     ========================================================================== */
  html.dark .bp-site,
  :root[data-theme-mood="dark"] .bp-site,
  html.dark .bp-drawer-menu,
  :root[data-theme-mood="dark"] .bp-drawer-menu {
    --bp-accent-text:     #38bdf8;
    --bp-accent-soft:     rgba(56, 189, 248, 0.14);
    --bp-accent-border:   rgba(56, 189, 248, 0.34);

    --bp-danger-bg:       rgba(239, 68, 68, 0.14);
    --bp-danger-border:   rgba(248, 113, 113, 0.36);
    --bp-danger-text:     #fca5a5;

    --bp-bg-page:         var(--theme-bg-base, #070d18);
    --bp-bg-surface:      var(--theme-bg-surface, #0c1626);
    --bp-bg-alt:          var(--theme-bg-base, #091221);
    --bp-bg-card:         var(--theme-bg-card, #112038);
    --bp-bg-card-muted:   var(--theme-bg-card-hover, #162947);
    --bp-border:          var(--theme-border, rgba(255, 255, 255, 0.12));
    --bp-border-strong:   rgba(255, 255, 255, 0.22);

    --bp-text-primary:    var(--theme-text-primary, #f8fafc);
    --bp-text-secondary:  var(--theme-text-secondary, #cbd5e1);
    --bp-text-muted:      var(--theme-text-muted, #94a3b8);

    --bp-header-bg:       color-mix(in srgb, var(--theme-bg-surface, #0c1626) 92%, transparent);
    --bp-header-border:   var(--theme-border, rgba(255, 255, 255, 0.1));
    --bp-hero-bg:         linear-gradient(180deg, var(--theme-bg-surface, #0c1626) 0%, var(--theme-bg-base, #070d18) 100%);

    --bp-panel-bg:        var(--theme-bg-base, #050a13);
    --bp-panel-card:      var(--theme-bg-surface, #0e1a2e);
    --bp-panel-input:     var(--theme-bg-surface, #0c1626);
    --bp-panel-border:    var(--theme-border, rgba(255, 255, 255, 0.12));
    --bp-panel-heading:   var(--theme-text-primary, #f8fafc);
    --bp-panel-text:      var(--theme-text-secondary, #cbd5e1);
    --bp-panel-muted:     var(--theme-text-muted, #94a3b8);
    --bp-panel-accent:    #38bdf8;
    --bp-panel-pass:      #4ade80;

    --bp-drawer-bg:       var(--theme-bg-surface, #0c1626);
    --bp-drawer-footer:   var(--theme-bg-base, #070d18);
    --bp-drawer-text:     var(--theme-text-primary, #f8fafc);
    --bp-drawer-muted:    var(--theme-text-muted, #94a3b8);
    --bp-drawer-border:   var(--theme-border, rgba(255, 255, 255, 0.12));

    color-scheme: dark;
  }

  /* Preserve bright high-contrast preset accent text in Dark Mood */
  html.dark[data-theme-preset]:not([data-theme-preset="original"]) .bp-site,
  :root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .bp-site,
  html.dark[data-theme-preset]:not([data-theme-preset="original"]) .bp-drawer-menu,
  :root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .bp-drawer-menu {
    --bp-accent-text:   var(--theme-accent-secondary, var(--theme-accent-primary, #38bdf8));
    --bp-panel-accent:  var(--theme-accent-secondary, var(--theme-accent-primary, #38bdf8));
  }

  /* ==========================================================================
     CUSTOM BACKGROUND MODE
     ========================================================================== */
  [data-theme-bg-mode="custom"] .bp-site,
  [data-theme-bg-mode="custom"] .bp-drawer-menu {
    --bp-bg-page:         var(--theme-bg-base);
    --bp-bg-surface:      var(--theme-bg-surface);
    --bp-bg-alt:          var(--theme-bg-card);
    --bp-bg-card:         var(--theme-bg-surface);
    --bp-bg-card-muted:   var(--theme-bg-card);
    --bp-border:          var(--theme-border);
    --bp-border-strong:   var(--theme-border);
    --bp-text-primary:    var(--theme-text-primary);
    --bp-text-secondary:  var(--theme-text-secondary);
    --bp-text-muted:      var(--theme-text-muted);
    --bp-header-bg:       color-mix(in srgb, var(--theme-bg-surface) 92%, transparent);
    --bp-header-border:   var(--theme-border);
    --bp-hero-bg:         linear-gradient(180deg, var(--theme-bg-surface) 0%, var(--theme-bg-base) 100%);
    --bp-panel-bg:        var(--theme-bg-card);
    --bp-panel-card:      var(--theme-bg-surface);
    --bp-panel-input:     var(--theme-bg-surface);
    --bp-panel-border:    var(--theme-border);
    --bp-panel-heading:   var(--theme-text-primary);
    --bp-panel-text:      var(--theme-text-secondary);
    --bp-panel-muted:     var(--theme-text-muted);
    --bp-drawer-bg:       var(--theme-bg-surface);
    --bp-drawer-footer:   var(--theme-bg-card);
    --bp-drawer-text:     var(--theme-text-primary);
    --bp-drawer-muted:    var(--theme-text-muted);
    --bp-drawer-border:   var(--theme-border);
  }

  /* ==========================================================================
     RESPONSIVE BREAKPOINTS
     ========================================================================== */
  @media (max-width: 1200px) {
    .bp-services-grid,
    .bp-zones-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .bp-footer-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 900px) {
    .bp-hero-grid,
    .bp-dispatcher-grid {
      grid-template-columns: 1fr;
    }
    .bp-stats-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .bp-stat-card:nth-child(2n) {
      border-right: none;
    }
  }

  @media (max-width: 640px) {
    .bp-services-grid,
    .bp-zones-grid,
    .bp-stats-grid,
    .bp-footer-grid {
      grid-template-columns: 1fr;
    }
    .bp-stat-card {
      border-right: none;
      border-bottom: 1px solid var(--bp-panel-border);
      padding: 12px 0;
    }
    .bp-stat-card:last-child {
      border-bottom: none;
    }
    .bp-dispatcher-card,
    .bp-estimator-card,
    .bp-telemetry-box {
      padding: 24px;
    }
    .bp-telemetry-eta-box {
      grid-template-columns: 1fr;
    }
  }
`;
