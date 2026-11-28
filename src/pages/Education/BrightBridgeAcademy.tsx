import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Users,
  Calendar,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Calculator,
  Building2,
  Sparkles,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

// WebP Image Imports
import heroImage from "../../assets/optimized/education/brightbridge/hero.webp";
import campusImage from "../../assets/optimized/education/brightbridge/brightbridge-campus.webp";
import studentsImage from "../../assets/optimized/education/brightbridge/brightbridge-students.webp";
import admissionsImage from "../../assets/optimized/education/brightbridge/brightbridge-admissions.webp";
import facultyImage from "../../assets/optimized/education/brightbridge/brightbridge-faculty.webp";
import artsImage from "../../assets/optimized/education/brightbridge/arts.webp";

const navItems = [
  { id: "bb-about", label: "Academy Overview", shortLabel: "Overview", icon: Building2 },
  { id: "bb-divisions", label: "Divisions & Curriculum", shortLabel: "Curriculum", icon: BookOpen },
  { id: "bb-calculator", label: "Tuition Estimator", shortLabel: "Tuition", icon: Calculator },
  { id: "bb-admissions", label: "Admissions Timeline", shortLabel: "Admissions", icon: Calendar },
  { id: "bb-faculty", label: "Faculty Directory", shortLabel: "Faculty", icon: Users },
  { id: "bb-faq", label: "FAQ & Inquiries", shortLabel: "FAQ", icon: HelpCircle },
];

const divisionTabs = [
  {
    id: "lower",
    tabLabel: "Lower School (PK–5)",
    title: "Lower School & Primary Foundation",
    tagline:
      "Cultivating curiosity, foundational literacy, character, and mathematical reasoning.",
    img: studentsImage,
    grades: "PK–5",
    ratio: "7:1 Student-Teacher Ratio",
    bullet1: "Phonics, inquiry-based reading, and creative storytelling",
    bullet2: "Singapore Math methods and hands-on science discovery labs",
    bullet3: "Character education, mindfulness, and collaborative play",
  },
  {
    id: "middle",
    tabLabel: "Middle School (6–8)",
    title: "Middle School Scholars Program",
    tagline:
      "Bridging foundational knowledge with independent critical thinking and research.",
    img: campusImage,
    grades: "Grades 6–8",
    ratio: "8:1 Student-Teacher Ratio",
    bullet1: "Interdisciplinary STEM humanities and analytical essay writing",
    bullet2: "Robotics, competitive math team, and debate society",
    bullet3: "Advisory program supporting adolescent wellness and leadership",
  },
  {
    id: "upper",
    tabLabel: "Upper Prep & AP (9–12)",
    title: "Upper School & College Prep Honors",
    tagline:
      "Rigorous academic preparation featuring 22 AP courses and 1-on-1 college counseling.",
    img: admissionsImage,
    grades: "Grades 9–12",
    ratio: "8:1 Student-Teacher Ratio",
    bullet1: "22 Advanced Placement (AP) courses & post-AP capstone seminars",
    bullet2: "100% University acceptance rate to top global four-year institutions",
    bullet3: "Individualized 4-year college guidance starting in 9th grade",
  },
  {
    id: "stem-arts",
    tabLabel: "STEM & Arts Conservatory",
    title: "STEM Innovation & Performing Arts Conservatory",
    tagline:
      "State-of-the-art digital media suites, orchestral halls, and biotechnology labs.",
    img: artsImage,
    grades: "All Divisions",
    ratio: "Specialized Master Faculty",
    bullet1: "Gene editing, robotics, and astrophysics research labs",
    bullet2: "Full orchestral hall, theater blackbox, and digital pottery studio",
    bullet3: "Annual global arts exhibition and STEM symposium presentation",
  },
];

const admissionsTimeline = [
  {
    step: "01",
    date: "SEPTEMBER – NOVEMBER",
    title: "Inquiry & Digital Prospectus",
    desc: "Request our digital viewbook and curriculum guide to explore grade divisions and academy values.",
  },
  {
    step: "02",
    date: "OCTOBER – DECEMBER",
    title: "Guided Campus Tour & Open House",
    desc: "Experience our classrooms, laboratories, and arts center during an Admissions Open House.",
  },
  {
    step: "03",
    date: "BY JANUARY 15TH",
    title: "Application & Transcript Records",
    desc: "Submit student academic transcript records, teacher evaluation forms, and student family essay.",
  },
  {
    step: "04",
    date: "JANUARY",
    title: "Student Shadow Visit Day",
    desc: "Applicants spend a full shadow day attending classes alongside a BrightBridge student ambassador.",
  },
  {
    step: "05",
    date: "FEBRUARY",
    title: "Family Interview",
    desc: "Meet with our Admissions Committee to align educational aspirations and extracurricular goals.",
  },
  {
    step: "06",
    date: "MARCH 10TH",
    title: "Decision & Financial Grant Award",
    desc: "Notification decisions released alongside merit scholarship awards and financial aid packages.",
  },
];

const facultyMembers = [
  {
    name: "Dr. Laura Mitchell",
    role: "Head of School",
    degree: "Ph.D. Educational Leadership, Columbia University",
    bio: "Over 20 years leading premier independent college preparatory academies.",
  },
  {
    name: "James Parker",
    role: "Chair of Mathematics & Computer Science",
    degree: "M.S. Applied Mathematics, MIT",
    bio: "Directs our advanced calculus and competitive algorithm research teams.",
  },
  {
    name: "Emily Chen",
    role: "Dean of Science & Innovation",
    degree: "M.S. Molecular Genetics, Stanford University",
    bio: "Guides student research projects presenting at national STEM symposiums.",
  },
];

const faqs = [
  {
    q: "What makes BrightBridge Academy's curriculum unique?",
    a: "We blend classical academic rigor with modern STEM innovation, maintaining an 8:1 student-to-faculty ratio and 22 Advanced Placement courses.",
  },
  {
    q: "How does the financial aid process work?",
    a: "We are committed to socio-economic diversity. Over 28% of families receive need-based tuition assistance evaluated confidentially.",
  },
  {
    q: "What is the college placement track record?",
    a: "100% of BrightBridge graduates are accepted into four-year universities, with 88% matriculating into Tier-1 research universities and liberal arts colleges.",
  },
  {
    q: "How can parents schedule a campus tour?",
    a: "You can book a private campus tour directly through our website or contact our Admissions Office at (800) 555-BRIGHT.",
  },
];

export function BrightBridgeAcademy() {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("bb-about");
  const [activeTab, setActiveTab] = useState("lower");
  const [incomeRange, setIncomeRange] = useState<number>(120000);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [tourBooked, setTourBooked] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      if (window.scrollY < 180) {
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

      const offset = window.scrollY + 180;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= offset) {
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
    setActiveNav(id);
    if (id === "bb-top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
      const headerOffset = isMobile ? 64 : 24;
      const topOffset =
        element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: "smooth" });
    }
  };

  // Tuition Calculation logic
  const calculateEstimatedTuition = () => {
    const baseTuition = 28500;
    if (incomeRange < 80000) return baseTuition * 0.25;
    if (incomeRange < 130000) return baseTuition * 0.5;
    if (incomeRange < 180000) return baseTuition * 0.75;
    return baseTuition;
  };

  const selectedDivision =
    divisionTabs.find((d) => d.id === activeTab) || divisionTabs[0];

  return (
    <div className="brightbridge-site" id="bb-top">
      <style>{pageStyles}</style>

      {/* 1. Desktop Left Vertical Sidebar Navbar (Visible >= 1024px) */}
      <aside className="bb-left-sidebar" aria-label="Desktop Navigation">
        <div className="bb-sidebar-top">
          <a
            href="#bb-top"
            className="bb-sidebar-brand"
            onClick={(e) => scrollTo(e, "bb-top")}
          >
            <div className="bb-monogram-shield">BB</div>
            <div className="bb-brand-text">
              <span className="bb-brand-name-text">BRIGHTBRIDGE</span>
              <span className="bb-brand-sub-text">ACADEMY EST. 1988</span>
            </div>
          </a>
          <div className="bb-sidebar-badge">Classical College Prep</div>
        </div>

        <nav className="bb-sidebar-nav" aria-label="Section Navigation">
          <div className="bb-sidebar-nav-title">SECTIONS &amp; DIRECTORY</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`bb-sidebar-link ${isActive ? "active" : ""}`}
                onClick={(e) => scrollTo(e, item.id)}
              >
                <div className="bb-sidebar-icon-wrap">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="bb-sidebar-label">{item.label}</span>
                {isActive && <span className="bb-sidebar-active-indicator" />}
              </a>
            );
          })}
        </nav>

        <div className="bb-sidebar-footer">
          <a
            href="#bb-admissions"
            className="bb-sidebar-cta"
            onClick={(e) => scrollTo(e, "bb-admissions")}
          >
            <span>Book Campus Tour</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <div className="bb-sidebar-contact">
            <span className="bb-contact-label">Admissions Hotline</span>
            <span className="bb-contact-val">(800) 555-BRIGHT</span>
          </div>
          <div className="bb-sidebar-motto">
            <em>Curiosity &amp; Character</em>
          </div>
        </div>
      </aside>

      {/* 2. Mobile Top Header (< 1024px) */}
      <header className={`bb-mobile-header ${scrolled ? "scrolled" : ""}`}>
        <div className="bb-mobile-header-inner">
          <a
            href="#bb-top"
            className="bb-crest-brand"
            onClick={(e) => scrollTo(e, "bb-top")}
          >
            <div className="bb-monogram-shield bb-monogram-sm">BB</div>
            <h1 className="bb-brand-name">
              BRIGHTBRIDGE
              <span>ACADEMY EST. 1988</span>
            </h1>
          </a>

          <a
            href="#bb-admissions"
            className="bb-mobile-top-cta"
            onClick={(e) => scrollTo(e, "bb-admissions")}
          >
            <span>Tour</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </header>

      {/* 3. Mobile Fixed Bottom Navigation Bar (< 1024px) */}
      <nav className="bb-bottom-nav" aria-label="Mobile Bottom Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`bb-bottom-nav-item ${isActive ? "active" : ""}`}
              onClick={(e) => scrollTo(e, item.id)}
            >
              <div className="bb-bottom-icon-container">
                <Icon className="bb-bottom-icon" />
              </div>
              <span className="bb-bottom-label">{item.shortLabel}</span>
            </a>
          );
        })}
      </nav>

      {/* 4. Main Page Content Container */}
      <main className="bb-main-content">
        {/* Hero Magazine Cover Section */}
        <section className="bb-hero-editorial" id="bb-about">
          <div className="bb-editorial-wrap">
            <div className="bb-hero-magazine-grid">
              <div>
                <div className="bb-editorial-kicker">
                  <Sparkles className="w-4 h-4" />
                  INDEPENDENT COLLEGE PREPARATORY (PRE-K – 12TH)
                </div>

                <h2 className="bb-editorial-title">
                  Inspiring Intellectual <em>Curiosity &amp; Character</em>.
                </h2>

                <p className="bb-editorial-p">
                  At BrightBridge Academy, we prepare young minds for top global
                  universities through rigorous classical scholarship, advanced
                  STEM labs, and personalized mentorship.
                </p>

                <div className="bb-hero-actions">
                  <a
                    href="#bb-admissions"
                    className="bb-btn-gold"
                    onClick={(e) => scrollTo(e, "bb-admissions")}
                  >
                    Schedule Campus Visit
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#bb-calculator"
                    className="bb-btn-hero-outline"
                    onClick={(e) => scrollTo(e, "bb-calculator")}
                  >
                    <Calculator className="w-4 h-4 bb-panel-accent-icon" />
                    Tuition Estimator
                  </a>
                </div>
              </div>

              {/* Magazine Cover Frame */}
              <div className="bb-magazine-frame">
                <span className="bb-magazine-badge">ACADEMY JOURNAL 2026</span>
                <img
                  src={heroImage}
                  alt="BrightBridge Academy Historic Campus"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Statistical HUD Band */}
        <section className="bb-editorial-stats-band">
          <div className="bb-editorial-wrap">
            <div className="bb-stats-flex">
              <div className="bb-stat-item">
                <span className="bb-stat-number">100%</span>
                <span className="bb-stat-label">College Acceptance</span>
              </div>

              <div className="bb-stat-item">
                <span className="bb-stat-number">8 : 1</span>
                <span className="bb-stat-label">Student-Faculty Ratio</span>
              </div>

              <div className="bb-stat-item">
                <span className="bb-stat-number">22 AP</span>
                <span className="bb-stat-label">
                  Advanced Placement Courses
                </span>
              </div>

              <div className="bb-stat-item">
                <span className="bb-stat-number">28%</span>
                <span className="bb-stat-label">Receive Financial Aid</span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Academic Divisions Tabs */}
        <section id="bb-divisions" className="bb-section-padded bb-bg-parchment">
          <div className="bb-editorial-wrap">
            <div className="bb-editorial-heading">
              <span className="bb-editorial-sub">ACADEMIC DIVISIONS</span>
              <h2 className="bb-editorial-main-title">
                Pathways to University Excellence
              </h2>
            </div>

            {/* Division Selector Tabs */}
            <div className="bb-divisions-tabs">
              {divisionTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`bb-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.tabLabel}
                </button>
              ))}
            </div>

            {/* Tab Content Display */}
            <div className="bb-division-feature-card">
              <div className="bb-division-card-body">
                <span className="bb-division-meta">
                  {selectedDivision.grades} • {selectedDivision.ratio}
                </span>
                <h3 className="bb-division-title">{selectedDivision.title}</h3>
                <p className="bb-division-tagline">{selectedDivision.tagline}</p>

                <ul className="bb-division-bullets">
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" />
                    <span>{selectedDivision.bullet1}</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" />
                    <span>{selectedDivision.bullet2}</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" />
                    <span>{selectedDivision.bullet3}</span>
                  </li>
                </ul>

                <a
                  href="#bb-admissions"
                  className="bb-division-link"
                  onClick={(e) => scrollTo(e, "bb-admissions")}
                >
                  Inquire About {selectedDivision.tabLabel}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="bb-division-card-img">
                <img
                  src={selectedDivision.img}
                  alt={selectedDivision.title}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Tuition & Financial Aid Section */}
        <section id="bb-calculator" className="bb-section-padded bb-bg-surface">
          <div className="bb-editorial-wrap">
            <div className="bb-editorial-heading">
              <span className="bb-editorial-sub">TUITION &amp; FINANCIAL AID</span>
              <h2 className="bb-editorial-main-title">
                Transparent Tuition &amp; Financial Aid
              </h2>
            </div>

            {/* Division Tuition Tiers Grid */}
            <div className="bb-tuition-tiers-grid">
              <div className="bb-tuition-tier-card">
                <span className="bb-tier-kicker">GRADES PK – 5</span>
                <h3 className="bb-tier-title">Lower School</h3>
                <p className="bb-tier-sub">
                  Primary foundation and inquiry labs.
                </p>

                <div className="bb-tier-price">
                  $22,500 <span>/ academic yr</span>
                </div>
                <p className="bb-tier-plan">
                  Available 10-month payment plan: $2,250/mo
                </p>

                <ul className="bb-tier-list">
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> 7:1
                    Student to Teacher Ratio
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> Textbooks
                    &amp; Learning Materials
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> Science
                    Discovery &amp; Robotics Labs
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> Morning
                    &amp; Afternoon After-care Option
                  </li>
                </ul>

                <a
                  href="#bb-admissions"
                  className="bb-tier-btn"
                  onClick={(e) => scrollTo(e, "bb-admissions")}
                >
                  Inquire for PK–5
                </a>
              </div>

              <div className="bb-tuition-tier-card featured">
                <span className="bb-featured-tag">MOST ENROLLED</span>
                <span className="bb-tier-kicker">GRADES 6 – 8</span>
                <h3 className="bb-tier-title">Middle School</h3>
                <p className="bb-tier-sub">
                  Independent research &amp; STEM logic labs.
                </p>

                <div className="bb-tier-price bb-tier-price-accent">
                  $25,800 <span>/ academic yr</span>
                </div>
                <p className="bb-tier-plan">
                  Available 10-month payment plan: $2,580/mo
                </p>

                <ul className="bb-tier-list">
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> 8:1
                    Student to Teacher Ratio
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" />{" "}
                    Competitive Debate &amp; Math Olympiad
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> Athletic
                    Center &amp; Performing Arts Access
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> Personal
                    1-on-1 Academic Advisor
                  </li>
                </ul>

                <a
                  href="#bb-admissions"
                  className="bb-tier-btn bb-tier-btn-featured"
                  onClick={(e) => scrollTo(e, "bb-admissions")}
                >
                  Inquire for Grades 6–8
                </a>
              </div>

              <div className="bb-tuition-tier-card">
                <span className="bb-tier-kicker">GRADES 9 – 12</span>
                <h3 className="bb-tier-title">Upper Prep &amp; AP</h3>
                <p className="bb-tier-sub">
                  22 AP Courses &amp; College Counseling.
                </p>

                <div className="bb-tier-price">
                  $28,500 <span>/ academic yr</span>
                </div>
                <p className="bb-tier-plan">
                  Available 10-month payment plan: $2,850/mo
                </p>

                <ul className="bb-tier-list">
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> 22
                    Advanced Placement (AP) Courses
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> 100%
                    University Placement Track
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> Dedicated
                    4-Year College Counselor
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 bb-gold-icon" /> Post-AP
                    Capstone Research Seminars
                  </li>
                </ul>

                <a
                  href="#bb-admissions"
                  className="bb-tier-btn"
                  onClick={(e) => scrollTo(e, "bb-admissions")}
                >
                  Inquire for Grades 9–12
                </a>
              </div>
            </div>

            {/* Calculator Box */}
            <div className="bb-calculator-box">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="bb-panel-kicker">
                    CONFIDENTIAL FINANCIAL GRANT PREVIEW
                  </span>
                  <h3 className="bb-panel-heading">
                    Interactive Financial Aid Estimator
                  </h3>
                  <p className="bb-panel-desc">
                    BrightBridge is committed to socio-economic accessibility.
                    Adjust your family&apos;s household annual income below to
                    calculate your estimated financial aid package.
                  </p>

                  <label htmlFor="bb-income-range" className="bb-range-label">
                    Household Annual Income: ${incomeRange.toLocaleString()}
                  </label>

                  <input
                    id="bb-income-range"
                    type="range"
                    min="40000"
                    max="250000"
                    step="10000"
                    value={incomeRange}
                    onChange={(e) => setIncomeRange(Number(e.target.value))}
                    className="bb-range-input"
                  />

                  <div className="bb-grant-note">
                    <ShieldCheck className="w-5 h-5 bb-panel-accent-icon flex-shrink-0" />
                    <span>
                      <strong>28% of enrolled families</strong> receive
                      need-based grant awards ranging from $5,000 to $21,000.
                    </span>
                  </div>
                </div>

                <div className="bb-calc-result-card">
                  <span className="bb-calc-result-kicker">
                    ESTIMATED NET TUITION AFTER GRANT
                  </span>
                  <div className="bb-calc-result-num">
                    ${calculateEstimatedTuition().toLocaleString()}{" "}
                    <span>/ academic yr</span>
                  </div>
                  <p className="bb-calc-result-savings">
                    Estimated Grant Reduction: $
                    {(28500 - calculateEstimatedTuition()).toLocaleString()} /
                    yr
                  </p>

                  <a
                    href="#bb-admissions"
                    className="bb-btn-gold bb-btn-full"
                    onClick={(e) => scrollTo(e, "bb-admissions")}
                  >
                    Submit Financial Aid Application
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Admissions Timeline Section */}
        <section
          id="bb-admissions"
          className="bb-section-padded bb-bg-contrast"
        >
          <div className="bb-editorial-wrap">
            <div className="bb-editorial-heading">
              <span className="bb-editorial-sub bb-editorial-sub-panel">
                ADMISSIONS TIMELINE
              </span>
              <h2 className="bb-editorial-main-title bb-title-panel">
                Six Steps to Joining BrightBridge
              </h2>
            </div>

            <div className="bb-timeline-grid">
              {/* Connected Vertical Stepper */}
              <div className="bb-timeline-stepper">
                {admissionsTimeline.map((item) => (
                  <div key={item.step} className="bb-timeline-node">
                    <div className="bb-node-num">{item.step}</div>
                    <div className="bb-node-content">
                      <span className="bb-node-date">{item.date}</span>
                      <h3 className="bb-node-title">{item.title}</h3>
                      <p className="bb-node-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Side-by-Side Campus Tour Card */}
              <div className="bb-tour-card">
                <div className="bb-tour-img-wrap">
                  <img src={admissionsImage} alt="Guided Campus Tour" />
                </div>

                <span className="bb-panel-kicker">
                  PERSONAL CAMPUS EXPERIENCE
                </span>
                <h3 className="bb-panel-heading">Book Your Campus Tour</h3>
                <p className="bb-panel-desc">
                  Guided campus tours run every Tuesday and Thursday morning.
                  Tour our STEM labs, libraries, and arts center with an
                  Admissions Ambassador.
                </p>

                {!tourBooked ? (
                  <button
                    type="button"
                    className="bb-btn-gold bb-btn-full"
                    onClick={() => setTourBooked(true)}
                  >
                    Schedule Tour Appointment
                  </button>
                ) : (
                  <div className="bb-tour-confirmed" role="status">
                    ✓ Tour Appointment Requested! Our Admissions Ambassador will
                    call within 24 hours.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Faculty Directory */}
        <section id="bb-faculty" className="bb-section-padded bb-bg-parchment">
          <div className="bb-editorial-wrap">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="bb-editorial-sub">FACULTY DIRECTORY</span>
                <h2 className="bb-editorial-main-title bb-faculty-heading">
                  Scholar-Mentors Committed to Excellence
                </h2>
                <p className="bb-faculty-lead">
                  Over 78% of BrightBridge faculty hold advanced master’s or
                  doctoral degrees, bringing university-level scholarship into
                  small-group classrooms.
                </p>

                <div className="bb-faculty-list">
                  {facultyMembers.map((member, idx) => (
                    <div key={idx} className="bb-faculty-card">
                      <h4 className="bb-faculty-name">{member.name}</h4>
                      <p className="bb-faculty-role">{member.role}</p>
                      <p className="bb-faculty-degree">{member.degree}</p>
                      <p className="bb-faculty-bio">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bb-magazine-frame">
                <img
                  src={facultyImage}
                  alt="Head of School Dr. Laura Mitchell and Faculty Seminar"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="bb-faq" className="bb-section-padded bb-bg-surface">
          <div className="bb-editorial-wrap bb-faq-wrap">
            <div className="bb-editorial-heading">
              <span className="bb-editorial-sub">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="bb-editorial-main-title">
                Admissions &amp; Academy Information
              </h2>
            </div>

            <div className="bb-faq-stack">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`bb-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      className="bb-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 bb-faq-chevron ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && <div className="bb-faq-answer">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Classical Footer */}
        <footer className="bb-footer">
          <div className="bb-editorial-wrap">
            <div className="bb-footer-grid">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="bb-monogram-shield bb-monogram-sm">BB</div>
                  <span className="bb-footer-brand">BRIGHTBRIDGE</span>
                </div>
                <p className="bb-footer-about">
                  An independent college preparatory academy for Pre-K through
                  12th Grade students.
                </p>
              </div>

              <div>
                <h4 className="bb-footer-heading">Divisions</h4>
                <ul className="bb-footer-links">
                  <li>
                    <a
                      href="#bb-divisions"
                      onClick={(e) => scrollTo(e, "bb-divisions")}
                    >
                      Lower School (PK–5)
                    </a>
                  </li>
                  <li>
                    <a
                      href="#bb-divisions"
                      onClick={(e) => scrollTo(e, "bb-divisions")}
                    >
                      Middle School (6–8)
                    </a>
                  </li>
                  <li>
                    <a
                      href="#bb-divisions"
                      onClick={(e) => scrollTo(e, "bb-divisions")}
                    >
                      Upper Prep (9–12)
                    </a>
                  </li>
                  <li>
                    <a
                      href="#bb-divisions"
                      onClick={(e) => scrollTo(e, "bb-divisions")}
                    >
                      STEM &amp; Arts Conservatory
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="bb-footer-heading">Admissions</h4>
                <ul className="bb-footer-links">
                  <li>
                    <a
                      href="#bb-admissions"
                      onClick={(e) => scrollTo(e, "bb-admissions")}
                    >
                      Inquire &amp; Tour
                    </a>
                  </li>
                  <li>
                    <a
                      href="#bb-calculator"
                      onClick={(e) => scrollTo(e, "bb-calculator")}
                    >
                      Tuition Estimator
                    </a>
                  </li>
                  <li>
                    <a
                      href="#bb-faculty"
                      onClick={(e) => scrollTo(e, "bb-faculty")}
                    >
                      Faculty Directory
                    </a>
                  </li>
                  <li>
                    <a href="#bb-faq" onClick={(e) => scrollTo(e, "bb-faq")}>
                      Admissions FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="bb-footer-heading">Admissions Office</h4>
                <p className="bb-footer-phone">(800) 555-BRIGHT</p>
                <p className="bb-footer-email">admissions@brightbridge.edu</p>
                <a
                  href="#bb-admissions"
                  className="bb-btn-gold bb-btn-sm"
                  onClick={(e) => scrollTo(e, "bb-admissions")}
                >
                  Book Campus Visit
                </a>
              </div>
            </div>

            <div className="bb-footer-bottom">
              © {new Date().getFullYear()} BrightBridge Academy. All rights
              reserved. Classical College Preparatory Education.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

const pageStyles = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,400;1,600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap');

/* BrightBridge Academy - Ivy League Editorial Design System (Original / Light / Dark / Preset / Custom) */

.brightbridge-site {
  /* Heritage Accent Tokens */
  --bb-accent:           #c59b27;
  --bb-accent-hover:     #b0861c;
  --bb-accent-light:     #e6c86e;
  --bb-accent-text:      #8c6911;
  --bb-accent-contrast:  #0b2b22;
  --bb-accent-soft:      rgba(197, 155, 39, 0.14);
  --bb-accent-border:    rgba(197, 155, 39, 0.38);
  --bb-crimson:          #7a0f1d;
  --bb-plan-text:        #047857;

  /* Author Original Light Content Surfaces */
  --bb-parchment:        #f5f2eb;
  --bb-surface:          #ffffff;
  --bb-card:             #ffffff;
  --bb-card-featured:    #fffdf7;
  --bb-card-muted:       #f8f6f0;
  --bb-border-subtle:    #e2dcd0;
  --bb-text-ink:         #121b18;
  --bb-text-secondary:   #34423d;
  --bb-text-muted:       #4e5a56;

  /* Standard Action Button on Light Cards */
  --bb-primary-btn-bg:       #0b2b22;
  --bb-primary-btn-hover:    #071f18;
  --bb-primary-btn-text:     #ffffff;

  /* Author Original Ivy Emerald Contrast Chrome & Sections (Sidebar, Hero, Stats, Calculator, Admissions, Footer) */
  --bb-chrome-bg:        linear-gradient(180deg, #0b2b22 0%, #08211a 52%, #051611 100%);
  --bb-chrome-solid:     rgba(11, 43, 34, 0.96);
  --bb-chrome-scrolled:  rgba(6, 25, 20, 0.98);
  --bb-chrome-border:    rgba(197, 155, 39, 0.3);
  --bb-chrome-text:      #f1f5f3;
  --bb-chrome-muted:     rgba(209, 220, 216, 0.72);
  --bb-chrome-item-bg:   rgba(255, 255, 255, 0.05);
  --bb-chrome-item-bdr:  rgba(255, 255, 255, 0.12);
  --bb-chrome-item-hov:  rgba(255, 255, 255, 0.13);
  --bb-chrome-footer-bg: rgba(0, 0, 0, 0.22);

  --bb-hero-bg:          linear-gradient(180deg, #0b2b22 0%, #061914 100%);
  --bb-panel-bg:         #0b2b22;
  --bb-panel-deep:       #051410;
  --bb-panel-card:       #051410;
  --bb-panel-border:     rgba(197, 155, 39, 0.34);
  --bb-panel-divider:    rgba(255, 255, 255, 0.12);
  --bb-panel-heading:    #ffffff;
  --bb-panel-text:       #d6e0dc;
  --bb-panel-muted:      #9bb0a9;
  --bb-panel-accent:     #d8ae38;
  --bb-panel-pass:       #34d399;
  --bb-panel-pass-bg:    rgba(6, 78, 59, 0.55);
  --bb-panel-pass-bdr:   rgba(52, 211, 153, 0.42);
  --bb-frame-bg:         #0a1713;

  background-color: var(--bb-parchment);
  color: var(--bb-text-ink);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  line-height: 1.65;
  overflow-x: clip;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.brightbridge-site * {
  box-sizing: border-box;
}

.brightbridge-site a {
  text-decoration: none;
  color: inherit;
}

.bb-editorial-wrap {
  width: min(1340px, calc(100% - 48px));
  margin-inline: auto;
}

@media (max-width: 640px) {
  .bb-editorial-wrap {
    width: calc(100% - 32px);
  }
}

/* ==========================================================================
   BRAND MONOGRAM & SHARED BUTTONS
   ========================================================================== */
.bb-crest-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.bb-monogram-shield {
  width: 36px;
  height: 40px;
  background: var(--bb-crimson);
  border: 1.5px solid var(--bb-accent);
  border-radius: 2px 2px 14px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bb-accent-light);
  font-family: 'Playfair Display', serif;
  font-weight: 800;
  font-size: 0.95rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.bb-monogram-sm {
  width: 28px;
  height: 32px;
  font-size: 0.72rem;
}

.bb-brand-name {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1rem;
  font-weight: 800;
  color: var(--bb-chrome-text);
  margin: 0;
  line-height: 1;
  letter-spacing: 0.04em;
}

.bb-brand-name span {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.54rem;
  font-weight: 700;
  color: var(--bb-panel-accent);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  margin-top: 3px;
}

.bb-btn-gold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--bb-accent);
  color: var(--bb-accent-contrast);
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 15px 28px;
  border-radius: 4px;
  border: 1px solid var(--bb-accent-border);
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.bb-btn-gold:hover {
  background: var(--bb-accent-hover);
  transform: translateY(-1px);
}

.bb-btn-sm {
  padding: 10px 18px;
  font-size: 0.74rem;
}

.bb-btn-full {
  width: 100%;
}

.bb-btn-hero-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: transparent;
  color: var(--bb-panel-heading);
  border: 1px solid var(--bb-panel-border);
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 15px 24px;
  border-radius: 4px;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.bb-btn-hero-outline:hover {
  background: var(--bb-chrome-item-hov);
  border-color: var(--bb-panel-accent);
}

.bb-panel-accent-icon {
  color: var(--bb-panel-accent);
}

.bb-gold-icon {
  color: var(--bb-accent-text);
  flex-shrink: 0;
}

/* ==========================================================================
   1. DESKTOP LEFT VERTICAL SIDEBAR (>= 1024px)
   ========================================================================== */
.bb-left-sidebar {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 270px;
  height: 100dvh;
  z-index: 1000;
  background: var(--bb-chrome-bg);
  border-right: 2px solid var(--bb-accent);
  box-shadow: 4px 0 30px rgba(0, 0, 0, 0.22);
  flex-direction: column;
  justify-content: space-between;
  overflow-y: auto;
  overscroll-behavior: contain;
  transition: background 0.25s ease, border-color 0.25s ease;
}

.bb-sidebar-top {
  padding: 24px 20px 18px;
  border-bottom: 1px solid var(--bb-chrome-border);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bb-sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bb-brand-text {
  display: flex;
  flex-direction: column;
}

.bb-brand-name-text {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--bb-chrome-text);
  line-height: 1.05;
  letter-spacing: 0.05em;
}

.bb-brand-sub-text {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.56rem;
  font-weight: 700;
  color: var(--bb-panel-accent);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-top: 3px;
}

.bb-sidebar-badge {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  padding: 3px 10px;
  background: var(--bb-accent-soft);
  border: 1px solid var(--bb-accent-border);
  border-radius: 20px;
  font-family: 'Outfit', sans-serif;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--bb-panel-accent);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.bb-sidebar-nav {
  padding: 18px 14px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.bb-sidebar-nav-title {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.62rem;
  font-weight: 700;
  color: var(--bb-panel-accent);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: 0 10px 8px;
}

.bb-sidebar-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  color: var(--bb-chrome-text);
  font-family: 'Outfit', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  background: var(--bb-chrome-item-bg);
  border: 1px solid var(--bb-chrome-item-bdr);
}

.bb-sidebar-label {
  color: var(--bb-chrome-text);
}

.bb-sidebar-icon-wrap {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  background: var(--bb-chrome-item-bg);
  border: 1px solid var(--bb-chrome-item-bdr);
  display: grid;
  place-items: center;
  color: var(--bb-chrome-text);
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.bb-sidebar-link:hover {
  background: var(--bb-chrome-item-hov);
  border-color: var(--bb-accent-border);
  transform: translateX(2px);
}

.bb-sidebar-link:hover .bb-sidebar-icon-wrap {
  background: var(--bb-accent-soft);
  border-color: var(--bb-accent-border);
  color: var(--bb-panel-accent);
}

.bb-sidebar-link.active {
  background: var(--bb-accent-soft);
  border: 1px solid var(--bb-accent);
}

.bb-sidebar-link.active .bb-sidebar-label {
  font-weight: 800;
}

.bb-sidebar-link.active .bb-sidebar-icon-wrap {
  background: var(--bb-accent);
  color: var(--bb-accent-contrast);
  border-color: var(--bb-accent);
}

.bb-sidebar-active-indicator {
  position: absolute;
  right: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bb-accent);
}

.bb-sidebar-footer {
  padding: 18px 16px 20px;
  border-top: 1px solid var(--bb-chrome-border);
  background: var(--bb-chrome-footer-bg);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bb-sidebar-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  background: var(--bb-accent);
  color: var(--bb-accent-contrast);
  font-family: 'Outfit', sans-serif;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 6px;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.bb-sidebar-cta:hover {
  background: var(--bb-accent-hover);
  transform: translateY(-1px);
}

.bb-sidebar-contact {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 8px;
  background: var(--bb-chrome-item-bg);
  border-radius: 4px;
  border: 1px solid var(--bb-chrome-item-bdr);
}

.bb-contact-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.58rem;
  color: var(--bb-chrome-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.bb-contact-val {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--bb-chrome-text);
}

.bb-sidebar-motto {
  text-align: center;
  font-family: 'Playfair Display', serif;
  font-size: 0.76rem;
  color: var(--bb-panel-accent);
  letter-spacing: 0.04em;
}

/* ==========================================================================
   2. MOBILE TOP MINI HEADER & 3. MOBILE FIXED BOTTOM NAVBAR (< 1024px)
   ========================================================================== */
.bb-mobile-header {
  display: none;
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bb-chrome-solid);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: var(--bb-chrome-text);
  border-bottom: 2px solid var(--bb-accent);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.16);
  transition: all 0.25s ease;
}

.bb-mobile-header.scrolled {
  background: var(--bb-chrome-scrolled);
}

.bb-mobile-header-inner {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}

.bb-mobile-top-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--bb-accent);
  color: var(--bb-accent-contrast);
  font-family: 'Outfit', sans-serif;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 7px 12px;
  border-radius: 4px;
}

.bb-bottom-nav {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  z-index: 9999;
  background: var(--bb-chrome-solid);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1.5px solid var(--bb-accent);
  box-shadow: 0 -4px 25px rgba(0, 0, 0, 0.22);
  padding: 0 4px;
  padding-bottom: env(safe-area-inset-bottom, 0);
  align-items: center;
  justify-content: space-around;
}

.bb-bottom-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  padding: 4px 2px;
  color: var(--bb-chrome-muted);
  position: relative;
  min-width: 0;
  transition: color 0.2s ease;
}

.bb-bottom-icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 24px;
}

.bb-bottom-icon {
  width: 19px;
  height: 19px;
  color: var(--bb-chrome-text);
  transition: transform 0.2s ease, color 0.2s ease;
}

.bb-bottom-label {
  font-family: 'Outfit', sans-serif;
  font-size: 0.62rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin-top: 2px;
  line-height: 1;
  color: var(--bb-chrome-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.bb-bottom-nav-item.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 26px;
  height: 2.5px;
  background: var(--bb-accent);
  border-radius: 0 0 3px 3px;
}

.bb-bottom-nav-item.active .bb-bottom-icon {
  transform: scale(1.12);
  color: var(--bb-panel-accent);
}

.bb-bottom-nav-item.active .bb-bottom-label {
  color: var(--bb-panel-accent);
  font-weight: 800;
}

/* ==========================================================================
   4. MAIN CONTENT CONTAINER & RESPONSIVE SIDEBAR SHELL
   ========================================================================== */
.bb-main-content {
  width: 100%;
  min-height: 100vh;
}

@media (min-width: 1024px) {
  .bb-left-sidebar {
    display: flex;
  }
  .bb-mobile-header,
  .bb-bottom-nav {
    display: none;
  }
  .bb-main-content {
    margin-left: 270px;
    width: calc(100% - 270px);
  }
}

@media (max-width: 1023px) {
  .bb-left-sidebar {
    display: none;
  }
  .bb-mobile-header {
    display: block;
  }
  .bb-bottom-nav {
    display: flex;
  }
  .bb-main-content {
    margin-left: 0;
    width: 100%;
    padding-bottom: 74px;
  }
}

/* ==========================================================================
   HERO MAGAZINE COVER & STATS BAND
   ========================================================================== */
.bb-hero-editorial {
  padding: 72px 0 92px;
  background: var(--bb-hero-bg);
  color: var(--bb-panel-heading);
  position: relative;
  transition: background 0.25s ease, color 0.25s ease;
}

.bb-hero-magazine-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 56px;
  align-items: center;
}

.bb-editorial-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--bb-accent-soft);
  border: 1px solid var(--bb-accent-border);
  color: var(--bb-panel-accent);
  padding: 6px 16px;
  border-radius: 2px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 24px;
}

.bb-editorial-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.5rem, 4.8vw, 4.1rem);
  font-weight: 900;
  line-height: 1.08;
  color: var(--bb-panel-heading);
  letter-spacing: -0.01em;
  margin: 0 0 24px;
}

.bb-editorial-title em {
  font-style: italic;
  color: var(--bb-panel-accent);
  font-weight: 400;
}

.bb-editorial-p {
  font-size: 1.08rem;
  color: var(--bb-panel-text);
  line-height: 1.75;
  margin: 0 0 34px;
}

.bb-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.bb-magazine-frame {
  position: relative;
  background: var(--bb-frame-bg);
  padding: 12px;
  border: 1px solid var(--bb-accent);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.24);
}

.bb-magazine-frame img {
  width: 100%;
  height: 460px;
  object-fit: cover;
  display: block;
}

.bb-magazine-badge {
  position: absolute;
  top: 24px;
  left: 24px;
  background: var(--bb-crimson);
  color: #ffffff;
  padding: 6px 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 1px solid var(--bb-accent);
}

.bb-editorial-stats-band {
  background: var(--bb-panel-deep);
  border-top: 2px solid var(--bb-accent);
  border-bottom: 2px solid var(--bb-accent);
  padding: 36px 0;
  color: var(--bb-panel-heading);
  transition: background-color 0.25s ease;
}

.bb-stats-flex {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.bb-stat-item {
  display: flex;
  flex-direction: column;
  padding: 0 16px;
  border-right: 1px solid var(--bb-panel-divider);
}

.bb-stat-item:last-child {
  border-right: none;
}

.bb-stat-number {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--bb-panel-accent);
  line-height: 1;
}

.bb-stat-label {
  font-family: 'Outfit', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--bb-panel-text);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: 6px;
}

/* ==========================================================================
   COMMON SECTIONS & ACADEMIC DIVISIONS
   ========================================================================== */
.bb-section-padded {
  padding: 92px 0;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.bb-bg-parchment {
  background: var(--bb-parchment);
}

.bb-bg-surface {
  background: var(--bb-surface);
}

.bb-bg-contrast {
  background: var(--bb-panel-bg);
  color: var(--bb-panel-heading);
}

.bb-editorial-heading {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 52px;
}

.bb-editorial-sub {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--bb-accent-text);
  text-transform: uppercase;
  letter-spacing: 0.18em;
  display: inline-block;
  margin-bottom: 12px;
}

.bb-editorial-sub-panel {
  color: var(--bb-panel-accent);
}

.bb-editorial-main-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.1rem, 3.8vw, 3.1rem);
  font-weight: 800;
  color: var(--bb-text-ink);
  line-height: 1.15;
  margin: 0;
}

.bb-title-panel {
  color: var(--bb-panel-heading);
}

.bb-divisions-tabs {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.bb-tab-btn {
  font-family: 'Outfit', sans-serif;
  font-size: 0.84rem;
  font-weight: 700;
  padding: 12px 22px;
  background: var(--bb-card);
  border: 1px solid var(--bb-border-subtle);
  color: var(--bb-text-ink);
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 3px;
}

.bb-tab-btn:hover {
  border-color: var(--bb-accent);
  color: var(--bb-accent-text);
}

.bb-tab-btn.active {
  background: var(--bb-primary-btn-bg);
  color: var(--bb-accent-light);
  border-color: var(--bb-accent);
}

.bb-division-feature-card {
  background: var(--bb-card);
  border: 1px solid var(--bb-accent-border);
  box-shadow: 0 15px 40px rgba(11, 43, 34, 0.06);
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  overflow: hidden;
  border-radius: 4px;
}

.bb-division-card-body {
  padding: 46px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.bb-division-meta {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--bb-accent-text);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}

.bb-division-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(1.65rem, 2.5vw, 2rem);
  font-weight: 800;
  color: var(--bb-text-ink);
  margin: 0 0 12px;
  line-height: 1.18;
}

.bb-division-tagline {
  color: var(--bb-text-muted);
  font-size: 0.92rem;
  line-height: 1.65;
  margin: 0 0 24px;
}

.bb-division-bullets {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bb-division-bullets li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--bb-text-secondary);
}

.bb-division-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Outfit', sans-serif;
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--bb-text-ink);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  transition: color 0.18s ease;
}

.bb-division-link:hover {
  color: var(--bb-accent-text);
}

.bb-division-card-img {
  height: 100%;
  min-height: 380px;
}

.bb-division-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ==========================================================================
   TUITION TIERS & INTERACTIVE FINANCIAL AID CALCULATOR
   ========================================================================== */
.bb-tuition-tiers-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  margin-bottom: 56px;
}

.bb-tuition-tier-card {
  background: var(--bb-card);
  border: 1px solid var(--bb-border-subtle);
  border-radius: 4px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 30px rgba(11, 43, 34, 0.05);
  position: relative;
  transition: all 0.25s ease;
}

.bb-tuition-tier-card:hover {
  transform: translateY(-4px);
  border-color: var(--bb-accent);
  box-shadow: 0 15px 35px var(--bb-accent-soft);
}

.bb-tuition-tier-card.featured {
  border: 2px solid var(--bb-accent);
  background: var(--bb-card-featured);
}

.bb-featured-tag {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bb-crimson);
  color: #ffffff;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 12px;
  border-radius: 2px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border: 1px solid var(--bb-accent);
  white-space: nowrap;
}

.bb-tier-kicker {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--bb-accent-text);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 8px;
}

.bb-tier-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--bb-text-ink);
  margin: 0 0 4px;
}

.bb-tier-sub {
  font-size: 0.8rem;
  color: var(--bb-text-muted);
  margin: 0 0 22px;
}

.bb-tier-price {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2rem;
  font-weight: 800;
  color: var(--bb-text-ink);
  margin-bottom: 4px;
}

.bb-tier-price-accent {
  color: var(--bb-accent-text);
}

.bb-tier-price span {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--bb-text-muted);
}

.bb-tier-plan {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  color: var(--bb-plan-text);
  margin: 0 0 22px;
}

.bb-tier-list {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  font-size: 0.8rem;
  color: var(--bb-text-secondary);
  flex-grow: 1;
}

.bb-tier-list li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bb-tier-btn {
  width: 100%;
  text-align: center;
  background: var(--bb-primary-btn-bg);
  color: var(--bb-primary-btn-text);
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 13px 16px;
  border-radius: 4px;
  border: 1px solid var(--bb-border-subtle);
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.bb-tier-btn:hover {
  background: var(--bb-primary-btn-hover);
  border-color: var(--bb-accent);
}

.bb-tier-btn-featured {
  background: var(--bb-accent);
  color: var(--bb-accent-contrast);
  border-color: var(--bb-accent);
  font-weight: 800;
}

.bb-tier-btn-featured:hover {
  background: var(--bb-accent-hover);
}

/* Calculator Box */
.bb-calculator-box {
  background: var(--bb-panel-bg);
  color: var(--bb-panel-heading);
  border: 2px solid var(--bb-accent);
  border-radius: 4px;
  padding: 46px;
  max-width: 980px;
  margin: 0 auto;
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.16);
}

.bb-panel-kicker {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--bb-panel-accent);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  margin-bottom: 8px;
}

.bb-panel-heading {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--bb-panel-heading);
  margin: 0 0 12px;
}

.bb-panel-desc {
  color: var(--bb-panel-text);
  font-size: 0.84rem;
  line-height: 1.65;
  margin: 0 0 24px;
}

.bb-range-label {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--bb-panel-accent);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 10px;
}

.bb-range-input {
  width: 100%;
  height: 8px;
  background: var(--bb-panel-card);
  border: 1px solid var(--bb-panel-border);
  border-radius: 8px;
  accent-color: var(--bb-accent);
  cursor: pointer;
  margin-bottom: 22px;
}

.bb-grant-note {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 14px;
  background: var(--bb-panel-card);
  border: 1px solid var(--bb-panel-divider);
  border-radius: 4px;
  font-size: 0.78rem;
  color: var(--bb-panel-text);
}

.bb-calc-result-card {
  background: var(--bb-panel-card);
  border: 1px solid var(--bb-panel-border);
  padding: 32px;
  border-radius: 4px;
  text-align: center;
}

.bb-calc-result-kicker {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  color: var(--bb-panel-muted);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  margin-bottom: 8px;
}

.bb-calc-result-num {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2.4rem;
  font-weight: 900;
  color: var(--bb-panel-accent);
  margin-bottom: 8px;
}

.bb-calc-result-num span {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--bb-panel-muted);
}

.bb-calc-result-savings {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--bb-panel-pass);
  margin: 0 0 24px;
}

/* ==========================================================================
   ADMISSIONS TIMELINE & TOUR CARD
   ========================================================================== */
.bb-timeline-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 48px;
  align-items: flex-start;
}

.bb-timeline-stepper {
  display: flex;
  flex-direction: column;
  gap: 22px;
  position: relative;
}

.bb-timeline-stepper::before {
  content: '';
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: 27px;
  width: 2px;
  background: linear-gradient(180deg, var(--bb-accent) 0%, transparent 100%);
  z-index: 1;
}

.bb-timeline-node {
  display: flex;
  gap: 22px;
  background: var(--bb-panel-card);
  border: 1px solid var(--bb-panel-border);
  padding: 24px;
  border-radius: 4px;
  position: relative;
  z-index: 2;
  transition: all 0.25s ease;
}

.bb-timeline-node:hover {
  border-color: var(--bb-accent);
  transform: translateX(5px);
}

.bb-node-num {
  width: 54px;
  height: 54px;
  background: var(--bb-panel-bg);
  border: 2px solid var(--bb-accent);
  color: var(--bb-panel-accent);
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.bb-node-content {
  flex-grow: 1;
}

.bb-node-date {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--bb-panel-accent);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  display: inline-block;
  margin-bottom: 4px;
}

.bb-node-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--bb-panel-heading);
  margin: 0 0 6px;
}

.bb-node-desc {
  font-size: 0.86rem;
  color: var(--bb-panel-text);
  line-height: 1.6;
  margin: 0;
}

.bb-tour-card {
  background: var(--bb-panel-card);
  border: 1px solid var(--bb-panel-border);
  padding: 30px;
  border-radius: 4px;
  position: sticky;
  top: 28px;
}

.bb-tour-img-wrap {
  margin-bottom: 22px;
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--bb-panel-divider);
  height: 196px;
}

.bb-tour-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bb-tour-confirmed {
  background: var(--bb-panel-pass-bg);
  border: 1px solid var(--bb-panel-pass-bdr);
  padding: 16px;
  border-radius: 4px;
  color: var(--bb-panel-pass);
  font-weight: 700;
  font-size: 0.8rem;
  text-align: center;
}

/* ==========================================================================
   FACULTY DIRECTORY & FAQ
   ========================================================================== */
.bb-faculty-heading {
  margin-bottom: 18px;
}

.bb-faculty-lead {
  color: var(--bb-text-muted);
  font-size: 0.92rem;
  line-height: 1.68;
  margin: 0 0 28px;
}

.bb-faculty-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bb-faculty-card {
  padding: 20px;
  background: var(--bb-card);
  border: 1px solid var(--bb-border-subtle);
  border-radius: 4px;
  transition: border-color 0.2s ease;
}

.bb-faculty-card:hover {
  border-color: var(--bb-accent-border);
}

.bb-faculty-name {
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 700;
  color: var(--bb-text-ink);
  font-size: 1.05rem;
  margin: 0 0 2px;
}

.bb-faculty-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--bb-accent-text);
  margin: 0 0 4px;
}

.bb-faculty-degree {
  font-size: 0.78rem;
  color: var(--bb-text-muted);
  font-style: italic;
  margin: 0 0 4px;
}

.bb-faculty-bio {
  font-size: 0.82rem;
  color: var(--bb-text-secondary);
  margin: 0;
}

.bb-faq-wrap {
  max-width: 820px;
}

.bb-faq-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bb-faq-item {
  border: 1px solid var(--bb-border-subtle);
  border-radius: 4px;
  overflow: hidden;
  background: var(--bb-card);
  transition: border-color 0.2s ease;
}

.bb-faq-item.is-open {
  border-color: var(--bb-accent);
}

.bb-faq-btn {
  width: 100%;
  padding: 20px 22px;
  text-align: left;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--bb-text-ink);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: var(--bb-card-muted);
  border: none;
  cursor: pointer;
  transition: background-color 0.18s ease;
}

.bb-faq-btn:hover {
  background: var(--bb-accent-soft);
}

.bb-faq-chevron {
  color: var(--bb-accent-text);
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.bb-faq-answer {
  padding: 18px 22px;
  color: var(--bb-text-secondary);
  font-size: 0.9rem;
  background: var(--bb-card);
  border-top: 1px solid var(--bb-border-subtle);
  line-height: 1.68;
}

/* ==========================================================================
   CLASSICAL FOOTER
   ========================================================================== */
.bb-footer {
  background: var(--bb-panel-deep);
  color: var(--bb-panel-text);
  padding: 68px 0 96px;
  border-top: 2px solid var(--bb-accent-border);
  transition: background-color 0.25s ease, color 0.25s ease;
}

.bb-footer-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  margin-bottom: 44px;
}

.bb-footer-brand {
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 800;
  color: var(--bb-panel-heading);
  font-size: 1.12rem;
  letter-spacing: 0.04em;
}

.bb-footer-about {
  font-size: 0.8rem;
  color: var(--bb-panel-muted);
  line-height: 1.65;
  margin: 0;
}

.bb-footer-heading {
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 700;
  color: var(--bb-panel-heading);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 16px;
}

.bb-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 0.8rem;
}

.bb-footer-links a {
  color: var(--bb-panel-muted);
  transition: color 0.18s ease;
}

.bb-footer-links a:hover {
  color: var(--bb-panel-accent);
}

.bb-footer-phone {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--bb-panel-heading);
  margin: 0 0 4px;
}

.bb-footer-email {
  font-size: 0.8rem;
  color: var(--bb-panel-muted);
  margin: 0 0 16px;
}

.bb-footer-bottom {
  padding-top: 28px;
  border-top: 1px solid var(--bb-panel-divider);
  text-align: center;
  font-size: 0.76rem;
  color: var(--bb-panel-muted);
}

/* ==========================================================================
   THEME PRESET ACCENT OVERRIDES
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .brightbridge-site {
  --bb-accent:          var(--theme-accent-primary, #c59b27);
  --bb-accent-hover:    var(--theme-accent-primary-hover, #b0861c);
  --bb-accent-light:    var(--theme-accent-secondary, var(--theme-accent-primary, #e6c86e));
  --bb-accent-text:     var(--theme-accent-primary, #8c6911);
  --bb-accent-contrast: var(--theme-accent-contrast, #ffffff);
  --bb-accent-soft:     var(--theme-accent-primary-light, rgba(197, 155, 39, 0.14));
  --bb-accent-border:   color-mix(in srgb, var(--theme-accent-primary, #c59b27) 40%, transparent);
  --bb-panel-accent:    var(--theme-accent-secondary, var(--theme-accent-primary, #d8ae38));
}

/* ==========================================================================
   LIGHT MOOD OVERRIDES (SUNLIT IVY PARCHMENT & IVORY EDITORIAL ACROSS ALL SECTIONS)
   ========================================================================== */
html.light .brightbridge-site,
:root[data-theme-mood="light"] .brightbridge-site,
html.light .demo-canvas .brightbridge-site,
:root[data-theme-mood="light"] .demo-canvas .brightbridge-site {
  --bb-parchment:        var(--theme-bg-base, #f6f3ec);
  --bb-surface:          var(--theme-bg-surface, #ffffff);
  --bb-card:             var(--theme-bg-surface, #ffffff);
  --bb-card-featured:    var(--theme-bg-surface, #fffdf8);
  --bb-card-muted:       var(--theme-bg-card, #f2eee4);
  --bb-border-subtle:    var(--theme-border, #ded7c9);
  --bb-text-ink:         var(--theme-text-primary, #121d19);
  --bb-text-secondary:   var(--theme-text-secondary, #2f3e38);
  --bb-text-muted:       var(--theme-text-muted, #52615b);
  --bb-accent-text:      #86620e;
  --bb-plan-text:        #047857;

  /* Sunlit Light Sidebar, Mobile Header & Bottom Nav */
  --bb-chrome-bg:        var(--theme-bg-surface, #fbf9f4);
  --bb-chrome-solid:     color-mix(in srgb, var(--theme-bg-surface, #ffffff) 95%, transparent);
  --bb-chrome-scrolled:  var(--theme-bg-surface, #ffffff);
  --bb-chrome-border:    var(--theme-border, #dfd8ca);
  --bb-chrome-text:      var(--theme-text-primary, #121d19);
  --bb-chrome-muted:     var(--theme-text-muted, #52615b);
  --bb-chrome-item-bg:   var(--theme-bg-card, #f3efe6);
  --bb-chrome-item-bdr:  var(--theme-border, #e2dbcd);
  --bb-chrome-item-hov:  var(--theme-bg-card-hover, #eae4d7);
  --bb-chrome-footer-bg: var(--theme-bg-card, #f3efe6);

  /* Light-Harmonized Hero, Stats, Calculator, Admissions Timeline & Footer */
  --bb-hero-bg:          linear-gradient(180deg, var(--theme-bg-surface, #ffffff) 0%, var(--theme-bg-base, #f3efe5) 100%);
  --bb-panel-bg:         var(--theme-bg-card, #efeae0);
  --bb-panel-deep:       var(--theme-bg-card, #ebe5d8);
  --bb-panel-card:       var(--theme-bg-surface, #ffffff);
  --bb-panel-border:     var(--theme-border, #d8cfc0);
  --bb-panel-divider:    var(--theme-border, #dfd8ca);
  --bb-panel-heading:    var(--theme-text-primary, #121d19);
  --bb-panel-text:       var(--theme-text-secondary, #2f3e38);
  --bb-panel-muted:      var(--theme-text-muted, #52615b);
  --bb-panel-accent:     var(--bb-accent-text);
  --bb-panel-pass:       #047857;
  --bb-panel-pass-bg:    rgba(4, 120, 87, 0.1);
  --bb-panel-pass-bdr:   rgba(4, 120, 87, 0.36);
  --bb-frame-bg:         var(--theme-bg-surface, #ffffff);

  background-color: var(--bb-parchment);
  color: var(--bb-text-ink);
  color-scheme: light;
}

/* Keep active tab crisp in Light Mood */
html.light .brightbridge-site .bb-tab-btn.active,
:root[data-theme-mood="light"] .brightbridge-site .bb-tab-btn.active {
  background: var(--bb-accent);
  color: var(--bb-accent-contrast);
  border-color: var(--bb-accent);
}

/* ==========================================================================
   DARK MOOD OVERRIDES (DEEP IVY OBSIDIAN & LUSTROUS GOLD)
   ========================================================================== */
html.dark .brightbridge-site,
:root[data-theme-mood="dark"] .brightbridge-site,
html.dark .demo-canvas .brightbridge-site,
:root[data-theme-mood="dark"] .demo-canvas .brightbridge-site {
  --bb-accent-text:      #e2bd56;
  --bb-accent-soft:      rgba(226, 189, 86, 0.14);
  --bb-accent-border:    rgba(226, 189, 86, 0.36);
  --bb-plan-text:        #34d399;

  --bb-parchment:        var(--theme-bg-base, #07100d);
  --bb-surface:          var(--theme-bg-surface, #0c1915);
  --bb-card:             var(--theme-bg-card, #11221c);
  --bb-card-featured:    var(--theme-bg-card-hover, #162b24);
  --bb-card-muted:       var(--theme-bg-surface, #0e1d18);
  --bb-border-subtle:    var(--theme-border, rgba(255, 255, 255, 0.12));
  --bb-text-ink:         var(--theme-text-primary, #f3f1ea);
  --bb-text-secondary:   var(--theme-text-secondary, #cfd8d4);
  --bb-text-muted:       var(--theme-text-muted, #96a8a1);

  --bb-primary-btn-bg:       #173a2f;
  --bb-primary-btn-hover:    #1e4d3e;
  --bb-primary-btn-text:     #f8faf9;

  --bb-chrome-bg:        linear-gradient(180deg, var(--theme-bg-surface, #0a1713) 0%, var(--theme-bg-base, #050c0a) 100%);
  --bb-chrome-solid:     color-mix(in srgb, var(--theme-bg-surface, #0a1713) 96%, transparent);
  --bb-chrome-scrolled:  var(--theme-bg-base, #060e0b);
  --bb-chrome-border:    rgba(226, 189, 86, 0.25);
  --bb-chrome-text:      var(--theme-text-primary, #f3f1ea);
  --bb-chrome-muted:     var(--theme-text-muted, #96a8a1);

  --bb-hero-bg:          linear-gradient(180deg, var(--theme-bg-surface, #0c1c17) 0%, var(--theme-bg-base, #060e0b) 100%);
  --bb-panel-bg:         var(--theme-bg-surface, #0b1914);
  --bb-panel-deep:       var(--theme-bg-base, #050c09);
  --bb-panel-card:       var(--theme-bg-card, #10211b);
  --bb-panel-border:     rgba(226, 189, 86, 0.34);
  --bb-panel-divider:    var(--theme-border, rgba(255, 255, 255, 0.12));
  --bb-panel-heading:    var(--theme-text-primary, #f8faf9);
  --bb-panel-text:       var(--theme-text-secondary, #cfd8d4);
  --bb-panel-muted:      var(--theme-text-muted, #96a8a1);
  --bb-panel-accent:     #e2bd56;
  --bb-panel-pass:       #34d399;
  --bb-frame-bg:         var(--theme-bg-base, #050b09);

  background-color: var(--bb-parchment);
  color: var(--bb-text-ink);
  color-scheme: dark;
}

/* Preserve preset accent text brightness in Dark & Light moods */
html.dark[data-theme-preset]:not([data-theme-preset="original"]) .brightbridge-site,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .brightbridge-site {
  --bb-accent-text:   var(--theme-accent-secondary, var(--theme-accent-primary, #e2bd56));
  --bb-panel-accent:  var(--theme-accent-secondary, var(--theme-accent-primary, #e2bd56));
}

html.light[data-theme-preset]:not([data-theme-preset="original"]) .brightbridge-site,
:root[data-theme-mood="light"][data-theme-preset]:not([data-theme-preset="original"]) .brightbridge-site {
  --bb-accent-text:   var(--theme-accent-primary, #86620e);
  --bb-panel-accent:  var(--theme-accent-primary, #86620e);
}

/* ==========================================================================
   CUSTOM BACKGROUND MODE
   ========================================================================== */
[data-theme-bg-mode="custom"] .brightbridge-site {
  --bb-parchment:        var(--theme-bg-base);
  --bb-surface:          var(--theme-bg-surface);
  --bb-card:             var(--theme-bg-surface);
  --bb-card-featured:    var(--theme-bg-card);
  --bb-card-muted:       var(--theme-bg-card);
  --bb-border-subtle:    var(--theme-border);
  --bb-text-ink:         var(--theme-text-primary);
  --bb-text-secondary:   var(--theme-text-secondary);
  --bb-text-muted:       var(--theme-text-muted);
  --bb-chrome-bg:        var(--theme-bg-surface);
  --bb-chrome-solid:     color-mix(in srgb, var(--theme-bg-surface) 95%, transparent);
  --bb-chrome-scrolled:  var(--theme-bg-surface);
  --bb-chrome-text:      var(--theme-text-primary);
  --bb-chrome-muted:     var(--theme-text-muted);
  --bb-chrome-item-bg:   var(--theme-bg-card);
  --bb-chrome-item-bdr:  var(--theme-border);
  --bb-chrome-footer-bg: var(--theme-bg-card);
  --bb-hero-bg:          linear-gradient(180deg, var(--theme-bg-surface) 0%, var(--theme-bg-base) 100%);
  --bb-panel-bg:         var(--theme-bg-card);
  --bb-panel-deep:       var(--theme-bg-card);
  --bb-panel-card:       var(--theme-bg-surface);
  --bb-panel-border:     var(--theme-border);
  --bb-panel-divider:    var(--theme-border);
  --bb-panel-heading:    var(--theme-text-primary);
  --bb-panel-text:       var(--theme-text-secondary);
  --bb-panel-muted:      var(--theme-text-muted);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1024px) {
  .bb-tuition-tiers-grid,
  .bb-hero-magazine-grid,
  .bb-division-feature-card,
  .bb-timeline-grid {
    grid-template-columns: 1fr;
  }
  .bb-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .bb-tour-card {
    position: static;
  }
}

@media (max-width: 640px) {
  .bb-stats-flex,
  .bb-footer-grid {
    grid-template-columns: 1fr;
  }
  .bb-stat-item {
    border-right: none;
    border-bottom: 1px solid var(--bb-panel-divider);
    padding-bottom: 16px;
  }
  .bb-stat-item:last-child {
    border-bottom: none;
  }
  .bb-calculator-box,
  .bb-division-card-body {
    padding: 24px;
  }
  .bb-timeline-node {
    flex-direction: column;
    gap: 12px;
  }
  .bb-timeline-stepper::before {
    display: none;
  }
}
`;
