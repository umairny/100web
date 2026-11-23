import React, { useEffect, useState } from "react";
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  Calendar,
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Compass,
  FileCheck2,
  Calculator,
  Building2,
  Sparkles,
  Quote,
  Clock,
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
    tagline: "Cultivating curiosity, foundational literacy, character, and mathematical reasoning.",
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
    tagline: "Bridging foundational knowledge with independent critical thinking and research.",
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
    tagline: "Rigorous academic preparation featuring 22 AP courses and 1-on-1 college counseling.",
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
    tagline: "State-of-the-art digital media suites, orchestral halls, and biotechnology labs.",
    img: artsImage,
    grades: "All Divisions",
    ratio: "Specialized Master Faculty",
    bullet1: "Gene editing, robotics, and astrophysics research labs",
    bullet2: "Full orchestral hall, theater blackbox, and digital pottery studio",
    bullet3: "Annual global arts exhibition and STEM symposium presentation",
  },
];

const admissionsTimeline = [
  { step: "01", date: "SEPTEMBER – NOVEMBER", title: "Inquiry & Digital Prospectus", desc: "Request our digital viewbook and curriculum guide to explore grade divisions and academy values." },
  { step: "02", date: "OCTOBER – DECEMBER", title: "Guided Campus Tour & Open House", desc: "Experience our classrooms, laboratories, and arts center during an Admissions Open House." },
  { step: "03", date: "BY JANUARY 15TH", title: "Application & Transcript Records", desc: "Submit student academic transcript records, teacher evaluation forms, and student family essay." },
  { step: "04", date: "JANUARY", title: "Student Shadow Visit Day", desc: "Applicants spend a full shadow day attending classes alongside a BrightBridge student ambassador." },
  { step: "05", date: "FEBRUARY", title: "Family Interview", desc: "Meet with our Admissions Committee to align educational aspirations and extracurricular goals." },
  { step: "06", date: "MARCH 10TH", title: "Decision & Financial Grant Award", desc: "Notification decisions released alongside merit scholarship awards and financial aid packages." },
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
    const element = document.getElementById(id);
    if (element) {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
      const headerOffset = isMobile ? 64 : 24;
      const topOffset = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  // Tuition Calculation logic
  const calculateEstimatedTuition = () => {
    const baseTuition = 28500;
    if (incomeRange < 80000) return baseTuition * 0.25; // 75% aid
    if (incomeRange < 130000) return baseTuition * 0.5;  // 50% aid
    if (incomeRange < 180000) return baseTuition * 0.75; // 25% aid
    return baseTuition; // Standard
  };

  const selectedDivision = divisionTabs.find((d) => d.id === activeTab) || divisionTabs[0];

  return (
    <div className="brightbridge-site" id="bb-top">
      <style>{pageStyles}</style>
      {/* 1. Desktop Left Vertical Sidebar Navbar (Visible >= 1024px) */}
      <aside className="bb-left-sidebar" aria-label="Desktop Navigation">
        <div className="bb-sidebar-top">
          <a href="#bb-top" className="bb-sidebar-brand" onClick={(e) => scrollTo(e, "bb-top")}>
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
          <a href="#bb-top" className="bb-crest-brand" onClick={(e) => scrollTo(e, "bb-top")}>
            <div className="bb-monogram-shield !w-7 !h-8 text-xs">BB</div>
            <h1 className="bb-brand-name !text-base">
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

      {/* 2. Hero Magazine Cover Section */}
      <section className="bb-hero-editorial" id="bb-about">
        <div className="bb-editorial-wrap">
          <div className="bb-hero-magazine-grid">
            <div>
              <div className="bb-editorial-kicker">
                <Sparkles className="w-4 h-4" />
                INDEPENDENT COLLEGE PREPARATORY (PRE-K – 12TH)
              </div>

              <h2 className="bb-editorial-title">
                Inspiring Intellectual <em>Curiosity & Character</em>.
              </h2>

              <p className="bb-editorial-p">
                At BrightBridge Academy, we prepare young minds for top global universities through rigorous classical scholarship, advanced STEM labs, and personalized mentorship.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#bb-admissions"
                  className="bg-[#c59b27] hover:bg-[#b48732] text-[#0b2b22] font-extrabold text-sm uppercase tracking-wider px-8 py-4 rounded shadow-xl transition-all flex items-center gap-2"
                  onClick={(e) => scrollTo(e, "bb-admissions")}
                >
                  Schedule Campus Visit
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#bb-calculator"
                  className="bg-transparent hover:bg-white/10 text-white border border-amber-400/40 font-bold text-sm uppercase tracking-wider px-7 py-4 rounded transition-colors flex items-center gap-2"
                  onClick={(e) => scrollTo(e, "bb-calculator")}
                >
                  <Calculator className="w-4 h-4 text-[#c59b27]" />
                  Tuition Estimator
                </a>
              </div>
            </div>

            {/* Magazine Cover Frame */}
            <div className="bb-magazine-frame">
              <span className="bb-magazine-badge">ACADEMY JOURNAL 2026</span>
              <img src={heroImage} alt="BrightBridge Academy Historic Campus" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Statistical HUD Band */}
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
              <span className="bb-stat-label">Advanced Placement Courses</span>
            </div>

            <div className="bb-stat-item">
              <span className="bb-stat-number">28%</span>
              <span className="bb-stat-label">Receive Financial Aid</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Academic Divisions Tabs */}
      <section id="bb-divisions" className="bb-section-padded bg-[#f5f2eb]">
        <div className="bb-editorial-wrap">
          <div className="bb-editorial-heading">
            <span className="bb-editorial-sub">ACADEMIC DIVISIONS</span>
            <h2 className="bb-editorial-main-title">Pathways to University Excellence</h2>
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
              <span className="text-xs font-mono font-bold text-[#c59b27] uppercase tracking-wider mb-2">
                {selectedDivision.grades} • {selectedDivision.ratio}
              </span>
              <h3 className="font-serif text-3xl font-extrabold text-[#121b18] mb-3">
                {selectedDivision.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {selectedDivision.tagline}
              </p>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-xs font-bold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#c59b27]" />
                  {selectedDivision.bullet1}
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#c59b27]" />
                  {selectedDivision.bullet2}
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#c59b27]" />
                  {selectedDivision.bullet3}
                </li>
              </ul>

              <a
                href="#bb-admissions"
                className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0b2b22] uppercase tracking-wider hover:text-[#c59b27]"
                onClick={(e) => scrollTo(e, "bb-admissions")}
              >
                Inquire About {selectedDivision.tabLabel}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bb-division-card-img">
              <img src={selectedDivision.img} alt={selectedDivision.title} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Tuition & Financial Aid Section */}
      <section id="bb-calculator" className="bb-section-padded bg-white">
        <div className="bb-editorial-wrap">
          <div className="bb-editorial-heading">
            <span className="bb-editorial-sub">TUITION & FINANCIAL AID</span>
            <h2 className="bb-editorial-main-title">Transparent Tuition & Financial Aid</h2>
          </div>

          {/* Division Tuition Tiers Grid */}
          <div className="bb-tuition-tiers-grid">
            <div className="bb-tuition-tier-card">
              <span className="text-xs font-mono font-bold text-[#c59b27] uppercase tracking-wider mb-2">GRADES PK – 5</span>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-1">Lower School</h3>
              <p className="text-xs text-slate-500 mb-6">Primary foundation and inquiry labs.</p>

              <div className="font-serif text-3xl font-extrabold text-[#0b2b22] mb-1">$22,500 <span className="text-xs font-mono text-slate-500">/ academic yr</span></div>
              <p className="text-xs text-emerald-700 font-mono mb-6">Available 10-month payment plan: $2,250/mo</p>

              <ul className="space-y-3 text-xs text-slate-700 mb-8 flex-grow">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> 7:1 Student to Teacher Ratio</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Textbooks & Learning Materials</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Science Discovery & Robotics Labs</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Morning & Afternoon After-care Option</li>
              </ul>

              <a
                href="#bb-admissions"
                className="w-full text-center bg-[#0b2b22] text-white font-bold text-xs uppercase tracking-wider py-3 rounded hover:bg-[#071f18]"
                onClick={(e) => scrollTo(e, "bb-admissions")}
              >
                Inquire for PK–5
              </a>
            </div>

            <div className="bb-tuition-tier-card featured">
              <span className="bb-featured-tag">MOST ENROLLED</span>
              <span className="text-xs font-mono font-bold text-[#c59b27] uppercase tracking-wider mb-2">GRADES 6 – 8</span>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-1">Middle School</h3>
              <p className="text-xs text-slate-500 mb-6">Independent research & STEM logic labs.</p>

              <div className="font-serif text-3xl font-extrabold text-[#c59b27] mb-1">$25,800 <span className="text-xs font-mono text-slate-500">/ academic yr</span></div>
              <p className="text-xs text-emerald-700 font-mono mb-6">Available 10-month payment plan: $2,580/mo</p>

              <ul className="space-y-3 text-xs text-slate-700 mb-8 flex-grow">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> 8:1 Student to Teacher Ratio</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Competitive Debate & Math Olympiad</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Athletic Center & Performing Arts Access</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Personal 1-on-1 Academic Advisor</li>
              </ul>

              <a
                href="#bb-admissions"
                className="w-full text-center bg-[#c59b27] text-[#0b2b22] font-extrabold text-xs uppercase tracking-wider py-3 rounded hover:bg-[#b48732]"
                onClick={(e) => scrollTo(e, "bb-admissions")}
              >
                Inquire for Grades 6–8
              </a>
            </div>

            <div className="bb-tuition-tier-card">
              <span className="text-xs font-mono font-bold text-[#c59b27] uppercase tracking-wider mb-2">GRADES 9 – 12</span>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-1">Upper Prep & AP</h3>
              <p className="text-xs text-slate-500 mb-6">22 AP Courses & College Counseling.</p>

              <div className="font-serif text-3xl font-extrabold text-[#0b2b22] mb-1">$28,500 <span className="text-xs font-mono text-slate-500">/ academic yr</span></div>
              <p className="text-xs text-emerald-700 font-mono mb-6">Available 10-month payment plan: $2,850/mo</p>

              <ul className="space-y-3 text-xs text-slate-700 mb-8 flex-grow">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> 22 Advanced Placement (AP) Courses</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> 100% University Placement Track</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Dedicated 4-Year College Counselor</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#c59b27]" /> Post-AP Capstone Research Seminars</li>
              </ul>

              <a
                href="#bb-admissions"
                className="w-full text-center bg-[#0b2b22] text-white font-bold text-xs uppercase tracking-wider py-3 rounded hover:bg-[#071f18]"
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
                <span className="text-xs font-mono text-[#c59b27] uppercase tracking-widest font-bold block mb-2">
                  CONFIDENTIAL FINANCIAL GRANT PREVIEW
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">Interactive Financial Aid Estimator</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-6">
                  BrightBridge is committed to socio-economic accessibility. Adjust your family's household annual income below to calculate your estimated financial aid package.
                </p>

                <label className="block text-xs font-mono font-bold text-[#c59b27] uppercase tracking-wider mb-2">
                  Household Annual Income: ${incomeRange.toLocaleString()}
                </label>

                <input
                  type="range"
                  min="40000"
                  max="250000"
                  step="10000"
                  value={incomeRange}
                  onChange={(e) => setIncomeRange(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#c59b27] mb-6"
                />

                <div className="flex items-center gap-3 p-3 bg-[#051410] border border-slate-700 rounded text-xs text-slate-300">
                  <ShieldCheck className="w-5 h-5 text-[#c59b27] flex-shrink-0" />
                  <span><strong>28% of enrolled families</strong> receive need-based grant awards ranging from $5,000 to $21,000.</span>
                </div>
              </div>

              <div className="bg-[#051410] border border-[#c59b27]/40 p-8 rounded text-center">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2">
                  ESTIMATED NET TUITION AFTER GRANT
                </span>
                <div className="font-serif text-4xl font-extrabold text-[#c59b27] mb-2">
                  ${calculateEstimatedTuition().toLocaleString()} <span className="text-xs font-mono text-slate-400">/ academic yr</span>
                </div>
                <p className="text-xs text-emerald-400 font-mono mb-6">
                  Estimated Grant Reduction: ${(28500 - calculateEstimatedTuition()).toLocaleString()} / yr
                </p>

                <a
                  href="#bb-admissions"
                  className="inline-block w-full bg-[#c59b27] text-[#0b2b22] font-extrabold text-xs uppercase tracking-wider py-3.5 rounded hover:bg-[#b48732]"
                  onClick={(e) => scrollTo(e, "bb-admissions")}
                >
                  Submit Financial Aid Application
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Overhauled Admissions Timeline Section */}
      <section id="bb-admissions" className="bb-section-padded bg-[#0b2b22] text-white">
        <div className="bb-editorial-wrap">
          <div className="bb-editorial-heading">
            <span className="bb-editorial-sub">ADMISSIONS TIMELINE</span>
            <h2 className="bb-editorial-main-title text-white" style={{ color: "#ffffff" }}>
              Six Steps to Joining BrightBridge
            </h2>
          </div>

          <div className="bb-timeline-grid mb-16">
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
            <div className="bg-[#051410] border border-[#c59b27]/40 p-8 rounded sticky top-24">
              <div className="mb-6 rounded overflow-hidden border border-slate-700 h-48">
                <img src={admissionsImage} alt="Guided Campus Tour" className="w-full h-full object-cover" />
              </div>

              <span className="text-xs font-mono text-[#c59b27] uppercase tracking-wider font-bold block mb-2">
                PERSONAL CAMPUS EXPERIENCE
              </span>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Book Your Campus Tour</h3>
              <p className="text-slate-300 text-xs leading-relaxed mb-6">
                Guided campus tours run every Tuesday and Thursday morning. Tour our STEM labs, libraries, and arts center with an Admissions Ambassador.
              </p>

              {!tourBooked ? (
                <button
                  type="button"
                  className="w-full bg-[#c59b27] hover:bg-[#b48732] text-[#0b2b22] font-extrabold text-xs uppercase tracking-widest py-4 rounded transition-all"
                  onClick={() => setTourBooked(true)}
                >
                  Schedule Tour Appointment
                </button>
              ) : (
                <div className="bg-emerald-950/90 border border-emerald-500/40 p-4 rounded text-emerald-300 font-bold text-xs text-center">
                  ✓ Tour Appointment Requested! Our Admissions Ambassador will call within 24 hours.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Faculty Directory */}
      <section id="bb-faculty" className="bb-section-padded bg-[#f5f2eb]">
        <div className="bb-editorial-wrap">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="bb-editorial-sub">FACULTY DIRECTORY</span>
              <h2 className="bb-editorial-main-title mb-6">
                Scholar-Mentors Committed to Excellence
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Over 78% of BrightBridge faculty hold advanced master’s or doctoral degrees, bringing university-level scholarship into small-group classrooms.
              </p>

              <div className="space-y-4">
                {facultyMembers.map((member, idx) => (
                  <div key={idx} className="p-5 bg-white border border-slate-200 rounded">
                    <h4 className="font-serif font-bold text-slate-900 text-base">{member.name}</h4>
                    <p className="text-xs font-mono text-[#c59b27] font-bold mb-1">{member.role}</p>
                    <p className="text-xs text-slate-500 italic mb-1">{member.degree}</p>
                    <p className="text-xs text-slate-600">{member.bio}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bb-magazine-frame">
              <img src={facultyImage} alt="Head of School Dr. Laura Mitchell and Faculty Seminar" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section id="bb-faq" className="bb-section-padded bg-white">
        <div className="bb-editorial-wrap max-w-3xl">
          <div className="bb-editorial-heading">
            <span className="bb-editorial-sub">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="bb-editorial-main-title">Admissions & Academy Information</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded overflow-hidden">
                <button
                  type="button"
                  className="w-full p-5 text-left font-serif font-bold text-slate-900 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors"
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${openFaqIndex === idx ? "rotate-180" : ""}`} />
                </button>

                {openFaqIndex === idx && (
                  <div className="p-5 text-slate-600 text-sm bg-white border-t border-slate-200 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Classical Footer */}
      <footer className="bg-[#051410] text-slate-300 py-16 border-t border-amber-500/30">
        <div className="bb-editorial-wrap">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bb-monogram-shield !w-7 !h-8 text-xs">BB</div>
                <span className="font-serif font-bold text-white text-lg">BRIGHTBRIDGE</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                An independent college preparatory academy for Pre-K through 12th Grade students.
              </p>
            </div>

            <div>
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4">Divisions</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#bb-divisions" onClick={(e) => scrollTo(e, "bb-divisions")}>Lower School (PK–5)</a></li>
                <li><a href="#bb-divisions" onClick={(e) => scrollTo(e, "bb-divisions")}>Middle School (6–8)</a></li>
                <li><a href="#bb-divisions" onClick={(e) => scrollTo(e, "bb-divisions")}>Upper Prep (9–12)</a></li>
                <li><a href="#bb-divisions" onClick={(e) => scrollTo(e, "bb-divisions")}>STEM & Arts Conservatory</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4">Admissions</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#bb-admissions" onClick={(e) => scrollTo(e, "bb-admissions")}>Inquire & Tour</a></li>
                <li><a href="#bb-calculator" onClick={(e) => scrollTo(e, "bb-calculator")}>Tuition Estimator</a></li>
                <li><a href="#bb-faculty" onClick={(e) => scrollTo(e, "bb-faculty")}>Faculty Directory</a></li>
                <li><a href="#bb-faq" onClick={(e) => scrollTo(e, "bb-faq")}>Admissions FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4">Admissions Office</h4>
              <p className="text-xs text-slate-300 mb-1">(800) 555-BRIGHT</p>
              <p className="text-xs text-slate-400 mb-4">admissions@brightbridge.edu</p>
              <a
                href="#bb-admissions"
                className="inline-flex items-center gap-2 bg-[#c59b27] text-[#0b2b22] font-extrabold px-4 py-2.5 rounded text-xs uppercase tracking-wider hover:bg-[#b48732]"
                onClick={(e) => scrollTo(e, "bb-admissions")}
              >
                Book Campus Visit
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} BrightBridge Academy. All rights reserved. Classical College Preparatory Education.
          </div>
        </div>
      </footer>
    </main>
  </div>
  );
}

const pageStyles = `
/* BrightBridge Academy - Ivy League Classical Editorial Design System */

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,400;1,600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap');

.brightbridge-site {
  --bb-ivy-emerald: #0b2b22;
  --bb-ivy-hover: #071f18;
  --bb-crimson-accent: #7a0f1d;
  --bb-gold-foil: #c59b27;
  --bb-gold-light: #e6c86e;
  
  --bb-parchment: #f5f2eb;
  --bb-white: #ffffff;
  --bb-border-subtle: #e2dcd0;
  --bb-border-gold: rgba(197, 155, 39, 0.35);
  
  --bb-text-ink: #121b18;
  --bb-text-muted: #4e5a56;
  --bb-text-light: #f5f2eb;

  background-color: var(--bb-parchment);
  color: var(--bb-text-ink);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  line-height: 1.65;
  overflow-x: clip;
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
   NAVIGATION ARCHITECTURE:
   1. Desktop Left Sidebar Navbar (>= 1024px)
   2. Mobile Top Mini-Header (< 1024px)
   3. Mobile Bottom Floating Navbar (< 1024px)
   ========================================================================== */

/* Brand Monogram Crest (Shared) */
.bb-crest-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  flex-shrink: 0;
}

.bb-monogram-shield {
  width: 36px;
  height: 40px;
  background: var(--bb-crimson-accent);
  border: 1.5px solid var(--bb-gold-foil);
  border-radius: 2px 2px 14px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bb-gold-foil);
  font-family: 'Playfair Display', serif;
  font-weight: 800;
  font-size: 0.95rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.bb-brand-name {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
  line-height: 1;
  letter-spacing: 0.04em;
}

.bb-brand-name span {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.55rem;
  font-weight: 700;
  color: var(--bb-gold-foil);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  margin-top: 3px;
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
  height: 100vh;
  height: 100dvh;
  z-index: 1000;
  background: linear-gradient(180deg, #0b2b22 0%, #08211a 50%, #051611 100%);
  border-right: 2px solid var(--bb-gold-foil);
  box-shadow: 4px 0 30px rgba(0, 0, 0, 0.35);
  flex-direction: column;
  justify-content: space-between;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.bb-sidebar-top {
  padding: 24px 20px 18px;
  border-bottom: 1px solid rgba(197, 155, 39, 0.25);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bb-sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.bb-brand-text {
  display: flex;
  flex-direction: column;
}

.bb-brand-name-text {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.15rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.05;
  letter-spacing: 0.05em;
}

.bb-brand-sub-text {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.56rem;
  font-weight: 700;
  color: var(--bb-gold-foil);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-top: 3px;
}

.bb-sidebar-badge {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  padding: 3px 10px;
  background: rgba(197, 155, 39, 0.12);
  border: 1px solid rgba(197, 155, 39, 0.35);
  border-radius: 20px;
  font-family: 'Outfit', sans-serif;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--bb-gold-light);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* Sidebar Navigation Links */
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
  color: var(--bb-gold-light);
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
  color: #f1f5f3;
  text-decoration: none;
  font-family: 'Outfit', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.bb-sidebar-label {
  color: #f1f5f3;
  transition: color 0.2s ease;
}

.bb-sidebar-icon-wrap {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  display: grid;
  place-items: center;
  color: #ffffff;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.bb-sidebar-link:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.25);
  transform: translateX(2px);
}

.bb-sidebar-link:hover .bb-sidebar-label {
  color: #ffffff;
}

.bb-sidebar-link:hover .bb-sidebar-icon-wrap {
  background: rgba(197, 155, 39, 0.3);
  border-color: rgba(197, 155, 39, 0.6);
  color: var(--bb-gold-foil);
}

/* Active State for Desktop Left Sidebar */
.bb-sidebar-link.active {
  background: linear-gradient(90deg, rgba(197, 155, 39, 0.25) 0%, rgba(197, 155, 39, 0.08) 100%);
  border: 1px solid var(--bb-gold-foil);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
}

.bb-sidebar-link.active .bb-sidebar-label {
  color: #ffffff;
  font-weight: 800;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.bb-sidebar-link.active .bb-sidebar-icon-wrap {
  background: var(--bb-gold-foil);
  color: #0b2b22;
  border-color: var(--bb-gold-light);
  box-shadow: 0 0 12px rgba(197, 155, 39, 0.55);
}

.bb-sidebar-active-indicator {
  position: absolute;
  right: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bb-gold-foil);
  box-shadow: 0 0 8px var(--bb-gold-foil);
}

/* Sidebar Footer */
.bb-sidebar-footer {
  padding: 18px 16px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.2);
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
  background: linear-gradient(135deg, var(--bb-gold-foil) 0%, #b88b22 100%);
  color: #0b2b22;
  font-family: 'Outfit', sans-serif;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 6px;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(197, 155, 39, 0.35);
  border: 1px solid var(--bb-gold-light);
  transition: all 0.2s ease;
}

.bb-sidebar-cta:hover {
  background: linear-gradient(135deg, #d8ad35 0%, var(--bb-gold-foil) 100%);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(197, 155, 39, 0.45);
}

.bb-sidebar-contact {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 8px;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.bb-contact-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.58rem;
  color: rgba(209, 220, 216, 0.6);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.bb-contact-val {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
}

.bb-sidebar-motto {
  text-align: center;
  font-family: 'Playfair Display', serif;
  font-size: 0.76rem;
  color: var(--bb-gold-foil);
  letter-spacing: 0.04em;
  opacity: 0.9;
}

/* ==========================================================================
   2. MOBILE TOP MINI HEADER (< 1024px)
   ========================================================================== */
.bb-mobile-header {
  display: none;
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(11, 43, 34, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #ffffff;
  border-bottom: 2px solid var(--bb-gold-foil);
  box-shadow: 0 4px 20px rgba(11, 43, 34, 0.35);
  transition: all 0.25s ease;
}

.bb-mobile-header.scrolled {
  background: rgba(6, 25, 20, 0.98);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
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
  background: var(--bb-gold-foil);
  color: #0b2b22;
  font-family: 'Outfit', sans-serif;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 6px 12px;
  border-radius: 4px;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(197, 155, 39, 0.3);
}

/* ==========================================================================
   3. MOBILE FIXED BOTTOM NAVBAR (< 1024px)
   ========================================================================== */
.bb-bottom-nav {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  z-index: 9999;
  background: rgba(11, 43, 34, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1.5px solid var(--bb-gold-foil);
  box-shadow: 0 -4px 25px rgba(0, 0, 0, 0.4);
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
  text-decoration: none;
  color: #f1f5f3;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  min-width: 0;
}

.bb-bottom-icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 24px;
  position: relative;
  transition: transform 0.2s ease;
}

.bb-bottom-icon {
  width: 19px;
  height: 19px;
  color: #ffffff;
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
  color: #f1f5f3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

/* Active Class for Mobile Bottom Navbar */
.bb-bottom-nav-item.active {
  color: var(--bb-gold-foil);
}

.bb-bottom-nav-item.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 26px;
  height: 2.5px;
  background: var(--bb-gold-foil);
  border-radius: 0 0 3px 3px;
  box-shadow: 0 2px 8px rgba(197, 155, 39, 0.8);
}

.bb-bottom-nav-item.active .bb-bottom-icon {
  transform: scale(1.12);
  color: var(--bb-gold-foil);
}

.bb-bottom-nav-item.active .bb-bottom-label {
  color: #ffffff;
  font-weight: 800;
}

/* ==========================================================================
   4. MAIN CONTENT CONTAINER & RESPONSIVE LAYOUT
   ========================================================================== */
.bb-main-content {
  width: 100%;
  min-height: 100vh;
}

@media (min-width: 1024px) {
  .bb-left-sidebar {
    display: flex !important;
  }
  .bb-mobile-header {
    display: none !important;
  }
  .bb-bottom-nav {
    display: none !important;
  }
  .bb-main-content {
    margin-left: 270px;
    width: calc(100% - 270px);
  }
}

@media (max-width: 1023px) {
  .bb-left-sidebar {
    display: none !important;
  }
  .bb-mobile-header {
    display: block !important;
  }
  .bb-bottom-nav {
    display: flex !important;
  }
  .bb-main-content {
    margin-left: 0 !important;
    width: 100% !important;
    padding-bottom: 74px;
  }
}
/* ==========================================================================
   HERO MAGAZINE COVER SECTION
   ========================================================================== */

.bb-hero-editorial {
  padding: 72px 0 96px;
  background: linear-gradient(180deg, var(--bb-ivy-emerald) 0%, #061914 100%);
  color: #ffffff;
  position: relative;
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
  background: rgba(197, 155, 39, 0.15);
  border: 1px solid var(--bb-gold-foil);
  color: var(--bb-gold-foil);
  padding: 6px 16px;
  border-radius: 2px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 24px;
}

.bb-editorial-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.6rem, 5vw, 4.2rem);
  font-weight: 900;
  line-height: 1.08;
  color: #ffffff;
  letter-spacing: -0.01em;
  margin-bottom: 24px;
}

.bb-editorial-title em {
  font-style: italic;
  color: var(--bb-gold-foil);
  font-weight: 400;
}

.bb-editorial-p {
  font-size: 1.1rem;
  color: #cbd5e1;
  line-height: 1.75;
  margin-bottom: 36px;
}

/* Magazine Image Cover Frame */
.bb-magazine-frame {
  position: relative;
  background: #000000;
  padding: 12px;
  border: 1px solid var(--bb-gold-foil);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
}

.bb-magazine-frame img {
  width: 100%;
  height: 480px;
  object-fit: cover;
  display: block;
}

.bb-magazine-badge {
  position: absolute;
  top: 24px;
  left: 24px;
  background: var(--bb-crimson-accent);
  color: #ffffff;
  padding: 6px 14px;
  font-family: 'Outfit', sans-serif;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 1px solid var(--bb-gold-foil);
}

/* ==========================================================================
   STATISTICAL HUD BAND
   ========================================================================== */

.bb-editorial-stats-band {
  background: #051410;
  border-top: 2px solid var(--bb-gold-foil);
  border-bottom: 2px solid var(--bb-gold-foil);
  padding: 36px 0;
  color: #ffffff;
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
  border-right: 1px solid rgba(255, 255, 255, 0.12);
}

.bb-stat-item:last-child {
  border-right: none;
}

.bb-stat-number {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--bb-gold-foil);
  line-height: 1;
}

.bb-stat-label {
  font-family: 'Outfit', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  color: #cbd5e1;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: 6px;
}

/* ==========================================================================
   INTERACTIVE ACADEMIC DIVISIONS
   ========================================================================== */

.bb-section-padded {
  padding: 96px 0;
}

.bb-editorial-heading {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 56px;
}

.bb-editorial-sub {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--bb-gold-foil);
  text-transform: uppercase;
  letter-spacing: 0.18em;
  display: inline-block;
  margin-bottom: 12px;
}

.bb-editorial-main-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  font-weight: 800;
  color: var(--bb-text-ink);
  line-height: 1.15;
}

.bg-\\[\\#0b2b22\\] .bb-editorial-main-title,
.bb-section-padded.bg-\\[\\#0b2b22\\] .bb-editorial-main-title,
.bb-editorial-main-title.text-white {
  color: #ffffff !important;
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
  font-size: 0.85rem;
  font-weight: 700;
  padding: 12px 24px;
  background: var(--bb-white);
  border: 1px solid var(--bb-border-subtle);
  color: var(--bb-text-ink);
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.bb-tab-btn:hover,
.bb-tab-btn.active {
  background: var(--bb-ivy-emerald);
  color: var(--bb-gold-foil);
  border-color: var(--bb-gold-foil);
}

.bb-division-feature-card {
  background: var(--bb-white);
  border: 1px solid var(--bb-border-gold);
  box-shadow: 0 15px 40px rgba(11, 43, 34, 0.05);
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 0;
  overflow: hidden;
}

.bb-division-card-body {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.bb-division-card-img {
  height: 100%;
  min-height: 380px;
}

.bb-division-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ==========================================================================
   ENHANCED ADMISSIONS TIMELINE CONNECTOR SYSTEM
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
  gap: 24px;
  position: relative;
}

.bb-timeline-stepper::before {
  content: '';
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: 27px;
  width: 2px;
  background: linear-gradient(180deg, var(--bb-gold-foil) 0%, rgba(197, 155, 39, 0.1) 100%);
  z-index: 1;
}

.bb-timeline-node {
  display: flex;
  gap: 24px;
  background: #051410;
  border: 1px solid rgba(197, 155, 39, 0.25);
  padding: 24px;
  border-radius: 4px;
  position: relative;
  z-index: 2;
  transition: all 0.3s ease;
}

.bb-timeline-node:hover {
  border-color: var(--bb-gold-foil);
  box-shadow: 0 10px 30px rgba(197, 155, 39, 0.15);
  transform: translateX(6px);
}

.bb-node-num {
  width: 56px;
  height: 56px;
  background: var(--bb-ivy-emerald);
  border: 2px solid var(--bb-gold-foil);
  color: var(--bb-gold-foil);
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
}

.bb-node-content {
  flex-grow: 1;
}

.bb-node-date {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--bb-gold-foil);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  display: inline-block;
  margin-bottom: 4px;
}

.bb-node-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 6px;
}

.bb-node-desc {
  font-size: 0.85rem;
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   TUITION AID & SCHOLARSHIP CALCULATOR
   ========================================================================== */

.bb-tuition-tiers-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  margin-bottom: 56px;
}

.bb-tuition-tier-card {
  background: var(--bb-white);
  border: 1px solid var(--bb-border-subtle);
  border-radius: 4px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 30px rgba(11, 43, 34, 0.04);
  position: relative;
  transition: all 0.3s ease;
}

.bb-tuition-tier-card:hover {
  transform: translateY(-4px);
  border-color: var(--bb-gold-foil);
  box-shadow: 0 15px 35px rgba(197, 155, 39, 0.15);
}

.bb-tuition-tier-card.featured {
  border: 2px solid var(--bb-gold-foil);
  background: #fffdf9;
}

.bb-featured-tag {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bb-crimson-accent);
  color: #ffffff;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 12px;
  border-radius: 2px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border: 1px solid var(--bb-gold-foil);
}

.bb-calculator-box {
  background: var(--bb-ivy-emerald);
  color: #ffffff;
  border: 2px solid var(--bb-gold-foil);
  padding: 48px;
  max-width: 980px;
  margin: 0 auto;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
}

@media (max-width: 1024px) {
  .bb-tuition-tiers-grid {
    grid-template-columns: 1fr;
  }
}

/* Responsive Design Rules */
@media (max-width: 1024px) {
  .bb-hero-magazine-grid,
  .bb-division-feature-card,
  .bb-timeline-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .bb-stats-flex {
    grid-template-columns: 1fr;
  }
  .bb-stat-item {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    padding-bottom: 16px;
  }
  .bb-calculator-box {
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
