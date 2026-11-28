import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Clock3,
  Compass,
  FileText,
  Filter,
  GraduationCap,
  Heart,
  Info,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
  X,
} from "lucide-react";

import { imageUrl } from "../../assets/images";

const fallbackAtlas = imageUrl("education/atlascollege.webp") || "/images/education/atlascollege.webp";

const heroImage = imageUrl("education/atlascollege/atlas-hero-new.jpg") || imageUrl("education/atlascollege/atlas-hero.webp") || fallbackAtlas;
const heroImageFallback = imageUrl("education/atlascollege/atlas-hero.webp") || "/images/education/atlascollege/atlas-hero.webp";
const counselorLaura = imageUrl("education/atlascollege/counselor-laura.jpg") || imageUrl("education/atlascollege/atlas-counselors.webp") || fallbackAtlas;
const counselorDavid = imageUrl("education/atlascollege/counselor-david.jpg") || imageUrl("education/atlascollege/atlas-counselors.webp") || fallbackAtlas;
const counselorMaria = imageUrl("education/atlascollege/counselor-maria.jpg") || imageUrl("education/atlascollege/atlas-counselors.webp") || fallbackAtlas;
const counselorJames = imageUrl("education/atlascollege/counselor-james.jpg") || imageUrl("education/atlascollege/atlas-counselors.webp") || fallbackAtlas;
const campusIvy = imageUrl("education/atlascollege/campus-ivy.jpg") || fallbackAtlas;


const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Programs", href: "#programs" },
  { name: "Counselors", href: "#counselors" },
  { name: "Strategy Tool", href: "#strategy-tool" },
  { name: "Roadmap", href: "#roadmap" },
  { name: "Outcomes", href: "#outcomes" },
  { name: "FAQ", href: "#faq" },
];

const services = [
  {
    icon: Compass,
    title: "Personalized Roadmaps",
    badge: "Custom Strategy",
    text: "Tailored academic & extracurricular blueprints aligned with your student's unique goals, passions, and high school timeline.",
  },
  {
    icon: Users,
    title: "Former Admissions Officers",
    badge: "Insider Knowledge",
    text: "Direct guidance from veteran admissions staff who understand behind-the-scenes committee decisions at top universities.",
  },
  {
    icon: FileText,
    title: "Standout Essay Coaching",
    badge: "Authentic Voice",
    text: "Brainstorming and line-by-line editing to craft memorable Personal Statements and supplemental essays that pop.",
  },
  {
    icon: MessageCircle,
    title: "Mock Interview Prep",
    badge: "Confidence Boost",
    text: "Simulated alumni, department, and honors program interviews with constructive video feedback and body language tips.",
  },
  {
    icon: Target,
    title: "Balanced College Lists",
    badge: "Fit-First Focus",
    text: "Data-informed selection of Reach, Target, and Safety colleges matching academic fit, culture, and financial parameters.",
  },
  {
    icon: Heart,
    title: "Family Stress Reduction",
    badge: "Calm & Structured",
    text: "Transparent weekly parent portals, deadline management, and regular check-ins that take friction out of the household.",
  },
];

const programs = [
  {
    id: "early",
    title: "Early High School Foundation",
    grade: "Grades 9–10",
    duration: "6–12 Months",
    tag: "9th-10th",
    text: "Build strong academic course selection, summer activity strategy, leadership projects, and early testing timelines.",
    icon: Compass,
    highlights: ["Course selection planning", "Extracurricular strategy", "Summer program positioning"],
  },
  {
    id: "list",
    title: "College Strategy & List Curation",
    grade: "Grades 10–11",
    duration: "3–6 Months",
    tag: "10th-11th",
    text: "In-depth research and curation of a strategic college list based on academic profile, target major, and budget.",
    icon: BookOpen,
    highlights: ["Campus visit itineraries", "Demonstrated interest plans", "Financial fit analysis"],
  },
  {
    id: "bootcamp",
    title: "Comprehensive Application Suite",
    grade: "Grades 11–12",
    duration: "4–9 Months",
    tag: "11th-12th",
    text: "Complete end-to-end management of Common App, Coalition, and UC applications with deadline tracking.",
    icon: FileText,
    highlights: ["Common App & UC apps", "Activities list optimization", "LOR strategy"],
  },
  {
    id: "essay",
    title: "Personal Statement & Essay Mastery",
    grade: "Grades 11–12",
    duration: "2–4 Months",
    tag: "11th-12th",
    text: "Intensive 1:1 essay coaching to brainstorm, outline, refine, and polish primary and supplemental essays.",
    icon: Sparkles,
    highlights: ["Unlimited essay revisions", "Topic selection brainstorm", "Grammar & tone check"],
  },
  {
    id: "interview",
    title: "Interview & Portfolio Prep",
    grade: "Grades 11–12",
    duration: "1–2 Months",
    tag: "11th-12th",
    text: "Targeted practice for Ivy League, BS/MD, and scholarship interviews with tailored question prep.",
    icon: MessageCircle,
    highlights: ["Mock video sessions", "Resume & portfolio polish", "Post-interview follow up"],
  },
  {
    id: "transfer",
    title: "Transfer & Special Pathways",
    grade: "All Grades",
    duration: "Flexible",
    tag: "Transfer",
    text: "Strategic counseling for community college transfers, lateral 4-year transfers, and gap year planning.",
    icon: GraduationCap,
    highlights: ["Credit transfer review", "Mid-year updates", "Targeted essay strategy"],
  },
];

const counselors = [
  {
    name: "Laura Bennett, M.Ed.",
    role: "Lead Admissions Strategist",
    image: counselorLaura,
    alma: "Former Dartmouth Admissions Officer",
    exp: "14+ Years Experience",
    bio: "Specializes in Ivy League and Tier-1 university applications, essay narrative development, and high-impact extracurricular positioning.",
    tags: ["Ivy League", "STEM & Humanities", "Essay Expert"],
  },
  {
    name: "David Kim, M.A.",
    role: "Senior College Counselor",
    image: counselorDavid,
    alma: "Former USC Admissions Reader",
    exp: "11+ Years Experience",
    bio: "Focuses on holistic student development, engineering & computer science major pathways, and merit scholarship strategies.",
    tags: ["STEM Pathways", "UC System", "Scholarships"],
  },
  {
    name: "Maria Hernandez, M.Ed.",
    role: "Admissions Counselor",
    image: counselorMaria,
    alma: "Former NYU Admissions Advisor",
    exp: "9+ Years Experience",
    bio: "Passionate about helping students find creative voice in essays, navigating pre-med/pre-law tracks, and campus fit matching.",
    tags: ["Pre-Med / BS-MD", "Arts & Business", "Interview Coach"],
  },
  {
    name: "James Wilson, M.A.",
    role: "College & Financial Advisor",
    image: counselorJames,
    alma: "Former UCLA Admissions Officer",
    exp: "12+ Years Experience",
    bio: "Expert in college list balancing, athletic recruiting advisory, transfer applications, and financial award negotiation.",
    tags: ["Athletic Advisory", "Financial Aid", "Transfers"],
  },
];

const journeySteps = [
  {
    step: "01",
    title: "Diagnostic Assessment",
    desc: "We analyze transcripts, test scores, extracurriculars, and student interests to establish a baseline readiness profile.",
    details: "Includes 90-minute family discovery call & transcript evaluation.",
  },
  {
    step: "02",
    title: "Strategic Blueprint",
    desc: "Custom milestone timeline covering standardized testing, course selection, and unique passion project development.",
    details: "Interactive digital dashboard updated weekly.",
  },
  {
    step: "03",
    title: "College Curation",
    desc: "Data-driven research to build a highly balanced list of Reach, Target, and Safety institutions.",
    details: "In-depth breakdown of admission probability & financial fit.",
  },
  {
    step: "04",
    title: "Essay Creation",
    desc: "Guided story excavation, topic development, drafting, and rigorous editing for all primary & supplemental essays.",
    details: "Average 48-hour turnarounds on draft reviews.",
  },
  {
    step: "05",
    title: "Application Perfection",
    desc: "Meticulous review of every section of the Common App, UC App, and Coalition portals prior to submission.",
    details: "Zero-error quality check on all activities and descriptions.",
  },
  {
    step: "06",
    title: "Decision & Merit Review",
    desc: "Evaluating offer letters, comparing financial aid packages, appeal guidance, and final matriculation decision.",
    details: "Financial aid appeal coaching & waitlist strategy.",
  },
];

const sampleColleges = [
  { name: "Stanford University", type: "Reach", rate: "3.9%", avgSat: "1500-1570", tag: "Ivy/Tier 1" },
  { name: "UCLA", type: "Match", rate: "8.6%", avgSat: "1410-1540", tag: "Public Ivy" },
  { name: "University of Michigan", type: "Match", rate: "17.7%", avgSat: "1350-1530", tag: "Public Ivy" },
  { name: "UC Berkeley", type: "Reach", rate: "11.4%", avgSat: "1410-1540", tag: "Public Ivy" },
  { name: "Boston University", type: "Likely", rate: "14.4%", avgSat: "1370-1510", tag: "Top 40" },
  { name: "NYU Stern", type: "Reach", rate: "7.0%", avgSat: "1490-1560", tag: "Top Business" },
  { name: "University of Virginia", type: "Match", rate: "16.3%", avgSat: "1400-1540", tag: "Public Ivy" },
  { name: "Georgetown University", type: "Reach", rate: "12.0%", avgSat: "1420-1560", tag: "Top 20" },
];

const faqs = [
  {
    q: "When is the best time to start college counseling?",
    a: "Starting in 9th or 10th grade allows the greatest opportunity to shape academic course selection, extracurricular leadership, and summer opportunities without last-minute stress. However, we also offer intensive senior year application bootcamps starting in the summer before 12th grade.",
  },
  {
    q: "How many students does each counselor work with?",
    a: "To guarantee personalized attention and rapid turnaround times (under 48 hours for essay edits), our counselors maintain strict cap limits of no more than 15–20 seniors per application cycle.",
  },
  {
    q: "How do you assist with college essays without taking over the student's voice?",
    a: "We act as editors and mentors, never ghostwriters. Our structured brainstorming prompts draw out genuine personal stories. We teach students how to refine their narrative structure, tone, and clarity while ensuring the final essay remains 100% authentic to their own voice.",
  },
  {
    q: "Do you offer guidance on merit scholarships and financial aid?",
    a: "Yes! Every custom college list includes financial fit analyses. We help families identify merit scholarship targets, review FAFSA/CSS Profile strategies, and assist with financial aid appeal letters if offers fall short.",
  },
  {
    q: "Do you offer guarantees on college admissions?",
    a: "Ethical college counseling organizations do not offer guaranteed admissions, as decisions rest solely with university committees. What we DO guarantee is a strategic, error-free application process that maximizes your student's statistical and holistic admission probability.",
  },
  {
    q: "How does Atlas handle test-optional policies?",
    a: "We evaluate test-optional strategy on a school-by-school basis. We compare a student's SAT/ACT score against each college's middle 50% range to determine whether submitting or withholding scores will yield a stronger application.",
  },
];

export function AtlasCollegeCounseling() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#about");
  const [isScrolled, setIsScrolled] = useState(false);

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedProgramFilter, setSelectedProgramFilter] = useState("All");
  const [activeRoadmapStep, setActiveRoadmapStep] = useState(0);

  // Strategy Tool state
  const [searchCollege, setSearchCollege] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [userGpa, setUserGpa] = useState("3.85");
  const [userSat, setUserSat] = useState("1450");
  const [myList, setMyList] = useState([
    { name: "Stanford University", status: "Reach" },
    { name: "UCLA", status: "Match" },
    { name: "University of Michigan", status: "Match" },
    { name: "Boston University", status: "Likely" },
  ]);
  const [newCollegeName, setNewCollegeName] = useState("");
  const [newCollegeStatus, setNewCollegeStatus] = useState("Match");

  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [selectedCounselor, setSelectedCounselor] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    studentGrade: "11th Grade",
    interests: "Comprehensive Application Support",
  });

  // Sticky navbar scroll listener & active nav scrollspy
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveNav(`#${sectionId}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle body scroll lock, Escape key, and resize on mobile menu & modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (isBookingOpen) setIsBookingOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1180 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen || isBookingOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, isBookingOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveNav(href);
    setMobileMenuOpen(false);

    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const headerOffset = 90;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleAddCollege = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollegeName.trim()) return;
    setMyList([...myList, { name: newCollegeName.trim(), status: newCollegeStatus }]);
    setNewCollegeName("");
  };

  const handleRemoveCollege = (index: number) => {
    setMyList(myList.filter((_, i) => i !== index));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setIsBookingOpen(false);
    }, 2800);
  };

  const filteredColleges = sampleColleges.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchCollege.toLowerCase());
    const matchesFilter = filterType === "All" || c.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const filteredPrograms = programs.filter((p) => {
    if (selectedProgramFilter === "All") return true;
    if (selectedProgramFilter === "9th-10th") return p.tag.includes("9th") || p.tag.includes("10th");
    if (selectedProgramFilter === "11th-12th") return p.tag.includes("11th") || p.tag.includes("12th");
    if (selectedProgramFilter === "Transfer") return p.tag === "Transfer";
    return true;
  });

  return (
    <main className="atlas-app" id="about">
      <style>{pageStyles}</style>
      {/* Top Banner Notice & Sticky Header Wrapper */}
      <header className={`atlas-header-wrapper ${isScrolled ? "scrolled" : ""}`}>
        {/* Top Banner Notice */}
        <div className="atlas-top-bar">
          <div className="atlas-container atlas-top-bar-content">
            <div className="atlas-top-bar-text">
              <Sparkles className="icon-gold icon-sparkle-spin" />
              <span>
                <strong>Fall 2026 Admissions Cohort Open</strong>
                <span className="atlas-top-bar-subtext"> — Limited spots available per counselor</span>
              </span>
            </div>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="atlas-top-bar-btn"
              aria-label="Reserve Your Consultation"
            >
              <span>Reserve Consultation</span>
              <ArrowRight className="top-btn-arrow" />
            </button>
          </div>
        </div>

        {/* Main Sticky Navigation Bar */}
        <nav className="atlas-header" aria-label="Main Navigation">
          <div className="atlas-container atlas-nav-inner">
            <a
              href="#about"
              className="atlas-brand"
              onClick={(e) => handleNavClick(e, "#about")}
              aria-label="Atlas College Counseling Home"
            >
              <div className="atlas-brand-badge">✧</div>
              <div className="atlas-brand-text">
                <span className="atlas-brand-title">ATLAS</span>
                <span className="atlas-brand-sub">COLLEGE COUNSELING</span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="atlas-nav-links">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`atlas-nav-link ${activeNav === link.href ? "active" : ""}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Nav Actions & Mobile Toggle */}
            <div className="atlas-nav-cta">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="atlas-btn-gold atlas-nav-desktop-btn"
              >
                <CalendarDays size={16} />
                <span>Book Consultation</span>
              </button>

              <button
                className={`atlas-mobile-toggle ${mobileMenuOpen ? "open" : ""}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay Backdrop */}
      <div
        className={`atlas-mobile-backdrop ${mobileMenuOpen ? "is-visible" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Mobile Off-Canvas Drawer */}
      <div
        className={`atlas-mobile-drawer ${mobileMenuOpen ? "is-open" : ""}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="atlas-mobile-drawer-header">
          <div className="atlas-brand-mini">
            <div className="atlas-brand-badge-mini">✧</div>
            <div className="atlas-brand-text-mini">
              <span className="atlas-brand-title-mini">ATLAS</span>
              <span className="atlas-brand-sub-mini">COLLEGE COUNSELING</span>
            </div>
          </div>
          <button
            className="atlas-mobile-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation drawer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="atlas-mobile-drawer-body">
          <div className="atlas-mobile-menu-label">Navigation</div>
          <div className="atlas-mobile-menu-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`atlas-mobile-link ${activeNav === link.href ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                <span>{link.name}</span>
                <ArrowRight className="mobile-link-arrow" size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="atlas-mobile-drawer-footer">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsBookingOpen(true);
            }}
            className="atlas-btn-gold atlas-mobile-cta-btn"
          >
            <CalendarDays size={16} />
            <span>Book Free Consultation</span>
          </button>

          <div className="atlas-mobile-contact-card">
            <div className="atlas-mobile-contact-badge">
              <Sparkles size={13} className="icon-gold" />
              <span>Fall 2026 Admissions Open</span>
            </div>
            <div className="atlas-mobile-contact-note">
              Comprehensive Ivy & Elite College Counseling
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="atlas-hero-section">
        <div className="atlas-container hero-grid">
          <div className="hero-content">
            <div className="atlas-pill-tag">
              <Compass className="icon-gold" /> Purposefully Planned Admissions
            </div>
            <h1 className="hero-headline">
              Your College Journey.
              <br />
              <span className="text-highlight">Purposefully Planned.</span>
              <br />
              Confidently Achieved.
            </h1>
            <p className="hero-description">
              Personalized 1:1 college counseling for high school students and families. From academic roadmap building and custom essay strategy to Ivy League &amp; Top 50 admissions success.
            </p>

            <div className="hero-actions">
              <button onClick={() => setIsBookingOpen(true)} className="atlas-btn-primary">
                Schedule Free Strategy Call <ArrowRight />
              </button>
              <a
                href="#strategy-tool"
                className="atlas-btn-secondary"
                onClick={(e) => handleNavClick(e, "#strategy-tool")}
              >
                Try List Builder Tool <BarChart3 />
              </a>
            </div>

            {/* Feature Pills */}
            <div className="hero-feature-pills">
              <div className="feature-pill">
                <FileText />
                <span>Essay Coaching</span>
              </div>
              <div className="feature-pill">
                <Target />
                <span>List Strategy</span>
              </div>
              <div className="feature-pill">
                <CalendarDays />
                <span>Deadline Tracker</span>
              </div>
              <div className="feature-pill">
                <Users />
                <span>Mock Interviews</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Area */}
          <div className="hero-visual-wrapper">
            <div className="hero-image-card">
              <img
                src={heroImage}
                alt="Atlas College Counseling Student & Advisor Session"
                className="hero-img"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.triedWebp) {
                    target.dataset.triedWebp = "true";
                    target.src = heroImageFallback;
                  } else if (!target.dataset.triedFallback) {
                    target.dataset.triedFallback = "true";
                    target.src = fallbackAtlas;
                  }
                }}
              />
              <div className="hero-img-overlay" />
              <div className="hero-image-badge">
                <Sparkles size={14} className="icon-gold" />
                <span>1:1 Ivy &amp; Elite Admissions Advisory</span>
              </div>
            </div>

            {/* Floating Interactive Widget 1: College List Tracker */}
            <div className="floating-card list-tracker-card">
              <div className="floating-card-header">
                <Target className="icon-sage" />
                <div>
                  <strong>Student College Tracker</strong>
                  <small>4 Active Applications</small>
                </div>
              </div>
              <div className="mini-college-list">
                {myList.slice(0, 4).map((col, idx) => (
                  <div key={idx} className="mini-college-item">
                    <span>{col.name}</span>
                    <span className={`tag-badge tag-${col.status.toLowerCase()}`}>{col.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Interactive Widget 2: Live Counselor Message */}
            <div className="floating-card message-card">
              <div className="msg-header">
                <div className="msg-avatar">LB</div>
                <div>
                  <strong>Laura Bennett (Lead Counselor)</strong>
                  <small>Just now</small>
                </div>
              </div>
              <p className="msg-text">
                "Great work on your Common App draft! Your personal statement narrative is looking stellar."
              </p>
              <div className="msg-status">
                <CheckCircle2 className="icon-green" /> Draft Approved · 98% Readiness
              </div>
            </div>
          </div>
        </div>

        {/* Hero Background Campus Wallpaper */}
        <div className="hero-bg-texture" />
      </section>

      {/* Stats Counter Bar */}
      <section className="atlas-stats-section">
        <div className="atlas-container stats-grid">
          <div className="stat-card">
            <GraduationCap className="stat-icon" />
            <div className="stat-num">1,250+</div>
            <div className="stat-label">Students Advised</div>
          </div>
          <div className="stat-card">
            <ShieldCheck className="stat-icon" />
            <div className="stat-num">98%</div>
            <div className="stat-label">Acceptance Rate</div>
          </div>
          <div className="stat-card">
            <Award className="stat-icon" />
            <div className="stat-num">$24M+</div>
            <div className="stat-label">Scholarships Earned</div>
          </div>
          <div className="stat-card">
            <Star className="stat-icon" />
            <div className="stat-num">4.9 / 5.0</div>
            <div className="stat-label">Family Satisfaction</div>
          </div>
          <div className="stat-card">
            <Clock3 className="stat-icon" />
            <div className="stat-num">&lt; 48 Hrs</div>
            <div className="stat-label">Avg. Essay Turnaround</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="atlas-section" id="services">
        <div className="atlas-container">
          <div className="section-header text-center">
            <div className="atlas-pill-tag">Why Families Partner With Atlas</div>
            <h2 className="section-title">Comprehensive Support for Every Step</h2>
            <p className="section-subtitle">
              We remove the stress and confusion from college admissions, providing a structured, supportive, and data-informed pathway.
            </p>
          </div>

          <div className="services-grid">
            {services.map((srv, idx) => {
              const IconComponent = srv.icon;
              return (
                <div key={idx} className="service-card">
                  <div className="service-card-top">
                    <div className="service-icon-box">
                      <IconComponent />
                    </div>
                    <span className="service-badge">{srv.badge}</span>
                  </div>
                  <h3 className="service-title">{srv.title}</h3>
                  <p className="service-desc">{srv.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs & Offerings Section */}
      <section className="atlas-section soft-bg" id="programs">
        <div className="atlas-container">
          <div className="section-header text-center">
            <div className="atlas-pill-tag">Tailored High School Programs</div>
            <h2 className="section-title">Guidance Built Around Your Timeline</h2>
            <p className="section-subtitle">
              Whether you are an ambitious 9th grader planning ahead or a senior writing final supplemental essays, we have a dedicated program for you.
            </p>

            {/* Filter Buttons */}
            <div className="filter-button-group">
              {["All", "9th-10th", "11th-12th", "Transfer"].map((filter) => (
                <button
                  key={filter}
                  className={`filter-btn ${selectedProgramFilter === filter ? "active" : ""}`}
                  onClick={() => setSelectedProgramFilter(filter)}
                >
                  {filter === "All" ? "All Programs" : filter}
                </button>
              ))}
            </div>
          </div>

          <div className="programs-grid">
            {filteredPrograms.map((prog) => {
              const IconComp = prog.icon;
              return (
                <div key={prog.id} className="program-card">
                  <div className="program-card-header">
                    <div className="program-grade-pill">{prog.grade}</div>
                    <span className="program-duration"><Clock className="icon-inline" /> {prog.duration}</span>
                  </div>
                  <div className="program-icon-title">
                    <IconComp className="program-icon" />
                    <h3>{prog.title}</h3>
                  </div>
                  <p className="program-text">{prog.text}</p>
                  <ul className="program-highlights">
                    {prog.highlights.map((h, i) => (
                      <li key={i}>
                        <Check className="icon-green" /> {h}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => setIsBookingOpen(true)} className="program-btn">
                    Enquire About Program <ArrowRight />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Counselors Section */}
      <section className="atlas-section" id="counselors">
        <div className="atlas-container">
          <div className="section-header text-center">
            <div className="atlas-pill-tag">Meet Our Expert Team</div>
            <h2 className="section-title">Former Admissions Officers &amp; Dedicated Mentors</h2>
            <p className="section-subtitle">
              Our counselors bring insider knowledge from top universities combined with warm, student-first coaching.
            </p>
          </div>

          <div className="counselors-grid">
            {counselors.map((c, i) => (
              <div key={i} className="counselor-card">
                <div className="counselor-image-wrapper">
                  <img src={c.image} alt={c.name} className="counselor-img" />
                  <div className="counselor-badge">{c.exp}</div>
                </div>
                <div className="counselor-info">
                  <h3 className="counselor-name">{c.name}</h3>
                  <div className="counselor-role">{c.role}</div>
                  <div className="counselor-alma"><GraduationCap className="icon-gold" /> {c.alma}</div>
                  <p className="counselor-bio">{c.bio}</p>
                  <div className="counselor-tags">
                    {c.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="counselor-tag">{tag}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCounselor(c.name);
                      setIsBookingOpen(true);
                    }}
                    className="counselor-book-btn"
                  >
                    Book Consultation with {c.name.split(" ")[0]} <ArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive College Strategy & List Curation Tool */}
      <section className="atlas-section dark-bg" id="strategy-tool">
        <div className="atlas-container">
          <div className="section-header text-center light-text">
            <div className="atlas-pill-tag gold-pill">Interactive Strategy Workspace</div>
            <h2 className="section-title panel-title">College List Builder &amp; Target Evaluator</h2>
            <p className="section-subtitle panel-subtitle">
              Simulate your college list balancing. Calculate your reach, match, and safety profile with our interactive dashboard.
            </p>
          </div>

          <div className="strategy-tool-card">
            <div className="tool-grid">
              {/* Left Column: List Simulator */}
              <div className="tool-panel">
                <div className="tool-panel-title">
                  <Target className="icon-gold" />
                  <h3>My Target College List ({myList.length})</h3>
                </div>

                <form onSubmit={handleAddCollege} className="add-college-form">
                  <input
                    type="text"
                    placeholder="e.g. Harvard, Cornell, Northwestern..."
                    value={newCollegeName}
                    onChange={(e) => setNewCollegeName(e.target.value)}
                    className="tool-input"
                  />
                  <select
                    value={newCollegeStatus}
                    onChange={(e) => setNewCollegeStatus(e.target.value)}
                    className="tool-select"
                  >
                    <option value="Reach">Reach</option>
                    <option value="Match">Match</option>
                    <option value="Likely">Likely</option>
                  </select>
                  <button type="submit" className="atlas-btn-gold">
                    <Plus /> Add
                  </button>
                </form>

                <div className="college-items-container">
                  {myList.length === 0 ? (
                    <div className="empty-list-msg">No colleges added yet. Type a college above to get started!</div>
                  ) : (
                    myList.map((item, idx) => (
                      <div key={idx} className="college-list-row">
                        <span className="college-name-str">{item.name}</span>
                        <span className={`tag-badge tag-${item.status.toLowerCase()}`}>{item.status}</span>
                        <button
                          onClick={() => handleRemoveCollege(idx)}
                          className="remove-btn"
                          title="Remove college"
                        >
                          <X />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <div className="tool-summary-footer">
                  <div className="summary-stat">
                    <span>Reaches</span>
                    <strong>{myList.filter((m) => m.status === "Reach").length}</strong>
                  </div>
                  <div className="summary-stat">
                    <span>Matches</span>
                    <strong>{myList.filter((m) => m.status === "Match").length}</strong>
                  </div>
                  <div className="summary-stat">
                    <span>Likelys</span>
                    <strong>{myList.filter((m) => m.status === "Likely").length}</strong>
                  </div>
                </div>
              </div>

              {/* Right Column: Database Explorer */}
              <div className="tool-panel">
                <div className="tool-panel-title">
                  <Search className="icon-gold" />
                  <h3>College Admissions Quick Reference</h3>
                </div>

                <div className="tool-filter-bar">
                  <div className="search-box">
                    <Search className="search-icon" />
                    <input
                      type="text"
                      placeholder="Search college name..."
                      value={searchCollege}
                      onChange={(e) => setSearchCollege(e.target.value)}
                    />
                  </div>
                  <div className="filter-select-box">
                    <Filter className="filter-icon" />
                    <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                      <option value="All">All Categories</option>
                      <option value="Reach">Reach Schools</option>
                      <option value="Match">Match Schools</option>
                      <option value="Likely">Likely Schools</option>
                    </select>
                  </div>
                </div>

                <div className="college-db-list">
                  {filteredColleges.map((c, i) => (
                    <div key={i} className="db-college-card">
                      <div className="db-card-main">
                        <div>
                          <strong>{c.name}</strong>
                          <span className="db-college-tag">{c.tag}</span>
                        </div>
                        <span className={`tag-badge tag-${c.type.toLowerCase()}`}>{c.type}</span>
                      </div>
                      <div className="db-card-stats">
                        <span>Acc. Rate: <b>{c.rate}</b></span>
                        <span>Middle 50% SAT: <b>{c.avgSat}</b></span>
                        <button
                          onClick={() => {
                            if (!myList.some((m) => m.name === c.name)) {
                              setMyList([...myList, { name: c.name, status: c.type }]);
                            }
                          }}
                          className="quick-add-btn"
                        >
                          + Add to List
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counseling Journey Roadmap */}
      <section className="atlas-section" id="roadmap">
        <div className="atlas-container">
          <div className="section-header text-center">
            <div className="atlas-pill-tag">Our Proven Framework</div>
            <h2 className="section-title">The 6-Step Counseling Roadmap</h2>
            <p className="section-subtitle">
              From diagnostic profiling to final offer selection, our structured process brings order, clarity, and peace of mind.
            </p>
          </div>

          <div className="roadmap-stepper">
            <div className="roadmap-tabs">
              {journeySteps.map((stepObj, idx) => (
                <button
                  key={idx}
                  className={`roadmap-tab ${activeRoadmapStep === idx ? "active" : ""}`}
                  onClick={() => setActiveRoadmapStep(idx)}
                >
                  <span className="step-num">{stepObj.step}</span>
                  <span className="step-title">{stepObj.title}</span>
                </button>
              ))}
            </div>

            <div className="roadmap-active-content">
              <div className="roadmap-detail-card">
                <div className="step-badge">Step {journeySteps[activeRoadmapStep].step} of 06</div>
                <h3>{journeySteps[activeRoadmapStep].title}</h3>
                <p className="step-desc">{journeySteps[activeRoadmapStep].desc}</p>
                <div className="step-highlight">
                  <Sparkles className="icon-gold" />
                  <span>{journeySteps[activeRoadmapStep].details}</span>
                </div>
                <div className="step-nav-buttons">
                  <button
                    disabled={activeRoadmapStep === 0}
                    onClick={() => setActiveRoadmapStep(activeRoadmapStep - 1)}
                    className="step-btn"
                  >
                    Previous Step
                  </button>
                  <button
                    disabled={activeRoadmapStep === journeySteps.length - 1}
                    onClick={() => setActiveRoadmapStep(activeRoadmapStep + 1)}
                    className="step-btn primary"
                  >
                    Next Step <ArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Highlight Showcase */}
      <section className="atlas-section campus-banner-section">
        <div className="campus-banner-img-container">
          <img src={campusIvy} alt="Prestigious University Campus Quad" className="campus-banner-img" />
          <div className="campus-banner-overlay" />
        </div>
        <div className="atlas-container campus-banner-content">
          <div className="campus-box">
            <div className="atlas-pill-tag gold-pill">Proven Outcome Track Record</div>
            <h2>Over 92% of Atlas Students Enter One of Their Top-3 Target Colleges</h2>
            <p>
              Whether aim is Ivy League excellence, top STEM universities, liberal arts powerhouses, or maximum merit scholarship funding, our counselors empower students to stand out.
            </p>
            <div className="campus-actions">
              <button onClick={() => setIsBookingOpen(true)} className="atlas-btn-gold">
                Schedule Consultation Call <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes & Results */}
      <section className="atlas-section soft-bg" id="outcomes">
        <div className="atlas-container">
          <div className="section-header text-center">
            <div className="atlas-pill-tag">Data That Matters</div>
            <h2 className="section-title">Measurable Results &amp; Student Outcomes</h2>
            <p className="section-subtitle">
              We track our performance across every admissions cycle to maintain exceptional standards.
            </p>
          </div>

          <div className="outcomes-grid">
            <div className="outcome-card">
              <div className="outcome-header">Admissions Rate</div>
              <div className="outcome-val">98%</div>
              <div className="progress-bar-wrap">
                <div className="progress-bar-fill" style={{ width: "98%" }} />
              </div>
              <p className="outcome-desc">Accepted to a top 4-year university</p>
            </div>

            <div className="outcome-card">
              <div className="outcome-header">Scholarship Dollars</div>
              <div className="outcome-val">$24M+</div>
              <div className="stat-sub">$38,200 avg per student</div>
              <p className="outcome-desc">Merit scholarships &amp; institutional aid</p>
            </div>

            <div className="outcome-card">
              <div className="outcome-header">Student Confidence</div>
              <div className="outcome-val">3.1 → 8.9</div>
              <div className="growth-indicator">
                <span className="growth-bar b1" />
                <span className="growth-bar b2" />
                <span className="growth-bar b3" />
              </div>
              <p className="outcome-desc">Pre vs Post counseling self-reported rating</p>
            </div>

            <div className="outcome-card">
              <div className="outcome-header">On-Time Submissions</div>
              <div className="outcome-val">100%</div>
              <div className="progress-bar-wrap">
                <div className="progress-bar-fill green-fill" style={{ width: "100%" }} />
              </div>
              <p className="outcome-desc">Applications finalized before deadlines</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="atlas-section">
        <div className="atlas-container">
          <div className="section-header text-center">
            <div className="atlas-pill-tag">Testimonials</div>
            <h2 className="section-title">What Families &amp; Students Say</h2>
            <p className="section-subtitle">Real stories of calm, clarity, and college success.</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon" />
                ))}
              </div>
              <p className="testimonial-text">
                "Atlas helped me transform my scattered high school experiences into a cohesive story. Laura's essay coaching was instrumental in getting into my dream school!"
              </p>
              <div className="testimonial-author">
                <strong>Sophie L.</strong>
                <span className="author-detail">UCLA · Class of 2028</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon" />
                ))}
              </div>
              <p className="testimonial-text">
                "As parents of a high school senior, the college process felt overwhelming. Atlas took the tension out of our home with weekly check-ins and total deadline management."
              </p>
              <div className="testimonial-author">
                <strong>The Patel Family</strong>
                <span className="author-detail">Parents of Stanford ’28 Student</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon" />
                ))}
              </div>
              <p className="testimonial-text">
                "The mock interview sessions prepared me for my alumni interviews with total confidence. I knew exactly how to highlight my research project without sounding rehearsed."
              </p>
              <div className="testimonial-author">
                <strong>Ethan W.</strong>
                <span className="author-detail">University of Michigan ’27</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="atlas-section soft-bg" id="faq">
        <div className="atlas-container">
          <div className="section-header text-center">
            <div className="atlas-pill-tag">Got Questions?</div>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know about starting your admissions journey.</p>
          </div>

          <div className="faq-accordion">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${activeFaq === i ? "open" : ""}`}
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <div className="faq-question">
                  <span>{faq.q}</span>
                  <ChevronDown className="faq-chevron" />
                </div>
                {activeFaq === i && <div className="faq-answer">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="atlas-footer">
        <div className="atlas-container footer-content">
          <div className="footer-brand-col">
            <a
              href="#about"
              className="atlas-brand text-white"
              onClick={(e) => handleNavClick(e, "#about")}
            >
              <div className="atlas-brand-badge">✧</div>
              <div className="atlas-brand-text">
                <span className="atlas-brand-title">ATLAS</span>
                <span className="atlas-brand-sub">COLLEGE COUNSELING</span>
              </div>
            </a>
            <p className="footer-tagline">
              Empowering students with strategic, compassionate, and expert college admissions guidance.
            </p>
            <div className="footer-contact-info">
              <div><MapPin className="icon-gold" /> Cambridge &amp; Palo Alto Offices</div>
              <div><MessageCircle className="icon-gold" /> hello@atlascollege.example</div>
            </div>
          </div>

          <div className="footer-links-col">
            <h4>Services</h4>
            <a href="#services" onClick={(e) => handleNavClick(e, "#services")}>Academic Planning</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Essay Coaching</a>
            <a href="#strategy-tool" onClick={(e) => handleNavClick(e, "#strategy-tool")}>List Curation</a>
            <a href="#counselors" onClick={(e) => handleNavClick(e, "#counselors")}>Interview Prep</a>
          </div>

          <div className="footer-links-col">
            <h4>Quick Links</h4>
            <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>About Atlas</a>
            <a href="#counselors" onClick={(e) => handleNavClick(e, "#counselors")}>Our Counselors</a>
            <a href="#outcomes" onClick={(e) => handleNavClick(e, "#outcomes")}>Results &amp; Stats</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "#faq")}>FAQ</a>
          </div>

          <div className="footer-newsletter-col">
            <h4>College Admissions Insights</h4>
            <p>Subscribe for key deadline alerts &amp; monthly essay tips.</p>
            <form onSubmit={(e) => e.preventDefault()} className="newsletter-form">
              <input type="email" placeholder="Enter parent or student email..." required />
              <button type="submit" className="atlas-btn-gold">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="atlas-container bottom-flex">
            <span>© 2026 Atlas College Counseling. All rights reserved.</span>
            <div className="bottom-links">
              <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>Privacy Policy</a>
              <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="modal-backdrop" onClick={() => setIsBookingOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsBookingOpen(false)}>
              <X />
            </button>

            {bookingSubmitted ? (
              <div className="modal-success-state">
                <CheckCircle2 className="success-icon" />
                <h3>Consultation Strategy Call Requested!</h3>
                <p>
                  Thank you! Our senior advising coordinator will reach out within 24 hours to finalize your strategy session time.
                </p>
              </div>
            ) : (
              <>
                <div className="modal-header">
                  <div className="atlas-pill-tag gold-pill">Complimentary 30-Min Strategy Call</div>
                  <h2>Book Your Family Consultation</h2>
                  {selectedCounselor && (
                    <p className="counselor-preference-note">
                      Requested Counselor: <strong>{selectedCounselor}</strong>
                    </p>
                  )}
                </div>

                <form onSubmit={handleBookingSubmit} className="modal-form">
                  <div className="form-group">
                    <label>Parent / Guardian Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="parent@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Student Current Grade</label>
                      <select
                        value={formData.studentGrade}
                        onChange={(e) => setFormData({ ...formData, studentGrade: e.target.value })}
                      >
                        <option>9th Grade (Freshman)</option>
                        <option>10th Grade (Sophomore)</option>
                        <option>11th Grade (Junior)</option>
                        <option>12th Grade (Senior)</option>
                        <option>Transfer / Gap Year</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Primary Focus</label>
                      <select
                        value={formData.interests}
                        onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                      >
                        <option>Comprehensive Application Support</option>
                        <option>Essay Coaching &amp; Editing</option>
                        <option>College List Curation</option>
                        <option>Early High School Planning (9th-10th)</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="atlas-btn-gold atlas-full-width modal-submit-btn">
                    Confirm Consultation Request <ArrowRight />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

const pageStyles = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

/* ATLAS COLLEGE COUNSELING - SCOPED THEME & DESIGN SYSTEM */

.atlas-app,
.atlas-app *,
.atlas-app *::before,
.atlas-app *::after {
  box-sizing: border-box;
}

.atlas-app img,
.atlas-app video,
.atlas-app iframe {
  max-width: 100%;
  height: auto;
  display: block;
}

.atlas-app {
  --atlas-navy: #0b1e36;
  --atlas-navy-deep: #061324;
  --atlas-navy-light: #142a48;
  --atlas-gold: #c5a059;
  --atlas-gold-hover: #d4af37;
  --atlas-gold-text: #8a6624;
  --atlas-gold-light: #f9f5eb;
  --atlas-gold-contrast: #ffffff;
  --atlas-sage: #2f7039;
  --atlas-sage-light: #eaf4eb;
  --atlas-cream: #fafaf7;
  --atlas-soft-bg: #f4f2ec;
  --atlas-card-bg: #ffffff;
  --atlas-card-subtle: #f1f5f9;
  --atlas-border: #e2e8f0;
  --atlas-border-gold: #e5d3ab;
  --atlas-heading: #0b1e36;
  --atlas-text-main: #0f172a;
  --atlas-text-muted: #475569;
  --atlas-text-light: #64748b;
  --atlas-panel-bg: #0b1e36;
  --atlas-panel-deep: #061324;
  --atlas-panel-card: #0f2744;
  --atlas-panel-surface: rgba(255, 255, 255, 0.05);
  --atlas-panel-input: rgba(11, 30, 54, 0.85);
  --atlas-panel-border: rgba(255, 255, 255, 0.14);
  --atlas-panel-heading: #ffffff;
  --atlas-panel-text: #cbd5e1;
  --atlas-panel-muted: #94a3b8;
  --atlas-shadow-sm: 0 4px 12px rgba(11, 30, 54, 0.04);
  --atlas-shadow-md: 0 8px 24px rgba(11, 30, 54, 0.08);
  --atlas-shadow-lg: 0 16px 40px rgba(11, 30, 54, 0.12);
  --atlas-radius: 12px;
  --atlas-font-serif: "Playfair Display", Georgia, serif;
  --atlas-font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  background-color: var(--atlas-cream);
  color: var(--atlas-text-main);
  font-family: var(--atlas-font-sans);
  line-height: 1.6;
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  padding-top: 116px;
  outline: none;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.atlas-container {
  width: min(1280px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* TOP ANNOUNCEMENT BANNER & FIXED HEADER WRAPPER */
.atlas-header-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.atlas-top-bar {
  background: var(--atlas-navy-deep);
  color: #ffffff;
  padding: 8px 0;
  font-size: 13px;
  border-bottom: 1px solid rgba(197, 160, 89, 0.25);
  transition: max-height 0.35s ease, opacity 0.25s ease, padding 0.35s ease, border-color 0.35s ease;
  max-height: 50px;
  overflow: hidden;
}

.atlas-header-wrapper.scrolled .atlas-top-bar {
  max-height: 0;
  opacity: 0;
  padding: 0;
  border-bottom-color: transparent;
  pointer-events: none;
}

.atlas-top-bar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.atlas-top-bar-text {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #e2e8f0;
}

.atlas-top-bar-text strong {
  color: #ffffff;
  font-weight: 600;
}

.icon-sparkle-spin {
  animation: pulseGold 2s infinite ease-in-out;
  flex-shrink: 0;
}

@keyframes pulseGold {
  0%, 100% {
    transform: scale(1);
    opacity: 0.9;
  }
  50% {
    transform: scale(1.18);
    opacity: 1;
    filter: drop-shadow(0 0 6px var(--atlas-gold));
  }
}

.atlas-top-bar-btn {
  background: none;
  border: none;
  color: var(--atlas-gold);
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
  padding: 4px 8px;
  border-radius: 4px;
  white-space: nowrap;
}

.atlas-top-bar-btn:hover {
  color: var(--atlas-gold-hover);
  background: rgba(197, 160, 89, 0.12);
}

.atlas-top-bar-btn:hover .top-btn-arrow {
  transform: translateX(3px);
}

.top-btn-arrow {
  transition: transform 0.2s ease;
  width: 14px;
  height: 14px;
}

/* HEADER & STICKY NAVIGATION */
.atlas-header {
  background: rgba(11, 30, 54, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
  transition: all 0.3s ease;
}

.atlas-header-wrapper.scrolled .atlas-header {
  background: rgba(6, 19, 36, 0.98);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  border-bottom-color: rgba(197, 160, 89, 0.3);
}

.atlas-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 74px;
  transition: height 0.3s ease;
  gap: 20px;
}

.atlas-header-wrapper.scrolled .atlas-nav-inner {
  height: 66px;
}

.atlas-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  flex-shrink: 0;
}

.atlas-brand-badge {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1.5px solid var(--atlas-gold);
  display: grid;
  place-items: center;
  color: var(--atlas-gold);
  font-size: 20px;
  background: rgba(197, 160, 89, 0.12);
  box-shadow: 0 0 12px rgba(197, 160, 89, 0.2);
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.atlas-brand:hover .atlas-brand-badge {
  transform: rotate(45deg) scale(1.05);
  box-shadow: 0 0 18px rgba(197, 160, 89, 0.4);
}

.atlas-brand-text {
  display: flex;
  flex-direction: column;
}

.atlas-brand-title {
  color: #ffffff;
  font-family: var(--atlas-font-serif);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 2.5px;
  line-height: 1;
}

.atlas-brand-sub {
  color: var(--atlas-gold);
  font-size: 8.5px;
  letter-spacing: 1.8px;
  font-weight: 700;
  margin-top: 3px;
  white-space: nowrap;
}

.atlas-nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: nowrap;
}

.atlas-nav-link {
  color: #e2e8f0;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  position: relative;
  padding: 6px 0;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.atlas-nav-link:after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--atlas-gold);
  border-radius: 2px;
  transition: width 0.25s ease;
}

.atlas-nav-link:hover {
  color: var(--atlas-gold);
}

.atlas-nav-link:hover:after {
  width: 100%;
}

.atlas-nav-link.active {
  color: var(--atlas-gold);
  font-weight: 700;
}

.atlas-nav-link.active:after {
  width: 100%;
}

.atlas-nav-cta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.atlas-btn-gold {
  background: linear-gradient(135deg, var(--atlas-gold) 0%, #b89045 100%);
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 14px rgba(197, 160, 89, 0.3);
  transition: all 0.25s ease;
  text-decoration: none;
}

.atlas-btn-gold:hover {
  background: linear-gradient(135deg, var(--atlas-gold-hover) 0%, var(--atlas-gold) 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(197, 160, 89, 0.45);
}

.atlas-nav-desktop-btn {
  padding: 9px 18px;
  font-size: 13px;
  border-radius: 8px;
  white-space: nowrap;
}

.atlas-mobile-toggle {
  display: none;
  background: rgba(255, 255, 255, 0.1);
  border: 1.5px solid rgba(197, 160, 89, 0.5);
  border-radius: 8px;
  color: #ffffff;
  cursor: pointer;
  padding: 0;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 1002;
  position: relative;
  outline: none;
}

.atlas-mobile-toggle svg {
  width: 24px;
  height: 24px;
  stroke: #ffffff;
  color: #ffffff;
  display: block;
}

.atlas-mobile-toggle:hover,
.atlas-mobile-toggle:focus-visible {
  background: rgba(197, 160, 89, 0.25);
  border-color: var(--atlas-gold);
  color: var(--atlas-gold);
}

.atlas-mobile-toggle.open {
  background: rgba(197, 160, 89, 0.25);
  border-color: var(--atlas-gold);
  color: var(--atlas-gold);
}

/* MOBILE DRAWER & BACKDROP */
.atlas-mobile-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(4, 12, 24, 0.7);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1040;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.atlas-mobile-backdrop.is-visible {
  opacity: 1;
  visibility: visible;
}

.atlas-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: linear-gradient(180deg, #0b1e36 0%, #061324 100%);
  border-left: 1px solid rgba(197, 160, 89, 0.25);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.6);
  z-index: 1050;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.atlas-mobile-drawer.is-open {
  transform: translateX(0);
}

.atlas-mobile-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.atlas-brand-mini {
  display: flex;
  align-items: center;
  gap: 10px;
}

.atlas-brand-badge-mini {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--atlas-gold);
  display: grid;
  place-items: center;
  color: var(--atlas-gold);
  font-size: 16px;
  background: rgba(197, 160, 89, 0.12);
}

.atlas-brand-text-mini {
  display: flex;
  flex-direction: column;
}

.atlas-brand-title-mini {
  color: #ffffff;
  font-family: var(--atlas-font-serif);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 2px;
  line-height: 1;
}

.atlas-brand-sub-mini {
  color: var(--atlas-gold);
  font-size: 8px;
  letter-spacing: 1.5px;
  font-weight: 700;
  margin-top: 2px;
}

.atlas-mobile-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #ffffff;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all 0.2s ease;
}

.atlas-mobile-close-btn:hover {
  background: rgba(197, 160, 89, 0.2);
  border-color: var(--atlas-gold);
  color: var(--atlas-gold);
}

.atlas-mobile-drawer-body {
  padding: 18px 16px;
  flex: 1;
  overflow-y: auto;
}

.atlas-mobile-menu-label {
  font-size: 10.5px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--atlas-text-light);
  margin-bottom: 10px;
  padding-left: 8px;
  font-weight: 700;
}

.atlas-mobile-menu-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.atlas-mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #e2e8f0;
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 600;
  padding: 11px 14px;
  border-radius: 8px;
  transition: all 0.2s ease;
  background: transparent;
}

.atlas-mobile-link:hover {
  color: var(--atlas-gold);
  background: rgba(255, 255, 255, 0.05);
  transform: translateX(3px);
}

.atlas-mobile-link.active {
  color: var(--atlas-gold);
  background: rgba(197, 160, 89, 0.15);
  font-weight: 700;
  border-left: 3px solid var(--atlas-gold);
  padding-left: 11px;
}

.mobile-link-arrow {
  opacity: 0.4;
  transition: all 0.2s ease;
}

.atlas-mobile-link:hover .mobile-link-arrow,
.atlas-mobile-link.active .mobile-link-arrow {
  opacity: 1;
  color: var(--atlas-gold);
  transform: translateX(2px);
}

.atlas-mobile-drawer-footer {
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: rgba(4, 12, 24, 0.5);
}

.atlas-mobile-cta-btn {
  width: 100%;
  padding: 12px;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.atlas-mobile-contact-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.atlas-mobile-contact-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--atlas-gold);
}

.atlas-mobile-contact-note {
  font-size: 10.5px;
  color: var(--atlas-text-light);
  line-height: 1.3;
}

/* HERO SECTION */
.atlas-hero-section {
  position: relative;
  padding: 68px 0 90px;
  background: linear-gradient(180deg, #ffffff 0%, #f6f4ee 60%, #eeebe1 100%);
  overflow: visible;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 52px;
  align-items: center;
  position: relative;
  z-index: 2;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.atlas-pill-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: var(--atlas-gold-light);
  border: 1px solid var(--atlas-border-gold);
  border-radius: 30px;
  color: #8a6624;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.gold-pill {
  background: rgba(197, 160, 89, 0.15);
  color: var(--atlas-gold);
  border-color: rgba(197, 160, 89, 0.3);
}

.hero-headline {
  font-family: var(--atlas-font-serif);
  font-size: 48px;
  line-height: 1.15;
  color: var(--atlas-navy);
  font-weight: 700;
  margin: 0 0 20px;
}

.text-highlight {
  color: var(--atlas-sage);
}

.hero-description {
  font-size: 17px;
  color: var(--atlas-text-muted);
  line-height: 1.65;
  margin-bottom: 32px;
  max-width: 580px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.atlas-btn-primary {
  background: var(--atlas-navy);
  color: #ffffff;
  border: none;
  padding: 14px 28px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 16px rgba(11, 30, 54, 0.25);
  transition: all 0.25s ease;
  text-decoration: none;
}

.atlas-btn-primary:hover {
  background: var(--atlas-navy-light);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(11, 30, 54, 0.35);
}

.atlas-btn-secondary {
  background: var(--atlas-card-bg);
  color: var(--atlas-navy);
  border: 1.5px solid var(--atlas-navy);
  padding: 14px 28px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all 0.25s ease;
  text-decoration: none;
}

.atlas-btn-secondary:hover {
  background: var(--atlas-navy);
  color: #ffffff;
}

.hero-feature-pills {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  width: 100%;
}

.feature-pill {
  background: var(--atlas-card-bg);
  padding: 12px 10px;
  border-radius: 10px;
  border: 1px solid var(--atlas-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--atlas-navy);
  box-shadow: var(--atlas-shadow-sm);
}

.feature-pill svg {
  width: 20px;
  height: 20px;
  color: var(--atlas-gold);
}

/* HERO VISUAL AREA */
.hero-visual-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 100%;
  padding: 12px 0;
}

.hero-image-card {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 28px 70px -10px rgba(11, 30, 54, 0.26), 0 12px 28px -6px rgba(11, 30, 54, 0.12), 0 0 0 1px rgba(197, 160, 89, 0.35);
  border: 5px solid #ffffff;
  width: 100%;
  min-height: 520px;
  height: 540px;
  max-height: 600px;
  background: #0b1e36;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.hero-image-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 34px 80px -8px rgba(11, 30, 54, 0.3), 0 16px 36px -4px rgba(11, 30, 54, 0.18), 0 0 0 1.5px var(--atlas-gold);
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.hero-image-card:hover .hero-img {
  transform: scale(1.025);
}

.hero-img-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11, 30, 54, 0) 65%, rgba(11, 30, 54, 0.35) 100%);
  pointer-events: none;
}

.hero-image-badge {
  position: absolute;
  bottom: 18px;
  right: 18px;
  background: rgba(11, 30, 54, 0.88);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #ffffff;
  border: 1px solid rgba(197, 160, 89, 0.45);
  border-radius: 30px;
  font-size: 11.5px;
  font-weight: 600;
  padding: 6px 14px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  z-index: 3;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  letter-spacing: 0.3px;
}

/* FLOATING WIDGETS */
.floating-card {
  position: absolute;
  background: var(--atlas-card-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 20px 45px -8px rgba(11, 30, 54, 0.22), 0 6px 16px rgba(11, 30, 54, 0.08);
  border: 1.5px solid rgba(197, 160, 89, 0.35);
  z-index: 10;
  max-width: calc(100% - 24px);
  animation: floatBounce 5s ease-in-out infinite alternate;
}

@keyframes floatBounce {
  0% { transform: translateY(0); }
  100% { transform: translateY(-8px); }
}

.list-tracker-card {
  top: -12px;
  right: -24px;
  width: 228px;
}

.floating-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--atlas-border);
}

.floating-card-header strong {
  display: block;
  font-size: 13px;
  color: var(--atlas-navy);
}

.floating-card-header small {
  font-size: 11px;
  color: var(--atlas-text-muted);
}

.mini-college-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mini-college-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
}

.tag-badge {
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
}

.tag-reach {
  background: #fee2e2;
  color: #991b1b;
}

.tag-match {
  background: #e0f2fe;
  color: #075985;
}

.tag-likely {
  background: #dcfce7;
  color: #166534;
}

.message-card {
  bottom: -16px;
  left: -24px;
  width: 268px;
  animation-delay: -2.5s;
}

.msg-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.msg-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--atlas-gold);
  color: #ffffff;
  font-weight: 700;
  font-size: 11px;
  display: grid;
  place-items: center;
}

.msg-header strong {
  display: block;
  font-size: 12px;
  color: var(--atlas-navy);
}

.msg-header small {
  font-size: 10px;
  color: var(--atlas-text-light);
}

.msg-text {
  font-size: 12px;
  color: var(--atlas-text-muted);
  line-height: 1.4;
  margin: 0 0 10px;
  font-style: italic;
}

.msg-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--atlas-sage);
  background: var(--atlas-sage-light);
  padding: 4px 8px;
  border-radius: 6px;
}

/* STATS BAR */
.atlas-stats-section {
  background: var(--atlas-navy);
  color: #ffffff;
  padding: 36px 0;
  border-top: 3px solid var(--atlas-gold);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 24px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 12px;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
}

.stat-card:last-child {
  border-right: none;
}

.stat-icon {
  width: 28px;
  height: 28px;
  color: var(--atlas-gold);
  margin-bottom: 8px;
}

.stat-num {
  font-family: var(--atlas-font-serif);
  font-size: 32px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.1;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: #cbd5e1;
  font-weight: 500;
}

/* GENERAL SECTION STYLING */
.atlas-section {
  padding: 80px 0;
}

.soft-bg {
  background: #f5f4ef;
}

.dark-bg {
  background: var(--atlas-navy);
  color: #ffffff;
}

.section-header {
  margin-bottom: 48px;
}

.text-center {
  text-align: center;
}

.section-title {
  font-family: var(--atlas-font-serif);
  font-size: 36px;
  color: var(--atlas-navy);
  margin: 12px 0;
  line-height: 1.2;
}

.text-white {
  color: #ffffff !important;
}

.section-subtitle {
  font-size: 16px;
  color: var(--atlas-text-muted);
  max-width: 680px;
  margin: 0 auto;
}

.text-light-muted {
  color: #cbd5e1 !important;
}

/* SERVICES GRID */
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.service-card {
  background: var(--atlas-card-bg);
  border-radius: var(--atlas-radius);
  padding: 32px 28px;
  border: 1px solid var(--atlas-border);
  box-shadow: var(--atlas-shadow-sm);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.service-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--atlas-shadow-lg);
  border-color: var(--atlas-gold);
}

.service-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.service-icon-box {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: var(--atlas-gold-light);
  border: 1px solid var(--atlas-border-gold);
  display: grid;
  place-items: center;
  color: var(--atlas-gold);
}

.service-icon-box svg {
  width: 26px;
  height: 26px;
}

.service-badge {
  font-size: 11px;
  font-weight: 700;
  color: var(--atlas-sage);
  background: var(--atlas-sage-light);
  padding: 4px 10px;
  border-radius: 20px;
}

.service-title {
  font-family: var(--atlas-font-serif);
  font-size: 20px;
  color: var(--atlas-navy);
  margin: 0 0 12px;
}

.service-desc {
  font-size: 14px;
  color: var(--atlas-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* PROGRAMS & FILTER */
.filter-button-group {
  display: inline-flex;
  gap: 8px;
  background: var(--atlas-card-bg);
  padding: 6px;
  border-radius: 30px;
  border: 1px solid var(--atlas-border);
  margin-top: 24px;
}

.filter-btn {
  background: none;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  color: var(--atlas-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn.active {
  background: var(--atlas-navy);
  color: #ffffff;
}

.programs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.program-card {
  background: var(--atlas-card-bg);
  border-radius: var(--atlas-radius);
  padding: 32px 28px;
  border: 1px solid var(--atlas-border);
  box-shadow: var(--atlas-shadow-sm);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.program-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--atlas-shadow-md);
}

.program-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.program-grade-pill {
  background: var(--atlas-gold-light);
  color: #8a6624;
  border: 1px solid var(--atlas-border-gold);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}

.program-duration {
  font-size: 12px;
  color: var(--atlas-text-muted);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.program-icon-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.program-icon {
  width: 24px;
  height: 24px;
  color: var(--atlas-gold);
}

.program-icon-title h3 {
  font-family: var(--atlas-font-serif);
  font-size: 19px;
  color: var(--atlas-navy);
  margin: 0;
}

.program-text {
  font-size: 14px;
  color: var(--atlas-text-muted);
  margin: 0 0 20px;
}

.program-highlights {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.program-highlights li {
  font-size: 13px;
  color: var(--atlas-text-main);
  display: flex;
  align-items: center;
  gap: 8px;
}

.program-btn {
  margin-top: auto;
  background: none;
  border: 1px solid var(--atlas-border);
  color: var(--atlas-navy);
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.program-btn:hover {
  background: var(--atlas-navy);
  color: #ffffff;
  border-color: var(--atlas-navy);
}

/* COUNSELORS SHOWCASE */
.counselors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.counselor-card {
  background: var(--atlas-card-bg);
  border-radius: var(--atlas-radius);
  overflow: hidden;
  border: 1px solid var(--atlas-border);
  box-shadow: var(--atlas-shadow-sm);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.counselor-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--atlas-shadow-lg);
}

.counselor-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #e2e8f0;
}

.counselor-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.counselor-card:hover .counselor-img {
  transform: scale(1.04);
}

.counselor-badge {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: rgba(11, 30, 54, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
}

.counselor-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.counselor-name {
  font-family: var(--atlas-font-serif);
  font-size: 18px;
  color: var(--atlas-navy);
  margin: 0 0 4px;
}

.counselor-role {
  font-size: 12px;
  font-weight: 700;
  color: var(--atlas-gold);
  margin-bottom: 6px;
}

.counselor-alma {
  font-size: 12px;
  color: var(--atlas-text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
  font-weight: 600;
}

.counselor-bio {
  font-size: 13px;
  color: var(--atlas-text-muted);
  line-height: 1.5;
  margin: 0 0 16px;
}

.counselor-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 20px;
}

.counselor-tag {
  background: #f1f5f9;
  color: var(--atlas-text-main);
  font-size: 10px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
}

.counselor-book-btn {
  margin-top: auto;
  background: none;
  border: 1px solid var(--atlas-navy);
  color: var(--atlas-navy);
  padding: 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.counselor-book-btn:hover {
  background: var(--atlas-navy);
  color: #ffffff;
}

/* STRATEGY WORKSPACE (DARK TOOL) */
.strategy-tool-card {
  background: #0f2744;
  border-radius: 16px;
  border: 1px solid rgba(197, 160, 89, 0.3);
  padding: 36px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.tool-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  width: 100%;
  max-width: 100%;
}

.tool-panel {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.tool-panel-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.tool-panel-title h3 {
  font-family: var(--atlas-font-serif);
  font-size: 18px;
  color: #ffffff;
  margin: 0;
}

.add-college-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  width: 100%;
  max-width: 100%;
  flex-wrap: wrap;
}

.tool-input,
.tool-select {
  background: rgba(11, 30, 54, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
  max-width: 100%;
  box-sizing: border-box;
}

.tool-input {
  flex: 1 1 180px;
  min-width: 0;
}

.tool-input::placeholder {
  color: #94a3b8;
}

.college-items-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 200px;
  max-height: 260px;
  overflow-y: auto;
  width: 100%;
  max-width: 100%;
}

.empty-list-msg {
  color: #94a3b8;
  font-size: 13px;
  text-align: center;
  margin: auto;
}

.college-list-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.06);
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
  color: #ffffff;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
}

.college-list-row span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-btn {
  background: none;
  border: none;
  color: #f87171;
  cursor: pointer;
  padding: 4px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.tool-summary-footer {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  width: 100%;
  box-sizing: border-box;
}

.summary-stat span {
  display: block;
  font-size: 11px;
  color: #cbd5e1;
}

.summary-stat strong {
  font-size: 20px;
  color: var(--atlas-gold);
}

.tool-filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  width: 100%;
  max-width: 100%;
  flex-wrap: wrap;
}

.search-box {
  position: relative;
  flex: 1 1 180px;
  min-width: 0;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: #94a3b8;
}

.search-box input {
  width: 100%;
  background: rgba(11, 30, 54, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 12px 10px 36px;
  border-radius: 8px;
  font-size: 13px;
  box-sizing: border-box;
}

.filter-select-box {
  position: relative;
}

.filter-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 14px;
  height: 14px;
  color: #94a3b8;
}

.filter-select-box select {
  background: rgba(11, 30, 54, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 12px 10px 32px;
  border-radius: 8px;
  font-size: 13px;
}

.college-db-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 280px;
  overflow-y: auto;
}

.db-college-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 12px;
}

.db-card-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  color: #ffffff;
  font-size: 13px;
}

.db-college-tag {
  display: block;
  font-size: 10px;
  color: var(--atlas-gold);
}

.db-card-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: #cbd5e1;
}

.quick-add-btn {
  background: rgba(197, 160, 89, 0.2);
  border: 1px solid var(--atlas-gold);
  color: var(--atlas-gold);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.quick-add-btn:hover {
  background: var(--atlas-gold);
  color: #ffffff;
}

/* ROADMAP STEPPER */
.roadmap-stepper {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 36px;
  align-items: flex-start;
}

.roadmap-tabs {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.roadmap-tab {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: var(--atlas-card-bg);
  border: 1px solid var(--atlas-border);
  border-radius: 10px;
  cursor: pointer;
  text-align: left;
  transition: all 0.25s ease;
}

.roadmap-tab.active {
  border-color: var(--atlas-gold);
  background: var(--atlas-gold-light);
  box-shadow: var(--atlas-shadow-md);
}

.step-num {
  font-family: var(--atlas-font-serif);
  font-size: 20px;
  font-weight: 700;
  color: var(--atlas-gold);
}

.step-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--atlas-navy);
}

.roadmap-active-content {
  background: var(--atlas-card-bg);
  border-radius: 16px;
  padding: 40px;
  border: 1px solid var(--atlas-border);
  box-shadow: var(--atlas-shadow-lg);
}

.roadmap-detail-card h3 {
  font-family: var(--atlas-font-serif);
  font-size: 28px;
  color: var(--atlas-navy);
  margin: 12px 0 16px;
}

.step-badge {
  display: inline-block;
  background: var(--atlas-sage-light);
  color: var(--atlas-sage);
  font-size: 12px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 20px;
}

.step-desc {
  font-size: 16px;
  color: var(--atlas-text-muted);
  line-height: 1.7;
  margin-bottom: 24px;
}

.step-highlight {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--atlas-gold-light);
  border: 1px solid var(--atlas-border-gold);
  padding: 14px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #8a6624;
  margin-bottom: 32px;
}

.step-nav-buttons {
  display: flex;
  gap: 16px;
}

.step-btn {
  padding: 10px 20px;
  border-radius: 8px;
  border: 1px solid var(--atlas-border);
  background: var(--atlas-card-bg);
  color: var(--atlas-text-main);
  font-weight: 700;
  cursor: pointer;
}

.step-btn.primary {
  background: var(--atlas-navy);
  color: #ffffff;
  border-color: var(--atlas-navy);
}

/* CAMPUS BANNER SECTION */
.campus-banner-section {
  position: relative;
  padding: 100px 0;
  overflow: hidden;
}

.campus-banner-img-container {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.campus-banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.campus-banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(11, 30, 54, 0.92) 0%, rgba(11, 30, 54, 0.6) 100%);
}

.campus-banner-content {
  position: relative;
  z-index: 2;
}

.campus-box {
  max-width: 680px;
  color: #ffffff;
}

.campus-box h2 {
  font-family: var(--atlas-font-serif);
  font-size: 38px;
  line-height: 1.2;
  margin: 16px 0;
}

.campus-box p {
  font-size: 17px;
  color: #cbd5e1;
  line-height: 1.6;
  margin-bottom: 32px;
}

/* OUTCOMES GRID */
.outcomes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.outcome-card {
  background: var(--atlas-card-bg);
  border-radius: var(--atlas-radius);
  padding: 28px;
  border: 1px solid var(--atlas-border);
  box-shadow: var(--atlas-shadow-sm);
}

.outcome-header {
  font-size: 13px;
  font-weight: 700;
  color: var(--atlas-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.outcome-val {
  font-family: var(--atlas-font-serif);
  font-size: 40px;
  font-weight: 700;
  color: var(--atlas-navy);
  margin: 12px 0 4px;
}

.progress-bar-wrap {
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin: 14px 0 10px;
}

.progress-bar-fill {
  height: 100%;
  background: var(--atlas-gold);
  border-radius: 4px;
}

.green-fill {
  background: var(--atlas-sage);
}

.stat-sub {
  font-size: 12px;
  font-weight: 700;
  color: var(--atlas-sage);
  margin-bottom: 8px;
}

.growth-indicator {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 24px;
  margin: 14px 0 10px;
}

.growth-bar {
  width: 14px;
  background: #cbd5e1;
  border-radius: 3px;
}

.b1 { height: 35%; }
.b2 { height: 60%; }
.b3 { height: 100%; background: var(--atlas-sage); }

.outcome-desc {
  font-size: 13px;
  color: var(--atlas-text-muted);
  margin: 0;
}

/* TESTIMONIALS GRID */
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.testimonial-card {
  background: var(--atlas-card-bg);
  border-radius: var(--atlas-radius);
  padding: 32px;
  border: 1px solid var(--atlas-border);
  box-shadow: var(--atlas-shadow-sm);
}

.stars-row {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
}

.star-icon {
  width: 18px;
  height: 18px;
  fill: var(--atlas-gold);
  color: var(--atlas-gold);
}

.testimonial-text {
  font-family: var(--atlas-font-serif);
  font-size: 16px;
  color: var(--atlas-navy);
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 20px;
}

.testimonial-author strong {
  display: block;
  font-size: 14px;
  color: var(--atlas-text-main);
}

.author-detail {
  font-size: 12px;
  color: var(--atlas-text-muted);
}

/* FAQ ACCORDION */
.faq-accordion {
  max-width: 840px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-item {
  background: var(--atlas-card-bg);
  border-radius: 10px;
  border: 1px solid var(--atlas-border);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
}

.faq-item.open {
  border-color: var(--atlas-gold);
  box-shadow: var(--atlas-shadow-md);
}

.faq-question {
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 16px;
  color: var(--atlas-navy);
}

.faq-chevron {
  transition: transform 0.3s ease;
}

.faq-item.open .faq-chevron {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 24px 20px;
  font-size: 14px;
  color: var(--atlas-text-muted);
  line-height: 1.6;
}

/* FOOTER */
.atlas-footer {
  background: var(--atlas-navy-deep);
  color: #ffffff;
  padding-top: 72px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: 48px;
  padding-bottom: 60px;
}

.footer-tagline {
  font-size: 14px;
  color: #94a3b8;
  margin: 16px 0 24px;
  max-width: 320px;
}

.footer-contact-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: #cbd5e1;
}

.footer-contact-info div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-links-col h4,
.footer-newsletter-col h4 {
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 20px;
}

.footer-links-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-links-col a {
  color: #94a3b8;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s ease;
}

.footer-links-col a:hover {
  color: var(--atlas-gold);
}

.footer-newsletter-col p {
  font-size: 14px;
  color: #94a3b8;
  margin-bottom: 16px;
}

.newsletter-form {
  display: flex;
  gap: 8px;
}

.newsletter-form input {
  flex: 1;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 24px 0;
  font-size: 13px;
  color: #64748b;
}

.bottom-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bottom-links {
  display: flex;
  gap: 20px;
}

.bottom-links a {
  color: #64748b;
  text-decoration: none;
}

/* BOOKING MODAL */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(6, 19, 36, 0.8);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 24px;
}

.modal-card {
  background: var(--atlas-card-bg);
  border-radius: 16px;
  width: min(560px, 100%);
  padding: 40px;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
}

.modal-close-btn {
  position: absolute;
  right: 20px;
  top: 20px;
  background: #f1f5f9;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  color: var(--atlas-navy);
}

.modal-header h2 {
  font-family: var(--atlas-font-serif);
  font-size: 26px;
  color: var(--atlas-navy);
  margin: 10px 0 6px;
}

.counselor-preference-note {
  font-size: 13px;
  color: var(--atlas-gold);
}

.modal-form {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 12px;
  font-weight: 700;
  color: var(--atlas-navy);
}

.form-group input,
.form-group select {
  padding: 12px 14px;
  border: 1px solid var(--atlas-border);
  border-radius: 8px;
  font-size: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.atlas-full-width {
  width: 100%;
}

.modal-submit-btn {
  margin-top: 8px;
  padding: 14px;
  font-size: 15px;
}

.modal-success-state {
  text-align: center;
  padding: 40px 20px;
}

.success-icon {
  width: 64px;
  height: 64px;
  color: var(--atlas-sage);
  margin-bottom: 16px;
}

.modal-success-state h3 {
  font-family: var(--atlas-font-serif);
  font-size: 24px;
  color: var(--atlas-navy);
  margin-bottom: 12px;
}

.modal-success-state p {
  color: var(--atlas-text-muted);
  font-size: 15px;
}

/* UTILITY ICONS */
.icon-gold { color: var(--atlas-gold); }
.icon-green { color: var(--atlas-sage); }
.icon-sage { color: var(--atlas-sage); }

/* RESPONSIVE MEDIA QUERIES */
@media (max-width: 1180px) {
  .atlas-nav-links {
    display: none !important;
  }

  .atlas-mobile-toggle {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
  }

  .atlas-app {
    padding-top: 106px;
  }

  .hero-grid,
  .tool-grid,
  .roadmap-stepper,
  .footer-content {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .hero-image-card {
    min-height: 440px;
    height: 460px;
    max-height: none;
  }

  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .services-grid,
  .programs-grid,
  .counselors-grid,
  .outcomes-grid,
  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .floating-card {
    display: none;
  }
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .stat-card {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: 14px;
  }

  .stat-card:last-child {
    border-bottom: none;
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .atlas-section {
    padding: 56px 0;
  }

  .atlas-nav-desktop-btn {
    display: none !important;
  }

  .atlas-mobile-toggle {
    display: inline-flex !important;
  }

  .atlas-top-bar-subtext {
    display: none;
  }

  .atlas-top-bar-content {
    font-size: 12px;
    gap: 8px;
  }

  .atlas-top-bar-btn {
    font-size: 12px;
    padding: 3px 6px;
  }

  .atlas-nav-inner {
    height: 66px;
  }

  .atlas-header-wrapper.scrolled .atlas-nav-inner {
    height: 60px;
  }

  .atlas-brand-badge {
    width: 34px;
    height: 34px;
    font-size: 17px;
  }

  .atlas-brand-title {
    font-size: 17px;
    letter-spacing: 2px;
  }

  .atlas-brand-sub {
    font-size: 8px;
    letter-spacing: 1.2px;
  }

  .atlas-container {
    width: calc(100% - 32px);
  }

  .hero-headline {
    font-size: clamp(28px, 6vw, 36px);
  }

  .services-grid,
  .programs-grid,
  .counselors-grid,
  .outcomes-grid,
  .testimonials-grid,
  .footer-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .hero-feature-pills {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .strategy-tool-card {
    padding: 24px 18px;
  }

  .tool-panel {
    padding: 18px 14px;
  }

  .add-college-form {
    flex-direction: column;
  }

  .add-college-form .tool-input,
  .add-college-form .tool-select,
  .add-college-form .atlas-btn-gold {
    width: 100%;
  }

  .tool-filter-bar {
    flex-direction: column;
  }

  .tool-filter-bar .search-box,
  .tool-filter-bar .filter-select-box {
    width: 100%;
  }

  .tool-filter-bar .filter-select-box select {
    width: 100%;
  }

  .roadmap-active-content {
    padding: 24px 18px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .campus-banner-section {
    padding: 60px 0;
  }

  .campus-box h2 {
    font-size: 28px;
  }

  .bottom-flex {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .bottom-links {
    justify-content: center;
    flex-wrap: wrap;
  }
}

@media (max-width: 480px) {
  .atlas-container {
    width: calc(100% - 24px);
  }

  .atlas-section {
    padding: 44px 0;
  }

  .atlas-top-bar {
    padding: 6px 0;
  }

  .atlas-top-bar-text {
    font-size: 11px;
    gap: 6px;
  }

  .atlas-top-bar-btn {
    font-size: 11px;
    padding: 2px 4px;
  }

  .atlas-brand {
    gap: 8px;
  }

  .atlas-brand-badge {
    width: 30px;
    height: 30px;
    font-size: 15px;
  }

  .atlas-brand-title {
    font-size: 15px;
    letter-spacing: 1.5px;
  }

  .atlas-brand-sub {
    font-size: 7px;
    letter-spacing: 1px;
  }

  .atlas-mobile-toggle {
    width: 40px;
    height: 40px;
    min-width: 40px;
    min-height: 40px;
    padding: 0;
  }

  .atlas-mobile-toggle svg {
    width: 22px;
    height: 22px;
  }

  .hero-actions {
    flex-direction: column;
    width: 100%;
  }

  .atlas-btn-primary,
  .atlas-btn-secondary {
    width: 100%;
    justify-content: center;
  }

  .hero-feature-pills {
    grid-template-columns: 1fr;
  }

  .stat-card:last-child {
    grid-column: span 1;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .modal-card {
    padding: 24px 16px;
    width: 100%;
  }

  .filter-button-group {
    width: 100%;
    justify-content: center;
  }

  .hero-image-card {
    min-height: 290px;
    height: 310px;
    border-radius: 16px;
    border-width: 3px;
  }

  .hero-image-badge {
    font-size: 10px;
    padding: 5px 10px;
    bottom: 12px;
    right: 12px;
  }
}

/* ==========================================================================
   SEMANTIC PANEL TEXT & FLOATING TOOLBAR CLEARANCE
   ========================================================================== */
.atlas-app .panel-title {
  color: var(--atlas-panel-heading);
}

.atlas-app .panel-subtitle {
  color: var(--atlas-panel-text);
}

.atlas-app .footer-bottom {
  padding: 24px 0 92px;
}

.atlas-app .atlas-btn-gold {
  color: var(--atlas-gold-contrast);
}

/* ==========================================================================
   THEME PRESET ACCENT OVERRIDES
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .atlas-app {
  --atlas-gold:          var(--theme-accent-primary, #c5a059);
  --atlas-gold-hover:    var(--theme-accent-primary-hover, #d4af37);
  --atlas-gold-text:     var(--theme-accent-primary, #8a6624);
  --atlas-gold-light:    var(--theme-accent-primary-light, rgba(197, 160, 89, 0.14));
  --atlas-border-gold:   color-mix(in srgb, var(--theme-accent-primary, #c5a059) 38%, transparent);
  --atlas-gold-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .atlas-app .atlas-btn-gold {
  background: var(--atlas-gold);
  color: var(--atlas-gold-contrast);
  box-shadow: 0 4px 16px var(--theme-accent-glow, rgba(197, 160, 89, 0.3));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .atlas-app .atlas-btn-gold:hover {
  background: var(--atlas-gold-hover);
}

/* ==========================================================================
   LIGHT MOOD OVERRIDES (AIRY IVORY & ALABASTER ACROSS ALL CHROME & PANELS)
   ========================================================================== */
html.light .atlas-app,
:root[data-theme-mood="light"] .atlas-app,
html.light .demo-canvas .atlas-app,
:root[data-theme-mood="light"] .demo-canvas .atlas-app {
  --atlas-cream:         var(--theme-bg-base, #faf9f5);
  --atlas-soft-bg:       var(--theme-bg-card, #f2efe7);
  --atlas-card-bg:       var(--theme-bg-surface, #ffffff);
  --atlas-card-subtle:   var(--theme-bg-card, #f1f5f9);
  --atlas-border:        var(--theme-border, #e2e0d8);
  --atlas-heading:       var(--theme-text-primary, #0b1e36);
  --atlas-text-main:     var(--theme-text-primary, #0f172a);
  --atlas-text-muted:    var(--theme-text-muted, #475569);
  --atlas-text-light:    var(--theme-text-secondary, #64748b);
  --atlas-panel-bg:      var(--theme-bg-card, #f2efe7);
  --atlas-panel-deep:    var(--theme-bg-card, #ede9de);
  --atlas-panel-card:    var(--theme-bg-surface, #ffffff);
  --atlas-panel-surface: var(--theme-bg-base, #f8f6f0);
  --atlas-panel-input:   var(--theme-bg-surface, #ffffff);
  --atlas-panel-border:  var(--theme-border, #dcd7ca);
  --atlas-panel-heading: var(--theme-text-primary, #0b1e36);
  --atlas-panel-text:    var(--theme-text-secondary, #334155);
  --atlas-panel-muted:   var(--theme-text-muted, #576574);
  --atlas-gold-text:     #85611d;
  color-scheme: light;
}

/* Light Mood Header, Top Bar & Mobile Drawer */
html.light .atlas-app .atlas-top-bar,
:root[data-theme-mood="light"] .atlas-app .atlas-top-bar {
  background: var(--atlas-panel-deep);
  color: var(--atlas-text-main);
  border-bottom-color: var(--atlas-panel-border);
}

html.light .atlas-app .atlas-top-bar-text,
:root[data-theme-mood="light"] .atlas-app .atlas-top-bar-text {
  color: var(--atlas-text-muted);
}

html.light .atlas-app .atlas-top-bar-text strong,
:root[data-theme-mood="light"] .atlas-app .atlas-top-bar-text strong {
  color: var(--atlas-heading);
}

html.light .atlas-app .atlas-top-bar-btn,
:root[data-theme-mood="light"] .atlas-app .atlas-top-bar-btn {
  color: var(--atlas-gold-text);
}

html.light .atlas-app .atlas-header,
:root[data-theme-mood="light"] .atlas-app .atlas-header {
  background: color-mix(in srgb, var(--theme-bg-surface, #ffffff) 94%, transparent);
  border-bottom-color: var(--atlas-border);
  box-shadow: 0 4px 18px rgba(11, 30, 54, 0.06);
}

html.light .atlas-app .atlas-header-wrapper.scrolled .atlas-header,
:root[data-theme-mood="light"] .atlas-app .atlas-header-wrapper.scrolled .atlas-header {
  background: var(--theme-bg-surface, #ffffff);
  box-shadow: 0 8px 24px rgba(11, 30, 54, 0.08);
  border-bottom-color: var(--atlas-border-gold);
}

html.light .atlas-app .atlas-brand-title,
:root[data-theme-mood="light"] .atlas-app .atlas-brand-title,
html.light .atlas-app .atlas-brand-title-mini,
:root[data-theme-mood="light"] .atlas-app .atlas-brand-title-mini {
  color: var(--atlas-heading);
}

html.light .atlas-app .atlas-brand-sub,
:root[data-theme-mood="light"] .atlas-app .atlas-brand-sub,
html.light .atlas-app .atlas-brand-sub-mini,
:root[data-theme-mood="light"] .atlas-app .atlas-brand-sub-mini,
html.light .atlas-app .atlas-brand-badge,
:root[data-theme-mood="light"] .atlas-app .atlas-brand-badge,
html.light .atlas-app .atlas-brand-badge-mini,
:root[data-theme-mood="light"] .atlas-app .atlas-brand-badge-mini {
  color: var(--atlas-gold-text);
}

html.light .atlas-app .atlas-nav-link,
:root[data-theme-mood="light"] .atlas-app .atlas-nav-link {
  color: var(--atlas-text-muted);
}

html.light .atlas-app .atlas-nav-link:hover,
:root[data-theme-mood="light"] .atlas-app .atlas-nav-link:hover,
html.light .atlas-app .atlas-nav-link.active,
:root[data-theme-mood="light"] .atlas-app .atlas-nav-link.active {
  color: var(--atlas-gold-text);
}

html.light .atlas-app .atlas-mobile-toggle,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-toggle {
  background: var(--atlas-card-subtle);
  border-color: var(--atlas-border);
  color: var(--atlas-heading);
}

html.light .atlas-app .atlas-mobile-toggle svg,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-toggle svg {
  stroke: var(--atlas-heading);
  color: var(--atlas-heading);
}

html.light .atlas-app .atlas-mobile-drawer,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-drawer {
  background: var(--atlas-card-bg);
  border-left-color: var(--atlas-border);
  box-shadow: -10px 0 36px rgba(11, 30, 54, 0.14);
}

html.light .atlas-app .atlas-mobile-drawer-header,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-drawer-header,
html.light .atlas-app .atlas-mobile-drawer-footer,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-drawer-footer {
  border-color: var(--atlas-border);
  background: var(--atlas-panel-surface);
}

html.light .atlas-app .atlas-mobile-close-btn,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-close-btn {
  background: var(--atlas-card-bg);
  border-color: var(--atlas-border);
  color: var(--atlas-heading);
}

html.light .atlas-app .atlas-mobile-link,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-link {
  color: var(--atlas-text-main);
}

html.light .atlas-app .atlas-mobile-link:hover,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-link:hover,
html.light .atlas-app .atlas-mobile-link.active,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-link.active {
  color: var(--atlas-gold-text);
  background: var(--atlas-gold-light);
}

html.light .atlas-app .atlas-mobile-contact-card,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-contact-card {
  background: var(--atlas-card-bg);
  border-color: var(--atlas-border);
}

html.light .atlas-app .atlas-mobile-contact-badge,
:root[data-theme-mood="light"] .atlas-app .atlas-mobile-contact-badge {
  color: var(--atlas-gold-text);
}

/* Light Mood Stats Bar, Strategy Workspace & Footer */
html.light .atlas-app .atlas-stats-section,
:root[data-theme-mood="light"] .atlas-app .atlas-stats-section {
  background: var(--atlas-panel-bg);
  color: var(--atlas-panel-heading);
  border-top-color: var(--atlas-gold);
  border-bottom: 1px solid var(--atlas-panel-border);
}

html.light .atlas-app .stat-card,
:root[data-theme-mood="light"] .atlas-app .stat-card {
  border-color: var(--atlas-panel-border);
}

html.light .atlas-app .stat-icon,
:root[data-theme-mood="light"] .atlas-app .stat-icon {
  color: var(--atlas-gold-text);
}

html.light .atlas-app .stat-num,
:root[data-theme-mood="light"] .atlas-app .stat-num {
  color: var(--atlas-panel-heading);
}

html.light .atlas-app .stat-label,
:root[data-theme-mood="light"] .atlas-app .stat-label {
  color: var(--atlas-panel-muted);
}

html.light .atlas-app .dark-bg,
:root[data-theme-mood="light"] .atlas-app .dark-bg {
  background: var(--atlas-panel-bg);
  color: var(--atlas-panel-heading);
}

html.light .atlas-app .gold-pill,
:root[data-theme-mood="light"] .atlas-app .gold-pill {
  background: var(--atlas-gold-light);
  color: var(--atlas-gold-text);
  border-color: var(--atlas-border-gold);
}

html.light .atlas-app .strategy-tool-card,
:root[data-theme-mood="light"] .atlas-app .strategy-tool-card {
  background: var(--atlas-panel-card);
  border-color: var(--atlas-border-gold);
  box-shadow: 0 18px 44px rgba(11, 30, 54, 0.08);
}

html.light .atlas-app .tool-panel,
:root[data-theme-mood="light"] .atlas-app .tool-panel {
  background: var(--atlas-panel-surface);
  border-color: var(--atlas-panel-border);
}

html.light .atlas-app .tool-panel-title h3,
:root[data-theme-mood="light"] .atlas-app .tool-panel-title h3,
html.light .atlas-app .db-card-main,
:root[data-theme-mood="light"] .atlas-app .db-card-main,
html.light .atlas-app .college-list-row,
:root[data-theme-mood="light"] .atlas-app .college-list-row {
  color: var(--atlas-panel-heading);
}

html.light .atlas-app .tool-input,
:root[data-theme-mood="light"] .atlas-app .tool-input,
html.light .atlas-app .tool-select,
:root[data-theme-mood="light"] .atlas-app .tool-select,
html.light .atlas-app .search-box input,
:root[data-theme-mood="light"] .atlas-app .search-box input,
html.light .atlas-app .filter-select-box select,
:root[data-theme-mood="light"] .atlas-app .filter-select-box select,
html.light .atlas-app .newsletter-form input,
:root[data-theme-mood="light"] .atlas-app .newsletter-form input {
  background: var(--atlas-panel-input);
  border-color: var(--atlas-panel-border);
  color: var(--atlas-panel-heading);
}

html.light .atlas-app .college-list-row,
:root[data-theme-mood="light"] .atlas-app .college-list-row,
html.light .atlas-app .db-college-card,
:root[data-theme-mood="light"] .atlas-app .db-college-card {
  background: var(--atlas-panel-card);
  border: 1px solid var(--atlas-panel-border);
}

html.light .atlas-app .db-college-tag,
:root[data-theme-mood="light"] .atlas-app .db-college-tag,
html.light .atlas-app .summary-stat strong,
:root[data-theme-mood="light"] .atlas-app .summary-stat strong,
html.light .atlas-app .quick-add-btn,
:root[data-theme-mood="light"] .atlas-app .quick-add-btn {
  color: var(--atlas-gold-text);
}

html.light .atlas-app .db-card-stats,
:root[data-theme-mood="light"] .atlas-app .db-card-stats,
html.light .atlas-app .summary-stat span,
:root[data-theme-mood="light"] .atlas-app .summary-stat span,
html.light .atlas-app .empty-list-msg,
:root[data-theme-mood="light"] .atlas-app .empty-list-msg {
  color: var(--atlas-panel-muted);
}

html.light .atlas-app .tool-summary-footer,
:root[data-theme-mood="light"] .atlas-app .tool-summary-footer {
  border-top-color: var(--atlas-panel-border);
}

html.light .atlas-app .quick-add-btn:hover,
:root[data-theme-mood="light"] .atlas-app .quick-add-btn:hover {
  background: var(--atlas-gold);
  color: var(--atlas-gold-contrast);
}

html.light .atlas-app .atlas-footer,
:root[data-theme-mood="light"] .atlas-app .atlas-footer {
  background: var(--atlas-panel-deep);
  color: var(--atlas-panel-text);
  border-top: 1px solid var(--atlas-panel-border);
}

html.light .atlas-app .atlas-footer .atlas-brand-title,
:root[data-theme-mood="light"] .atlas-app .atlas-footer .atlas-brand-title,
html.light .atlas-app .footer-links-col h4,
:root[data-theme-mood="light"] .atlas-app .footer-links-col h4,
html.light .atlas-app .footer-newsletter-col h4,
:root[data-theme-mood="light"] .atlas-app .footer-newsletter-col h4 {
  color: var(--atlas-panel-heading);
}

html.light .atlas-app .footer-tagline,
:root[data-theme-mood="light"] .atlas-app .footer-tagline,
html.light .atlas-app .footer-contact-info,
:root[data-theme-mood="light"] .atlas-app .footer-contact-info,
html.light .atlas-app .footer-links-col a,
:root[data-theme-mood="light"] .atlas-app .footer-links-col a,
html.light .atlas-app .footer-newsletter-col p,
:root[data-theme-mood="light"] .atlas-app .footer-newsletter-col p,
html.light .atlas-app .footer-bottom,
:root[data-theme-mood="light"] .atlas-app .footer-bottom,
html.light .atlas-app .bottom-links a,
:root[data-theme-mood="light"] .atlas-app .bottom-links a {
  color: var(--atlas-panel-muted);
}

html.light .atlas-app .footer-bottom,
:root[data-theme-mood="light"] .atlas-app .footer-bottom {
  border-top-color: var(--atlas-panel-border);
}

/* ==========================================================================
   DARK MOOD OVERRIDES (MIDNIGHT COLLEGIATE NAVY & BRUSHED GOLD)
   ========================================================================== */
html.dark .atlas-app,
:root[data-theme-mood="dark"] .atlas-app,
html.dark .demo-canvas .atlas-app,
:root[data-theme-mood="dark"] .demo-canvas .atlas-app {
  --atlas-cream:         var(--theme-bg-base, #070d17);
  --atlas-soft-bg:       var(--theme-bg-surface, #0c1422);
  --atlas-card-bg:       var(--theme-bg-card, #111c2e);
  --atlas-card-subtle:   var(--theme-bg-card-hover, #182740);
  --atlas-border:        var(--theme-border, rgba(255, 255, 255, 0.12));
  --atlas-border-gold:   rgba(222, 185, 100, 0.34);

  --atlas-heading:       var(--theme-text-primary, #f4f7fb);
  --atlas-text-main:     var(--theme-text-primary, #f1f5f9);
  --atlas-text-muted:    var(--theme-text-secondary, #b8c6d9);
  --atlas-text-light:    var(--theme-text-muted, #8fa1ba);

  --atlas-gold:          #deb964;
  --atlas-gold-hover:    #eccb79;
  --atlas-gold-text:     #e6c473;
  --atlas-gold-light:    rgba(222, 185, 100, 0.14);
  --atlas-gold-contrast: #091322;
  --atlas-sage:          #58b96a;
  --atlas-sage-light:    rgba(88, 185, 106, 0.16);

  --atlas-panel-bg:      var(--theme-bg-surface, #0a1220);
  --atlas-panel-deep:    var(--theme-bg-base, #050a12);
  --atlas-panel-card:    var(--theme-bg-card, #101b2d);
  --atlas-panel-surface: rgba(255, 255, 255, 0.04);
  --atlas-panel-input:   var(--theme-bg-surface, #0b1423);
  --atlas-panel-border:  var(--theme-border, rgba(255, 255, 255, 0.13));
  --atlas-panel-heading: var(--theme-text-primary, #f4f7fb);
  --atlas-panel-text:    var(--theme-text-secondary, #cbd5e1);
  --atlas-panel-muted:   var(--theme-text-muted, #94a3b8);

  --atlas-shadow-sm:     0 4px 14px rgba(0, 0, 0, 0.28);
  --atlas-shadow-md:     0 10px 28px rgba(0, 0, 0, 0.36);
  --atlas-shadow-lg:     0 18px 44px rgba(0, 0, 0, 0.45);

  background-color: var(--atlas-cream);
  color: var(--atlas-text-main);
  color-scheme: dark;
}

/* Re-apply preset accent in Dark Mood */
html.dark[data-theme-preset]:not([data-theme-preset="original"]) .atlas-app,
:root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .atlas-app {
  --atlas-gold:          var(--theme-accent-primary, #deb964);
  --atlas-gold-hover:    var(--theme-accent-primary-hover, #eccb79);
  --atlas-gold-text:     var(--theme-accent-secondary, var(--theme-accent-primary, #e6c473));
  --atlas-gold-light:    var(--theme-accent-primary-light, rgba(222, 185, 100, 0.16));
  --atlas-border-gold:   color-mix(in srgb, var(--theme-accent-primary, #deb964) 40%, transparent);
  --atlas-gold-contrast: var(--theme-accent-contrast, #091322);
}

html.dark .atlas-app .atlas-hero-section,
:root[data-theme-mood="dark"] .atlas-app .atlas-hero-section {
  background: linear-gradient(180deg, var(--atlas-soft-bg) 0%, var(--atlas-cream) 100%);
}

html.dark .atlas-app .soft-bg,
:root[data-theme-mood="dark"] .atlas-app .soft-bg {
  background: var(--atlas-soft-bg);
}

html.dark .atlas-app .atlas-stats-section,
:root[data-theme-mood="dark"] .atlas-app .atlas-stats-section,
html.dark .atlas-app .dark-bg,
:root[data-theme-mood="dark"] .atlas-app .dark-bg {
  background: var(--atlas-panel-bg);
}

html.dark .atlas-app .strategy-tool-card,
:root[data-theme-mood="dark"] .atlas-app .strategy-tool-card {
  background: var(--atlas-panel-card);
  border-color: var(--atlas-border-gold);
}

html.dark .atlas-app .atlas-footer,
:root[data-theme-mood="dark"] .atlas-app .atlas-footer {
  background: var(--atlas-panel-deep);
}

/* Fix EVERY heading & title that previously relied on dark --atlas-navy */
html.dark .atlas-app :is(
  .hero-headline,
  .section-title,
  .service-title,
  .program-icon-title h3,
  .counselor-name,
  .step-title,
  .roadmap-detail-card h3,
  .outcome-val,
  .testimonial-text,
  .faq-question,
  .floating-card-header strong,
  .msg-header strong,
  .feature-pill,
  .modal-header h2,
  .form-group label,
  .modal-success-state h3
),
:root[data-theme-mood="dark"] .atlas-app :is(
  .hero-headline,
  .section-title,
  .service-title,
  .program-icon-title h3,
  .counselor-name,
  .step-title,
  .roadmap-detail-card h3,
  .outcome-val,
  .testimonial-text,
  .faq-question,
  .floating-card-header strong,
  .msg-header strong,
  .feature-pill,
  .modal-header h2,
  .form-group label,
  .modal-success-state h3
) {
  color: var(--atlas-heading);
}

html.dark .atlas-app :is(.atlas-pill-tag, .program-grade-pill, .step-highlight),
:root[data-theme-mood="dark"] .atlas-app :is(.atlas-pill-tag, .program-grade-pill, .step-highlight) {
  color: var(--atlas-gold-text);
}

html.dark .atlas-app :is(.atlas-btn-primary, .filter-btn.active, .step-btn.primary),
:root[data-theme-mood="dark"] .atlas-app :is(.atlas-btn-primary, .filter-btn.active, .step-btn.primary) {
  background: var(--atlas-gold);
  color: var(--atlas-gold-contrast);
  border-color: var(--atlas-gold);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
}

html.dark .atlas-app :is(.atlas-btn-primary, .step-btn.primary):hover,
:root[data-theme-mood="dark"] .atlas-app :is(.atlas-btn-primary, .step-btn.primary):hover {
  background: var(--atlas-gold-hover);
}

html.dark .atlas-app :is(.atlas-btn-secondary, .program-btn, .counselor-book-btn),
:root[data-theme-mood="dark"] .atlas-app :is(.atlas-btn-secondary, .program-btn, .counselor-book-btn) {
  background: var(--atlas-card-subtle);
  color: var(--atlas-heading);
  border-color: var(--atlas-border);
}

html.dark .atlas-app :is(.atlas-btn-secondary, .program-btn, .counselor-book-btn):hover,
:root[data-theme-mood="dark"] .atlas-app :is(.atlas-btn-secondary, .program-btn, .counselor-book-btn):hover {
  background: var(--atlas-gold);
  color: var(--atlas-gold-contrast);
  border-color: var(--atlas-gold);
}

html.dark .atlas-app .hero-image-card,
:root[data-theme-mood="dark"] .atlas-app .hero-image-card {
  border-color: var(--atlas-border-gold);
}

html.dark .atlas-app .counselor-image-wrapper,
:root[data-theme-mood="dark"] .atlas-app .counselor-image-wrapper {
  background: var(--atlas-card-subtle);
}

html.dark .atlas-app .counselor-tag,
:root[data-theme-mood="dark"] .atlas-app .counselor-tag,
html.dark .atlas-app .modal-close-btn,
:root[data-theme-mood="dark"] .atlas-app .modal-close-btn {
  background: var(--atlas-card-subtle);
  color: var(--atlas-heading);
  border: 1px solid var(--atlas-border);
}

html.dark .atlas-app .progress-bar-wrap,
:root[data-theme-mood="dark"] .atlas-app .progress-bar-wrap {
  background: rgba(255, 255, 255, 0.12);
}

html.dark .atlas-app .growth-bar,
:root[data-theme-mood="dark"] .atlas-app .growth-bar {
  background: rgba(255, 255, 255, 0.22);
}

html.dark .atlas-app .growth-bar.b3,
:root[data-theme-mood="dark"] .atlas-app .growth-bar.b3 {
  background: var(--atlas-sage);
}

/* Dark-Adapted Reach / Match / Likely Badges */
html.dark .atlas-app .tag-reach,
:root[data-theme-mood="dark"] .atlas-app .tag-reach {
  background: rgba(239, 68, 68, 0.18);
  color: #fca5a5;
}

html.dark .atlas-app .tag-match,
:root[data-theme-mood="dark"] .atlas-app .tag-match {
  background: rgba(56, 189, 248, 0.18);
  color: #7dd3fc;
}

html.dark .atlas-app .tag-likely,
:root[data-theme-mood="dark"] .atlas-app .tag-likely {
  background: rgba(34, 197, 94, 0.18);
  color: #86efac;
}

html.dark .atlas-app .modal-card,
:root[data-theme-mood="dark"] .atlas-app .modal-card {
  border: 1px solid var(--atlas-border);
}

html.dark .atlas-app .mini-college-item,
:root[data-theme-mood="dark"] .atlas-app .mini-college-item {
  color: var(--atlas-text-main);
}

/* ==========================================================================
   CUSTOM BACKGROUND MODE
   ========================================================================== */
[data-theme-bg-mode="custom"] .atlas-app {
  --atlas-cream:         var(--theme-bg-base);
  --atlas-soft-bg:       var(--theme-bg-card);
  --atlas-card-bg:       var(--theme-bg-surface);
  --atlas-card-subtle:   var(--theme-bg-card);
  --atlas-border:        var(--theme-border);
  --atlas-heading:       var(--theme-text-primary);
  --atlas-text-main:     var(--theme-text-primary);
  --atlas-text-muted:    var(--theme-text-secondary);
  --atlas-text-light:    var(--theme-text-muted);
  --atlas-panel-bg:      var(--theme-bg-card);
  --atlas-panel-deep:    var(--theme-bg-card);
  --atlas-panel-card:    var(--theme-bg-surface);
  --atlas-panel-surface: var(--theme-bg-card);
  --atlas-panel-input:   var(--theme-bg-surface);
  --atlas-panel-border:  var(--theme-border);
  --atlas-panel-heading: var(--theme-text-primary);
  --atlas-panel-text:    var(--theme-text-secondary);
  --atlas-panel-muted:   var(--theme-text-muted);
}

[data-theme-bg-mode="custom"] .atlas-app .atlas-hero-section {
  background: linear-gradient(180deg, var(--theme-bg-surface) 0%, var(--theme-bg-base) 100%);
}

[data-theme-bg-mode="custom"] .atlas-app .soft-bg {
  background: var(--theme-bg-card);
}
`;
