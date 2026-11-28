import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Clock3,
  Compass,
  FileCheck2,
  FileText,
  Filter,
  Flame,
  Globe,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  Laptop,
  Layers,
  LineChart,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Moon,
  Percent,
  Phone,
  Play,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Sun,
  Target,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Video,
  Volume2,
  X,
  Zap,
} from "lucide-react";

// Image assets
import heroImgUrl from "../../assets/optimized/education/tutorloop/hero.jpg";
import tutorSarahImg from "../../assets/optimized/education/tutorloop/tutor-sarah.jpg";
import tutorDavidImg from "../../assets/optimized/education/tutorloop/tutor-david.jpg";
import tutorElenaImg from "../../assets/optimized/education/tutorloop/tutor-elena.jpg";
import tutorMarcusImg from "../../assets/optimized/education/tutorloop/tutor-marcus.jpg";
import tutorAmaraImg from "../../assets/optimized/education/tutorloop/tutor-amara.jpg";
import tutorAlexImg from "../../assets/optimized/education/tutorloop/tutor-alex.jpg";

// Tutors database with live match tags
const tutorsList = [
  {
    id: "sarah-j",
    name: "Sarah Jenkins",
    role: "Mathematics & AP Calculus Specialist",
    university: "MIT '21 (B.S. Math & CS)",
    hourlyRate: 65,
    rating: 5.0,
    reviewCount: 148,
    totalHours: "1,200+ hrs",
    category: "Math & STEM",
    subjects: ["AP Calculus AB/BC", "Algebra II", "Geometry", "SAT Math"],
    grades: "Grades 8–12 & College",
    img: tutorSarahImg,
    badgeText: "MIT Math Fellow",
    badgeType: "purple",
    nextSlot: "Today • 4:00 PM",
    bio: "Demystifying complex mathematical proofs and equations with intuitive visual mental models. 94% of my students score a 5 on AP Calculus.",
    statHighlight: "+1.8 Letter Grade Boost in 8 Weeks",
    accentColor: "#6366f1",
  },
  {
    id: "david-r",
    name: "David Rossi",
    role: "AP Physics, Chem & Engineering",
    university: "Stanford University '19 (M.S. Applied Physics)",
    hourlyRate: 75,
    rating: 4.9,
    reviewCount: 162,
    totalHours: "1,500+ hrs",
    category: "Science & AP",
    subjects: ["AP Physics 1/2/C", "General Chemistry", "AP Chem", "Linear Algebra"],
    grades: "Grades 9–12 & Undergrad",
    img: tutorDavidImg,
    badgeText: "Stanford STEM Lead",
    badgeType: "emerald",
    nextSlot: "Tomorrow • 5:30 PM",
    bio: "Helping students build deep scientific intuition and exam-day speed. Former university teaching assistant with over 6 years of proven STEM mentorship.",
    statHighlight: "96% Pass Rate with Scores 4 or 5",
    accentColor: "#10b981",
  },
  {
    id: "elena-r",
    name: "Elena Rostova",
    role: "Literature, College Essays & Rhetoric",
    university: "Oxford University '20 (M.A. English Lit)",
    hourlyRate: 60,
    rating: 5.0,
    reviewCount: 124,
    totalHours: "950+ hrs",
    category: "Humanities & Writing",
    subjects: ["AP English Lit & Lang", "College Admissions Essays", "Critical Reading"],
    grades: "Grades 6–12 & College",
    img: tutorElenaImg,
    badgeText: "Oxford Essay Master",
    badgeType: "amber",
    nextSlot: "Today • 6:00 PM",
    bio: "Published writer helping students unlock their authentic voice and build compelling, persuasive essays for school and top college applications.",
    statHighlight: "80+ Ivy & Top 20 College Acceptances",
    accentColor: "#f59e0b",
  },
  {
    id: "marcus-v",
    name: "Marcus Vance",
    role: "Biology, Pre-Med & Anatomy",
    university: "Johns Hopkins '19 (B.S. Molecular Bio)",
    hourlyRate: 70,
    rating: 4.9,
    reviewCount: 110,
    totalHours: "880+ hrs",
    category: "Science & AP",
    subjects: ["AP Biology", "Biochemistry", "Anatomy", "MCAT Prep"],
    grades: "Grades 9–12 & Pre-Med",
    img: tutorMarcusImg,
    badgeText: "Johns Hopkins Pre-Med",
    badgeType: "emerald",
    nextSlot: "Wednesday • 4:00 PM",
    bio: "Focused on visual biological diagram deconstruction and clinical problem-solving. Makes tough biological pathways crystal clear.",
    statHighlight: "Average 92% on Finals & AP Exams",
    accentColor: "#10b981",
  },
  {
    id: "amara-k",
    name: "Amara Khan",
    role: "Spanish & French Language Immersion",
    university: "Columbia University '20 (M.A. Linguistics)",
    hourlyRate: 55,
    rating: 5.0,
    reviewCount: 95,
    totalHours: "750+ hrs",
    category: "Languages",
    subjects: ["Spanish (All Levels)", "French (A1–B2)", "AP Spanish Lang", "DELF"],
    grades: "All Grades (K–12 & Adults)",
    img: tutorAmaraImg,
    badgeText: "Columbia Linguist",
    badgeType: "purple",
    nextSlot: "Today • 7:00 PM",
    bio: "Trilingual coach teaching rapid speaking confidence, natural accent modulation, and cultural immersion through spontaneous dialogue.",
    statHighlight: "Conversational Fluency in 12 Weeks",
    accentColor: "#8b5cf6",
  },
  {
    id: "alex-t",
    name: "Alex Turner",
    role: "Computer Science, Python & Algorithms",
    university: "UC Berkeley '21 (B.S. Computer Science)",
    hourlyRate: 70,
    rating: 4.9,
    reviewCount: 138,
    totalHours: "1,100+ hrs",
    category: "Coding & Tech",
    subjects: ["AP Computer Science A", "Python & Data Structures", "Java", "Web Dev"],
    grades: "Grades 7–12 & Beginners",
    img: tutorAlexImg,
    badgeText: "Berkeley CS Engineer",
    badgeType: "cyan",
    nextSlot: "Thursday • 6:00 PM",
    bio: "Software engineer making programming intuitive and exciting through interactive projects, game building, and algorithm breakdowns.",
    statHighlight: "95% Score a 5 on AP CS A Exam",
    accentColor: "#06b6d4",
  },
];

const categoryTabs = [
  "All Subjects",
  "Math & STEM",
  "Science & AP",
  "Humanities & Writing",
  "Languages",
  "Coding & Tech",
];

const quickGoals = [
  { label: "📐 AP Calculus Exam in May", subject: "Math & STEM", desc: "Master integrals, series & mock exams with Sarah" },
  { label: "⚡ Physics Midterm Panic", subject: "Science & AP", desc: "Turn around mechanics & vectors in 3 sessions with David" },
  { label: "✍️ Ivy League Essay Polish", subject: "Humanities & Writing", desc: "Structure & polish common app essays with Elena" },
  { label: "🐍 Learn Python Fast", subject: "Coding & Tech", desc: "Build real projects & ace AP CS with Alex" },
];

export function TutorLoop() {
  // Navigation & Scroll State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#top");

  // Marketplace Filters
  const [activeCategory, setActiveCategory] = useState("All Subjects");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(80);
  const [onlyAvailableToday, setOnlyAvailableToday] = useState(false);

  // Active Goal Simulator Tab
  const [selectedGoal, setSelectedGoal] = useState(0);
  const [simHours, setSimHours] = useState(2);

  // Compare System
  const [compareList, setCompareList] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Profile Modal & Booking Modal
  const [activeTutorModal, setActiveTutorModal] = useState<any | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingData, setBookingData] = useState({
    parentName: "",
    email: "",
    phone: "",
    studentName: "",
    grade: "10th Grade",
    subject: "AP Calculus",
    tutorName: "Sarah Jenkins",
    slot: "Today at 4:00 PM EST",
    notes: "",
  });

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Scrollspy & sticky listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ["top", "marketplace", "loop-framework", "goal-simulator", "how-it-works", "reviews", "pricing", "faq"];
      const scrollPosition = window.scrollY + 120;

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
        if (isBookingModalOpen) setIsBookingModalOpen(false);
        if (activeTutorModal) setActiveTutorModal(null);
        if (isCompareOpen) setIsCompareOpen(false);
      }
    };

    if (mobileMenuOpen || isBookingModalOpen || activeTutorModal || isCompareOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, isBookingModalOpen, activeTutorModal, isCompareOpen]);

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

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter((item) => item !== id));
    } else {
      if (compareList.length >= 3) {
        alert("You can compare up to 3 tutors at once.");
        return;
      }
      setCompareList([...compareList, id]);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setIsBookingModalOpen(false);
    }, 2800);
  };

  // Filtered tutors
  const filteredTutors = tutorsList.filter((tutor) => {
    const matchesCategory =
      activeCategory === "All Subjects" || tutor.category === activeCategory;

    const matchesSearch =
      searchQuery === "" ||
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.subjects.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      tutor.university.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrice = tutor.hourlyRate <= maxPrice;
    const matchesAvailability = !onlyAvailableToday || tutor.nextSlot.includes("Today");

    return matchesCategory && matchesSearch && matchesPrice && matchesAvailability;
  });

  return (
    <main className="tl-app" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Floating Island Sticky Navigation */}
      <header className={`tl-header-island ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="tl-island-inner">
          <a
            href="#top"
            className="tl-brand-pill"
            onClick={(e) => handleNavClick(e, "#top")}
            aria-label="TutorLoop Home"
          >
            <div className="tl-brand-icon">
              <Sparkles size={16} />
            </div>
            <span className="tl-brand-name">
              Tutor<span className="tl-dot">Loop</span>
            </span>
            <span className="tl-live-badge">
              <span className="tl-pulse-dot" />
              18 Online
            </span>
          </a>

          {/* Desktop Nav Pills */}
          <nav className="tl-nav-island-links">
            {[
              { label: "Tutors", href: "#marketplace" },
              { label: "The Loop Method", href: "#loop-framework" },
              { label: "Goal Tracker", href: "#goal-simulator" },
              { label: "Reviews", href: "#reviews" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`tl-nav-island-item ${activeNav === item.href ? "is-active" : ""}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action Island */}
          <div className="tl-island-actions">
            {compareList.length > 0 && (
              <button
                onClick={() => setIsCompareOpen(true)}
                className="tl-compare-btn-pill"
              >
                <Sliders size={13} />
                <span>Compare ({compareList.length})</span>
              </button>
            )}

            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="tl-btn-glow tl-header-btn"
            >
              <span>Book Free Trial</span>
              <ArrowRight size={14} />
            </button>

            <button
              className={`tl-menu-pill-btn ${mobileMenuOpen ? "is-open" : ""}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`tl-mobile-overlay ${mobileMenuOpen ? "is-active" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`tl-mobile-panel ${mobileMenuOpen ? "is-open" : ""}`}>
        <div className="tl-mobile-panel-header">
          <div className="tl-brand-pill">
            <div className="tl-brand-icon">
              <Sparkles size={16} />
            </div>
            <span className="tl-brand-name">TutorLoop</span>
          </div>
          <button
            className="tl-close-drawer-btn"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="tl-mobile-panel-body">
          <div className="tl-mobile-links">
            {[
              { label: "Find Verified Tutors", href: "#marketplace" },
              { label: "The Loop Framework", href: "#loop-framework" },
              { label: "Interactive Goal Tracker", href: "#goal-simulator" },
              { label: "How It Works", href: "#how-it-works" },
              { label: "Parent & Student Reviews", href: "#reviews" },
              { label: "Pricing & Packs", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="tl-mobile-nav-link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span>{item.label}</span>
                <ChevronRight size={16} />
              </a>
            ))}
          </div>

          <div className="tl-mobile-panel-footer">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsBookingModalOpen(true);
              }}
              className="tl-btn-glow full-w"
            >
              <CalendarDays size={16} />
              <span>Book a Risk-Free Trial Session</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Studio Section */}
      <section className="tl-hero-studio">
        <div className="tl-wrap tl-hero-layout">
          {/* Hero Left Content */}
          <div className="tl-hero-main">
            <div className="tl-badge-future">
              <span className="tl-badge-glow-dot" />
              <span>AI-Matched • Top 1% University Tutors • Real-Time Goal Tracking</span>
            </div>

            <h1 className="tl-hero-headline">
              Find the perfect tutor.
              <br />
              <span className="tl-gradient-glow">Track every milestone.</span>
              <br />
              Watch grades transform.
            </h1>

            <p className="tl-hero-subtext">
              TutorLoop is the transparent learning marketplace connecting students with vetted subject specialists from MIT, Stanford, and Oxford. Zero subscription traps. 100% money-back first session guarantee.
            </p>

            {/* Quick Match Goal Buttons */}
            <div className="tl-quick-matches">
              <span className="tl-quick-label">⚡ What do you need help with right now?</span>
              <div className="tl-goal-chips">
                {quickGoals.map((qg, idx) => (
                  <button
                    key={qg.label}
                    className={`tl-goal-chip ${selectedGoal === idx ? "active" : ""}`}
                    onClick={() => {
                      setSelectedGoal(idx);
                      setActiveCategory(qg.subject);
                      const el = document.getElementById("marketplace");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <span>{qg.label}</span>
                    <ArrowRight size={12} />
                  </button>
                ))}
              </div>
            </div>

            <div className="tl-hero-trust-row">
              <div className="tl-trust-badge-item">
                <ShieldCheck size={16} className="text-emerald" />
                <span>100% Background Verified</span>
              </div>
              <div className="tl-trust-badge-item">
                <Star size={16} className="text-amber" />
                <span>4.9/5 Rating (12,000+ Sessions)</span>
              </div>
              <div className="tl-trust-badge-item">
                <Zap size={16} className="text-purple" />
                <span>$0 Platform Fees</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Canvas */}
          <div className="tl-hero-canvas">
            <div className="tl-glass-art-card">
              <img
                src={heroImgUrl}
                alt="TutorLoop 1-on-1 Interactive Tutoring Session"
                className="tl-art-img"
              />
              <div className="tl-art-gradient-overlay" />

              {/* Floating Dynamic Score Leap Widget */}
              <div className="tl-card-float-top">
                <div className="tl-float-avatar-row">
                  <div className="tl-float-icon-wrap">
                    <TrendingUp size={18} />
                  </div>
                  <div>
                    <strong>AP Precalculus & Physics</strong>
                    <small>Ethan T. • Grade 10 Milestone</small>
                  </div>
                </div>

                <div className="tl-float-stats-row">
                  <div className="tl-float-stat">
                    <span>Grade Delta</span>
                    <strong className="text-emerald">C- ➔ A</strong>
                  </div>
                  <div className="tl-float-stat">
                    <span>Milestones</span>
                    <strong>8 of 8 Mastered</strong>
                  </div>
                </div>

                <div className="tl-float-progress-track">
                  <div className="tl-float-progress-fill" style={{ width: "94%" }} />
                </div>
              </div>

              {/* Floating Tutor Callout Widget */}
              <div className="tl-card-float-bottom">
                <div className="tl-tutor-mini-avatar">
                  <img src={tutorSarahImg} alt="Sarah Jenkins MIT" />
                  <span className="tl-status-online" />
                </div>
                <div className="tl-float-tutor-info">
                  <strong>Sarah Jenkins (MIT '21)</strong>
                  <span>Next slot: Today at 4:00 PM EST</span>
                </div>
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="tl-btn-float-book"
                >
                  Book $65/hr
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Stats Marquee Strip */}
      <section className="tl-stats-strip">
        <div className="tl-wrap tl-stats-strip-grid">
          <div className="tl-stat-strip-item">
            <strong>25,000+</strong>
            <span>Verified 1:1 Tutoring Hours</span>
          </div>
          <div className="tl-stat-strip-item">
            <strong className="text-emerald">98.4%</strong>
            <span>Parent Satisfaction Score</span>
          </div>
          <div className="tl-stat-strip-item">
            <strong>Top 1%</strong>
            <span>Ivy & Top 20 University Alumni</span>
          </div>
          <div className="tl-stat-strip-item">
            <strong className="text-amber">+1.8</strong>
            <span>Average Letter Grade Leap in 8 Wks</span>
          </div>
          <div className="tl-stat-strip-item">
            <strong>100%</strong>
            <span>Money-Back First Session Guarantee</span>
          </div>
        </div>
      </section>

      {/* The Loop Framework (Distinctive Visual Concept) */}
      <section className="tl-loop-section" id="loop-framework">
        <div className="tl-wrap">
          <div className="tl-section-header text-center">
            <div className="tl-badge-future">
              <Layers size={13} className="text-emerald" />
              <span>The 4-Step Mastery Cycle</span>
            </div>
            <h2 className="tl-section-title">The TutorLoop Feedback Architecture</h2>
            <p className="tl-section-desc">
              Unlike traditional tutoring agencies that leave parents in the dark, TutorLoop is engineered as a continuous, transparent learning loop.
            </p>
          </div>

          <div className="tl-loop-grid">
            <div className="tl-loop-card">
              <div className="tl-loop-step-badge">Phase 01</div>
              <div className="tl-loop-icon-box bg-purple">
                <Search size={22} />
              </div>
              <h3>Precision Diagnostic Match</h3>
              <p>We analyze your student's learning style, exact pain points, syllabus, and target exam date to match top-tier tutors.</p>
              <span className="tl-loop-meta">✓ Matched in &lt; 2 Minutes</span>
            </div>

            <div className="tl-loop-card">
              <div className="tl-loop-step-badge">Phase 02</div>
              <div className="tl-loop-icon-box bg-emerald">
                <Target size={22} />
              </div>
              <h3>Collaborative Milestone Roadmap</h3>
              <p>Your tutor breaks down your child’s semester syllabus into achievable bite-sized milestones with clear checkpoints.</p>
              <span className="tl-loop-meta">✓ Measurable Goal System</span>
            </div>

            <div className="tl-loop-card">
              <div className="tl-loop-step-badge">Phase 03</div>
              <div className="tl-loop-icon-box bg-indigo">
                <Video size={22} />
              </div>
              <h3>Interactive Virtual Studio</h3>
              <p>Live 1-on-1 sessions with collaborative math/coding whiteboards, live problem deconstructions, and recorded replays.</p>
              <span className="tl-loop-meta">✓ 100% Recorded for Revision</span>
            </div>

            <div className="tl-loop-card">
              <div className="tl-loop-step-badge">Phase 04</div>
              <div className="tl-loop-icon-box bg-amber">
                <LineChart size={22} />
              </div>
              <h3>Live Parent Proof Dashboard</h3>
              <p>Receive immediate post-session progress digests, homework summaries, and visual mastery analytics directly to your inbox.</p>
              <span className="tl-loop-meta">✓ Full Peace of Mind</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tutor Marketplace */}
      <section className="tl-marketplace-section" id="marketplace">
        <div className="tl-wrap">
          <div className="tl-section-header">
            <div className="tl-badge-future">
              <UserCheck size={13} className="text-emerald" />
              <span>Live Marketplace Directory</span>
            </div>
            <h2 className="tl-section-title">Compare Verified Subject Tutors</h2>
            <p className="tl-section-desc">
              Browse top educators with transparent hourly rates, verified student grade gains, and immediate lesson availability.
            </p>

            {/* Category Filter Pills */}
            <div className="tl-category-pills">
              {categoryTabs.map((tab) => (
                <button
                  key={tab}
                  className={`tl-cat-btn ${activeCategory === tab ? "active" : ""}`}
                  onClick={() => setActiveCategory(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Filter Search & Slider Controls Bar */}
            <div className="tl-filter-control-bar">
              <div className="tl-search-input-wrap">
                <Search size={16} className="tl-search-icon" />
                <input
                  type="text"
                  placeholder="Filter by subject, topic, or university..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="tl-price-slider-pill">
                <span>Max Budget:</span>
                <strong>${maxPrice}/hr</strong>
                <input
                  type="range"
                  min="40"
                  max="100"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>

              <label className="tl-toggle-available-pill">
                <input
                  type="checkbox"
                  checked={onlyAvailableToday}
                  onChange={(e) => setOnlyAvailableToday(e.target.checked)}
                />
                <span>Available Today Only</span>
              </label>
            </div>
          </div>

          {/* Tutors Cards Grid */}
          <div className="tl-tutors-grid">
            {filteredTutors.map((tutor) => {
              const isComparing = compareList.includes(tutor.id);

              return (
                <article key={tutor.id} className="tl-tutor-card">
                  <div className="tl-tutor-header">
                    <div className="tl-avatar-col">
                      <img
                        src={tutor.img}
                        alt={tutor.name}
                        className="tl-avatar-img"
                      />
                      <span className="tl-verified-check-badge">
                        <ShieldCheck size={13} />
                      </span>
                    </div>

                    <div className="tl-tutor-title-col">
                      <div className="tl-tutor-price-tag">
                        <strong>${tutor.hourlyRate}</strong>
                        <small>/hr</small>
                      </div>
                      <h3 className="tl-tutor-name">{tutor.name}</h3>
                      <span className="tl-tutor-subrole">{tutor.role}</span>
                      <div className="tl-tutor-uni-tag">
                        <GraduationCap size={13} />
                        <span>{tutor.university}</span>
                      </div>
                    </div>
                  </div>

                  <div className="tl-tutor-card-body">
                    <p className="tl-tutor-bio-snippet">{tutor.bio}</p>

                    <div className="tl-tutor-pills-row">
                      {tutor.subjects.map((sub) => (
                        <span key={sub} className="tl-sub-badge">{sub}</span>
                      ))}
                    </div>

                    <div className="tl-proof-badge-box">
                      <Trophy size={14} className="text-amber" />
                      <span>{tutor.statHighlight}</span>
                    </div>

                    <div className="tl-meta-status-bar">
                      <div className="tl-tutor-rating">
                        <Star size={14} className="star-filled" />
                        <strong>{tutor.rating}</strong>
                        <span>({tutor.reviewCount} reviews)</span>
                      </div>
                      <div className="tl-tutor-next-slot">
                        <Clock size={12} className="text-emerald" />
                        <span>{tutor.nextSlot}</span>
                      </div>
                    </div>
                  </div>

                  <div className="tl-tutor-card-actions">
                    <label className="tl-checkbox-compare">
                      <input
                        type="checkbox"
                        checked={isComparing}
                        onChange={() => toggleCompare(tutor.id)}
                      />
                      <span>Compare</span>
                    </label>

                    <div className="tl-btn-actions-group">
                      <button
                        onClick={() => setActiveTutorModal(tutor)}
                        className="tl-btn-glass"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          setBookingData({
                            ...bookingData,
                            tutorName: tutor.name,
                            subject: tutor.subjects[0] || "Mathematics",
                          });
                          setIsBookingModalOpen(true);
                        }}
                        className="tl-btn-glow sm"
                      >
                        Book Trial
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredTutors.length === 0 && (
            <div className="tl-empty-state">
              <Search size={40} className="text-emerald" />
              <h3>No Tutors Matching Your Exact Filter</h3>
              <p>Try clearing your budget filter or selecting "All Subjects" to see top available educators.</p>
              <button
                onClick={() => {
                  setActiveCategory("All Subjects");
                  setSearchQuery("");
                  setMaxPrice(100);
                  setOnlyAvailableToday(false);
                }}
                className="tl-btn-glow"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Goal & Milestone Simulator */}
      <section className="tl-simulator-section" id="goal-simulator">
        <div className="tl-wrap">
          <div className="tl-section-header text-center">
            <div className="tl-badge-future">
              <Target size={13} className="text-emerald" />
              <span>Interactive Simulator</span>
            </div>
            <h2 className="tl-section-title">Calculate Your Grade Improvement Trajectory</h2>
            <p className="tl-section-desc">
              See how weekly targeted 1-on-1 tutoring sessions accelerate milestone mastery and turn around semester grades.
            </p>
          </div>

          <div className="tl-sim-card-wrapper">
            <div className="tl-sim-left-controls">
              <h3>Simulate Your Student's Roadmap</h3>
              <p>Adjust weekly tutoring commitment to preview expected timeline and milestone velocity.</p>

              <div className="tl-sim-control-group">
                <div className="tl-slider-header-flex">
                  <label>Weekly 1:1 Tutoring Commitment</label>
                  <strong className="tl-slider-highlight">{simHours} Hours / Week</strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={simHours}
                  onChange={(e) => setSimHours(Number(e.target.value))}
                  className="tl-slider-neon"
                />
                <div className="tl-slider-range-sub">
                  <span>1 Hr/Wk (Homework Support)</span>
                  <span>5 Hrs/Wk (Intensive Turnaround)</span>
                </div>
              </div>

              <div className="tl-sim-metric-cards">
                <div className="tl-metric-box-glow">
                  <small>Projected Grade Leap</small>
                  <strong className="text-emerald">
                    {simHours >= 3 ? "+2 Full Letter Grades (C ➔ A)" : simHours === 2 ? "+1.5 Letter Grades (C+ ➔ A-)" : "+1 Letter Grade (B- ➔ A)"}
                  </strong>
                </div>
                <div className="tl-metric-box-glow">
                  <small>Time to Total Mastery</small>
                  <strong className="text-indigo">
                    {Math.max(4, Math.round(14 / simHours))} Weeks Target
                  </strong>
                </div>
              </div>

              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="tl-btn-glow full-w"
              >
                <CalendarDays size={16} />
                <span>Claim Your Child's Custom Study Roadmap</span>
              </button>
            </div>

            {/* Live Interactive Milestone Board Preview */}
            <div className="tl-sim-right-board">
              <div className="tl-board-top">
                <div className="tl-board-student">
                  <div className="tl-board-avatar">LM</div>
                  <div>
                    <strong>Lucas Miller • 10th Grade</strong>
                    <span>AP Calculus & Physics Mastery Track</span>
                  </div>
                </div>
                <span className="tl-board-live-pill">● Milestone Active</span>
              </div>

              <div className="tl-timeline-milestones">
                <div className="tl-tl-item is-done">
                  <div className="tl-tl-circle"><Check size={12} /></div>
                  <div className="tl-tl-body">
                    <div className="tl-tl-top">
                      <strong>Milestone 1: Algebraic Foundations & Limits</strong>
                      <span className="tl-tl-grade">100% Mastered</span>
                    </div>
                    <p>4 Sessions completed. Zero formula hesitation on diagnostic quizzes.</p>
                  </div>
                </div>

                <div className="tl-tl-item is-current">
                  <div className="tl-tl-circle">2</div>
                  <div className="tl-tl-body">
                    <div className="tl-tl-top">
                      <strong>Milestone 2: Chain Rule & Implicit Differentiation</strong>
                      <span className="tl-tl-grade text-amber">85% In Progress</span>
                    </div>
                    <p>Great geometric visualization. Homework accuracy up by 40%.</p>
                  </div>
                </div>

                <div className="tl-tl-item is-next">
                  <div className="tl-tl-circle">3</div>
                  <div className="tl-tl-body">
                    <div className="tl-tl-top">
                      <strong>Milestone 3: AP Exam Practice & Speed Calibration</strong>
                      <span className="tl-tl-grade text-muted">Upcoming Session</span>
                    </div>
                    <p>Scheduled with Sarah Jenkins this Thursday at 4:00 PM EST.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How TutorLoop Compares Against Old Agencies */}
      <section className="tl-compare-section" id="how-it-works">
        <div className="tl-wrap">
          <div className="tl-section-header text-center">
            <div className="tl-badge-future">
              <Zap size={13} className="text-emerald" />
              <span>Why Families Switch</span>
            </div>
            <h2 className="tl-section-title">The TutorLoop Advantage</h2>
            <p className="tl-section-desc">
              See why over 10,000 parents abandoned opaque tutoring agencies in favor of TutorLoop.
            </p>
          </div>

          <div className="tl-comparison-matrix">
            <div className="tl-matrix-col old-way">
              <h3 className="tl-matrix-title">❌ Traditional Tutoring Agencies</h3>
              <ul className="tl-matrix-list">
                <li><span>$120–$180/hr with heavy agency markups</span></li>
                <li><span>Opaque tutor assignments (no choice or interview)</span></li>
                <li><span>Locked 6-month contracts with cancellation fees</span></li>
                <li><span>Zero weekly progress logs or lesson recordings</span></li>
                <li><span>No money-back guarantee if tutor isn't a fit</span></li>
              </ul>
            </div>

            <div className="tl-matrix-col tutorloop-way">
              <div className="tl-winner-ribbon">The TutorLoop Way</div>
              <h3 className="tl-matrix-title">✨ TutorLoop Marketplace</h3>
              <ul className="tl-matrix-list">
                <li><Check size={16} className="text-emerald" /> <strong>Fair transparent rates from $55/hr (0 platform fees)</strong></li>
                <li><Check size={16} className="text-emerald" /> <strong>Choose and interview your verified tutor directly</strong></li>
                <li><Check size={16} className="text-emerald" /> <strong>Pay per lesson or flexible packs • Cancel anytime</strong></li>
                <li><Check size={16} className="text-emerald" /> <strong>Live milestone tracking & HD recorded session replays</strong></li>
                <li><Check size={16} className="text-emerald" /> <strong>100% Money-Back First Lesson Guarantee</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Reviews & Feedback */}
      <section className="tl-reviews-section" id="reviews">
        <div className="tl-wrap">
          <div className="tl-section-header text-center">
            <div className="tl-badge-future">
              <Star size={13} className="text-amber" />
              <span>Verified Parent Feedback</span>
            </div>
            <h2 className="tl-section-title">Trusted by Families Worldwide</h2>
            <p className="tl-section-desc">
              Real stories from parents whose children conquered academic anxiety and reached the top of their class.
            </p>
          </div>

          <div className="tl-reviews-grid">
            {[
              {
                name: "Rebecca & Thomas Sterling",
                sub: "Parents of Ethan (10th Grade)",
                quote: "Finding David on TutorLoop transformed Ethan's sophomore year. He went from failing physics quizzes to scoring a 94% on his midterm. The weekly parent recap notes gave us complete clarity.",
                badge: "C- ➔ A in 6 Weeks",
                stars: 5,
              },
              {
                name: "Dr. Maya Lin",
                sub: "Mother of Chloe (11th Grade)",
                quote: "Sarah is phenomenal. She doesn't just spoon-feed answers—she teaches my daughter how to think mathematically. Chloe's SAT Math score jumped 140 points after just 10 sessions.",
                badge: "+140 SAT Math Leap",
                stars: 5,
              },
              {
                name: "Julian Gomez",
                sub: "Senior (Admitted to Cornell '28)",
                quote: "Elena helped me structure and refine my Ivy League personal statements. The 1-on-1 feedback on TutorLoop was sharper and faster than any private admissions counselor.",
                badge: "Cornell University '28",
                stars: 5,
              },
            ].map((rev) => (
              <div key={rev.name} className="tl-review-card">
                <div className="tl-rev-top">
                  <div className="tl-rev-stars">{"★".repeat(rev.stars)}</div>
                  <span className="tl-rev-badge">{rev.badge}</span>
                </div>
                <p className="tl-rev-quote">“{rev.quote}”</p>
                <div className="tl-rev-author">
                  <strong>{rev.name}</strong>
                  <small>{rev.sub}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Lesson Packs */}
      <section className="tl-pricing-section" id="pricing">
        <div className="tl-wrap">
          <div className="tl-section-header text-center">
            <div className="tl-badge-future">
              <Zap size={13} className="text-emerald" />
              <span>Transparent Pricing</span>
            </div>
            <h2 className="tl-section-title">Simple Tutoring. Zero Contracts.</h2>
            <p className="tl-section-desc">
              Book pay-as-you-go or save with milestone goal packs. Backed by our 100% money-back guarantee.
            </p>
          </div>

          <div className="tl-pricing-cards-grid">
            <div className="tl-price-card">
              <h3 className="tl-price-tier">Pay As You Go</h3>
              <p className="tl-price-desc">Flexible single lessons for homework help and exam prep.</p>
              <div className="tl-price-num">
                <strong>$55–$75</strong>
                <small>/ 60-min lesson</small>
              </div>

              <ul className="tl-price-bullets">
                <li><Check size={14} className="text-emerald" /> 1-on-1 60-Min Virtual Studio Lesson</li>
                <li><Check size={14} className="text-emerald" /> Interactive Math & Code Whiteboards</li>
                <li><Check size={14} className="text-emerald" /> HD Session Replays & Notes</li>
                <li><Check size={14} className="text-emerald" /> 100% First Lesson Guarantee</li>
              </ul>

              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="tl-btn-glass full-w"
              >
                Book Single Lesson
              </button>
            </div>

            <div className="tl-price-card popular">
              <div className="tl-pop-banner">Most Popular for Grade Leaps</div>
              <h3 className="tl-price-tier">12-Lesson Mastery Pack</h3>
              <p className="tl-price-desc">Structured semester turnaround with dedicated milestone tracking.</p>
              <div className="tl-price-num">
                <strong>$680</strong>
                <small>/ 12 sessions ($56/hr • Save 15%)</small>
              </div>

              <ul className="tl-price-bullets">
                <li><Check size={14} className="text-emerald" /> <strong>Everything in Single Lessons, plus:</strong></li>
                <li><Check size={14} className="text-emerald" /> Custom Milestone Goal Roadmap</li>
                <li><Check size={14} className="text-emerald" /> Weekly Direct Parent Recap Digests</li>
                <li><Check size={14} className="text-emerald" /> Guaranteed Weekly Time Slot Reservation</li>
                <li><Check size={14} className="text-emerald" /> Direct Tutor Homework Chat</li>
              </ul>

              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="tl-btn-glow full-w"
              >
                Claim 12-Lesson Pack
              </button>
            </div>

            <div className="tl-price-card">
              <h3 className="tl-price-tier">Family Multi-Subject Pass</h3>
              <p className="tl-price-desc">Shareable lesson credits across multiple siblings and subjects.</p>
              <div className="tl-price-num">
                <strong>$1,250</strong>
                <small>/ 24 shared lessons ($52/hr)</small>
              </div>

              <ul className="tl-price-bullets">
                <li><Check size={14} className="text-emerald" /> <strong>Everything in Mastery Pack, plus:</strong></li>
                <li><Check size={14} className="text-emerald" /> Share Credits Between Multiple Children</li>
                <li><Check size={14} className="text-emerald" /> Switch Between Any Subject Tutors Freely</li>
                <li><Check size={14} className="text-emerald" /> Dedicated Family Success Advisor</li>
              </ul>

              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="tl-btn-glass full-w"
              >
                Select Family Pass
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="tl-faq-section" id="faq">
        <div className="tl-wrap">
          <div className="tl-section-header text-center">
            <div className="tl-badge-future">
              <HelpCircle size={13} className="text-emerald" />
              <span>Common Questions</span>
            </div>
            <h2 className="tl-section-title">Frequently Asked Questions</h2>
            <p className="tl-section-desc">
              Everything you need to know about tutor vetting, guarantees, and scheduling.
            </p>
          </div>

          <div className="tl-faq-accordion">
            {[
              {
                q: "How does TutorLoop vet and background-check tutors?",
                a: "Every educator undergoes identity verification, multi-state criminal background screening, transcript verification from top accredited universities, and a live 30-minute teaching audit before joining our network.",
              },
              {
                q: "What is your 1st Lesson Money-Back Guarantee?",
                a: "If you or your child are not completely satisfied with your trial session, we will either match you with another master tutor for free or issue an instant 100% refund with zero questions asked.",
              },
              {
                q: "What technology do students need for lessons?",
                a: "Just a laptop or tablet with internet. Our browser-based virtual studio has built-in collaborative math whiteboards, code editors, and screen sharing—no downloads required.",
              },
              {
                q: "Can I switch tutors or subjects at any time?",
                a: "Yes, 100%. If your child masters math and needs chemistry help next month, your credits seamlessly transfer to any certified tutor on the platform.",
              },
              {
                q: "Are there any recurring monthly subscription fees?",
                a: "No. You only pay for the tutoring lessons you book. There are zero membership fees, zero hidden booking charges, and no long-term contracts.",
              },
            ].map((faq, idx) => (
              <div
                key={faq.q}
                className={`tl-faq-row ${activeFaq === idx ? "is-open" : ""}`}
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              >
                <div className="tl-faq-q">
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className="tl-faq-arrow" />
                </div>
                {activeFaq === idx && (
                  <div className="tl-faq-a">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="tl-bottom-cta">
        <div className="tl-wrap tl-bottom-cta-inner">
          <div className="tl-bottom-cta-text">
            <h2>Ready to unlock your child's highest academic potential?</h2>
            <p>Book your first 1-on-1 trial session in 2 minutes. 100% money-back guarantee.</p>
          </div>
          <button
            onClick={() => setIsBookingModalOpen(true)}
            className="tl-btn-glow"
          >
            <CalendarDays size={18} />
            <span>Book a Trial Session</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="tl-footer-main">
        <div className="tl-wrap tl-footer-grid">
          <div className="tl-footer-brand-col">
            <div className="tl-brand-pill">
              <div className="tl-brand-icon">
                <Sparkles size={16} />
              </div>
              <span className="tl-brand-name">TutorLoop</span>
            </div>
            <p className="tl-footer-tagline">
              Connecting students with inspiring, verified university tutors to build lasting academic confidence and dream college futures.
            </p>
            <div className="tl-footer-contact">
              <div>(800) 582-LOOP (5667)</div>
              <div>support@tutorloop.com</div>
              <div>7 Days a Week • 8 AM – 10 PM EST</div>
            </div>
          </div>

          <div className="tl-footer-links-col">
            <h4>Popular Subjects</h4>
            <a href="#marketplace" onClick={(e) => handleNavClick(e, "#marketplace")}>AP Calculus & Math</a>
            <a href="#marketplace" onClick={(e) => handleNavClick(e, "#marketplace")}>Physics & Chemistry</a>
            <a href="#marketplace" onClick={(e) => handleNavClick(e, "#marketplace")}>College Admissions Essays</a>
            <a href="#marketplace" onClick={(e) => handleNavClick(e, "#marketplace")}>Biology & Pre-Med</a>
            <a href="#marketplace" onClick={(e) => handleNavClick(e, "#marketplace")}>Python & Computer Science</a>
          </div>

          <div className="tl-footer-links-col">
            <h4>Platform</h4>
            <a href="#marketplace" onClick={(e) => handleNavClick(e, "#marketplace")}>Tutor Directory</a>
            <a href="#loop-framework" onClick={(e) => handleNavClick(e, "#loop-framework")}>The Loop Method</a>
            <a href="#goal-simulator" onClick={(e) => handleNavClick(e, "#goal-simulator")}>Goal Tracker</a>
            <a href="#reviews" onClick={(e) => handleNavClick(e, "#reviews")}>Parent Reviews</a>
            <a href="#pricing" onClick={(e) => handleNavClick(e, "#pricing")}>Pricing & Packs</a>
          </div>

          <div className="tl-footer-newsletter-col">
            <h4>Study Insights Newsletter</h4>
            <p>Get weekly STEM study cheat sheets and homework acceleration tips.</p>
            <div className="tl-newsletter-form-row">
              <input type="email" placeholder="Parent email address..." />
              <button className="tl-btn-glow sm">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="tl-footer-legal">
          <div className="tl-wrap tl-legal-flex">
            <span>© 2026 TutorLoop Inc. All rights reserved. 100% Background-Checked Tutors.</span>
            <div className="tl-legal-links">
              <a href="#top">Privacy Policy</a>
              <a href="#top">Terms of Service</a>
              <a href="#top">Safety Guarantee</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Trial Booking Modal */}
      {isBookingModalOpen && (
        <div
          className="tl-modal-backdrop"
          onClick={() => setIsBookingModalOpen(false)}
        >
          <div
            className="tl-modal-window"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="tl-modal-close"
              onClick={() => setIsBookingModalOpen(false)}
            >
              <X size={18} />
            </button>

            {!bookingSuccess ? (
              <>
                <div className="tl-modal-top">
                  <div className="tl-badge-future">
                    <Sparkles size={12} className="text-emerald" />
                    <span>Risk-Free Trial Session</span>
                  </div>
                  <h2>Book 1-on-1 with {bookingData.tutorName}</h2>
                  <p>Reserve your preferred date and time. Backed by our 100% money-back satisfaction guarantee.</p>
                </div>

                <form onSubmit={handleBookingSubmit} className="tl-booking-form">
                  <div className="tl-form-2col">
                    <div className="tl-input-group">
                      <label>Parent Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Christine Miller"
                        value={bookingData.parentName}
                        onChange={(e) => setBookingData({ ...bookingData, parentName: e.target.value })}
                      />
                    </div>
                    <div className="tl-input-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="parent@example.com"
                        value={bookingData.email}
                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="tl-form-2col">
                    <div className="tl-input-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                      />
                    </div>
                    <div className="tl-input-group">
                      <label>Student Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lucas Miller"
                        value={bookingData.studentName}
                        onChange={(e) => setBookingData({ ...bookingData, studentName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="tl-form-2col">
                    <div className="tl-input-group">
                      <label>Grade Level</label>
                      <select
                        value={bookingData.grade}
                        onChange={(e) => setBookingData({ ...bookingData, grade: e.target.value })}
                      >
                        <option value="Elementary (K-5)">Elementary School (Grades K-5)</option>
                        <option value="Middle School (6-8)">Middle School (Grades 6-8)</option>
                        <option value="9th Grade">9th Grade (Freshman)</option>
                        <option value="10th Grade">10th Grade (Sophomore)</option>
                        <option value="11th Grade">11th Grade (Junior)</option>
                        <option value="12th Grade">12th Grade (Senior)</option>
                        <option value="College">College / AP Exam Prep</option>
                      </select>
                    </div>
                    <div className="tl-input-group">
                      <label>Subject Focus</label>
                      <select
                        value={bookingData.subject}
                        onChange={(e) => setBookingData({ ...bookingData, subject: e.target.value })}
                      >
                        <option value="AP Calculus">AP Calculus & Advanced Math</option>
                        <option value="Physics & Chem">AP Physics & Chemistry</option>
                        <option value="English & Essays">College Essays & English</option>
                        <option value="Biology">AP Biology & Pre-Med</option>
                        <option value="Computer Science">Python & Computer Science</option>
                        <option value="Languages">Spanish / French</option>
                      </select>
                    </div>
                  </div>

                  <div className="tl-input-group">
                    <label>Preferred Time Slot</label>
                    <select
                      value={bookingData.slot}
                      onChange={(e) => setBookingData({ ...bookingData, slot: e.target.value })}
                    >
                      <option value="Today at 4:00 PM EST">Today at 4:00 PM EST (Available Now)</option>
                      <option value="Today at 6:30 PM EST">Today at 6:30 PM EST</option>
                      <option value="Tomorrow at 5:00 PM EST">Tomorrow at 5:00 PM EST</option>
                      <option value="Saturday at 10:00 AM EST">Saturday at 10:00 AM EST</option>
                    </select>
                  </div>

                  <button type="submit" className="tl-btn-glow full-w">
                    <CalendarDays size={18} />
                    <span>Confirm Trial Lesson Reservation</span>
                  </button>

                  <div className="tl-form-security">
                    <Lock size={12} />
                    <span>100% Satisfaction Guaranteed • Free Rescheduling • Encrypted Booking</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="tl-booking-success">
                <div className="tl-success-icon-halo">
                  <CheckCircle2 size={54} className="text-emerald" />
                </div>
                <h3>Trial Session Reserved!</h3>
                <p>We’ve dispatched your virtual classroom link and onboarding roadmap to <strong>{bookingData.email}</strong>.</p>
                <div className="tl-success-card-summary">
                  <div><strong>Student:</strong> {bookingData.studentName} ({bookingData.grade})</div>
                  <div><strong>Tutor:</strong> {bookingData.tutorName}</div>
                  <div><strong>Slot:</strong> {bookingData.slot}</div>
                </div>
                <button
                  onClick={() => {
                    setBookingSuccess(false);
                    setIsBookingModalOpen(false);
                  }}
                  className="tl-btn-glow full-w"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tutor Profile Details Modal */}
      {activeTutorModal && (
        <div
          className="tl-modal-backdrop"
          onClick={() => setActiveTutorModal(null)}
        >
          <div
            className="tl-modal-window tl-profile-window"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="tl-modal-close"
              onClick={() => setActiveTutorModal(null)}
            >
              <X size={18} />
            </button>

            <div className="tl-profile-split">
              <div className="tl-profile-sidebar">
                <img
                  src={activeTutorModal.img}
                  alt={activeTutorModal.name}
                  className="tl-profile-avatar-img"
                />
                <span className="tl-verified-profile-pill">
                  <ShieldCheck size={14} className="text-emerald" />
                  <span>100% Verified Tutor</span>
                </span>
                <div className="tl-profile-stats-box">
                  <div><strong>{activeTutorModal.totalHours}</strong><small>Hours Tutored</small></div>
                  <div><strong>{activeTutorModal.rating} ★</strong><small>{activeTutorModal.reviewCount} Reviews</small></div>
                  <div><strong>${activeTutorModal.hourlyRate}/hr</strong><small>Standard Rate</small></div>
                </div>
              </div>

              <div className="tl-profile-details">
                <h2>{activeTutorModal.name}</h2>
                <span className="tl-profile-sub">{activeTutorModal.role}</span>
                <div className="tl-profile-uni">
                  <GraduationCap size={15} />
                  <span>{activeTutorModal.university}</span>
                </div>

                <div className="tl-profile-boost-box">
                  <strong>Track Record:</strong> {activeTutorModal.statHighlight}
                </div>

                <p className="tl-profile-bio">{activeTutorModal.bio}</p>

                <h4>Specialized Subjects:</h4>
                <div className="tl-profile-subjects">
                  {activeTutorModal.subjects.map((s: string) => (
                    <span key={s} className="tl-sub-badge">{s}</span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    const tutorName = activeTutorModal.name;
                    setActiveTutorModal(null);
                    setBookingData({
                      ...bookingData,
                      tutorName,
                      subject: activeTutorModal.subjects[0] || "Mathematics",
                    });
                    setIsBookingModalOpen(true);
                  }}
                  className="tl-btn-glow full-w"
                >
                  <CalendarDays size={16} />
                  <span>Book Trial Lesson with {activeTutorModal.name.split(" ")[0]}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {isCompareOpen && (
        <div
          className="tl-modal-backdrop"
          onClick={() => setIsCompareOpen(false)}
        >
          <div
            className="tl-modal-window tl-compare-window"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="tl-modal-close"
              onClick={() => setIsCompareOpen(false)}
            >
              <X size={18} />
            </button>

            <div className="tl-modal-top">
              <h2>Compare Selected Tutors Side-by-Side</h2>
              <p>Compare credentials, hourly rates, verified ratings, and student outcomes.</p>
            </div>

            <div className="tl-compare-grid-modal">
              {compareList.map((tId) => {
                const tutor = tutorsList.find((t) => t.id === tId);
                if (!tutor) return null;

                return (
                  <div key={tutor.id} className="tl-compare-item-card">
                    <img src={tutor.img} alt={tutor.name} className="tl-compare-avatar" />
                    <h3>{tutor.name}</h3>
                    <span className="tl-compare-role">{tutor.role}</span>
                    <strong className="tl-compare-rate">${tutor.hourlyRate}/hr</strong>

                    <div className="tl-compare-prop">
                      <small>University</small>
                      <b>{tutor.university}</b>
                    </div>

                    <div className="tl-compare-prop">
                      <small>Rating</small>
                      <b>{tutor.rating} ★ ({tutor.reviewCount})</b>
                    </div>

                    <div className="tl-compare-prop">
                      <small>Outcome Track Record</small>
                      <span>{tutor.statHighlight}</span>
                    </div>

                    <button
                      onClick={() => {
                        setIsCompareOpen(false);
                        setBookingData({
                          ...bookingData,
                          tutorName: tutor.name,
                          subject: tutor.subjects[0] || "Mathematics",
                        });
                        setIsBookingModalOpen(true);
                      }}
                      className="tl-btn-glow sm full-w"
                    >
                      Book {tutor.name.split(" ")[0]}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

const pageStyles = `
/* ==========================================================================
   TUTORLOOP - MODERN HIGH-TECH CONSUMER MARKETPLACE DESIGN SYSTEM
   Theme: Cyber Indigo, Hyperlime Emerald, Deep Slate Glassmorphism & Neon Glows
   ========================================================================== */

.tl-app,
.tl-app *,
.tl-app *::before,
.tl-app *::after {
  box-sizing: border-box;
}

.tl-app img,
.tl-app video {
  max-width: 100%;
  height: auto;
  display: block;
}

.tl-app {
  --tl-bg-dark: #080c14;
  --tl-bg-surface: #0f172a;
  --tl-bg-card: rgba(15, 23, 42, 0.75);
  --tl-bg-card-hover: rgba(30, 41, 59, 0.85);
  --tl-card-border: rgba(255, 255, 255, 0.08);
  --tl-card-border-glow: rgba(99, 102, 241, 0.4);

  --tl-indigo: #6366f1;
  --tl-indigo-light: #818cf8;
  --tl-indigo-dark: #4338ca;
  --tl-emerald: #10b981;
  --tl-emerald-light: #34d399;
  --tl-emerald-dark: #059669;
  --tl-amber: #fbbf24;
  --tl-purple: #a855f7;
  --tl-accent-contrast: #ffffff;

  --tl-text-white: #ffffff;
  --tl-text-light: #e2e8f0;
  --tl-text-muted: #94a3b8;
  --tl-text-dim: #64748b;

  --tl-glow-primary: 0 0 24px rgba(99, 102, 241, 0.35);
  --tl-glow-emerald: 0 0 20px rgba(16, 185, 129, 0.35);
  --tl-shadow-card: 0 10px 30px -10px rgba(0, 0, 0, 0.5);

  --tl-radius-pill: 9999px;
  --tl-radius-lg: 16px;
  --tl-radius-md: 12px;
  --tl-radius-sm: 8px;

  --tl-font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  background-color: var(--tl-bg-dark);
  color: var(--tl-text-light);
  font-family: var(--tl-font-family);
  color-scheme: dark;
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  background-image:
    radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(16, 185, 129, 0.12) 0px, transparent 50%),
    radial-gradient(at 50% 50%, rgba(15, 23, 42, 0.8) 0px, transparent 80%);
}

.tl-wrap {
  width: min(1280px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* ==========================================================================
   FLOATING ISLAND STICKY NAVBAR
   ========================================================================== */
.tl-header-island {
  position: sticky;
  top: 14px;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  display: flex;
  justify-content: center;
  padding: 0 16px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}

.tl-island-inner {
  pointer-events: auto;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.4), var(--tl-glow-primary);
  border-radius: var(--tl-radius-pill);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px 8px 18px;
  width: min(1120px, 100%);
  gap: 16px;
  transition: all 0.3s ease;
}

.tl-header-island.is-scrolled .tl-island-inner {
  background: rgba(8, 12, 20, 0.94);
  border-color: rgba(99, 102, 241, 0.4);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6), var(--tl-glow-primary);
}

.tl-brand-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.tl-brand-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--tl-indigo) 0%, var(--tl-emerald) 100%);
  display: grid;
  place-items: center;
  color: #ffffff;
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.6);
}

.tl-brand-name {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: #ffffff;
}

.tl-dot {
  color: var(--tl-emerald-light);
}

.tl-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: var(--tl-emerald-light);
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--tl-radius-pill);
}

.tl-pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tl-emerald-light);
  box-shadow: 0 0 8px var(--tl-emerald-light);
  animation: pulseLive 1.8s infinite;
}

@keyframes pulseLive {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.3); }
}

.tl-nav-island-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.tl-nav-island-item {
  color: var(--tl-text-muted);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: var(--tl-radius-pill);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.tl-nav-island-item:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
}

.tl-nav-island-item.is-active {
  color: #ffffff;
  background: rgba(99, 102, 241, 0.25);
  border: 1px solid rgba(99, 102, 241, 0.4);
}

.tl-island-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.tl-compare-btn-pill {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
  border: 1px solid rgba(168, 85, 247, 0.35);
  padding: 8px 14px;
  border-radius: var(--tl-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.tl-compare-btn-pill:hover {
  background: var(--tl-purple);
  color: #ffffff;
}

.tl-btn-glow {
  background: linear-gradient(135deg, var(--tl-indigo) 0%, #4f46e5 50%, var(--tl-emerald-dark) 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 9px 18px;
  border-radius: var(--tl-radius-pill);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 18px rgba(99, 102, 241, 0.4);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  text-decoration: none;
  white-space: nowrap;
}

.tl-btn-glow:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.6), 0 0 16px var(--tl-emerald);
}

.tl-btn-glow.sm {
  padding: 7px 14px;
  font-size: 12.5px;
}

.tl-btn-glow.full-w {
  width: 100%;
  padding: 13px;
  font-size: 14.5px;
  border-radius: var(--tl-radius-md);
}

.tl-btn-glass {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: var(--tl-radius-pill);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
}

.tl-btn-glass:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
}

.tl-btn-glass.full-w {
  width: 100%;
  padding: 12px;
  border-radius: var(--tl-radius-md);
}

/* MOBILE TOGGLE & DRAWER */
.tl-menu-pill-btn {
  display: none;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  outline: none;
}

.tl-mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  z-index: 1040;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.tl-mobile-overlay.is-active {
  opacity: 1;
  visibility: visible;
}

.tl-mobile-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: #0b1120;
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.6);
  z-index: 1050;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  overflow-y: auto;
}

.tl-mobile-panel.is-open {
  transform: translateX(0);
}

.tl-mobile-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.tl-close-drawer-btn {
  background: rgba(255, 255, 255, 0.06);
  border: none;
  color: #ffffff;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.tl-mobile-panel-body {
  padding: 20px 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.tl-mobile-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tl-mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  color: var(--tl-text-light);
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  border-radius: var(--tl-radius-md);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.tl-mobile-nav-link:hover {
  background: rgba(99, 102, 241, 0.15);
  border-color: rgba(99, 102, 241, 0.3);
  color: #ffffff;
}

.tl-mobile-panel-footer {
  padding-top: 20px;
}

/* ==========================================================================
   HERO STUDIO SECTION
   ========================================================================== */
.tl-hero-studio {
  position: relative;
  padding: 64px 0 80px;
  overflow: hidden;
}

.tl-hero-layout {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 48px;
  align-items: center;
}

.tl-badge-future {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(99, 102, 241, 0.12);
  border: 1px solid rgba(99, 102, 241, 0.3);
  padding: 6px 14px;
  border-radius: var(--tl-radius-pill);
  font-size: 12px;
  font-weight: 700;
  color: var(--tl-indigo-light);
  margin-bottom: 22px;
  letter-spacing: 0.3px;
}

.tl-badge-glow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tl-indigo-light);
  box-shadow: 0 0 10px var(--tl-indigo-light);
}

.tl-hero-headline {
  font-size: clamp(34px, 5vw, 56px);
  line-height: 1.08;
  font-weight: 900;
  letter-spacing: -1.5px;
  color: #ffffff;
  margin: 0 0 20px;
}

.tl-gradient-glow {
  background: linear-gradient(135deg, #a5b4fc 0%, #818cf8 35%, #34d399 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 20px rgba(99, 102, 241, 0.3));
}

.tl-hero-subtext {
  font-size: 16.5px;
  line-height: 1.65;
  color: var(--tl-text-muted);
  max-width: 560px;
  margin: 0 0 32px;
}

.tl-quick-matches {
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--tl-radius-lg);
  padding: 18px;
  margin-bottom: 28px;
  box-shadow: var(--tl-shadow-card);
}

.tl-quick-label {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--tl-emerald-light);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 12px;
}

.tl-goal-chips {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.tl-goal-chip {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--tl-text-light);
  padding: 10px 14px;
  border-radius: var(--tl-radius-md);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  transition: all 0.2s ease;
}

.tl-goal-chip:hover,
.tl-goal-chip.active {
  background: rgba(99, 102, 241, 0.2);
  border-color: var(--tl-indigo-light);
  color: #ffffff;
  transform: translateX(2px);
}

.tl-hero-trust-row {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  font-size: 12px;
  font-weight: 600;
  color: var(--tl-text-muted);
}

.tl-trust-badge-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* HERO VISUAL CANVAS */
.tl-hero-canvas {
  position: relative;
  width: 100%;
}

.tl-glass-art-card {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), var(--tl-glow-primary);
  aspect-ratio: 16 / 11;
  background: #0f172a;
}

.tl-art-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.92) contrast(1.05);
}

.tl-art-gradient-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(8, 12, 20, 0.1) 0%, rgba(8, 12, 20, 0.8) 100%);
}

.tl-card-float-top {
  position: absolute;
  top: -16px;
  right: 0;
  background: rgba(15, 23, 42, 0.88);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(99, 102, 241, 0.35);
  border-radius: var(--tl-radius-md);
  padding: 14px 16px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5), var(--tl-glow-primary);
  width: min(280px, 92%);
  z-index: 10;
}

.tl-float-avatar-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.tl-float-icon-wrap {
  width: 32px;
  height: 32px;
  border-radius: var(--tl-radius-sm);
  background: rgba(16, 185, 129, 0.2);
  color: var(--tl-emerald-light);
  display: grid;
  place-items: center;
}

.tl-float-avatar-row strong {
  display: block;
  font-size: 13px;
  color: #ffffff;
}

.tl-float-avatar-row small {
  font-size: 11px;
  color: var(--tl-text-muted);
}

.tl-float-stats-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.tl-float-stat span {
  display: block;
  font-size: 10px;
  color: var(--tl-text-dim);
}

.tl-float-stat strong {
  font-size: 14px;
}

.tl-float-progress-track {
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.tl-float-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--tl-indigo) 0%, var(--tl-emerald) 100%);
  border-radius: 3px;
}

.tl-card-float-bottom {
  position: absolute;
  bottom: -16px;
  left: 0;
  background: rgba(8, 12, 20, 0.94);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(16, 185, 129, 0.35);
  border-radius: var(--tl-radius-md);
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(320px, 94%);
  z-index: 10;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.6), var(--tl-glow-emerald);
}

.tl-tutor-mini-avatar {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--tl-emerald);
  flex-shrink: 0;
}

.tl-tutor-mini-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tl-status-online {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--tl-emerald-light);
  border: 2px solid #080c14;
}

.tl-float-tutor-info {
  flex: 1;
  min-width: 0;
}

.tl-float-tutor-info strong {
  display: block;
  font-size: 12.5px;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tl-float-tutor-info span {
  font-size: 11px;
  color: var(--tl-emerald-light);
}

.tl-btn-float-book {
  background: var(--tl-emerald);
  color: #ffffff;
  border: none;
  padding: 6px 12px;
  border-radius: var(--tl-radius-sm);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

/* ==========================================================================
   PROOF STATS STRIP
   ========================================================================== */
.tl-stats-strip {
  background: rgba(15, 23, 42, 0.7);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 24px 0;
}

.tl-stats-strip-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.tl-stat-strip-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.tl-stat-strip-item strong {
  font-size: 24px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.1;
  margin-bottom: 4px;
}

.tl-stat-strip-item span {
  font-size: 11.5px;
  color: var(--tl-text-muted);
}

/* ==========================================================================
   THE LOOP METHOD (DISTINCTIVE 4-PHASE GRID)
   ========================================================================== */
.tl-loop-section,
.tl-marketplace-section,
.tl-simulator-section,
.tl-compare-section,
.tl-reviews-section,
.tl-pricing-section,
.tl-faq-section {
  padding: 84px 0;
  width: 100%;
}

.tl-section-header {
  margin-bottom: 48px;
}

.tl-section-header.text-center {
  text-align: center;
}

.tl-section-title {
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 900;
  letter-spacing: -0.8px;
  color: #ffffff;
  margin: 12px 0 14px;
}

.tl-section-desc {
  font-size: 15.5px;
  color: var(--tl-text-muted);
  max-width: 620px;
  margin: 0 auto;
  line-height: 1.6;
}

.tl-loop-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.tl-loop-card {
  background: var(--tl-bg-card);
  backdrop-filter: blur(16px);
  border: 1px solid var(--tl-card-border);
  border-radius: var(--tl-radius-lg);
  padding: 28px 22px;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.tl-loop-card:hover {
  transform: translateY(-6px);
  border-color: var(--tl-card-border-glow);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), var(--tl-glow-primary);
}

.tl-loop-step-badge {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--tl-indigo-light);
  margin-bottom: 16px;
}

.tl-loop-icon-box {
  width: 48px;
  height: 48px;
  border-radius: var(--tl-radius-md);
  display: grid;
  place-items: center;
  margin-bottom: 18px;
}

.tl-loop-icon-box.bg-purple { background: rgba(168, 85, 247, 0.2); color: #c084fc; }
.tl-loop-icon-box.bg-emerald { background: rgba(16, 185, 129, 0.2); color: #34d399; }
.tl-loop-icon-box.bg-indigo { background: rgba(99, 102, 241, 0.2); color: #818cf8; }
.tl-loop-icon-box.bg-amber { background: rgba(251, 191, 36, 0.2); color: #fde047; }

.tl-loop-card h3 {
  font-size: 17px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 10px;
}

.tl-loop-card p {
  font-size: 13px;
  color: var(--tl-text-muted);
  line-height: 1.6;
  margin: 0 0 20px;
  flex: 1;
}

.tl-loop-meta {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--tl-emerald-light);
}

/* ==========================================================================
   MARKETPLACE DIRECTORY
   ========================================================================== */
.tl-category-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 24px;
}

.tl-cat-btn {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--tl-text-muted);
  padding: 8px 18px;
  border-radius: var(--tl-radius-pill);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tl-cat-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.tl-cat-btn.active {
  background: var(--tl-indigo);
  border-color: var(--tl-indigo-light);
  color: #ffffff;
  box-shadow: 0 0 16px rgba(99, 102, 241, 0.4);
}

.tl-filter-control-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.tl-search-input-wrap {
  flex: 1;
  min-width: 220px;
  position: relative;
}

.tl-search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--tl-text-dim);
}

.tl-search-input-wrap input {
  width: 100%;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--tl-radius-pill);
  padding: 10px 16px 10px 40px;
  color: #ffffff;
  font-size: 13.5px;
  outline: none;
}

.tl-search-input-wrap input:focus {
  border-color: var(--tl-indigo-light);
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.3);
}

.tl-price-slider-pill,
.tl-toggle-available-pill {
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--tl-radius-pill);
  padding: 8px 16px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
}

.tl-price-slider-pill input {
  accent-color: var(--tl-emerald);
  cursor: pointer;
}

.tl-tutors-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  margin-top: 36px;
}

.tl-tutor-card {
  background: var(--tl-bg-surface);
  border: 1px solid var(--tl-card-border);
  border-radius: var(--tl-radius-lg);
  box-shadow: var(--tl-shadow-card);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  overflow: hidden;
}

.tl-tutor-card:hover {
  transform: translateY(-6px);
  border-color: var(--tl-card-border-glow);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.7), var(--tl-glow-primary);
}

.tl-tutor-header {
  display: flex;
  gap: 16px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.02);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.tl-avatar-col {
  position: relative;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--tl-indigo);
  flex-shrink: 0;
}

.tl-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tl-verified-check-badge {
  position: absolute;
  bottom: 0;
  right: 0;
  background: var(--tl-emerald);
  color: #ffffff;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid #0f172a;
}

.tl-tutor-title-col {
  flex: 1;
  min-width: 0;
}

.tl-tutor-price-tag {
  float: right;
  text-align: right;
}

.tl-tutor-price-tag strong {
  font-size: 20px;
  color: #ffffff;
}

.tl-tutor-price-tag small {
  font-size: 11px;
  color: var(--tl-text-dim);
}

.tl-tutor-name {
  font-size: 17px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 2px;
}

.tl-tutor-subrole {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--tl-indigo-light);
  margin-bottom: 4px;
}

.tl-tutor-uni-tag {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: var(--tl-text-muted);
}

.tl-tutor-card-body {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.tl-tutor-bio-snippet {
  font-size: 13px;
  color: var(--tl-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
}

.tl-tutor-pills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.tl-sub-badge {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 3px 8px;
  border-radius: var(--tl-radius-sm);
  font-size: 11px;
  color: var(--tl-text-light);
  font-weight: 600;
}

.tl-proof-badge-box {
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.25);
  border-radius: var(--tl-radius-sm);
  padding: 6px 10px;
  font-size: 11.5px;
  color: #fde047;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 16px;
}

.tl-meta-status-bar {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.tl-tutor-rating {
  display: flex;
  align-items: center;
  gap: 4px;
}

.star-filled {
  fill: var(--tl-amber);
  color: var(--tl-amber);
}

.tl-tutor-next-slot {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--tl-emerald-light);
  font-weight: 600;
}

.tl-tutor-card-actions {
  padding: 14px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tl-checkbox-compare {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--tl-text-muted);
  cursor: pointer;
}

.tl-btn-actions-group {
  display: flex;
  gap: 8px;
}

.tl-empty-state {
  text-align: center;
  padding: 56px 20px;
  background: var(--tl-bg-surface);
  border: 1px solid var(--tl-card-border);
  border-radius: var(--tl-radius-lg);
  margin-top: 32px;
}

/* ==========================================================================
   INTERACTIVE SIMULATOR SECTION
   ========================================================================== */
.tl-simulator-section {
  background: linear-gradient(180deg, rgba(8, 12, 20, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%);
}

.tl-sim-card-wrapper {
  background: var(--tl-bg-surface);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7), var(--tl-glow-primary);
  display: grid;
  grid-template-columns: 1fr 1fr;
  overflow: hidden;
}

.tl-sim-left-controls {
  padding: 40px;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.tl-sim-left-controls h3 {
  font-size: 22px;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
}

.tl-sim-left-controls p {
  font-size: 13.5px;
  color: var(--tl-text-muted);
  margin: 0;
}

.tl-sim-control-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tl-slider-header-flex {
  display: flex;
  justify-content: space-between;
  font-size: 13.5px;
  font-weight: 700;
}

.tl-slider-highlight {
  color: var(--tl-emerald-light);
}

.tl-slider-neon {
  width: 100%;
  height: 8px;
  border-radius: 4px;
  accent-color: var(--tl-emerald);
  cursor: pointer;
}

.tl-slider-range-sub {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--tl-text-dim);
}

.tl-sim-metric-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.tl-metric-box-glow {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--tl-radius-md);
  padding: 14px;
}

.tl-metric-box-glow small {
  display: block;
  font-size: 11px;
  color: var(--tl-text-muted);
  margin-bottom: 4px;
}

.tl-metric-box-glow strong {
  display: block;
  font-size: 15px;
}

.tl-sim-right-board {
  padding: 40px;
  background: rgba(8, 12, 20, 0.6);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tl-board-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.tl-board-student {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tl-board-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--tl-indigo);
  color: #ffffff;
  font-weight: 800;
  display: grid;
  place-items: center;
  font-size: 13px;
}

.tl-board-student strong {
  display: block;
  font-size: 14px;
  color: #ffffff;
}

.tl-board-student span {
  font-size: 11.5px;
  color: var(--tl-text-muted);
}

.tl-board-live-pill {
  font-size: 11px;
  color: var(--tl-emerald-light);
  font-weight: 700;
}

.tl-timeline-milestones {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tl-tl-item {
  background: var(--tl-bg-surface);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--tl-radius-md);
  padding: 14px;
  display: flex;
  gap: 12px;
}

.tl-tl-item.is-done {
  border-color: rgba(16, 185, 129, 0.4);
}

.tl-tl-circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}

.is-done .tl-tl-circle {
  background: var(--tl-emerald);
  color: #ffffff;
}

.is-current .tl-tl-circle {
  background: var(--tl-amber);
  color: #080c14;
}

.tl-tl-body {
  flex: 1;
}

.tl-tl-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.tl-tl-top strong {
  font-size: 13px;
  color: #ffffff;
}

.tl-tl-grade {
  font-size: 11px;
  font-weight: 700;
  color: var(--tl-emerald-light);
}

.tl-tl-body p {
  font-size: 11.5px;
  color: var(--tl-text-muted);
  margin: 0;
}

/* ==========================================================================
   COMPARISON MATRIX (TUTORLOOP VS OLD WAY)
   ========================================================================== */
.tl-comparison-matrix {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  max-width: 960px;
  margin: 0 auto;
}

.tl-matrix-col {
  border-radius: var(--tl-radius-lg);
  padding: 36px 30px;
  border: 1px solid var(--tl-card-border);
}

.tl-matrix-col.old-way {
  background: rgba(15, 23, 42, 0.4);
}

.tl-matrix-col.tutorloop-way {
  background: rgba(15, 23, 42, 0.95);
  border: 2px solid var(--tl-emerald);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7), var(--tl-glow-emerald);
  position: relative;
}

.tl-winner-ribbon {
  position: absolute;
  top: -14px;
  left: 30px;
  background: var(--tl-emerald);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 4px 14px;
  border-radius: var(--tl-radius-pill);
}

.tl-matrix-title {
  font-size: 19px;
  color: #ffffff;
  margin: 0 0 22px;
  font-weight: 800;
}

.tl-matrix-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tl-matrix-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13.5px;
  color: var(--tl-text-light);
  line-height: 1.45;
}

/* ==========================================================================
   REVIEWS & PRICING
   ========================================================================== */
.tl-reviews-grid,
.tl-pricing-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.tl-review-card,
.tl-price-card {
  background: var(--tl-bg-surface);
  border: 1px solid var(--tl-card-border);
  border-radius: var(--tl-radius-lg);
  padding: 30px 24px;
  display: flex;
  flex-direction: column;
}

.tl-rev-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.tl-rev-stars {
  color: var(--tl-amber);
  letter-spacing: 2px;
}

.tl-rev-badge {
  background: rgba(16, 185, 129, 0.15);
  color: var(--tl-emerald-light);
  font-size: 11.5px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--tl-radius-pill);
}

.tl-rev-quote {
  font-size: 13.5px;
  color: var(--tl-text-muted);
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 20px;
  flex: 1;
}

.tl-rev-author strong {
  display: block;
  font-size: 14px;
  color: #ffffff;
}

.tl-rev-author small {
  font-size: 11.5px;
  color: var(--tl-text-dim);
}

/* PRICING */
.tl-price-card.popular {
  border: 2px solid var(--tl-indigo);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7), var(--tl-glow-primary);
  position: relative;
}

.tl-pop-banner {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--tl-indigo);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  padding: 4px 14px;
  border-radius: var(--tl-radius-pill);
  white-space: nowrap;
}

.tl-price-tier {
  font-size: 20px;
  color: #ffffff;
  margin: 0 0 6px;
}

.tl-price-desc {
  font-size: 13px;
  color: var(--tl-text-muted);
  margin: 0 0 20px;
  min-height: 38px;
}

.tl-price-num {
  margin-bottom: 24px;
}

.tl-price-num strong {
  font-size: 34px;
  color: #ffffff;
}

.tl-price-num small {
  font-size: 12px;
  color: var(--tl-text-dim);
}

.tl-price-bullets {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.tl-price-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
.tl-faq-accordion {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tl-faq-row {
  background: var(--tl-bg-surface);
  border: 1px solid var(--tl-card-border);
  border-radius: var(--tl-radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tl-faq-row.is-open {
  border-color: var(--tl-indigo);
}

.tl-faq-q {
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 15px;
  color: #ffffff;
}

.tl-faq-arrow {
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.tl-faq-row.is-open .tl-faq-arrow {
  transform: rotate(180deg);
  color: var(--tl-indigo-light);
}

.tl-faq-a {
  padding: 0 22px 18px;
  font-size: 13.5px;
  color: var(--tl-text-muted);
  line-height: 1.6;
}

/* ==========================================================================
   BOTTOM CTA & FOOTER
   ========================================================================== */
.tl-bottom-cta {
  background: linear-gradient(135deg, #312e81 0%, #1e1b4b 100%);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 56px 0;
}

.tl-bottom-cta-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
}

.tl-bottom-cta-text h2 {
  font-size: clamp(22px, 3vw, 30px);
  color: #ffffff;
  margin: 0 0 8px;
}

.tl-bottom-cta-text p {
  font-size: 14.5px;
  color: var(--tl-text-muted);
  margin: 0;
}

.tl-footer-main {
  background: #050811;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 64px;
}

.tl-footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: 40px;
  padding-bottom: 48px;
}

.tl-footer-tagline {
  font-size: 13px;
  color: var(--tl-text-dim);
  line-height: 1.6;
  margin: 14px 0 20px;
}

.tl-footer-contact {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: var(--tl-text-muted);
}

.tl-footer-links-col h4,
.tl-footer-newsletter-col h4 {
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 16px;
}

.tl-footer-links-col a {
  display: block;
  color: var(--tl-text-dim);
  text-decoration: none;
  font-size: 13px;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.tl-footer-links-col a:hover {
  color: var(--tl-emerald-light);
}

.tl-footer-newsletter-col p {
  font-size: 13px;
  color: var(--tl-text-dim);
  margin-bottom: 12px;
}

.tl-newsletter-form-row {
  display: flex;
  gap: 8px;
}

.tl-newsletter-form-row input {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #ffffff;
  padding: 10px 14px;
  border-radius: var(--tl-radius-md);
  font-size: 13px;
  outline: none;
}

.tl-footer-legal {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding: 20px 0;
  font-size: 12px;
  color: var(--tl-text-dim);
}

.tl-legal-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tl-legal-links {
  display: flex;
  gap: 16px;
}

.tl-legal-links a {
  color: var(--tl-text-dim);
  text-decoration: none;
}

/* ==========================================================================
   MODALS
   ========================================================================== */
.tl-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(12px);
  display: grid;
  place-items: center;
  padding: 20px;
}

.tl-modal-window {
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  width: min(580px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 36px;
  position: relative;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8), var(--tl-glow-primary);
}

.tl-modal-close {
  position: absolute;
  right: 18px;
  top: 18px;
  background: rgba(255, 255, 255, 0.06);
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  color: #ffffff;
}

.tl-modal-top h2 {
  font-size: 22px;
  color: #ffffff;
  margin: 10px 0 6px;
}

.tl-modal-top p {
  font-size: 13px;
  color: var(--tl-text-muted);
  margin: 0 0 20px;
}

.tl-booking-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tl-form-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.tl-input-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tl-input-group label {
  font-size: 12px;
  font-weight: 700;
  color: var(--tl-text-light);
}

.tl-input-group input,
.tl-input-group select {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 10px 12px;
  border-radius: var(--tl-radius-md);
  color: #ffffff;
  font-size: 13px;
  outline: none;
}

.tl-input-group select option {
  background: #0f172a;
  color: #ffffff;
}

.tl-input-group input:focus,
.tl-input-group select:focus {
  border-color: var(--tl-indigo-light);
}

.tl-form-security {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  color: var(--tl-text-dim);
  margin-top: 4px;
}

.tl-booking-success {
  text-align: center;
  padding: 24px 10px;
}

.tl-success-icon-halo {
  margin-bottom: 12px;
}

.tl-booking-success h3 {
  font-size: 22px;
  color: #ffffff;
  margin: 0 0 8px;
}

.tl-booking-success p {
  font-size: 13.5px;
  color: var(--tl-text-muted);
  margin-bottom: 20px;
}

.tl-success-card-summary {
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--tl-radius-md);
  padding: 14px;
  text-align: left;
  font-size: 12.5px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 20px;
}

/* PROFILE & COMPARE WINDOW */
.tl-profile-window {
  width: min(720px, 100%);
}

.tl-profile-split {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 28px;
}

.tl-profile-sidebar {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tl-profile-avatar-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--tl-radius-md);
  object-fit: cover;
  margin-bottom: 12px;
}

.tl-verified-profile-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--tl-emerald-light);
  background: rgba(16, 185, 129, 0.15);
  padding: 4px 10px;
  border-radius: var(--tl-radius-pill);
  margin-bottom: 12px;
}

.tl-profile-stats-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  text-align: center;
}

.tl-profile-stats-box div {
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--tl-radius-sm);
  padding: 8px;
}

.tl-profile-stats-box strong {
  display: block;
  font-size: 12.5px;
  color: var(--tl-indigo-light);
}

.tl-profile-stats-box small {
  font-size: 10px;
  color: var(--tl-text-dim);
}

.tl-profile-details h2 {
  font-size: 24px;
  color: #ffffff;
  margin: 0 0 4px;
}

.tl-profile-sub {
  font-size: 13px;
  color: var(--tl-indigo-light);
  font-weight: 700;
  display: block;
  margin-bottom: 6px;
}

.tl-profile-uni {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--tl-text-muted);
}

.tl-profile-boost-box {
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.25);
  border-radius: var(--tl-radius-md);
  padding: 8px 12px;
  font-size: 12px;
  color: #fde047;
  margin: 14px 0;
}

.tl-profile-bio {
  font-size: 13.5px;
  color: var(--tl-text-muted);
  line-height: 1.6;
  margin: 0 0 16px;
}

.tl-profile-details h4 {
  font-size: 13px;
  color: #ffffff;
  margin: 0 0 8px;
}

.tl-profile-subjects {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 20px;
}

.tl-compare-window {
  width: min(860px, 100%);
}

.tl-compare-grid-modal {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.tl-compare-item-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--tl-radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.tl-compare-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 10px;
}

.tl-compare-item-card h3 {
  font-size: 15px;
  margin: 0 0 2px;
  color: #ffffff;
}

.tl-compare-role {
  font-size: 11px;
  color: var(--tl-indigo-light);
  margin-bottom: 8px;
  display: block;
}

.tl-compare-rate {
  font-size: 18px;
  color: #ffffff;
  margin-bottom: 12px;
}

.tl-compare-prop {
  padding: 8px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.tl-compare-prop small {
  display: block;
  font-size: 10px;
  color: var(--tl-text-dim);
}

.tl-compare-prop b,
.tl-compare-prop span {
  font-size: 12px;
  color: var(--tl-text-light);
}

/* UTILITY COLORS */
.text-emerald { color: var(--tl-emerald-light); }
.text-indigo { color: var(--tl-indigo-light); }
.text-amber { color: var(--tl-amber); }
.text-purple { color: var(--tl-purple); }
.text-muted { color: var(--tl-text-muted); }

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1180px) {
  .tl-nav-island-links {
    display: none !important;
  }

  .tl-menu-pill-btn {
    display: inline-flex !important;
  }

  .tl-hero-layout,
  .tl-sim-card-wrapper {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .tl-sim-left-controls {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .tl-loop-grid,
  .tl-tutors-grid,
  .tl-reviews-grid,
  .tl-pricing-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .tl-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .tl-stats-strip-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .tl-stat-strip-item:last-child {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .tl-hero-studio,
  .tl-loop-section,
  .tl-marketplace-section,
  .tl-simulator-section,
  .tl-compare-section,
  .tl-reviews-section,
  .tl-pricing-section,
  .tl-faq-section {
    padding: 52px 0;
  }

  .tl-header-btn {
    display: none !important;
  }

  .tl-menu-pill-btn {
    display: inline-flex !important;
  }

  .tl-wrap {
    width: calc(100% - 32px);
  }

  .tl-hero-headline {
    font-size: clamp(30px, 7vw, 40px);
  }

  .tl-goal-chips {
    grid-template-columns: 1fr;
  }

  .tl-loop-grid,
  .tl-tutors-grid,
  .tl-reviews-grid,
  .tl-pricing-cards-grid,
  .tl-comparison-matrix,
  .tl-footer-grid {
    grid-template-columns: 1fr;
  }

  .tl-bottom-cta-inner {
    flex-direction: column;
    text-align: center;
  }

  .tl-form-2col {
    grid-template-columns: 1fr;
  }

  .tl-legal-flex {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .tl-profile-split {
    grid-template-columns: 1fr;
  }

  .tl-profile-sidebar {
    max-width: 160px;
    margin: 0 auto;
  }
}

@media (max-width: 480px) {
  .tl-wrap {
    width: calc(100% - 24px);
  }

  .tl-stats-strip-grid {
    grid-template-columns: 1fr;
  }

  .tl-stat-strip-item:last-child {
    grid-column: span 1;
  }

  .tl-sim-left-controls,
  .tl-sim-right-board,
  .tl-modal-window {
    padding: 24px 16px;
  }

  .tl-filter-control-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .tl-newsletter-form-row {
    flex-direction: column;
  }
}

/* ==========================================================================
   FLOATING SHOWCASE TOOLBAR CLEARANCE
   ========================================================================== */
.tl-footer-legal {
  padding: 20px 0 92px;
}

/* ==========================================================================
   DARK MOOD SUPPORT (REFINED CONTRAST & SURFACE HARMONY)
   ========================================================================== */
:root[data-theme-mood="dark"] .tl-app,
:root[data-theme-mood="dark"] .demo-canvas .tl-app,
html.dark .tl-app,
html.dark .demo-canvas .tl-app {
  --tl-bg-dark: var(--theme-bg-base, #080c14);
  --tl-bg-surface: var(--theme-bg-surface, #0f172a);
  --tl-bg-card: var(--theme-bg-card, rgba(15, 23, 42, 0.78));
  --tl-bg-card-hover: var(--theme-bg-card-hover, rgba(30, 41, 59, 0.88));
  --tl-card-border: var(--theme-border, rgba(255, 255, 255, 0.1));
  --tl-text-white: var(--theme-text-primary, #f8fafc);
  --tl-text-light: var(--theme-text-secondary, #e2e8f0);
  --tl-text-muted: var(--theme-text-muted, #94a3b8);
  --tl-text-dim: #94a3b8;
  background-color: var(--tl-bg-dark);
  color: var(--tl-text-light);
  color-scheme: dark;
  background-image:
    radial-gradient(at 0% 0%, color-mix(in srgb, var(--tl-indigo) 16%, transparent) 0px, transparent 50%),
    radial-gradient(at 100% 100%, color-mix(in srgb, var(--tl-emerald) 12%, transparent) 0px, transparent 50%);
}

:root[data-theme-mood="dark"] .tl-app .tl-island-inner,
html.dark .tl-app .tl-island-inner {
  background: color-mix(in srgb, var(--tl-bg-surface) 88%, transparent);
  border-color: var(--tl-card-border);
}

:root[data-theme-mood="dark"] .tl-app .tl-header-island.is-scrolled .tl-island-inner,
html.dark .tl-app .tl-header-island.is-scrolled .tl-island-inner {
  background: color-mix(in srgb, var(--tl-bg-dark) 94%, transparent);
}

:root[data-theme-mood="dark"] .tl-app .tl-mobile-panel,
html.dark .tl-app .tl-mobile-panel,
:root[data-theme-mood="dark"] .tl-app .tl-modal-window,
html.dark .tl-app .tl-modal-window {
  background: var(--tl-bg-surface);
  border-color: var(--tl-card-border);
}

:root[data-theme-mood="dark"] .tl-app .tl-simulator-section,
html.dark .tl-app .tl-simulator-section {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--tl-bg-dark) 90%, transparent) 0%,
    color-mix(in srgb, var(--tl-bg-surface) 92%, transparent) 100%
  );
}

:root[data-theme-mood="dark"] .tl-app .tl-sim-right-board,
html.dark .tl-app .tl-sim-right-board {
  background: color-mix(in srgb, var(--tl-bg-dark) 72%, var(--tl-bg-surface));
}

:root[data-theme-mood="dark"] .tl-app .tl-footer-main,
html.dark .tl-app .tl-footer-main {
  background: color-mix(in srgb, var(--tl-bg-dark) 82%, #000000 18%);
  border-top-color: var(--tl-card-border);
}

/* ==========================================================================
   LIGHT MOOD SUPPORT (CRISP LUMINOUS DAYLIGHT OVERHAUL)
   ========================================================================== */
:root[data-theme-mood="light"] .tl-app,
:root[data-theme-mood="light"] .demo-canvas .tl-app,
html.light .tl-app,
html.light .demo-canvas .tl-app {
  --tl-bg-dark: var(--theme-bg-base, #f8fafc);
  --tl-bg-surface: var(--theme-bg-surface, #ffffff);
  --tl-bg-card: var(--theme-bg-surface, #ffffff);
  --tl-bg-card-hover: var(--theme-bg-card-hover, #f1f5f9);
  --tl-card-border: var(--theme-border, #e2e8f0);
  --tl-card-border-glow: rgba(79, 70, 229, 0.35);

  --tl-indigo: #4f46e5;
  --tl-indigo-light: #4338ca;
  --tl-indigo-dark: #3730a3;
  --tl-emerald: #059669;
  --tl-emerald-light: #047857;
  --tl-emerald-dark: #065f46;
  --tl-amber: #b45309;
  --tl-purple: #7c3aed;

  --tl-text-white: var(--theme-text-primary, #0f172a);
  --tl-text-light: var(--theme-text-secondary, #334155);
  --tl-text-muted: var(--theme-text-muted, #475569);
  --tl-text-dim: #64748b;

  --tl-glow-primary: 0 12px 30px rgba(79, 70, 229, 0.12);
  --tl-glow-emerald: 0 12px 28px rgba(5, 150, 105, 0.12);
  --tl-shadow-card: 0 10px 28px -8px rgba(15, 23, 42, 0.08);

  background-color: var(--tl-bg-dark);
  color: var(--tl-text-light);
  color-scheme: light;
  background-image:
    radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.08) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(16, 185, 129, 0.07) 0px, transparent 50%);
}

/* Light Mood: Floating Island Header & Mobile Drawer */
:root[data-theme-mood="light"] .tl-app .tl-island-inner,
html.light .tl-app .tl-island-inner {
  background: rgba(255, 255, 255, 0.92) !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08) !important;
}

:root[data-theme-mood="light"] .tl-app .tl-header-island.is-scrolled .tl-island-inner,
html.light .tl-app .tl-header-island.is-scrolled .tl-island-inner {
  background: rgba(255, 255, 255, 0.98) !important;
  border-color: rgba(79, 70, 229, 0.28) !important;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.12) !important;
}

:root[data-theme-mood="light"] .tl-app .tl-brand-name,
html.light .tl-app .tl-brand-name {
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-live-badge,
html.light .tl-app .tl-live-badge {
  background: #ecfdf5;
  border-color: #a7f3d0;
  color: #047857;
}

:root[data-theme-mood="light"] .tl-app .tl-pulse-dot,
html.light .tl-app .tl-pulse-dot {
  background: #10b981;
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.55);
}

:root[data-theme-mood="light"] .tl-app .tl-nav-island-item,
html.light .tl-app .tl-nav-island-item {
  color: #475569;
}

:root[data-theme-mood="light"] .tl-app .tl-nav-island-item:hover,
html.light .tl-app .tl-nav-island-item:hover {
  color: #0f172a;
  background: #f1f5f9;
}

:root[data-theme-mood="light"] .tl-app .tl-nav-island-item.is-active,
html.light .tl-app .tl-nav-island-item.is-active {
  color: var(--tl-indigo);
  background: #eef2ff;
  border-color: #c7d2fe;
}

:root[data-theme-mood="light"] .tl-app .tl-compare-btn-pill,
html.light .tl-app .tl-compare-btn-pill {
  background: #f5f3ff;
  color: #6d28d9;
  border-color: #ddd6fe;
}

:root[data-theme-mood="light"] .tl-app .tl-btn-glass,
html.light .tl-app .tl-btn-glass {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-btn-glass:hover,
html.light .tl-app .tl-btn-glass:hover {
  background: #eef2ff;
  border-color: var(--tl-indigo);
  color: var(--tl-indigo);
}

:root[data-theme-mood="light"] .tl-app .tl-menu-pill-btn,
html.light .tl-app .tl-menu-pill-btn,
:root[data-theme-mood="light"] .tl-app .tl-close-drawer-btn,
html.light .tl-app .tl-close-drawer-btn,
:root[data-theme-mood="light"] .tl-app .tl-modal-close,
html.light .tl-app .tl-modal-close {
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-mobile-overlay,
html.light .tl-app .tl-mobile-overlay,
:root[data-theme-mood="light"] .tl-app .tl-modal-backdrop,
html.light .tl-app .tl-modal-backdrop {
  background: rgba(15, 23, 42, 0.45);
}

:root[data-theme-mood="light"] .tl-app .tl-mobile-panel-header,
html.light .tl-app .tl-mobile-panel-header {
  border-bottom-color: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-mobile-nav-link,
html.light .tl-app .tl-mobile-nav-link {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-mobile-nav-link:hover,
html.light .tl-app .tl-mobile-nav-link:hover {
  background: #eef2ff;
  border-color: #c7d2fe;
  color: var(--tl-indigo);
}

/* Light Mood: Hero Section & Floating Glass Cards */
:root[data-theme-mood="light"] .tl-app .tl-badge-future,
html.light .tl-app .tl-badge-future {
  background: #eef2ff;
  border-color: #c7d2fe;
  color: var(--tl-indigo);
}

:root[data-theme-mood="light"] .tl-app .tl-badge-glow-dot,
html.light .tl-app .tl-badge-glow-dot {
  background: var(--tl-indigo);
  box-shadow: 0 0 8px rgba(79, 70, 229, 0.45);
}

:root[data-theme-mood="light"] .tl-app .tl-hero-headline,
html.light .tl-app .tl-hero-headline,
:root[data-theme-mood="light"] .tl-app .tl-section-title,
html.light .tl-app .tl-section-title,
:root[data-theme-mood="light"] .tl-app .tl-loop-card h3,
html.light .tl-app .tl-loop-card h3,
:root[data-theme-mood="light"] .tl-app .tl-tutor-name,
html.light .tl-app .tl-tutor-name,
:root[data-theme-mood="light"] .tl-app .tl-tutor-price-tag strong,
html.light .tl-app .tl-tutor-price-tag strong,
:root[data-theme-mood="light"] .tl-app .tl-sim-left-controls h3,
html.light .tl-app .tl-sim-left-controls h3,
:root[data-theme-mood="light"] .tl-app .tl-board-student strong,
html.light .tl-app .tl-board-student strong,
:root[data-theme-mood="light"] .tl-app .tl-tl-top strong,
html.light .tl-app .tl-tl-top strong,
:root[data-theme-mood="light"] .tl-app .tl-matrix-title,
html.light .tl-app .tl-matrix-title,
:root[data-theme-mood="light"] .tl-app .tl-rev-author strong,
html.light .tl-app .tl-rev-author strong,
:root[data-theme-mood="light"] .tl-app .tl-price-tier,
html.light .tl-app .tl-price-tier,
:root[data-theme-mood="light"] .tl-app .tl-price-num strong,
html.light .tl-app .tl-price-num strong,
:root[data-theme-mood="light"] .tl-app .tl-faq-q,
html.light .tl-app .tl-faq-q,
:root[data-theme-mood="light"] .tl-app .tl-modal-top h2,
html.light .tl-app .tl-modal-top h2,
:root[data-theme-mood="light"] .tl-app .tl-booking-success h3,
html.light .tl-app .tl-booking-success h3,
:root[data-theme-mood="light"] .tl-app .tl-profile-details h2,
html.light .tl-app .tl-profile-details h2,
:root[data-theme-mood="light"] .tl-app .tl-profile-details h4,
html.light .tl-app .tl-profile-details h4,
:root[data-theme-mood="light"] .tl-app .tl-compare-item-card h3,
html.light .tl-app .tl-compare-item-card h3,
:root[data-theme-mood="light"] .tl-app .tl-compare-rate,
html.light .tl-app .tl-compare-rate,
:root[data-theme-mood="light"] .tl-app .tl-footer-links-col h4,
html.light .tl-app .tl-footer-links-col h4,
:root[data-theme-mood="light"] .tl-app .tl-footer-newsletter-col h4,
html.light .tl-app .tl-footer-newsletter-col h4 {
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-gradient-glow,
html.light .tl-app .tl-gradient-glow {
  background: linear-gradient(135deg, #4338ca 0%, #4f46e5 45%, #059669 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: none;
}

:root[data-theme-mood="light"] .tl-app .tl-goal-chip,
html.light .tl-app .tl-goal-chip {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #1e293b;
}

:root[data-theme-mood="light"] .tl-app .tl-goal-chip:hover,
html.light .tl-app .tl-goal-chip:hover,
:root[data-theme-mood="light"] .tl-app .tl-goal-chip.active,
html.light .tl-app .tl-goal-chip.active {
  background: #eef2ff;
  border-color: var(--tl-indigo);
  color: var(--tl-indigo);
}

:root[data-theme-mood="light"] .tl-app .tl-glass-art-card,
html.light .tl-app .tl-glass-art-card {
  box-shadow: 0 22px 50px rgba(15, 23, 42, 0.14);
}

:root[data-theme-mood="light"] .tl-app .tl-art-gradient-overlay,
html.light .tl-app .tl-art-gradient-overlay {
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.02) 0%, rgba(15, 23, 42, 0.35) 100%);
}

:root[data-theme-mood="light"] .tl-app .tl-card-float-top,
html.light .tl-app .tl-card-float-top,
:root[data-theme-mood="light"] .tl-app .tl-card-float-bottom,
html.light .tl-app .tl-card-float-bottom {
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.12) !important;
}

:root[data-theme-mood="light"] .tl-app .tl-float-icon-wrap,
html.light .tl-app .tl-float-icon-wrap {
  background: #ecfdf5;
  color: #059669;
}

:root[data-theme-mood="light"] .tl-app .tl-float-progress-track,
html.light .tl-app .tl-float-progress-track {
  background: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-status-online,
html.light .tl-app .tl-status-online {
  border-color: #ffffff;
}

:root[data-theme-mood="light"] .tl-app .tl-float-tutor-info span,
html.light .tl-app .tl-float-tutor-info span {
  color: #047857;
}

/* Light Mood: Semantic Accent Restoration (overrides global strong rule cleanly) */
:root[data-theme-mood="light"] .demo-canvas .tl-app .text-emerald,
:root[data-theme-mood="light"] .tl-app .text-emerald,
html.light .demo-canvas .tl-app .text-emerald,
html.light .tl-app .text-emerald,
:root[data-theme-mood="light"] .demo-canvas .tl-app .tl-slider-highlight,
:root[data-theme-mood="light"] .tl-app .tl-slider-highlight,
html.light .demo-canvas .tl-app .tl-slider-highlight,
html.light .tl-app .tl-slider-highlight {
  color: #047857;
}

:root[data-theme-mood="light"] .demo-canvas .tl-app .text-indigo,
:root[data-theme-mood="light"] .tl-app .text-indigo,
html.light .demo-canvas .tl-app .text-indigo,
html.light .tl-app .text-indigo {
  color: var(--tl-indigo);
}

:root[data-theme-mood="light"] .demo-canvas .tl-app .text-amber,
:root[data-theme-mood="light"] .tl-app .text-amber,
html.light .demo-canvas .tl-app .text-amber,
html.light .tl-app .text-amber {
  color: #b45309;
}

:root[data-theme-mood="light"] .demo-canvas .tl-app .text-purple,
:root[data-theme-mood="light"] .tl-app .text-purple,
html.light .demo-canvas .tl-app .text-purple,
html.light .tl-app .text-purple {
  color: #7c3aed;
}

/* Light Mood: Loop Method Icon Boxes & Hover Shadows */
:root[data-theme-mood="light"] .tl-app .tl-loop-icon-box.bg-purple,
html.light .tl-app .tl-loop-icon-box.bg-purple {
  background: #f5f3ff;
  color: #7c3aed;
}

:root[data-theme-mood="light"] .tl-app .tl-loop-icon-box.bg-emerald,
html.light .tl-app .tl-loop-icon-box.bg-emerald {
  background: #ecfdf5;
  color: #059669;
}

:root[data-theme-mood="light"] .tl-app .tl-loop-icon-box.bg-indigo,
html.light .tl-app .tl-loop-icon-box.bg-indigo {
  background: #eef2ff;
  color: #4f46e5;
}

:root[data-theme-mood="light"] .tl-app .tl-loop-icon-box.bg-amber,
html.light .tl-app .tl-loop-icon-box.bg-amber {
  background: #fffbeb;
  color: #b45309;
}

:root[data-theme-mood="light"] .tl-app .tl-loop-card:hover,
html.light .tl-app .tl-loop-card:hover,
:root[data-theme-mood="light"] .tl-app .tl-tutor-card:hover,
html.light .tl-app .tl-tutor-card:hover {
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.1);
}

/* Light Mood: Marketplace Filters & Tutor Cards */
:root[data-theme-mood="light"] .tl-app .tl-cat-btn,
html.light .tl-app .tl-cat-btn {
  background: #ffffff;
  border-color: #e2e8f0;
  color: #475569;
}

:root[data-theme-mood="light"] .tl-app .tl-cat-btn:hover,
html.light .tl-app .tl-cat-btn:hover {
  background: #f1f5f9;
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-cat-btn.active,
html.light .tl-app .tl-cat-btn.active {
  background: var(--tl-indigo);
  border-color: var(--tl-indigo);
  color: var(--tl-accent-contrast, #ffffff);
  box-shadow: 0 6px 16px rgba(79, 70, 229, 0.25);
}

:root[data-theme-mood="light"] .tl-app .tl-price-slider-pill,
html.light .tl-app .tl-price-slider-pill,
:root[data-theme-mood="light"] .tl-app .tl-toggle-available-pill,
html.light .tl-app .tl-toggle-available-pill,
:root[data-theme-mood="light"] .tl-app .tl-search-input-wrap input,
html.light .tl-app .tl-search-input-wrap input {
  background: #ffffff !important;
  border-color: #cbd5e1 !important;
  color: #0f172a !important;
}

:root[data-theme-mood="light"] .tl-app .tl-tutor-header,
html.light .tl-app .tl-tutor-header {
  background: #f8fafc;
  border-bottom-color: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-verified-check-badge,
html.light .tl-app .tl-verified-check-badge {
  border-color: #ffffff;
}

:root[data-theme-mood="light"] .tl-app .tl-sub-badge,
html.light .tl-app .tl-sub-badge {
  background: #f1f5f9;
  border-color: #e2e8f0;
  color: #334155;
}

:root[data-theme-mood="light"] .tl-app .tl-proof-badge-box,
html.light .tl-app .tl-proof-badge-box,
:root[data-theme-mood="light"] .tl-app .tl-profile-boost-box,
html.light .tl-app .tl-profile-boost-box {
  background: #fffbeb;
  border-color: #fcd34d;
  color: #92400e;
}

:root[data-theme-mood="light"] .tl-app .tl-tutor-card-actions,
html.light .tl-app .tl-tutor-card-actions {
  background: #f8fafc;
  border-top-color: #e2e8f0;
}

/* Light Mood: Simulator, Comparison Matrix, Reviews, Pricing, FAQ */
:root[data-theme-mood="light"] .tl-app .tl-simulator-section,
html.light .tl-app .tl-simulator-section {
  background: linear-gradient(180deg, #f1f5f9 0%, #f8fafc 100%);
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-sim-card-wrapper,
html.light .tl-app .tl-sim-card-wrapper {
  border-color: #cbd5e1;
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .tl-app .tl-sim-left-controls,
html.light .tl-app .tl-sim-left-controls {
  border-right-color: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-metric-box-glow,
html.light .tl-app .tl-metric-box-glow {
  background: #f8fafc;
  border-color: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-sim-right-board,
html.light .tl-app .tl-sim-right-board {
  background: #f8fafc !important;
}

:root[data-theme-mood="light"] .tl-app .tl-board-top,
html.light .tl-app .tl-board-top {
  border-bottom-color: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-tl-item,
html.light .tl-app .tl-tl-item {
  background: #ffffff;
  border-color: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-tl-item.is-done,
html.light .tl-app .tl-tl-item.is-done {
  border-color: #6ee7b7;
}

:root[data-theme-mood="light"] .tl-app .tl-tl-circle,
html.light .tl-app .tl-tl-circle {
  background: #f1f5f9;
  color: #475569;
}

:root[data-theme-mood="light"] .tl-app .is-done .tl-tl-circle,
html.light .tl-app .is-done .tl-tl-circle {
  background: #059669;
  color: #ffffff;
}

:root[data-theme-mood="light"] .tl-app .is-current .tl-tl-circle,
html.light .tl-app .is-current .tl-tl-circle {
  background: #f59e0b;
  color: #ffffff;
}

:root[data-theme-mood="light"] .tl-app .tl-matrix-col.tutorloop-way,
html.light .tl-app .tl-matrix-col.tutorloop-way {
  border-color: var(--tl-emerald) !important;
  box-shadow: 0 18px 40px rgba(5, 150, 105, 0.12);
}

:root[data-theme-mood="light"] .tl-app .tl-rev-badge,
html.light .tl-app .tl-rev-badge,
:root[data-theme-mood="light"] .tl-app .tl-verified-profile-pill,
html.light .tl-app .tl-verified-profile-pill {
  background: #ecfdf5;
  color: #047857;
}

:root[data-theme-mood="light"] .tl-app .tl-rev-stars,
html.light .tl-app .tl-rev-stars {
  color: #d97706;
}

:root[data-theme-mood="light"] .tl-app .tl-price-card.popular,
html.light .tl-app .tl-price-card.popular {
  box-shadow: 0 20px 44px rgba(79, 70, 229, 0.14);
}

/* Light Mood: Bottom CTA, Footer & Modals */
:root[data-theme-mood="light"] .tl-app .tl-bottom-cta,
html.light .tl-app .tl-bottom-cta {
  background: linear-gradient(135deg, #eef2ff 0%, #ecfdf5 100%);
  border-top: 1px solid #c7d2fe;
  border-bottom: 1px solid #c7d2fe;
}

:root[data-theme-mood="light"] .tl-app .tl-bottom-cta-text h2,
html.light .tl-app .tl-bottom-cta-text h2 {
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-bottom-cta-text p,
html.light .tl-app .tl-bottom-cta-text p {
  color: #334155;
}

:root[data-theme-mood="light"] .tl-app .tl-footer-legal,
html.light .tl-app .tl-footer-legal {
  border-top-color: #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-input-group select option,
html.light .tl-app .tl-input-group select option {
  background: #ffffff;
  color: #0f172a;
}

:root[data-theme-mood="light"] .tl-app .tl-success-card-summary,
html.light .tl-app .tl-success-card-summary,
:root[data-theme-mood="light"] .tl-app .tl-profile-stats-box div,
html.light .tl-app .tl-profile-stats-box div,
:root[data-theme-mood="light"] .tl-app .tl-compare-item-card,
html.light .tl-app .tl-compare-item-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

:root[data-theme-mood="light"] .tl-app .tl-compare-prop,
html.light .tl-app .tl-compare-prop {
  border-top-color: #e2e8f0;
}

/* ==========================================================================
   THEME SELECTOR INTEGRATION (PRESETS, BRAND COLORS, CUSTOM THEMES & BG MODES)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .tl-app {
  --tl-indigo: var(--theme-accent-primary, #6366f1);
  --tl-indigo-light: var(--theme-accent-primary, #818cf8);
  --tl-indigo-dark: var(--theme-accent-primary-hover, #4338ca);
  --tl-emerald: var(--theme-accent-secondary, #10b981);
  --tl-emerald-light: var(--theme-accent-secondary, #34d399);
  --tl-emerald-dark: var(--theme-accent-secondary-hover, var(--theme-accent-secondary, #059669));
  --tl-accent-contrast: var(--theme-accent-contrast, #ffffff);
  --tl-card-border-glow: color-mix(in srgb, var(--theme-accent-primary, #6366f1) 45%, transparent);
  --tl-glow-primary: 0 0 24px var(--theme-accent-glow, rgba(99, 102, 241, 0.35));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-brand-icon,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-btn-glow,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-float-progress-fill {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  color: var(--theme-accent-contrast, #ffffff);
  box-shadow: 0 6px 20px var(--theme-accent-glow, rgba(99, 102, 241, 0.35));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-gradient-glow {
  background: var(--theme-accent-gradient, linear-gradient(135deg, var(--theme-accent-primary), var(--theme-accent-secondary)));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-cat-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-pop-banner,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-board-avatar,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-winner-ribbon,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-btn-float-book {
  background: var(--theme-accent-primary);
  border-color: var(--theme-accent-primary);
  color: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-nav-island-item.is-active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-badge-future,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-goal-chip.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .tl-app .tl-goal-chip:hover {
  background: var(--theme-accent-primary-light, rgba(99, 102, 241, 0.16));
  border-color: color-mix(in srgb, var(--theme-accent-primary) 42%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .tl-app,
:root[data-theme-preset]:not([data-theme-preset="original"]).dark .tl-app {
  --tl-indigo-light: color-mix(in srgb, var(--theme-accent-primary, #818cf8) 80%, #ffffff);
  --tl-emerald-light: color-mix(in srgb, var(--theme-accent-secondary, #34d399) 82%, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .tl-app .tl-bottom-cta,
:root[data-theme-preset]:not([data-theme-preset="original"]).dark .tl-app .tl-bottom-cta {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--theme-accent-primary, #4f46e5) 32%, var(--tl-bg-dark)) 0%,
    var(--tl-bg-surface) 100%
  );
}

/* Custom Background & Immersive Light Surface Harmony */
:root[data-theme-bg-mode="custom"] .tl-app,
:root[data-theme-bg-mode="custom"] .demo-canvas .tl-app,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .tl-app,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .demo-canvas .tl-app {
  --tl-bg-dark: var(--theme-bg-base);
  --tl-bg-surface: var(--theme-bg-surface);
  --tl-bg-card: var(--theme-bg-surface);
  --tl-card-border: var(--theme-border);
  background-color: var(--theme-bg-base);
  color: var(--theme-text-primary);
}

:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .tl-app .tl-simulator-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .tl-app .tl-bottom-cta,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .tl-app .tl-simulator-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .tl-app .tl-bottom-cta {
  background: var(--theme-bg-card, var(--theme-bg-base));
}
`;
