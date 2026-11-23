import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  Eye,
  Filter,
  GraduationCap,
  Hammer,
  HardHat,
  Heart,
  HelpCircle,
  Laptop,
  Layers,
  LayoutGrid,
  List,
  Lightbulb,
  MapPin,
  MoveRight,
  School,
  Search,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useFavorites } from "../../utils/favorites";
import { prefetchRoute } from "../../utils/routePrefetch";
import { cardPreviewUrl } from "../../assets/optimized";

// Education Websites Full Dataset (All 10 Live Platforms)
export interface EducationPlatform {
  id: string;
  title: string;
  badge: string;
  category: "online" | "counseling" | "tutoring" | "career" | "early";
  categoryName: string;
  slug: string;
  image: string;
  description: string;
  audience: string;
  style: string;
  colors: string[];
  tags: string[];
  metrics: string;
  featuredHighlight: string;
  keyFeatures: string[];
}

const educationDirectory: EducationPlatform[] = [
  {
    id: "learnsphere",
    title: "LearnSphere Academy",
    badge: "Online Tech Academy",
    category: "online",
    categoryName: "Online & Hybrid Academies",
    slug: "learnsphere-academy",
    image: cardPreviewUrl("learnsphere-academy"),
    description: "Structured online tech education with live mentor guidance, weekly project labs, interactive student dashboard, and job-ready career cohorts.",
    audience: "Career Switchers & Tech Learners",
    style: "Structured, Modern, Royal Blue & Slate",
    colors: ["#2563eb", "#1d4ed8", "#eff6ff", "#0f172a"],
    tags: ["UI/UX & Frontend", "Live Mentorship", "Student Portal"],
    metrics: "92% Placement Rate • 12,500+ Learners",
    featuredHighlight: "Interactive student dashboard mockup & multi-week milestone tracker",
    keyFeatures: ["UI/UX, Frontend & Data Cohorts", "Weekly 1:1 Mentor Reviews", "Capstone Portfolio Builder"],
  },
  {
    id: "brightbridge",
    title: "BrightBridge Academy",
    badge: "K-12 Hybrid Academy",
    category: "online",
    categoryName: "Online & Hybrid Academies",
    slug: "brightbridge-academy",
    image: cardPreviewUrl("brightbridge-academy"),
    description: "A modern private hybrid school experience built for flexible schedules, STEM excellence, campus life, and university readiness.",
    audience: "K-12 Families & Students",
    style: "Academic, Trustworthy, Modern Navy & Amber",
    colors: ["#1e3a8a", "#f59e0b", "#10b981", "#0f172a"],
    tags: ["Hybrid K-12", "STEM Curriculum", "Campus Tours"],
    metrics: "98% College Acceptance • 12:1 Student Ratio",
    featuredHighlight: "Academic pathways & interactive campus tour scheduler",
    keyFeatures: ["Dual Enrollment AP Courses", "1-on-1 Faculty Advisory", "Competitive Robotics Labs"],
  },
  {
    id: "atlascollege",
    title: "Atlas College Counseling",
    badge: "Admissions Guidance",
    category: "counseling",
    categoryName: "College Counseling & Prep",
    slug: "atlas-college-counseling",
    image: cardPreviewUrl("atlas-college-counseling"),
    description: "Personalized Ivy League and top-tier university admissions counseling, essay workshops, and holistic roadmap planning.",
    audience: "High Schoolers & Parents",
    style: "Prestigious, Refined, Deep Indigo & Gold",
    colors: ["#1e1b4b", "#fbbf24", "#3b82f6", "#090d16"],
    tags: ["Ivy League Strategy", "1:1 Essay Mentorship", "Scholarships"],
    metrics: "94% Top-30 Admission • $4.2M Scholarships",
    featuredHighlight: "Strategic 4-year high school admissions milestones",
    keyFeatures: ["Common App Essay Diagnostics", "Holistic Profile Evaluation", "Need & Merit Aid Guidance"],
  },
  {
    id: "codenest",
    title: "CodeNest Kids",
    badge: "Kids Coding Academy",
    category: "online",
    categoryName: "Online & Hybrid Academies",
    slug: "codenest-kids",
    image: cardPreviewUrl("codenest-kids"),
    description: "Gamified, project-based programming for young creators aged 6-16 with Scratch, Python, Roblox Studio, and web apps.",
    audience: "Ages 6 – 16 & Parents",
    style: "Playful, Energetic, Electric Indigo & Neon Teal",
    colors: ["#6366f1", "#06b6d4", "#ec4899", "#0f172a"],
    tags: ["Roblox & Scratch", "Live Mentors", "Game Projects"],
    metrics: "18,000+ Young Creators • 450+ Games Built",
    featuredHighlight: "Playful interactive coding tracks and level-up badges",
    keyFeatures: ["Scratch & Roblox Studio", "Python Game Development", "Free Trial Booking Flow"],
  },
  {
    id: "examedge",
    title: "ExamEdge Prep",
    badge: "Test Prep & Tutoring",
    category: "counseling",
    categoryName: "College Counseling & Prep",
    slug: "exam-edge-prep",
    image: cardPreviewUrl("exam-edge-prep"),
    description: "Adaptive SAT, ACT & AP test preparation platform with simulated exams, pinpoint weak-spot diagnostics, and score leap guarantees.",
    audience: "Standardized Test Takers",
    style: "High-Performance, Data-Driven, Navy & Cyan",
    colors: ["#0f172a", "#06b6d4", "#3b82f6", "#f59e0b"],
    tags: ["+180 Pt Guarantee", "Full-Length Mocks", "1:1 Coaching"],
    metrics: "+195 Avg SAT Leap • 98% 4+ on APs",
    featuredHighlight: "Real-time score increase simulator & adaptive testing mockups",
    keyFeatures: ["Diagnostic Weakness Mapping", "Official SAT/ACT Question Bank", "Score Jump Guarantee"],
  },
  {
    id: "fluentpath",
    title: "FluentPath Languages",
    badge: "Language Immersion",
    category: "tutoring",
    categoryName: "Tutoring & Marketplaces",
    slug: "fluentpath-languages",
    image: cardPreviewUrl("fluentpath-languages"),
    description: "Live 1-on-1 language immersion with certified native tutors, CEFR milestones, business fluency, and real conversations.",
    audience: "Adult Learners & Professionals",
    style: "Warm, Sophisticated, Crimson, Emerald & Gold",
    colors: ["#e11d48", "#059669", "#d97706", "#0f172a"],
    tags: ["CEFR Alignment", "Native Tutors", "Accent Coaching"],
    metrics: "25+ Languages • 14,000+ Fluent Learners",
    featuredHighlight: "CEFR level benchmarks & interactive native speaker tutor profiles",
    keyFeatures: ["25+ World Languages", "Accent & Business Fluency", "Flexible Scheduling Calendar"],
  },
  {
    id: "tutorloop",
    title: "TutorLoop Marketplace",
    badge: "Tutoring Marketplace",
    category: "tutoring",
    categoryName: "Tutoring & Marketplaces",
    slug: "tutorloop",
    image: cardPreviewUrl("tutorloop"),
    description: "A trusted marketplace to compare vetted subject tutors, book flexible sessions, simulate grade jumps, and track learning goals.",
    audience: "K-12 & College Students",
    style: "High-Trust, Modern, Cyber Indigo & Hyperlime",
    colors: ["#4f46e5", "#84cc16", "#06b6d4", "#030712"],
    tags: ["Smart Matching", "Grade Leap Predictor", "Instant Booking"],
    metrics: "1,200+ Vetted Tutors • 4.9/5 Rating",
    featuredHighlight: "Grade boost predictor calculator & instant tutor matching widget",
    keyFeatures: ["Background-Checked Tutors", "All K-12 & STEM Subjects", "Instant Booking & Messaging"],
  },
  {
    id: "skillforge",
    title: "SkillForge Workshops",
    badge: "Career Workshops",
    category: "career",
    categoryName: "Career Workshops & Trades",
    slug: "skillforge",
    image: cardPreviewUrl("skillforge"),
    description: "Practical, instructor-led career workshops focused on high-demand skills in UX, Data, AI, and Product with live cohort feedback.",
    audience: "Working Professionals & Switchers",
    style: "Industrial Cyber, Midnight Slate & Vivid Orange",
    colors: ["#f97316", "#06b6d4", "#8b5cf6", "#0a0f1d"],
    tags: ["Live Cohorts", "Portfolio Reviews", "Hiring Referrals"],
    metrics: "+41% Salary Growth • 92% Completion",
    featuredHighlight: "Intensive weekend masterclasses with direct corporate portfolio audits",
    keyFeatures: ["Instructor-Led Sprints", "Real-World Project Labs", "Alumni Talent Network"],
  },
  {
    id: "scholarspring",
    title: "ScholarSpring Preschool",
    badge: "Early Learning Preschool",
    category: "early",
    categoryName: "Early Learning & Preschool",
    slug: "scholarspring",
    image: cardPreviewUrl("scholarspring"),
    description: "A warm preschool enrollment experience built around play, safety, daily routine transparency, and joyful childhood discovery.",
    audience: "Toddlers (18m) to Pre-K (5y)",
    style: "Joyful, Pastel, Coral Watermelon & Sage Mint",
    colors: ["#fb7185", "#22c55e", "#f59e0b", "#0f172a"],
    tags: ["1:6 Low Ratio", "Daily Parent App", "Organic Meals"],
    metrics: "96% Kindergarten Ready • 98% Parent Trust",
    featuredHighlight: "Classroom age explorer & interactive tour booking modal",
    keyFeatures: ["Play-Based Reggio & Montessori", "Real-Time Parent Mobile App", "Secure Keycard Entry"],
  },
  {
    id: "protrack",
    title: "ProTrack Trades",
    badge: "Skilled-Trade Training",
    category: "career",
    categoryName: "Career Workshops & Trades",
    slug: "protrack",
    image: cardPreviewUrl("protrack"),
    description: "Direct enrollment experience for technical trades (Electrical, HVAC, Welding, Plumbing, Automation) with hands-on labs and placement.",
    audience: "Career Starters & Apprentices",
    style: "Heavy Industrial, Construction Navy & Amber",
    colors: ["#f59e0b", "#0f172a", "#22c55e", "#080d1a"],
    tags: ["OSHA & NCCER Certs", "Evening Labs", "Apprenticeships"],
    metrics: "92% Job Placement • $18K Wage Growth",
    featuredHighlight: "Interactive Trade Career & Wage Estimator + Hands-on Lab Spaces Explorer",
    keyFeatures: ["6 Certified Trade Tracks", "Day, Evening & Weekend Shifts", "150+ Employer Hiring Network"],
  },
];

// UX Principles
const uxPrinciples = [
  {
    num: "01",
    title: "Make the Path Visible",
    desc: "Show clear programs, transparent tuition, weekly schedules, and the immediate next step without friction.",
    icon: Compass,
    accent: "icon-indigo",
  },
  {
    num: "02",
    title: "Build Trust Early",
    desc: "Lead with verified outcomes, faculty credentials, real learner projects, and transparent guarantees.",
    icon: ShieldCheck,
    accent: "icon-teal",
  },
  {
    num: "03",
    title: "Design for Decisions",
    desc: "Provide interactive filters, self-assessment simulators, and personalized booking flows for every family.",
    icon: Target,
    accent: "icon-amber",
  },
];

export function EducationIndex() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"featured" | "az" | "metrics">("featured");
  const [previewModalSite, setPreviewModalSite] = useState<EducationPlatform | null>(null);
  const { favoriteIds, toggle } = useFavorites();

  const shortlistedCount = educationDirectory.filter((site) => favoriteIds.includes(site.slug)).length;

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: educationDirectory.length,
      online: 0,
      counseling: 0,
      tutoring: 0,
      career: 0,
      early: 0,
    };
    educationDirectory.forEach((site) => {
      if (counts[site.category] !== undefined) {
        counts[site.category]++;
      }
    });
    return counts;
  }, []);

  // Filtered & Sorted List
  const filteredWebsites = useMemo(() => {
    const list = educationDirectory.filter((site) => {
      if (activeCategory === "shortlist") {
        if (!favoriteIds.includes(site.slug)) return false;
      } else {
        const matchesCategory =
          activeCategory === "all" || site.category === activeCategory;
        if (!matchesCategory) return false;
      }

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        site.title.toLowerCase().includes(q) ||
        site.description.toLowerCase().includes(q) ||
        site.tags.some((t) => t.toLowerCase().includes(q)) ||
        site.badge.toLowerCase().includes(q) ||
        site.categoryName.toLowerCase().includes(q);
      return matchesSearch;
    });

    if (sortBy === "az") {
      return list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [activeCategory, searchQuery, sortBy, favoriteIds]);

  return (
    <main className="edu-idx-app" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* 1. Hero Studio Banner */}
      <section className="edu-idx-hero">
        <div className="edu-idx-orb orb-1" />
        <div className="edu-idx-orb orb-2" />
        <div className="edu-idx-grid-overlay" />

        <div className="edu-idx-wrap hero-inner-grid">
          {/* Left Hero Content */}
          <div className="edu-idx-hero-copy">
            <Link to="/" className="edu-idx-back-link">
              ← Back to all 100 website categories
            </Link>

            <div className="edu-idx-live-badge">
              <span className="live-dot" />
              <span>{educationDirectory.length} COMPLETED EDUCATION PLATFORMS</span>
            </div>

            <h1 className="edu-idx-hero-title">
              Education experiences engineered for clarity, trust & enrollment.
            </h1>

            <p className="edu-idx-hero-desc">
              Explore 10 handcrafted, production-ready web architectures across online tech academies, K-12 private schools, college counseling, tutoring marketplaces, preschools, and vocational trade institutes.
            </p>

            <div className="edu-idx-hero-actions">
              <a href="#directory" className="edu-idx-btn-primary">
                <span>Explore All 10 Platforms</span>
                <ArrowRight size={17} />
              </a>
              <a href="#principles" className="edu-idx-btn-secondary">
                <span>Our UX Principles</span>
              </a>
            </div>

            <div className="edu-idx-hero-badges">
              <div className="edu-idx-badge-item">
                <CheckCircle2 size={16} className="text-emerald" />
                <span>100% Fully Responsive</span>
              </div>
              <div className="edu-idx-badge-item">
                <CheckCircle2 size={16} className="text-emerald" />
                <span>Working Modals & Workflows</span>
              </div>
              <div className="edu-idx-badge-item">
                <CheckCircle2 size={16} className="text-emerald" />
                <span>Zero Placeholder Content</span>
              </div>
            </div>
          </div>

          {/* Right Hero Interactive Visual Showcase */}
          <div className="edu-idx-hero-showcase">
            <div className="edu-idx-preview-deck">
              <div className="edu-idx-preview-card card-front">
                <img src={cardPreviewUrl("learnsphere-academy")} alt="LearnSphere Academy Preview" />
                <div className="edu-idx-card-foot">
                  <div>
                    <small>FEATURED COHORT PLATFORM</small>
                    <strong>LearnSphere Academy</strong>
                  </div>
                  <span className="edu-idx-live-tag">LIVE</span>
                </div>
              </div>

              <div className="edu-idx-preview-card card-back">
                <img src={cardPreviewUrl("protrack")} alt="ProTrack Trades Preview" />
                <div className="edu-idx-card-foot">
                  <div>
                    <small>SKILLED TRADES ACADEMY</small>
                    <strong>ProTrack Trades</strong>
                  </div>
                  <span className="edu-idx-live-tag">LIVE</span>
                </div>
              </div>

              <div className="edu-idx-floating-trust-pill">
                <Sparkles size={18} className="text-amber" />
                <div>
                  <strong>Engineered for Momentum</strong>
                  <small>10 Distinct Educational Business Models</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ecosystem Key Metrics Bar */}
      <section className="edu-idx-ecosystem-bar">
        <div className="edu-idx-wrap edu-idx-ecosystem-grid">
          <div className="edu-idx-eco-stat">
            <strong>10</strong>
            <span>Active Web Platforms</span>
          </div>
          <div className="edu-idx-eco-stat">
            <strong>50,000+</strong>
            <span>Learners Impacted</span>
          </div>
          <div className="edu-idx-eco-stat">
            <strong>98%</strong>
            <span>Average Family Trust</span>
          </div>
          <div className="edu-idx-eco-stat">
            <strong>150+</strong>
            <span>Hiring & College Partners</span>
          </div>
          <div className="edu-idx-eco-stat">
            <strong>100%</strong>
            <span>Device Responsive</span>
          </div>
        </div>
      </section>

      {/* 3. Category Navigation Bar & Search Strip */}
      <section className="edu-idx-filter-bar" id="directory">
        <div className="edu-idx-wrap filter-inner-row">
          {/* Category Filter Pills */}
          <div className="edu-idx-category-pills">
            {[
              { id: "all", label: "All Platforms", count: categoryCounts.all },
              { id: "shortlist", label: "Shortlisted", count: shortlistedCount },
              { id: "online", label: "Academies & K-12", count: categoryCounts.online },
              { id: "counseling", label: "Counseling & Test Prep", count: categoryCounts.counseling },
              { id: "tutoring", label: "Tutoring & Languages", count: categoryCounts.tutoring },
              { id: "career", label: "Career & Trades", count: categoryCounts.career },
              { id: "early", label: "Preschool", count: categoryCounts.early },
            ].map((cat) => (
              <button
                key={cat.id}
                className={`edu-idx-cat-pill ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.id === "shortlist" && (
                  <Heart
                    size={13}
                    className={`mr-1 inline-block ${
                      activeCategory === "shortlist" ? "fill-white text-white" : "text-rose-500"
                    }`}
                  />
                )}
                <span>{cat.label}</span>
                <span className="pill-count">{cat.count}</span>
              </button>
            ))}
          </div>

          {/* Search Box & Controls */}
          <div className="edu-idx-controls-group">
            <div className="edu-idx-search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search by title, curriculum, or tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="clear-search"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* View Mode Switcher */}
            <div className="edu-idx-view-toggle">
              <button
                className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
                onClick={() => setViewMode("grid")}
                title="Grid View"
                aria-label="Grid View"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                className={`view-toggle-btn ${viewMode === "list" ? "active" : ""}`}
                onClick={() => setViewMode("list")}
                title="List View"
                aria-label="List View"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Directory Section of Live Education Websites */}
      <section className="edu-idx-grid-section">
        <div className="edu-idx-wrap">
          <div className="edu-idx-section-head">
            <div>
              <span className="edu-idx-eyebrow">LIVE DIRECTORY</span>
              <h2 className="edu-idx-heading">Explore Live Education Experiences</h2>
            </div>
            <p className="edu-idx-sub">
              Showing <strong>{filteredWebsites.length}</strong> crafted web platforms with tailored design systems, schedules, and conversion journeys.
            </p>
          </div>

          {filteredWebsites.length > 0 ? (
            viewMode === "grid" ? (
              /* GRID CARDS VIEW */
              <div className="edu-idx-cards-grid">
                {filteredWebsites.map((site, index) => (
                  <article key={site.id} className="edu-idx-site-card">
                    {/* Browser Mockup Header */}
                    <div className="edu-idx-browser-bar">
                      <div className="edu-idx-browser-dots">
                        <span className="dot dot-red" />
                        <span className="dot dot-yellow" />
                        <span className="dot dot-green" />
                      </div>
                      <span className="edu-idx-browser-url">https://{site.slug}.edu</span>
                      <span className="edu-idx-card-status">LIVE & INTERACTIVE</span>
                    </div>

                    {/* Thumbnail Window with Hover Zoom */}
                    <div className="relative">
                      <Link
                        to={`/education/${site.slug}`}
                        onMouseEnter={() => prefetchRoute(`/education/${site.slug}`)}
                        onTouchStart={() => prefetchRoute(`/education/${site.slug}`)}
                        className="edu-idx-thumb-link"
                      >
                        <div className="edu-idx-thumb-wrap">
                          <img src={site.image} alt={`${site.title} preview`} loading="lazy" decoding="async" />
                          <div className="edu-idx-thumb-overlay">
                            <span className="edu-idx-btn-hover-open">
                              <span>Launch Live Website</span>
                              <ArrowUpRight size={16} />
                            </span>
                          </div>
                        </div>
                      </Link>

                      {/* Shortlist Heart Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggle(site.slug);
                        }}
                        title={favoriteIds.includes(site.slug) ? "Remove from shortlist" : "Save to shortlist"}
                        className={`absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md shadow-md transition hover:scale-110 active:scale-95 ${
                          favoriteIds.includes(site.slug)
                            ? "bg-rose-500 text-white shadow-rose-500/30"
                            : "bg-black/50 text-white/80 hover:bg-black/70 hover:text-rose-400 border border-white/20"
                        }`}
                      >
                        <Heart size={14} className={favoriteIds.includes(site.slug) ? "fill-white" : ""} />
                      </button>
                    </div>

                    {/* Card Content Body */}
                    <div className="edu-idx-card-body">
                      <div className="edu-idx-card-top-meta">
                        <span className="edu-idx-cat-tag">{site.badge}</span>
                        <span className="edu-idx-num-tag">{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                      </div>

                      <h3 className="edu-idx-card-title">
                        <Link
                          to={`/education/${site.slug}`}
                          onMouseEnter={() => prefetchRoute(`/education/${site.slug}`)}
                          onTouchStart={() => prefetchRoute(`/education/${site.slug}`)}
                        >
                          {site.title}
                        </Link>
                      </h3>

                      <p className="edu-idx-card-desc">{site.description}</p>

                      <div className="edu-idx-card-metric-strip">
                        <Award size={14} className="text-indigo" />
                        <span>{site.metrics}</span>
                      </div>

                      {/* Tag Pills */}
                      <div className="edu-idx-tags-row">
                        {site.tags.map((tag) => (
                          <span key={tag} className="edu-idx-tag-chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Footer Row with Palette Swatches and Direct Link */}
                      <div className="edu-idx-card-footer">
                        <div className="edu-idx-swatches">
                          {site.colors.map((c) => (
                            <span
                              key={c}
                              className="swatch-dot"
                              style={{ backgroundColor: c }}
                              title={`Theme color ${c}`}
                            />
                          ))}
                        </div>

                        <div className="edu-idx-card-actions">
                          <button
                            onClick={() => setPreviewModalSite(site)}
                            className="edu-idx-quick-btn"
                            title="Quick Overview"
                          >
                            <Eye size={14} />
                            <span>Quick Info</span>
                          </button>
                          <Link
                            to={`/education/${site.slug}`}
                            onMouseEnter={() => prefetchRoute(`/education/${site.slug}`)}
                            onTouchStart={() => prefetchRoute(`/education/${site.slug}`)}
                            className="edu-idx-open-link"
                          >
                            <span>Launch</span>
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* LIST / MATRIX VIEW */
              <div className="edu-idx-list-container">
                <div className="edu-idx-list-header">
                  <span>PLATFORM</span>
                  <span>CATEGORY & AUDIENCE</span>
                  <span>KEY METRICS</span>
                  <span>THEME</span>
                  <span>ACTIONS</span>
                </div>
                <div className="edu-idx-list-rows">
                  {filteredWebsites.map((site) => (
                    <div key={site.id} className="edu-idx-list-row">
                      <div className="edu-list-col-main">
                        <img src={site.image} alt={site.title} className="edu-list-thumb" />
                        <div>
                          <Link
                            to={`/education/${site.slug}`}
                            onMouseEnter={() => prefetchRoute(`/education/${site.slug}`)}
                            onTouchStart={() => prefetchRoute(`/education/${site.slug}`)}
                            className="edu-list-title"
                          >
                            {site.title}
                          </Link>
                          <small className="edu-list-slug">/education/{site.slug}</small>
                        </div>
                      </div>

                      <div className="edu-list-col-cat">
                        <span className="edu-idx-cat-tag">{site.badge}</span>
                        <small className="edu-list-audience">{site.audience}</small>
                      </div>

                      <div className="edu-list-col-metrics">
                        <span className="edu-list-metrics-badge">{site.metrics}</span>
                      </div>

                      <div className="edu-list-col-colors">
                        <div className="edu-idx-swatches">
                          {site.colors.map((c) => (
                            <span
                              key={c}
                              className="swatch-dot"
                              style={{ backgroundColor: c }}
                              title={c}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="edu-list-col-actions">
                        <button
                          type="button"
                          onClick={() => toggle(site.slug)}
                          title={favoriteIds.includes(site.slug) ? "Remove from shortlist" : "Save to shortlist"}
                          className={`edu-idx-quick-btn ${favoriteIds.includes(site.slug) ? "text-rose-500" : ""}`}
                        >
                          <Heart size={14} className={favoriteIds.includes(site.slug) ? "fill-rose-500 text-rose-500" : ""} />
                        </button>
                        <button
                          onClick={() => setPreviewModalSite(site)}
                          className="edu-idx-quick-btn"
                        >
                          <Eye size={14} />
                        </button>
                        <Link
                          to={`/education/${site.slug}`}
                          onMouseEnter={() => prefetchRoute(`/education/${site.slug}`)}
                          onTouchStart={() => prefetchRoute(`/education/${site.slug}`)}
                          className="edu-idx-btn-primary mini"
                        >
                          <span>Launch</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ) : (
            <div className="edu-idx-no-results">
              <BookOpen size={48} className="text-muted" />
              <h3>No education platforms found</h3>
              <p>Try searching for a different term or resetting the category filter.</p>
              <button
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="edu-idx-btn-primary"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. UX Principles & Design Architecture */}
      <section className="edu-idx-principles-section" id="principles">
        <div className="edu-idx-wrap">
          <div className="edu-idx-section-head light text-center">
            <span className="edu-idx-eyebrow text-emerald">DESIGN PHILOSOPHY</span>
            <h2 className="edu-idx-heading text-white">How Good UX Reduces Enrollment Anxiety</h2>
            <p className="edu-idx-sub text-muted">
              Education decisions carry significant personal, financial, and emotional weight. Our interface design answers practical questions immediately while building lasting family trust.
            </p>
          </div>

          <div className="edu-idx-principles-grid">
            {uxPrinciples.map((p) => {
              const IconComp = p.icon;
              return (
                <div key={p.num} className="edu-idx-principle-card">
                  <div className="principle-card-head">
                    <span className="principle-num">{p.num}</span>
                    <div className={`principle-icon-box ${p.accent}`}>
                      <IconComp size={22} />
                    </div>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Strip */}
      <section className="edu-idx-cta-section">
        <div className="edu-idx-wrap edu-idx-cta-box">
          <div className="edu-idx-cta-copy">
            <span className="edu-idx-eyebrow text-indigo">EXPLORE THE COMPLETE SUITE</span>
            <h2>Ready to explore tailored learning platforms?</h2>
            <p>From private academies to vocational trade institutes, discover all 10 live education web concepts.</p>
          </div>
          <div className="edu-idx-cta-buttons">
            <a href="#directory" className="edu-idx-btn-primary">
              <span>Back to Directory</span>
              <ArrowUpRight size={17} />
            </a>
            <Link to="/" className="edu-idx-btn-secondary">
              <span>All Categories</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info Modal */}
      {previewModalSite && (
        <div
          className="edu-modal-backdrop"
          onClick={() => setPreviewModalSite(null)}
        >
          <div
            className="edu-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="edu-modal-close"
              onClick={() => setPreviewModalSite(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="edu-modal-top">
              <span className="edu-idx-cat-tag">{previewModalSite.badge}</span>
              <h2>{previewModalSite.title}</h2>
              <p>{previewModalSite.description}</p>
            </div>

            <div className="edu-modal-img-frame">
              <img src={previewModalSite.image} alt={previewModalSite.title} />
            </div>

            <div className="edu-modal-body">
              <div className="edu-modal-details-grid">
                <div>
                  <small>TARGET AUDIENCE</small>
                  <strong>{previewModalSite.audience}</strong>
                </div>
                <div>
                  <small>VERIFIED METRICS</small>
                  <strong>{previewModalSite.metrics}</strong>
                </div>
              </div>

              <div className="edu-modal-features">
                <small>HIGHLIGHTED ARCHITECTURE:</small>
                <p className="edu-modal-feature-note">{previewModalSite.featuredHighlight}</p>
                <ul>
                  {previewModalSite.keyFeatures.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={15} className="text-emerald" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="edu-modal-action-row">
                <Link
                  to={`/education/${previewModalSite.slug}`}
                  className="edu-idx-btn-primary full-w"
                >
                  <span>Launch {previewModalSite.title}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default EducationIndex;

const pageStyles = `
/* ==========================================================================
   EDUCATION CATEGORY INDEX - PREMIUM UI/UX DESIGN SYSTEM
   Clean, modern, responsive showcase for all 10 live education web platforms
   ========================================================================== */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

:root {
  --edu-indigo: #4338ca;
  --edu-indigo-dark: #312e81;
  --edu-indigo-light: #eef2ff;
  --edu-blue: #2563eb;
  --edu-emerald: #10b981;
  --edu-amber: #f59e0b;
  --edu-slate-900: #0f172a;
  --edu-slate-800: #1e293b;
  --edu-slate-700: #334155;
  --edu-slate-100: #f1f5f9;
  --edu-slate-50: #f8fafc;
  --edu-text-main: #0f172a;
  --edu-text-muted: #64748b;
  --edu-text-light: #94a3b8;
  --edu-border: #e2e8f0;
  --edu-radius-pill: 9999px;
  --edu-radius-lg: 20px;
  --edu-radius-md: 14px;
  --edu-radius-sm: 8px;
  --edu-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.edu-idx-app {
  background-color: var(--edu-slate-50);
  color: var(--edu-text-main);
  font-family: var(--edu-font);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
}

.edu-idx-wrap {
  width: min(1240px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.text-emerald { color: var(--edu-emerald) !important; }
.text-amber { color: var(--edu-amber) !important; }
.text-indigo { color: var(--edu-indigo) !important; }
.text-white { color: #ffffff !important; }
.text-muted { color: #94a3b8 !important; }

/* ==========================================================================
   1. HERO STUDIO BANNER
   ========================================================================== */
.edu-idx-hero {
  position: relative;
  background: linear-gradient(135deg, #090d1a 0%, #171d38 50%, #2e266d 100%);
  color: #ffffff;
  padding: 84px 0 92px;
  overflow: hidden;
}

.edu-idx-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.orb-1 {
  width: 450px;
  height: 450px;
  background: rgba(99, 102, 241, 0.22);
  top: -120px;
  left: -80px;
}

.orb-2 {
  width: 380px;
  height: 380px;
  background: rgba(16, 185, 129, 0.18);
  bottom: -100px;
  right: -60px;
}

.edu-idx-grid-overlay {
  position: absolute;
  inset: 0;
  background-size: 44px 44px;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
  pointer-events: none;
}

.hero-inner-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 60px;
  align-items: center;
}

.edu-idx-back-link {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  transition: color 0.2s ease;
}

.edu-idx-back-link:hover {
  color: #ffffff;
}

.edu-idx-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 6px 14px;
  border-radius: var(--edu-radius-pill);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #e2e8f0;
  margin-bottom: 20px;
}

.live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--edu-emerald);
  box-shadow: 0 0 8px var(--edu-emerald);
  animation: pulseDot 2s infinite;
}

@keyframes pulseDot {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

.edu-idx-hero-title {
  font-size: clamp(34px, 4.4vw, 54px);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 20px;
}

.edu-idx-hero-desc {
  font-size: 17px;
  color: #cbd5e1;
  line-height: 1.65;
  margin: 0 0 32px;
  max-width: 580px;
}

.edu-idx-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 36px;
}

.edu-idx-btn-primary {
  background: var(--edu-indigo);
  color: #ffffff;
  font-size: 15px;
  font-weight: 800;
  padding: 13px 26px;
  border-radius: var(--edu-radius-pill);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s ease;
  box-shadow: 0 6px 20px rgba(67, 56, 202, 0.35);
  border: none;
  cursor: pointer;
  white-space: nowrap;
}

.edu-idx-btn-primary:hover {
  background: #4f46e5;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(67, 56, 202, 0.45);
}

.edu-idx-btn-primary.mini {
  padding: 8px 16px;
  font-size: 13px;
  box-shadow: none;
}

.edu-idx-btn-primary.full-w {
  width: 100%;
  padding: 14px;
}

.edu-idx-btn-secondary {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 15px;
  font-weight: 700;
  padding: 13px 26px;
  border-radius: var(--edu-radius-pill);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.edu-idx-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.4);
  transform: translateY(-2px);
}

.edu-idx-hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}

.edu-idx-badge-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #e2e8f0;
  font-weight: 600;
}

/* Hero Right Deck Visual */
.edu-idx-hero-showcase {
  position: relative;
  height: 380px;
}

.edu-idx-preview-deck {
  position: relative;
  width: 100%;
  height: 100%;
}

.edu-idx-preview-card {
  position: absolute;
  width: 320px;
  border-radius: var(--edu-radius-md);
  overflow: hidden;
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
  transition: transform 0.4s ease;
}

.edu-idx-preview-card img {
  width: 100%;
  height: 190px;
  object-fit: cover;
  display: block;
}

.edu-idx-card-foot {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(15, 23, 42, 0.95);
}

.edu-idx-card-foot small {
  display: block;
  font-size: 10.5px;
  color: #94a3b8;
  font-weight: 700;
}

.edu-idx-card-foot strong {
  display: block;
  font-size: 13.5px;
  color: #ffffff;
}

.edu-idx-live-tag {
  background: #dcfce7;
  color: #166534;
  font-size: 11px;
  font-weight: 900;
  padding: 3px 8px;
  border-radius: var(--edu-radius-pill);
}

.card-front {
  left: 0;
  top: 10px;
  z-index: 2;
  transform: rotate(-3deg);
}

.card-back {
  right: 0;
  bottom: 10px;
  z-index: 1;
  transform: rotate(4deg);
}

.edu-idx-floating-trust-pill {
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  background: #0f172a;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--edu-radius-pill);
  padding: 10px 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
  z-index: 3;
  white-space: nowrap;
}

.edu-idx-floating-trust-pill strong {
  display: block;
  font-size: 13.5px;
}

.edu-idx-floating-trust-pill small {
  display: block;
  font-size: 11px;
  color: #94a3b8;
}

/* ==========================================================================
   2. ECOSYSTEM KEY METRICS BAR
   ========================================================================== */
.edu-idx-ecosystem-bar {
  background: #0f172a;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 22px 0;
  color: #ffffff;
}

.edu-idx-ecosystem-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  text-align: center;
}

.edu-idx-eco-stat strong {
  display: block;
  font-size: 24px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.1;
}

.edu-idx-eco-stat span {
  display: block;
  font-size: 12px;
  color: #94a3b8;
  font-weight: 600;
  margin-top: 4px;
}

/* ==========================================================================
   3. CATEGORY FILTER BAR & SEARCH STRIP
   ========================================================================== */
.edu-idx-filter-bar {
  background: #ffffff;
  border-bottom: 1px solid var(--edu-border);
  position: sticky;
  top: 0;
  z-index: 900;
  padding: 16px 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.filter-inner-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.edu-idx-category-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: none;
}

.edu-idx-category-pills::-webkit-scrollbar {
  display: none;
}

.edu-idx-cat-pill {
  background: var(--edu-slate-100);
  border: 1px solid transparent;
  color: var(--edu-slate-700);
  padding: 8px 16px;
  border-radius: var(--edu-radius-pill);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.edu-idx-cat-pill:hover {
  background: #e2e8f0;
  color: var(--edu-slate-900);
}

.edu-idx-cat-pill.active {
  background: var(--edu-indigo);
  color: #ffffff;
}

.pill-count {
  background: rgba(0, 0, 0, 0.1);
  padding: 1px 6px;
  border-radius: var(--edu-radius-pill);
  font-size: 11px;
  font-weight: 800;
}

.edu-idx-cat-pill.active .pill-count {
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

.edu-idx-controls-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.edu-idx-search-box {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 280px;
}

.search-icon {
  position: absolute;
  left: 14px;
  color: var(--edu-text-light);
  pointer-events: none;
}

.edu-idx-search-box input {
  width: 100%;
  background: var(--edu-slate-100);
  border: 1px solid var(--edu-border);
  padding: 9px 36px 9px 38px;
  border-radius: var(--edu-radius-pill);
  font-size: 14px;
  color: var(--edu-text-main);
  outline: none;
  transition: all 0.2s ease;
}

.edu-idx-search-box input:focus {
  background: #ffffff;
  border-color: var(--edu-indigo);
  box-shadow: 0 0 0 3px rgba(67, 56, 202, 0.15);
}

.clear-search {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  font-size: 18px;
  color: var(--edu-text-muted);
  cursor: pointer;
  display: grid;
  place-items: center;
}

/* View Mode Switcher */
.edu-idx-view-toggle {
  display: flex;
  background: var(--edu-slate-100);
  padding: 3px;
  border-radius: var(--edu-radius-pill);
  border: 1px solid var(--edu-border);
}

.view-toggle-btn {
  background: transparent;
  border: none;
  padding: 6px 10px;
  border-radius: var(--edu-radius-pill);
  color: var(--edu-slate-500);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all 0.2s ease;
}

.view-toggle-btn:hover {
  color: var(--edu-slate-900);
}

.view-toggle-btn.active {
  background: #ffffff;
  color: var(--edu-indigo);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

/* ==========================================================================
   4. DIRECTORY GRID & LIST VIEWS
   ========================================================================== */
.edu-idx-grid-section {
  padding: 64px 0 84px;
}

.edu-idx-section-head {
  margin-bottom: 40px;
}

.edu-idx-eyebrow {
  display: block;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--edu-indigo);
  margin-bottom: 6px;
  text-transform: uppercase;
}

.edu-idx-heading {
  font-size: clamp(28px, 3.6vw, 38px);
  font-weight: 900;
  color: var(--edu-slate-900);
  margin: 0 0 8px;
  letter-spacing: -0.02em;
}

.edu-idx-sub {
  font-size: 16px;
  color: var(--edu-text-muted);
  max-width: 680px;
  margin: 0;
}

/* Cards Grid (3 Columns) */
.edu-idx-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.edu-idx-site-card {
  background: #ffffff;
  border: 1px solid var(--edu-border);
  border-radius: var(--edu-radius-lg);
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.edu-idx-site-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.1);
  border-color: #cbd5e1;
}

/* Browser Mockup Bar */
.edu-idx-browser-bar {
  background: #f1f5f9;
  border-bottom: 1px solid var(--edu-border);
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.edu-idx-browser-dots {
  display: flex;
  gap: 5px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot-red { background: #f87171; }
.dot-yellow { background: #fbbf24; }
.dot-green { background: #34d399; }

.edu-idx-browser-url {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--edu-text-muted);
}

.edu-idx-card-status {
  background: #dcfce7;
  color: #166534;
  font-size: 10px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: var(--edu-radius-pill);
}

/* Thumbnail Window */
.edu-idx-thumb-link {
  display: block;
  text-decoration: none;
}

.edu-idx-thumb-wrap {
  position: relative;
  height: 220px;
  overflow: hidden;
  background: #e2e8f0;
}

.edu-idx-thumb-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.5s ease;
}

.edu-idx-site-card:hover .edu-idx-thumb-wrap img {
  transform: scale(1.04);
}

.edu-idx-thumb-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: grid;
  place-items: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.edu-idx-site-card:hover .edu-idx-thumb-overlay {
  opacity: 1;
}

.edu-idx-btn-hover-open {
  background: #ffffff;
  color: var(--edu-slate-900);
  font-size: 13px;
  font-weight: 800;
  padding: 9px 18px;
  border-radius: var(--edu-radius-pill);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

/* Card Body */
.edu-idx-card-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.edu-idx-card-top-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.edu-idx-cat-tag {
  font-size: 12px;
  font-weight: 800;
  color: var(--edu-indigo);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.edu-idx-num-tag {
  font-size: 12px;
  font-weight: 900;
  color: var(--edu-text-light);
}

.edu-idx-card-title {
  font-size: 21px;
  font-weight: 800;
  margin: 0 0 10px;
  line-height: 1.25;
}

.edu-idx-card-title a {
  color: var(--edu-slate-900);
  text-decoration: none;
  transition: color 0.2s ease;
}

.edu-idx-card-title a:hover {
  color: var(--edu-indigo);
}

.edu-idx-card-desc {
  font-size: 14px;
  color: var(--edu-text-muted);
  line-height: 1.55;
  margin: 0 0 16px;
  flex: 1;
}

.edu-idx-card-metric-strip {
  background: #f8fafc;
  border: 1px solid var(--edu-border);
  padding: 8px 12px;
  border-radius: var(--edu-radius-sm);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--edu-slate-800);
  margin-bottom: 14px;
}

.edu-idx-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 20px;
}

.edu-idx-tag-chip {
  background: #f1f5f9;
  color: var(--edu-slate-700);
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: var(--edu-radius-pill);
}

.edu-idx-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--edu-border);
  padding-top: 16px;
  margin-top: auto;
}

.edu-idx-swatches {
  display: flex;
  gap: 5px;
}

.swatch-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.1);
  display: inline-block;
}

.edu-idx-card-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.edu-idx-quick-btn {
  background: transparent;
  border: 1px solid var(--edu-border);
  color: var(--edu-slate-700);
  padding: 6px 10px;
  border-radius: var(--edu-radius-pill);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s ease;
}

.edu-idx-quick-btn:hover {
  background: var(--edu-slate-100);
  border-color: var(--edu-slate-400);
}

.edu-idx-open-link {
  color: var(--edu-indigo);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap 0.2s ease;
}

.edu-idx-open-link:hover {
  gap: 7px;
  color: #4f46e5;
}

/* ==========================================================================
   LIST / MATRIX VIEW STYLES
   ========================================================================== */
.edu-idx-list-container {
  background: #ffffff;
  border: 1px solid var(--edu-border);
  border-radius: var(--edu-radius-lg);
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
}

.edu-idx-list-header {
  display: grid;
  grid-template-columns: 2.2fr 1.6fr 1.8fr 1fr 1.2fr;
  padding: 16px 24px;
  background: #f8fafc;
  border-bottom: 1px solid var(--edu-border);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: var(--edu-text-muted);
}

.edu-idx-list-rows {
  display: flex;
  flex-direction: column;
}

.edu-idx-list-row {
  display: grid;
  grid-template-columns: 2.2fr 1.6fr 1.8fr 1fr 1.2fr;
  padding: 18px 24px;
  border-bottom: 1px solid var(--edu-border);
  align-items: center;
  gap: 16px;
  transition: background 0.15s ease;
}

.edu-idx-list-row:last-child {
  border-bottom: none;
}

.edu-idx-list-row:hover {
  background: #f8fafc;
}

.edu-list-col-main {
  display: flex;
  align-items: center;
  gap: 14px;
}

.edu-list-thumb {
  width: 54px;
  height: 42px;
  border-radius: var(--edu-radius-sm);
  object-fit: cover;
  border: 1px solid var(--edu-border);
}

.edu-list-title {
  display: block;
  font-size: 15px;
  font-weight: 800;
  color: var(--edu-slate-900);
  text-decoration: none;
}

.edu-list-title:hover {
  color: var(--edu-indigo);
}

.edu-list-slug {
  display: block;
  font-size: 11px;
  color: var(--edu-text-muted);
}

.edu-list-col-cat .edu-idx-cat-tag {
  display: block;
  margin-bottom: 2px;
}

.edu-list-audience {
  font-size: 11.5px;
  color: var(--edu-text-muted);
  display: block;
}

.edu-list-metrics-badge {
  background: #f1f5f9;
  border: 1px solid var(--edu-border);
  padding: 4px 10px;
  border-radius: var(--edu-radius-pill);
  font-size: 12px;
  font-weight: 700;
  color: var(--edu-slate-800);
}

.edu-list-col-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: flex-end;
}

/* ==========================================================================
   NO RESULTS STATE
   ========================================================================== */
.edu-idx-no-results {
  text-align: center;
  padding: 60px 20px;
  background: #ffffff;
  border: 1px solid var(--edu-border);
  border-radius: var(--edu-radius-lg);
}

.edu-idx-no-results h3 {
  font-size: 20px;
  color: var(--edu-slate-900);
  margin: 16px 0 8px;
}

.edu-idx-no-results p {
  font-size: 14.5px;
  color: var(--edu-text-muted);
  margin-bottom: 20px;
}

/* ==========================================================================
   5. DESIGN PHILOSOPHY / PRINCIPLES
   ========================================================================== */
.edu-idx-principles-section {
  background: #090d1a;
  padding: 88px 0;
  color: #ffffff;
}

.edu-idx-principles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.edu-idx-principle-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--edu-radius-lg);
  padding: 34px 28px;
  display: flex;
  flex-direction: column;
}

.principle-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.principle-num {
  font-size: 24px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.3);
}

.principle-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: grid;
  place-items: center;
}

.icon-indigo { background: rgba(99, 102, 241, 0.2); color: #818cf8; }
.icon-teal { background: rgba(20, 184, 166, 0.2); color: #2dd4bf; }
.icon-amber { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }

.edu-idx-principle-card h3 {
  font-size: 20px;
  font-weight: 800;
  margin: 0 0 10px;
}

.edu-idx-principle-card p {
  font-size: 14.5px;
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   6. BOTTOM CTA BOX
   ========================================================================== */
.edu-idx-cta-section {
  padding: 60px 0 80px;
}

.edu-idx-cta-box {
  background: #ffffff;
  border: 1px solid var(--edu-border);
  border-radius: var(--edu-radius-lg);
  padding: 44px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 36px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.05);
}

.edu-idx-cta-copy h2 {
  font-size: 28px;
  font-weight: 900;
  color: var(--edu-slate-900);
  margin: 6px 0 6px;
}

.edu-idx-cta-copy p {
  font-size: 16px;
  color: var(--edu-text-muted);
  margin: 0;
}

.edu-idx-cta-buttons {
  display: flex;
  gap: 14px;
  flex-shrink: 0;
}

/* ==========================================================================
   7. QUICK INFO MODAL
   ========================================================================== */
.edu-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(6px);
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.edu-modal-card {
  background: #ffffff;
  border-radius: var(--edu-radius-lg);
  max-width: 520px;
  width: 100%;
  padding: 30px;
  position: relative;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
  animation: eduModalIn 0.25s ease-out;
}

@keyframes eduModalIn {
  from { opacity: 0; transform: scale(0.96) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.edu-modal-close {
  position: absolute;
  top: 18px;
  right: 18px;
  background: var(--edu-slate-100);
  border: none;
  color: var(--edu-slate-700);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.edu-modal-top h2 {
  font-size: 22px;
  font-weight: 900;
  color: var(--edu-slate-900);
  margin: 6px 0 6px;
}

.edu-modal-top p {
  font-size: 13.5px;
  color: var(--edu-text-muted);
  margin: 0 0 16px;
  line-height: 1.5;
}

.edu-modal-img-frame {
  aspect-ratio: 16 / 9;
  border-radius: var(--edu-radius-sm);
  overflow: hidden;
  margin-bottom: 18px;
  border: 1px solid var(--edu-border);
}

.edu-modal-img-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.edu-modal-details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  background: var(--edu-slate-50);
  padding: 12px;
  border-radius: var(--edu-radius-sm);
  border: 1px solid var(--edu-border);
  margin-bottom: 16px;
}

.edu-modal-details-grid small {
  display: block;
  font-size: 10.5px;
  font-weight: 800;
  color: var(--edu-text-light);
}

.edu-modal-details-grid strong {
  display: block;
  font-size: 12.5px;
  color: var(--edu-slate-900);
  margin-top: 2px;
}

.edu-modal-features small {
  display: block;
  font-size: 11px;
  font-weight: 800;
  color: var(--edu-indigo);
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.edu-modal-feature-note {
  font-size: 13px;
  color: var(--edu-slate-800);
  margin: 0 0 10px;
  font-weight: 600;
}

.edu-modal-features ul {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.edu-modal-features li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--edu-slate-700);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1180px) {
  .edu-idx-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero-inner-grid {
    grid-template-columns: 1fr;
  }

  .edu-idx-hero-showcase {
    display: none;
  }

  .edu-idx-ecosystem-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .edu-idx-list-header,
  .edu-idx-list-row {
    grid-template-columns: 2fr 1.5fr 1fr 1.2fr;
  }

  .edu-list-col-colors {
    display: none;
  }
}

@media (max-width: 900px) {
  .edu-idx-principles-grid {
    grid-template-columns: 1fr;
  }

  .edu-idx-cta-box {
    flex-direction: column;
    text-align: center;
  }

  .edu-idx-cta-buttons {
    justify-content: center;
  }

  .filter-inner-row {
    flex-direction: column;
    align-items: stretch;
  }

  .edu-idx-controls-group {
    width: 100%;
    justify-content: space-between;
  }

  .edu-idx-search-box {
    flex: 1;
    min-width: 200px;
  }

  .edu-idx-list-header {
    display: none;
  }

  .edu-idx-list-row {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 16px;
  }

  .edu-list-col-actions {
    justify-content: flex-start;
  }
}

@media (max-width: 680px) {
  .edu-idx-cards-grid {
    grid-template-columns: 1fr;
  }

  .edu-idx-ecosystem-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .edu-idx-hero {
    padding: 56px 0 64px;
  }

  .edu-idx-hero-title {
    font-size: 32px;
  }

  .edu-idx-hero-desc {
    font-size: 15px;
  }

  .edu-idx-hero-actions {
    flex-direction: column;
  }

  .edu-idx-btn-primary,
  .edu-idx-btn-secondary {
    width: 100%;
  }

  .edu-idx-cta-box {
    padding: 30px 22px;
  }

  .edu-idx-cta-buttons {
    flex-direction: column;
    width: 100%;
  }

  .edu-idx-cta-buttons a {
    width: 100%;
  }
}
`;
