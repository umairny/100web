import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Clock3,
  Code2,
  Compass,
  Cpu,
  FileCheck2,
  FileText,
  Flame,
  Globe,
  GraduationCap,
  Headphones,
  HeartHandshake,
  HelpCircle,
  Laptop,
  Layers,
  Layout,
  LineChart,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Mic,
  MonitorPlay,
  Percent,
  Phone,
  PieChart,
  Play,
  Radio,
  RotateCcw,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";

// Photo Assets
import heroFullstackImg from "../../assets/optimized/education/skillforge/hero-fullstack.jpg";
import heroUxDesignImg from "../../assets/optimized/education/skillforge/hero-uxdesign.jpg";
import heroDataImg from "../../assets/optimized/education/skillforge/hero-data.jpg";
import heroCloudImg from "../../assets/optimized/education/skillforge/hero-cloud.jpg";
import instructorAanyaImg from "../../assets/optimized/education/skillforge/instructor-aanya.jpg";
import instructorArjunImg from "../../assets/optimized/education/skillforge/instructor-arjun.jpg";
import instructorRitikaImg from "../../assets/optimized/education/skillforge/instructor-ritika.jpg";
import instructorKaranImg from "../../assets/optimized/education/skillforge/instructor-karan.jpg";
import studentRohitImg from "../../assets/optimized/education/skillforge/student-rohit.jpg";
import studentMeghaImg from "../../assets/optimized/education/skillforge/student-megha.jpg";
import studentVikramImg from "../../assets/optimized/education/skillforge/student-vikram.jpg";
import bannerTeamImg from "../../assets/optimized/education/skillforge/banner-team.jpg";

// Custom LinkedIn SVG Icon
function LinkedInIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

// Hero Carousel Dataset (4 Flagship Tracks)
const heroSlides = [
  {
    id: "fullstack",
    category: "Full-Stack & AI",
    trackLabel: "Track 01 • Engineering",
    title: "Architect and Ship Production-Grade Web & AI Systems",
    desc: "Build next-generation applications with React 19, TypeScript, scalable Node microservices, and live autonomous LLM agent pipelines.",
    stats: [
      { label: "Placement Rate", value: "94%" },
      { label: "Avg Salary Hike", value: "+$44,000" },
      { label: "Cohort Size", value: "Max 12" },
    ],
    img: heroFullstackImg,
    leadMentor: "Karan Verma (Staff Architect, ex-Swiggy)",
    liveTopic: "Streaming Next.js 15 & LLM Token Chains",
    accentColor: "#ff4d2e",
  },
  {
    id: "uxdesign",
    category: "Product & UX Design",
    trackLabel: "Track 02 • Design",
    title: "Design High-Impact Systems and Seamless Digital Experiences",
    desc: "Master end-to-end UX research, multi-brand Figma token libraries, rapid prototyping, and design system governance for high-growth tech products.",
    stats: [
      { label: "Hired at Top Tech", value: "89%" },
      { label: "Shipped Projects", value: "4 Capstones" },
      { label: "Figma Mastery", value: "100%" },
    ],
    img: heroUxDesignImg,
    leadMentor: "Aanya Sharma (Design Lead, ex-Microsoft)",
    liveTopic: "Multi-Brand Variable Tokens & Micro-Interactions",
    accentColor: "#8b5cf6",
  },
  {
    id: "data",
    category: "Data Science & AI",
    trackLabel: "Track 03 • Analytics",
    title: "Turn Complex Datasets into Executive Action & Insights",
    desc: "Command production SQL, Python scientific stacks, machine learning predictive models, and high-impact automated business intelligence dashboards.",
    stats: [
      { label: "Promotion Rate", value: "88%" },
      { label: "Real Datasets", value: "6 Live Sprints" },
      { label: "Avg Comp Hike", value: "+46%" },
    ],
    img: heroDataImg,
    leadMentor: "Arjun Mehta (Principal Data Scientist, ex-Google)",
    liveTopic: "Real-Time Churn Telemetry with XGBoost",
    accentColor: "#06b6d4",
  },
  {
    id: "cloud",
    category: "Cloud DevOps",
    trackLabel: "Track 04 • Infrastructure",
    title: "Scale Resilient Multi-Cloud Systems with Kubernetes",
    desc: "Architect zero-downtime microservices on AWS, automate infrastructure with Terraform, and build hardened continuous delivery deployment engines.",
    stats: [
      { label: "AWS Certified", value: "98%" },
      { label: "Uptime Focus", value: "99.99%" },
      { label: "Avg Compensation", value: "$165k" },
    ],
    img: heroCloudImg,
    leadMentor: "Ritika Bansal (Infrastructure Lead, ex-Adobe)",
    liveTopic: "Zero-Downtime Canary Kubernetes Deployments",
    accentColor: "#f59e0b",
  },
];

// Programs Dataset with category keys
const programsData = [
  {
    id: "fullstack-ai",
    title: "Full-Stack Web & AI Engineering",
    category: "Engineering",
    icon: Code2,
    color: "#ff4d2e",
    badge: "Most Popular",
    desc: "Master modern full-stack development with Next.js 15, TypeScript, distributed databases, and generative AI APIs.",
    duration: "14 Weeks",
    level: "Intermediate",
    nextStart: "July 7, 2026",
    topics: ["Next.js 15 App Router & Server Actions", "PostgreSQL & Prisma ORM", "LangChain & LLM Agent Integration", "Docker Containerization & CI/CD"],
    salaryBoost: "+46% Average Hike",
  },
  {
    id: "ux-design",
    title: "UX & Product Design Systems",
    category: "Design",
    icon: Layout,
    color: "#8b5cf6",
    badge: "Design",
    desc: "Design user-centered digital experiences and build scalable enterprise design systems in Figma.",
    duration: "12 Weeks",
    level: "All Levels",
    nextStart: "July 12, 2026",
    topics: ["User Research & Qualitative Personas", "Figma Variables & Token Architecture", "Interactive Component Prototyping", "Usability Testing & Design Handoff"],
    salaryBoost: "+44% Average Hike",
  },
  {
    id: "data-analytics",
    title: "Data Analytics & AI Storytelling",
    category: "Data",
    icon: BarChart3,
    color: "#06b6d4",
    badge: "Analytics",
    desc: "Analyze business metrics, build real-time executive dashboards, and drive commercial decisions.",
    duration: "10 Weeks",
    level: "Beginner",
    nextStart: "July 15, 2026",
    topics: ["Advanced SQL & Data Warehouse Querying", "Python Pandas & NumPy Analytics", "Tableau & PowerBI Dashboards", "Statistical Hypothesis Testing"],
    salaryBoost: "+42% Average Hike",
  },
  {
    id: "cloud-devops",
    title: "Cloud Architecture & DevOps",
    category: "Engineering",
    icon: Cpu,
    color: "#f59e0b",
    badge: "Cloud",
    desc: "Architect scalable multi-region cloud infrastructure and automate bulletproof deployment pipelines.",
    duration: "12 Weeks",
    level: "Intermediate",
    nextStart: "July 18, 2026",
    topics: ["AWS Core Solutions Architecture", "Kubernetes & Docker Microservices", "Terraform Infrastructure as Code", "Production Observability & Grafana"],
    salaryBoost: "+50% Average Hike",
  },
  {
    id: "product-management",
    title: "Technical Product Management",
    category: "Product",
    icon: Target,
    color: "#3b82f6",
    badge: "Management",
    desc: "Learn to build high-growth products users love, write technical specs, and lead cross-functional engineering teams.",
    duration: "12 Weeks",
    level: "Intermediate",
    nextStart: "July 20, 2026",
    topics: ["PRD & Strategic Roadmap Design", "Agile Sprints & Release Engineering", "Product Analytics, A/B Testing & Funnels", "Executive Stakeholder Alignment"],
    salaryBoost: "+48% Average Hike",
  },
  {
    id: "ai-automation",
    title: "AI Automation & Applied LLMs",
    category: "Engineering",
    icon: Zap,
    color: "#10b981",
    badge: "AI & ML",
    desc: "Build autonomous software workflows, custom RAG search pipelines, and enterprise AI automation agents.",
    duration: "8 Weeks",
    level: "All Levels",
    nextStart: "July 22, 2026",
    topics: ["Retrieval-Augmented Generation (RAG)", "Vector Databases (Pinecone & pgvector)", "Autonomous Agent Frameworks", "API Cost & Latency Optimization"],
    salaryBoost: "+45% Average Hike",
  },
];

// Instructors Dataset
const instructorsData = [
  {
    name: "Aanya Sharma",
    role: "Head of UX & Design Systems",
    company: "Figma Partner & ex-Microsoft",
    exp: "10+ Yrs Exp",
    img: instructorAanyaImg,
    skills: ["Figma Systems", "UX Research", "Design Tokens"],
    bio: "Pioneered component token architecture used by thousands of designers. Passionate about empowering designers to build scalable products.",
  },
  {
    name: "Arjun Mehta",
    role: "Principal Data Scientist",
    company: "ex-Google & Uber Lead",
    exp: "11+ Yrs Exp",
    img: instructorArjunImg,
    skills: ["Python ML", "Predictive Analytics", "SQL Optimization"],
    bio: "Led predictive algorithms teams for high-traffic real-time applications. Specializes in translating heavy math into intuitive visual models.",
  },
  {
    name: "Ritika Bansal",
    role: "VP of Product Management",
    company: "ex-Adobe & Stripe Mentor",
    exp: "12+ Yrs Exp",
    img: instructorRitikaImg,
    skills: ["Product Roadmap", "Growth Funnels", "Technical Specs"],
    bio: "Scaled product teams from Series A to enterprise scale. Trained over 400 PMs who now lead product units globally.",
  },
  {
    name: "Karan Verma",
    role: "Staff Cloud & Full-Stack Architect",
    company: "ex-Razorpay & Swiggy Lead",
    exp: "9+ Yrs Exp",
    img: instructorKaranImg,
    skills: ["Next.js 15", "Distributed Systems", "Kubernetes"],
    bio: "Deep-tech full-stack architect who designed real-time transaction engines handling millions of daily concurrent requests.",
  },
];

// Testimonials Dataset with Real Portraits
const testimonialsData = [
  {
    name: "Rohit Nair",
    role: "Senior Product Designer at Stripe",
    prevRole: "Junior Graphic Designer",
    img: studentRohitImg,
    quote: "SkillForge’s UX Design workshop gave me a comprehensive, production-ready design systems case study that directly landed me senior interviews. The 1:1 mentor critique is unmatched.",
    stars: 5,
    outcome: "+$48k Compensation Boost",
  },
  {
    name: "Megha Patel",
    role: "Lead Data Analyst at Spotify",
    prevRole: "Operations Specialist",
    img: studentMeghaImg,
    quote: "The hands-on project sprints and real-world SQL datasets gave me the exact confidence I needed. Within 8 weeks of graduating, I transitioned into a full-time analytics role.",
    stars: 5,
    outcome: "Promoted to Lead Analyst",
  },
  {
    name: "Vikram Malhotra",
    role: "Senior Frontend Engineer at Linear",
    prevRole: "Freelance Web Developer",
    img: studentVikramImg,
    quote: "Going deep into Next.js architecture, TypeScript patterns, and LLM integrations completely transformed my career trajectory. Best learning investment I've ever made.",
    stars: 5,
    outcome: "+52% Compensation Jump",
  },
];

// 4-Phase Curriculum Sprints
const curriculumPhases = [
  {
    phase: "Phase 01",
    title: "Foundations & Mental Models",
    weeks: "Weeks 1–4",
    desc: "Deconstruct core architecture, establish engineering standards, configure developer toolchains, and build foundational domain muscle memory.",
    output: "Shipped Deliverable: Baseline Architecture Blueprint",
  },
  {
    phase: "Phase 02",
    title: "Deep Dives & Applied Sprints",
    weeks: "Weeks 5–8",
    desc: "Tackle real production constraints: asynchronous state, performance profiling, security standards, and cross-functional team workflows.",
    output: "Shipped Deliverable: End-to-End Functional Micro-Project",
  },
  {
    phase: "Phase 03",
    title: "Enterprise Systems & Scale",
    weeks: "Weeks 9–12",
    desc: "Deploy automated testing suites, integrate third-party APIs, configure CI/CD pipelines, and optimize latency under simulated load.",
    output: "Shipped Deliverable: Full-Scale Capstone Application",
  },
  {
    phase: "Phase 04",
    title: "Portfolio Curation & Hiring Sprints",
    weeks: "Weeks 13–14",
    desc: "1:1 career advisory sessions, live technical mock interviews, GitHub/Figma portfolio teardowns, and direct referrals to hiring partners.",
    output: "Shipped Deliverable: Verified Industry Credential & Career Pack",
  },
];

// FAQs Dataset
const faqsData = [
  {
    q: "Who are these workshops designed for?",
    a: "Our programs are crafted specifically for working professionals, aspiring engineers, career switchers, and designers who want practical, production-level skills rather than surface-level theory.",
  },
  {
    q: "How does the live workshop schedule fit around full-time jobs?",
    a: "All live cohort sessions are held on weekday evenings (7:00 PM – 9:00 PM EST) or weekend mornings. All sessions are recorded in 4K with searchable AI transcripts and GitHub repos available within 2 hours.",
  },
  {
    q: "What makes SkillForge different from traditional bootcamps?",
    a: "Unlike generic 50-student lecture halls, SkillForge caps cohorts at 12 students per lead mentor. You work on production-level projects with 1:1 weekly code and design critiques from staff engineers at top tech firms.",
  },
  {
    q: "What is your refund and satisfaction guarantee?",
    a: "We offer a 100% no-questions-asked 14-day money-back guarantee. If you attend the first two weeks and decide the program isn't the right fit, you receive an immediate, full refund.",
  },
  {
    q: "Will I receive career placement support?",
    a: "Yes! Every student gets dedicated access to our career advisory team for resume reviews, portfolio audits, mock behavioral and technical interviews, and warm introductions to our 300+ hiring partner network.",
  },
];

export function SkillForge() {
  // Navigation & Scroll State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#programs");

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // Program Category Filter
  const [selectedCategory, setSelectedCategory] = useState("All");

  // ROI Calculator State
  const [currentSalary, setCurrentSalary] = useState(68000);
  const [calcTrack, setCalcTrack] = useState<"Full-Stack & AI" | "Product & UX" | "Data Science" | "Cloud DevOps">("Full-Stack & AI");

  // Pricing & Schedule Toggles
  const [pricingCycle, setPricingCycle] = useState<"monthly" | "upfront">("monthly");
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Modals
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isAdvisingOpen, setIsAdvisingOpen] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState<any | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Form Data
  const [applicationForm, setApplicationForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "Full-Stack Web & AI Engineering",
    experience: "1-3 Years",
    targetGoal: "Career Switch",
  });

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Hero Carousel Auto-Play Timer
  useEffect(() => {
    if (isCarouselPaused) return;

    const interval = 55; // 5.5 seconds total
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((slide) => (slide + 1) % heroSlides.length);
          return 0;
        }
        return prev + 1;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isCarouselPaused, currentSlide]);

  const handleManualSlideChange = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
    setProgress(0);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setProgress(0);
  };

  // Sticky navbar listener & scrollspy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ["top", "programs", "roi", "curriculum", "instructors", "outcomes", "pricing", "faq"];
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
        if (isApplyOpen) setIsApplyOpen(false);
        if (isAdvisingOpen) setIsAdvisingOpen(false);
        if (selectedInstructor) setSelectedInstructor(null);
      }
    };

    if (mobileMenuOpen || isApplyOpen || isAdvisingOpen || selectedInstructor) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, isApplyOpen, isAdvisingOpen, selectedInstructor]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveNav(href);
    setMobileMenuOpen(false);

    const targetId = href.substring(1);
    if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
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

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setIsApplyOpen(false);
      setIsAdvisingOpen(false);
    }, 2800);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setTimeout(() => setNewsletterSuccess(false), 3500);
    setNewsletterEmail("");
  };

  // ROI Computations
  const multiplier = calcTrack === "Full-Stack & AI" ? 1.48 : calcTrack === "Cloud DevOps" ? 1.52 : calcTrack === "Product & UX" ? 1.44 : 1.42;
  const tuitionCost = calcTrack === "Full-Stack & AI" ? 11500 : calcTrack === "Cloud DevOps" ? 12000 : calcTrack === "Product & UX" ? 10500 : 11000;
  const projectedSalary = Math.round(currentSalary * multiplier);
  const salaryIncrease = projectedSalary - currentSalary;
  const paybackMonths = Math.max(1, Number((tuitionCost / (salaryIncrease / 12)).toFixed(1)));

  // Filtered Programs
  const filteredPrograms = programsData.filter((p) => {
    if (selectedCategory === "All") return true;
    return p.category === selectedCategory;
  });

  const activeSlideData = heroSlides[currentSlide];

  return (
    <main className="sf-app" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Sticky Header Navbar */}
      <header className={`sf-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="sf-wrap sf-nav-container">
          {/* Brand Logo */}
          <a
            href="#top"
            className="sf-brand"
            onClick={(e) => handleNavClick(e, "#top")}
            aria-label="SkillForge Workshops Home"
          >
            <div className="sf-logo-icon">
              <Flame size={20} className="icon-flame" />
            </div>
            <div className="sf-brand-text">
              <span className="sf-brand-title">SkillForge</span>
              <span className="sf-brand-sub">WORKSHOPS</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="sf-nav-links" aria-label="Main Navigation">
            {[
              { name: "Programs", href: "#programs" },
              { name: "ROI Calculator", href: "#roi" },
              { name: "Curriculum", href: "#curriculum" },
              { name: "Instructors", href: "#instructors" },
              { name: "Outcomes", href: "#outcomes" },
              { name: "Pricing", href: "#pricing" },
              { name: "FAQ", href: "#faq" },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`sf-nav-link ${activeNav === link.href ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action Button */}
          <div className="sf-nav-actions">
            <button
              onClick={() => setIsApplyOpen(true)}
              className="sf-btn-flame sf-nav-cta"
              aria-label="Apply to upcoming cohort"
            >
              <span>Apply Now</span>
              <ArrowUpRight size={15} />
            </button>

            <button
              className="sf-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`sf-mobile-overlay ${mobileMenuOpen ? "visible" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`sf-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="sf-drawer-top">
          <div className="sf-brand">
            <div className="sf-logo-icon">
              <Flame size={18} />
            </div>
            <span className="sf-brand-title">SkillForge</span>
          </div>
          <button
            className="sf-drawer-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sf-drawer-body">
          <div className="sf-drawer-links">
            {[
              { name: "Featured Programs", href: "#programs" },
              { name: "Salary ROI Calculator", href: "#roi" },
              { name: "Curriculum Roadmap", href: "#curriculum" },
              { name: "Industry Mentors", href: "#instructors" },
              { name: "Alumni Outcomes", href: "#outcomes" },
              { name: "Pricing & Plans", href: "#pricing" },
              { name: "FAQ", href: "#faq" },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="sf-drawer-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                <span>{link.name}</span>
                <ChevronRight size={16} />
              </a>
            ))}
          </div>

          <div className="sf-drawer-footer">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsApplyOpen(true);
              }}
              className="sf-btn-flame full-w"
            >
              <span>Apply to Cohort</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ==========================================================================
          HERO SECTION WITH MULTI-SLIDE INTERACTIVE CAROUSEL
          ========================================================================== */}
      <section
        className="sf-hero-section"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
      >
        <div className="sf-hero-grid-pattern" />

        <div className="sf-wrap">
          {/* Top Track Selector Pills */}
          <div className="sf-carousel-track-tabs">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                className={`sf-track-tab-btn ${currentSlide === idx ? "active" : ""}`}
                onClick={() => handleManualSlideChange(idx)}
              >
                <span
                  className="sf-tab-dot"
                  style={{
                    backgroundColor: currentSlide === idx ? slide.accentColor : "transparent",
                    boxShadow: currentSlide === idx ? `0 0 8px ${slide.accentColor}` : "none",
                  }}
                />
                <span>{slide.category}</span>
              </button>
            ))}
          </div>

          {/* Active Carousel Slide */}
          <div className="sf-carousel-slide">
            {/* Left Copy */}
            <div className="sf-carousel-copy">
              <div className="sf-eyebrow">
                <Sparkles size={13} />
                <span>{activeSlideData.trackLabel}</span>
              </div>

              <h1 className="sf-hero-title">
                {activeSlideData.title}
              </h1>

              <p className="sf-hero-desc">
                {activeSlideData.desc}
              </p>

              {/* Slide Key Stats Row */}
              <div className="sf-slide-stats-row">
                {activeSlideData.stats.map((s) => (
                  <div key={s.label} className="sf-slide-stat-item">
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="sf-hero-buttons">
                <a
                  href="#programs"
                  onClick={(e) => handleNavClick(e, "#programs")}
                  className="sf-btn-flame"
                >
                  <span>Explore Track Curriculum</span>
                  <ArrowRight size={16} />
                </a>

                <button
                  onClick={() => setIsAdvisingOpen(true)}
                  className="sf-btn-glass"
                >
                  <span>Book Free 1:1 Syllabus Call</span>
                  <Phone size={15} />
                </button>
              </div>
            </div>

            {/* Right Visual Canvas */}
            <div className="sf-carousel-canvas">
              <div className="sf-canvas-card">
                <img
                  src={activeSlideData.img}
                  alt={activeSlideData.title}
                  className="sf-canvas-img"
                />
                <div className="sf-canvas-overlay" />

                {/* Floating Live Studio Status Card */}
                <div className="sf-canvas-float-bottom">
                  <div className="sf-float-status-bar">
                    <span className="sf-badge-streaming">
                      <span className="sf-pulse-dot" />
                      <span>Live Cohort Studio</span>
                    </span>
                    <span className="sf-float-mentor">{activeSlideData.leadMentor}</span>
                  </div>
                  <div className="sf-float-topic">
                    {activeSlideData.liveTopic}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Bottom Control Strip */}
          <div className="sf-carousel-bottom-strip">
            <div className="sf-carousel-nav-arrows">
              <button
                className="sf-carousel-arrow-btn"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                className="sf-carousel-arrow-btn"
                onClick={handleNextSlide}
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="sf-carousel-progress-track">
              <div
                className="sf-carousel-progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="sf-carousel-indicators-count">
              <span>0{currentSlide + 1} / 0{heroSlides.length}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          FEATURED WORKSHOP PROGRAMS (WITH REAL-TIME CATEGORY FILTER)
          ========================================================================== */}
      <section className="sf-section" id="programs">
        <div className="sf-wrap">
          <div className="sf-section-header text-center">
            <div className="sf-badge-pill">
              <BookOpen size={13} />
              <span>Flagship Curriculums</span>
            </div>
            <h2 className="sf-section-title">Job-Ready Technical Workshops</h2>
            <p className="sf-section-desc">
              Taught live by staff-level engineers and design leaders. Small cohort sizes, real production codebases, and portfolio deliverables.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="sf-category-filters">
            {["All", "Engineering", "Design", "Data", "Product"].map((cat) => (
              <button
                key={cat}
                className={`sf-filter-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === "All" ? "All Workshops" : cat}
              </button>
            ))}
          </div>

          {/* Programs Grid */}
          <div className="sf-programs-grid">
            {filteredPrograms.map((prog) => {
              const Icon = prog.icon;

              return (
                <article key={prog.id} className="sf-program-card">
                  <div>
                    <div className="sf-program-card-header">
                      <div
                        className="sf-program-icon-box"
                        style={{ background: prog.color }}
                      >
                        <Icon size={24} />
                      </div>
                      <span className="sf-program-tag">{prog.badge}</span>
                    </div>

                    <h3 className="sf-program-title">{prog.title}</h3>
                    <p className="sf-program-desc">{prog.desc}</p>

                    <div className="sf-program-topics-list">
                      {prog.topics.map((t) => (
                        <div key={t} className="sf-topic-item">
                          <Check size={14} />
                          <span>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="sf-program-footer">
                    <span className="sf-salary-boost-pill">
                      <TrendingUp size={14} />
                      <span>{prog.salaryBoost}</span>
                    </span>

                    <button
                      onClick={() => {
                        setApplicationForm({
                          ...applicationForm,
                          program: prog.title,
                        });
                        setIsApplyOpen(true);
                      }}
                      className="sf-program-cta-btn"
                    >
                      <span>Enroll</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          INTERACTIVE TUITION & SALARY ROI CALCULATOR
          ========================================================================== */}
      <section className="sf-roi-section" id="roi">
        <div className="sf-wrap">
          <div className="sf-roi-box">
            {/* Left Controls */}
            <div className="sf-roi-controls">
              <div className="sf-badge-pill">
                <BarChart3 size={13} />
                <span>Career ROI Simulator</span>
              </div>
              <h3>Calculate Your Projected Compensation Boost</h3>
              <p>
                See how completing a live project-based SkillForge workshop impacts your market value across hiring partners.
              </p>

              {/* Salary Slider */}
              <div className="sf-slider-group">
                <div className="sf-slider-header">
                  <label>Current Annual Compensation</label>
                  <strong className="sf-slider-val">${currentSalary.toLocaleString()}</strong>
                </div>
                <input
                  type="range"
                  min="45000"
                  max="140000"
                  step="2500"
                  value={currentSalary}
                  onChange={(e) => setCurrentSalary(Number(e.target.value))}
                  className="sf-range-slider"
                />
              </div>

              {/* Target Track */}
              <div className="sf-roi-track-selector-title">Select Target Track</div>
              <div className="sf-roi-tracks-row">
                {(["Full-Stack & AI", "Product & UX", "Data Science", "Cloud DevOps"] as const).map((track) => (
                  <button
                    key={track}
                    className={`sf-roi-track-pill ${calcTrack === track ? "active" : ""}`}
                    onClick={() => setCalcTrack(track)}
                  >
                    {track}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Output Dashboard */}
            <div className="sf-roi-results-card">
              <div className="sf-roi-metric-main">
                <small>Projected Post-Workshop Salary</small>
                <h4>${projectedSalary.toLocaleString()}</h4>
              </div>

              <div className="sf-roi-submetrics-grid">
                <div className="sf-roi-subitem">
                  <small>Annual Increase</small>
                  <strong className="text-emerald">+${salaryIncrease.toLocaleString()}</strong>
                </div>
                <div className="sf-roi-subitem">
                  <small>ROI Payback Window</small>
                  <strong>{paybackMonths} Months</strong>
                </div>
              </div>

              <button
                onClick={() => setIsApplyOpen(true)}
                className="sf-btn-flame full-w"
              >
                <span>Unlock Your Career Growth</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          4-PHASE CURRICULUM SPRINT ROADMAP
          ========================================================================== */}
      <section className="sf-section darker-bg" id="curriculum">
        <div className="sf-wrap">
          <div className="sf-section-header text-center">
            <div className="sf-badge-pill">
              <Layers size={13} />
              <span>Sprint Methodology</span>
            </div>
            <h2 className="sf-section-title">From Concept to Shipped Product</h2>
            <p className="sf-section-desc">
              Every workshop follows a structured 4-phase sprint cycle designed around real engineering team deliverables.
            </p>
          </div>

          <div className="sf-curriculum-grid">
            {curriculumPhases.map((phase) => (
              <div key={phase.phase} className="sf-phase-card">
                <div>
                  <div className="sf-phase-badge">{phase.phase} • {phase.weeks}</div>
                  <h3 className="sf-phase-title">{phase.title}</h3>
                  <p className="sf-phase-desc">{phase.desc}</p>
                </div>
                <div className="sf-phase-output">
                  {phase.output}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          INDUSTRY INSTRUCTORS SHOWCASE
          ========================================================================== */}
      <section className="sf-section" id="instructors">
        <div className="sf-wrap">
          <div className="sf-section-header text-center">
            <div className="sf-badge-pill">
              <Users size={13} />
              <span>Elite Practitioners</span>
            </div>
            <h2 className="sf-section-title">Learn from Staff Engineers & Design Leads</h2>
            <p className="sf-section-desc">
              Our instructors hold principal and leadership roles at top tech companies. No full-time academics — only practicing builders.
            </p>
          </div>

          <div className="sf-instructors-grid">
            {instructorsData.map((inst) => (
              <div
                key={inst.name}
                className="sf-instructor-card"
                onClick={() => setSelectedInstructor(inst)}
                style={{ cursor: "pointer" }}
              >
                <div className="sf-inst-img-container">
                  <img
                    src={inst.img}
                    alt={inst.name}
                    className="sf-inst-img"
                  />
                </div>
                <div className="sf-inst-body">
                  <h3 className="sf-inst-name">{inst.name}</h3>
                  <span className="sf-inst-role">{inst.role}</span>
                  <span className="sf-inst-company">{inst.company} • {inst.exp}</span>
                  <div className="sf-inst-skills-row">
                    {inst.skills.map((s) => (
                      <span key={s} className="sf-inst-skill-pill">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          ALUMNI OUTCOMES & REVIEWS
          ========================================================================== */}
      <section className="sf-section darker-bg" id="outcomes">
        <div className="sf-wrap">
          <div className="sf-section-header text-center">
            <div className="sf-badge-pill">
              <Trophy size={13} />
              <span>Verified Results</span>
            </div>
            <h2 className="sf-section-title">Real Alumni, Real Career Leaps</h2>
            <p className="sf-section-desc">
              Over 1,200 alumni have elevated their careers, received promotions, or transitioned into high-growth product teams.
            </p>
          </div>

          <div className="sf-outcomes-grid">
            {testimonialsData.map((t) => (
              <div key={t.name} className="sf-outcome-card">
                <div className="sf-alumni-head">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="sf-alumni-avatar"
                  />
                  <div className="sf-alumni-meta">
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </div>
                </div>

                <span className="sf-outcome-badge">{t.outcome}</span>

                <p className="sf-alumni-quote">
                  “{t.quote}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          PRICING & TUITION PLANS
          ========================================================================== */}
      <section className="sf-section" id="pricing">
        <div className="sf-wrap">
          <div className="sf-section-header text-center">
            <div className="sf-badge-pill">
              <Zap size={13} />
              <span>Transparent Tuition</span>
            </div>
            <h2 className="sf-section-title">Invest in High-Leverage Skills</h2>
            <p className="sf-section-desc">
              Transparent cohort pricing with 0% interest monthly installments and employer reimbursement support.
            </p>
          </div>

          <div className="sf-pricing-grid">
            {/* Starter Track */}
            <div className="sf-pricing-card">
              <div>
                <h3>Self-Paced Workshop</h3>
                <p className="sf-section-desc">Access to lecture recordings, repo projects, and community Discord.</p>
                <div className="sf-price-val">$850 <small>/ one-time</small></div>
                <div className="sf-program-topics-list">
                  <div className="sf-topic-item"><Check size={14} /> Full 4K Lecture Recordings</div>
                  <div className="sf-topic-item"><Check size={14} /> GitHub Starter Repos & Codebases</div>
                  <div className="sf-topic-item"><Check size={14} /> Discord Alumni Community</div>
                </div>
              </div>
              <button
                onClick={() => setIsApplyOpen(true)}
                className="sf-btn-glass full-w"
              >
                Enroll Self-Paced
              </button>
            </div>

            {/* Flagship Live Cohort */}
            <div className="sf-pricing-card featured">
              <span className="sf-pricing-badge-popular">Most Popular Cohort</span>
              <div>
                <h3>Live Immersive Workshop</h3>
                <p className="sf-section-desc">Live bi-weekly evening classes, 1:1 mentor code reviews, and capstone project.</p>
                <div className="sf-price-val">$2,450 <small>/ full cohort</small></div>
                <div className="sf-program-topics-list">
                  <div className="sf-topic-item"><Check size={14} /> 14 Weeks of Live Evening Sprints</div>
                  <div className="sf-topic-item"><Check size={14} /> Bi-Weekly 1:1 Staff Mentor Reviews</div>
                  <div className="sf-topic-item"><Check size={14} /> Enterprise Capstone & Portfolio Review</div>
                  <div className="sf-topic-item"><Check size={14} /> 300+ Hiring Partner Referrals</div>
                </div>
              </div>
              <button
                onClick={() => setIsApplyOpen(true)}
                className="sf-btn-flame full-w"
              >
                Apply for Next Cohort
              </button>
            </div>

            {/* Enterprise / Corporate */}
            <div className="sf-pricing-card">
              <div>
                <h3>Team & Enterprise Pack</h3>
                <p className="sf-section-desc">Upskill product, design, or engineering teams with customized live sprints.</p>
                <div className="sf-price-val">$4,900 <small>/ team of 3+</small></div>
                <div className="sf-program-topics-list">
                  <div className="sf-topic-item"><Check size={14} /> Custom Tailored Team Syllabus</div>
                  <div className="sf-topic-item"><Check size={14} /> Private Dedicated Mentor Office Hours</div>
                  <div className="sf-topic-item"><Check size={14} /> Direct Executive Progress Reports</div>
                </div>
              </div>
              <button
                onClick={() => setIsAdvisingOpen(true)}
                className="sf-btn-glass full-w"
              >
                Book Team Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          FREQUENTLY ASKED QUESTIONS
          ========================================================================== */}
      <section className="sf-section darker-bg" id="faq">
        <div className="sf-wrap">
          <div className="sf-section-header text-center">
            <div className="sf-badge-pill">
              <HelpCircle size={13} />
              <span>Clear Answers</span>
            </div>
            <h2 className="sf-section-title">Frequently Asked Questions</h2>
            <p className="sf-section-desc">
              Everything you need to know about class pacing, equipment requirements, and career guarantees.
            </p>
          </div>

          <div className="sf-faqs-wrap">
            {faqsData.map((faq, idx) => (
              <div
                key={faq.q}
                className={`sf-faq-item ${activeFaq === idx ? "open" : ""}`}
              >
                <button
                  className="sf-faq-question-btn"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: activeFaq === idx ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="sf-faq-answer">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          FOOTER
          ========================================================================== */}
      <footer className="sf-footer">
        <div className="sf-wrap">
          <div className="sf-footer-content">
            <div className="sf-footer-col">
              <div className="sf-brand" style={{ marginBottom: "16px" }}>
                <div className="sf-logo-icon">
                  <Flame size={18} />
                </div>
                <div className="sf-brand-text">
                  <span className="sf-brand-title">SkillForge</span>
                  <span className="sf-brand-sub">WORKSHOPS</span>
                </div>
              </div>
              <p className="sf-section-desc" style={{ fontSize: "14px" }}>
                Live technical and product design workshops taught by staff engineers and leaders. Real code, real design systems, and measurable career advancement.
              </p>
            </div>

            <div className="sf-footer-col">
              <h4>Programs</h4>
              <ul>
                <li><a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Full-Stack & AI</a></li>
                <li><a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>UX Design Systems</a></li>
                <li><a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Data Analytics</a></li>
                <li><a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Cloud DevOps</a></li>
              </ul>
            </div>

            <div className="sf-footer-col">
              <h4>Platform</h4>
              <ul>
                <li><a href="#curriculum" onClick={(e) => handleNavClick(e, "#curriculum")}>Curriculum</a></li>
                <li><a href="#instructors" onClick={(e) => handleNavClick(e, "#instructors")}>Mentors</a></li>
                <li><a href="#outcomes" onClick={(e) => handleNavClick(e, "#outcomes")}>Alumni Stories</a></li>
                <li><a href="#pricing" onClick={(e) => handleNavClick(e, "#pricing")}>Tuition & Plans</a></li>
              </ul>
            </div>

            <div className="sf-footer-col">
              <h4>Admissions Hotline</h4>
              <p className="sf-section-desc" style={{ fontSize: "14px", marginBottom: "12px" }}>
                Speak directly with an admissions advisor regarding course prerequisites and tuition plans.
              </p>
              <div style={{ color: "var(--sf-text-main)", fontWeight: 700, fontSize: "15px", marginBottom: "8px" }}>
                ☎ (800) 555-FORGE
              </div>
              <div style={{ color: "var(--sf-flame)", fontSize: "13px" }}>
                ✉ admissions@skillforgeworkshops.com
              </div>
            </div>
          </div>

          <div className="sf-footer-bottom">
            <span>© 2026 SkillForge Workshops LLC. All rights reserved.</span>
            <span>Terms of Service • Privacy Policy • Security Whitepaper</span>
          </div>
        </div>
      </footer>

      {/* ==========================================================================
          APPLICATION MODAL
          ========================================================================== */}
      {isApplyOpen && (
        <div
          className="sf-modal-backdrop"
          onClick={() => setIsApplyOpen(false)}
        >
          <div
            className="sf-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="sf-modal-close-btn"
              onClick={() => setIsApplyOpen(false)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {!formSubmitted ? (
              <>
                <h2>Apply for Upcoming Cohort</h2>
                <p>Limited to 12 students per track. Reserve your seat and receive the detailed syllabus.</p>

                <form onSubmit={handleFormSubmit}>
                  <div className="sf-form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={applicationForm.name}
                      onChange={(e) => setApplicationForm({ ...applicationForm, name: e.target.value })}
                    />
                  </div>

                  <div className="sf-form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={applicationForm.email}
                      onChange={(e) => setApplicationForm({ ...applicationForm, email: e.target.value })}
                    />
                  </div>

                  <div className="sf-form-group">
                    <label>Selected Workshop Track</label>
                    <select
                      value={applicationForm.program}
                      onChange={(e) => setApplicationForm({ ...applicationForm, program: e.target.value })}
                    >
                      {programsData.map((p) => (
                        <option key={p.id} value={p.title}>{p.title}</option>
                      ))}
                    </select>
                  </div>

                  <button type="submit" className="sf-btn-flame full-w" style={{ marginTop: "12px" }}>
                    <span>Submit Cohort Application</span>
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <CheckCircle2 size={54} color="var(--sf-emerald)" style={{ marginBottom: "16px" }} />
                <h2>Application Received!</h2>
                <p>We've sent the syllabus and placement call link to <strong>{applicationForm.email}</strong>.</p>
                <button
                  onClick={() => setIsApplyOpen(false)}
                  className="sf-btn-flame"
                  style={{ marginTop: "10px" }}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==========================================================================
          ADVISING CALL MODAL
          ========================================================================== */}
      {isAdvisingOpen && (
        <div
          className="sf-modal-backdrop"
          onClick={() => setIsAdvisingOpen(false)}
        >
          <div
            className="sf-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="sf-modal-close-btn"
              onClick={() => setIsAdvisingOpen(false)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {!formSubmitted ? (
              <>
                <h2>Book a 1:1 Syllabus Advising Call</h2>
                <p>15-minute diagnostic call with an advisor to evaluate prerequisites and cohort alignment.</p>

                <form onSubmit={handleFormSubmit}>
                  <div className="sf-form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Lee"
                      value={applicationForm.name}
                      onChange={(e) => setApplicationForm({ ...applicationForm, name: e.target.value })}
                    />
                  </div>

                  <div className="sf-form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="jordan@example.com"
                      value={applicationForm.email}
                      onChange={(e) => setApplicationForm({ ...applicationForm, email: e.target.value })}
                    />
                  </div>

                  <div className="sf-form-group">
                    <label>Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 000-0000"
                      value={applicationForm.phone}
                      onChange={(e) => setApplicationForm({ ...applicationForm, phone: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="sf-btn-flame full-w" style={{ marginTop: "12px" }}>
                    <span>Confirm Free Advising Call</span>
                    <Phone size={15} />
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <CheckCircle2 size={54} color="var(--sf-emerald)" style={{ marginBottom: "16px" }} />
                <h2>Advising Call Scheduled!</h2>
                <p>We've dispatched calendar invitations to <strong>{applicationForm.email}</strong>.</p>
                <button
                  onClick={() => setIsAdvisingOpen(false)}
                  className="sf-btn-flame"
                  style={{ marginTop: "10px" }}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==========================================================================
          INSTRUCTOR PROFILE MODAL
          ========================================================================== */}
      {selectedInstructor && (
        <div
          className="sf-modal-backdrop"
          onClick={() => setSelectedInstructor(null)}
        >
          <div
            className="sf-modal-card"
            style={{ width: "min(640px, 100%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="sf-modal-close-btn"
              onClick={() => setSelectedInstructor(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div style={{ display: "flex", gap: "24px", alignItems: "center", marginBottom: "20px" }}>
              <img
                src={selectedInstructor.img}
                alt={selectedInstructor.name}
                style={{ width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--sf-flame)" }}
              />
              <div>
                <h2 style={{ margin: "0 0 4px" }}>{selectedInstructor.name}</h2>
                <div style={{ color: "var(--sf-flame)", fontWeight: 700, fontSize: "14.5px" }}>{selectedInstructor.role}</div>
                <small style={{ color: "var(--sf-text-muted)" }}>{selectedInstructor.company} • {selectedInstructor.exp}</small>
              </div>
            </div>

            <p style={{ fontSize: "14.5px", color: "var(--sf-text-main)", lineHeight: 1.6, marginBottom: "20px" }}>
              {selectedInstructor.bio}
            </p>

            <div style={{ marginBottom: "24px" }}>
              <strong style={{ fontSize: "13px", color: "var(--sf-text-muted)", display: "block", marginBottom: "8px" }}>
                Core Competencies & Tools:
              </strong>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {selectedInstructor.skills.map((s: string) => (
                  <span key={s} className="sf-inst-skill-pill" style={{ fontSize: "12px", padding: "4px 10px" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedInstructor(null);
                setIsApplyOpen(true);
              }}
              className="sf-btn-flame full-w"
            >
              <span>Apply for {selectedInstructor.name.split(" ")[0]}'s Upcoming Cohort</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

const pageStyles = `
/* ==========================================================================
   SKILLFORGE WORKSHOPS - CYBER-INDUSTRIAL DESIGN SYSTEM
   Ultra-Modern Tech & Design Learning Platform
   ========================================================================== */

.sf-app,
.sf-app *,
.sf-app *::before,
.sf-app *::after {
  box-sizing: border-box;
}

.sf-app img,
.sf-app video {
  max-width: 100%;
  height: auto;
  display: block;
}

.sf-app {
  /* Color Palette - Cyber Industrial Theme */
  --sf-bg: #070b14;
  --sf-bg-surface: #0d1424;
  --sf-bg-card: #121c32;
  --sf-bg-card-hover: #182544;
  --sf-bg-glass: rgba(18, 28, 50, 0.75);

  --sf-flame: #ff4d2e;
  --sf-flame-hover: #ff6a42;
  --sf-flame-glow: rgba(255, 77, 46, 0.35);
  --sf-flame-gradient: linear-gradient(135deg, #ff4d2e 0%, #ff7849 100%);
  --sf-btn-contrast: #ffffff;

  --sf-violet: #8b5cf6;
  --sf-violet-hover: #a78bfa;
  --sf-violet-glow: rgba(139, 92, 246, 0.35);
  --sf-violet-gradient: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);

  --sf-cyan: #06b6d4;
  --sf-cyan-glow: rgba(6, 182, 212, 0.35);
  --sf-cyan-gradient: linear-gradient(135deg, #0891b2 0%, #06b6d4 100%);

  --sf-emerald: #10b981;
  --sf-amber: #f59e0b;
  --sf-blue: #3b82f6;

  --sf-text-main: #f8fafc;
  --sf-text-muted: #94a3b8;
  --sf-text-light: #64748b;

  --sf-border: rgba(255, 255, 255, 0.09);
  --sf-border-hover: rgba(255, 77, 46, 0.3);
  --sf-border-glow: 0 0 20px rgba(255, 77, 46, 0.2);

  --sf-radius-pill: 9999px;
  --sf-radius-xl: 20px;
  --sf-radius-lg: 16px;
  --sf-radius-md: 12px;
  --sf-radius-sm: 8px;

  --sf-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --sf-font-mono: "JetBrains Mono", "Fira Code", monospace;

  background-color: var(--sf-bg);
  color: var(--sf-text-main);
  font-family: var(--sf-font);
  color-scheme: dark;
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
}

.sf-app .text-emerald {
  color: var(--sf-emerald);
}

.sf-form-group select option {
  background: var(--sf-bg-surface);
  color: var(--sf-text-main);
}

.sf-wrap {
  width: min(1280px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* ==========================================================================
   STICKY HEADER NAVBAR
   ========================================================================== */
.sf-header {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(7, 11, 20, 0.9);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--sf-border);
  transition: all 0.25s ease;
}

.sf-header.scrolled {
  background: rgba(7, 11, 20, 0.98);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 1px 0 rgba(255, 77, 46, 0.2);
}

.sf-nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 74px;
  gap: 20px;
}

.sf-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  flex-shrink: 0;
}

.sf-logo-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--sf-flame-gradient);
  display: grid;
  place-items: center;
  color: #ffffff;
  box-shadow: 0 4px 16px var(--sf-flame-glow);
  transition: transform 0.2s ease;
}

.sf-brand:hover .sf-logo-icon {
  transform: scale(1.05);
}

.icon-flame {
  fill: #ffffff;
}

.sf-brand-text {
  display: flex;
  flex-direction: column;
}

.sf-brand-title {
  font-size: 20px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: -0.5px;
  line-height: 1.1;
}

.sf-brand-sub {
  font-size: 10px;
  color: var(--sf-flame);
  font-weight: 800;
  letter-spacing: 1.5px;
}

.sf-nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
}

.sf-nav-link {
  color: var(--sf-text-muted);
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 600;
  transition: all 0.2s ease;
  white-space: nowrap;
  position: relative;
  padding: 6px 2px;
}

.sf-nav-link:hover,
.sf-nav-link.active {
  color: #ffffff;
}

.sf-nav-link.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--sf-flame);
  border-radius: 2px;
  box-shadow: 0 0 8px var(--sf-flame);
}

.sf-nav-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}

.sf-btn-flame {
  background: var(--sf-flame-gradient);
  color: #ffffff;
  border: none;
  padding: 11px 22px;
  border-radius: var(--sf-radius-pill);
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 18px var(--sf-flame-glow);
  text-decoration: none;
  white-space: nowrap;
}

.sf-btn-flame:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(255, 77, 46, 0.5);
  filter: brightness(1.05);
}

.sf-btn-flame.full-w {
  width: 100%;
  padding: 14px;
}

.sf-btn-glass {
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  border: 1px solid var(--sf-border);
  padding: 11px 22px;
  border-radius: var(--sf-radius-pill);
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.sf-btn-glass:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

.sf-mobile-toggle {
  display: none;
  background: transparent;
  border: 1px solid var(--sf-border);
  border-radius: 8px;
  color: #ffffff;
  padding: 8px;
  cursor: pointer;
}

/* ==========================================================================
   OFF-CANVAS MOBILE DRAWER
   ========================================================================== */
.sf-mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(7, 11, 20, 0.85);
  backdrop-filter: blur(8px);
  z-index: 1050;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.sf-mobile-overlay.visible {
  opacity: 1;
  visibility: visible;
}

.sf-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(340px, 85vw);
  background: var(--sf-bg-surface);
  border-left: 1px solid var(--sf-border);
  z-index: 1060;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.6);
}

.sf-mobile-drawer.open {
  transform: translateX(0);
}

.sf-drawer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid var(--sf-border);
}

.sf-drawer-close {
  background: rgba(255, 255, 255, 0.08);
  border: none;
  color: #ffffff;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.sf-drawer-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  overflow-y: auto;
}

.sf-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sf-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-md);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
}

.sf-drawer-link:hover {
  background: rgba(255, 77, 46, 0.12);
  border-color: var(--sf-flame);
}

/* ==========================================================================
   HERO CAROUSEL SECTION
   ========================================================================== */
.sf-hero-section {
  position: relative;
  padding: 40px 0 70px;
  background: radial-gradient(circle at 80% 20%, rgba(255, 77, 46, 0.14) 0%, transparent 50%),
              radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.12) 0%, transparent 50%),
              var(--sf-bg);
  overflow: hidden;
  border-bottom: 1px solid var(--sf-border);
}

.sf-hero-grid-pattern {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px);
  background-size: 32px 32px;
  opacity: 0.6;
  pointer-events: none;
}

/* Track Selector Tabs on Top of Carousel */
.sf-carousel-track-tabs {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 32px;
  flex-wrap: wrap;
  position: relative;
  z-index: 5;
}

.sf-track-tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 18px;
  border-radius: var(--sf-radius-pill);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--sf-border);
  color: var(--sf-text-muted);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.sf-track-tab-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.2);
}

.sf-track-tab-btn.active {
  background: rgba(255, 77, 46, 0.14);
  border-color: var(--sf-flame);
  color: #ffffff;
  box-shadow: 0 4px 16px rgba(255, 77, 46, 0.25);
}

.sf-tab-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sf-flame);
  box-shadow: 0 0 8px var(--sf-flame);
  transition: all 0.2s ease;
}

/* Carousel Slide Grid */
.sf-carousel-slide {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 48px;
  align-items: center;
  position: relative;
  z-index: 3;
}

.sf-carousel-copy {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sf-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(255, 77, 46, 0.12);
  border: 1px solid rgba(255, 77, 46, 0.3);
  border-radius: var(--sf-radius-pill);
  font-size: 12px;
  font-weight: 800;
  color: var(--sf-flame);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  width: fit-content;
}

.sf-hero-title {
  font-size: clamp(32px, 3.8vw, 48px);
  font-weight: 900;
  color: #ffffff;
  line-height: 1.15;
  letter-spacing: -1px;
  margin: 0;
}

.sf-hero-desc {
  font-size: 16.5px;
  color: var(--sf-text-muted);
  line-height: 1.6;
  margin: 0;
  max-width: 540px;
}

/* Slide Stats Grid */
.sf-slide-stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 16px 20px;
  background: rgba(18, 28, 50, 0.5);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  backdrop-filter: blur(12px);
}

.sf-slide-stat-item strong {
  display: block;
  font-size: 22px;
  font-weight: 900;
  color: #ffffff;
  font-family: var(--sf-font-mono);
  letter-spacing: -0.5px;
}

.sf-slide-stat-item span {
  font-size: 11.5px;
  color: var(--sf-text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.sf-hero-buttons {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

/* Right Carousel Visual Canvas */
.sf-carousel-canvas {
  position: relative;
}

.sf-canvas-card {
  position: relative;
  border-radius: var(--sf-radius-xl);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 77, 46, 0.15);
  background: var(--sf-bg-surface);
}

.sf-canvas-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.sf-canvas-card:hover .sf-canvas-img {
  transform: scale(1.02);
}

.sf-canvas-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(7, 11, 20, 0.1) 0%, rgba(7, 11, 20, 0.75) 100%);
  pointer-events: none;
}

/* Floating Live Workshop Widget on Image */
.sf-canvas-float-bottom {
  position: absolute;
  bottom: 16px;
  left: 16px;
  right: 16px;
  background: rgba(7, 11, 20, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--sf-radius-md);
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.sf-float-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sf-badge-streaming {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(16, 185, 129, 0.4);
  border-radius: var(--sf-radius-pill);
  font-size: 11px;
  font-weight: 800;
  color: #34d399;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.sf-pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
  animation: pulseGreen 1.5s infinite;
}

@keyframes pulseGreen {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.3); }
}

.sf-float-mentor {
  font-size: 12px;
  color: var(--sf-text-muted);
}

.sf-float-topic {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}

/* Carousel Bottom Control Strip (Arrows & Progress) */
.sf-carousel-bottom-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 32px;
  padding-top: 18px;
  border-top: 1px solid var(--sf-border);
}

.sf-carousel-nav-arrows {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sf-carousel-arrow-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--sf-border);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.sf-carousel-arrow-btn:hover {
  background: var(--sf-flame);
  border-color: var(--sf-flame);
  box-shadow: 0 0 14px var(--sf-flame-glow);
}

.sf-carousel-progress-track {
  flex: 1;
  max-width: 400px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  margin: 0 20px;
}

.sf-carousel-progress-bar {
  height: 100%;
  background: var(--sf-flame-gradient);
  border-radius: 4px;
  transition: width 0.1s linear;
}

.sf-carousel-indicators-count {
  font-size: 13px;
  color: var(--sf-text-muted);
  font-family: var(--sf-font-mono);
  font-weight: 700;
}

/* ==========================================================================
   SECTION COMMON STYLES
   ========================================================================== */
.sf-section {
  padding: 80px 0;
  position: relative;
}

.sf-section.darker-bg {
  background-color: #05080e;
  border-top: 1px solid var(--sf-border);
  border-bottom: 1px solid var(--sf-border);
}

.sf-section-header {
  margin-bottom: 48px;
}

.sf-section-header.text-center {
  text-align: center;
  max-width: 720px;
  margin-left: auto;
  margin-right: auto;
}

.sf-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  color: var(--sf-flame);
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.sf-section-title {
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 900;
  color: #ffffff;
  line-height: 1.2;
  letter-spacing: -0.5px;
  margin: 0 0 12px;
}

.sf-section-desc {
  font-size: 16px;
  color: var(--sf-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   PROGRAMS EXPLORER & REAL-TIME FILTERS
   ========================================================================== */
.sf-category-filters {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.sf-filter-btn {
  padding: 8px 18px;
  border-radius: var(--sf-radius-pill);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--sf-border);
  color: var(--sf-text-muted);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.sf-filter-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.sf-filter-btn.active {
  background: var(--sf-flame-gradient);
  border-color: var(--sf-flame);
  color: #ffffff;
  box-shadow: 0 4px 14px var(--sf-flame-glow);
}

.sf-programs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.sf-program-card {
  background: var(--sf-bg-surface);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}

.sf-program-card:hover {
  transform: translateY(-4px);
  border-color: var(--sf-border-hover);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5), var(--sf-border-glow);
}

.sf-program-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
}

.sf-program-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
}

.sf-program-tag {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 10px;
  border-radius: var(--sf-radius-pill);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--sf-border);
  color: var(--sf-text-muted);
}

.sf-program-title {
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 8px;
}

.sf-program-desc {
  font-size: 14.5px;
  color: var(--sf-text-muted);
  line-height: 1.5;
  margin: 0 0 18px;
}

.sf-program-topics-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 24px;
}

.sf-topic-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--sf-text-main);
}

.sf-topic-item svg {
  color: var(--sf-flame);
  flex-shrink: 0;
}

.sf-program-footer {
  border-top: 1px solid var(--sf-border);
  padding-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sf-salary-boost-pill {
  font-size: 12px;
  font-weight: 800;
  color: var(--sf-emerald);
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.sf-program-cta-btn {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--sf-border);
  color: #ffffff;
  padding: 8px 14px;
  border-radius: var(--sf-radius-pill);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.sf-program-cta-btn:hover {
  background: var(--sf-flame);
  border-color: var(--sf-flame);
}

/* ==========================================================================
   INTERACTIVE TUITION & SALARY ROI CALCULATOR
   ========================================================================== */
.sf-roi-section {
  padding: 80px 0;
  background: linear-gradient(180deg, #05080e 0%, #0a101e 100%);
  border-top: 1px solid var(--sf-border);
  border-bottom: 1px solid var(--sf-border);
}

.sf-roi-box {
  background: var(--sf-bg-surface);
  border: 1.5px solid rgba(255, 77, 46, 0.3);
  border-radius: var(--sf-radius-xl);
  padding: 44px;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 48px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 77, 46, 0.1);
}

.sf-roi-controls h3 {
  font-size: 24px;
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 8px;
}

.sf-roi-controls p {
  font-size: 14.5px;
  color: var(--sf-text-muted);
  margin: 0 0 28px;
}

.sf-slider-group {
  margin-bottom: 24px;
}

.sf-slider-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.sf-slider-header label {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--sf-text-muted);
}

.sf-slider-val {
  font-size: 18px;
  font-weight: 900;
  color: #ffffff;
  font-family: var(--sf-font-mono);
}

.sf-range-slider {
  width: 100%;
  height: 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  outline: none;
  accent-color: var(--sf-flame);
}

.sf-roi-track-selector-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--sf-text-muted);
  margin: 0 0 10px;
}

.sf-roi-tracks-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.sf-roi-track-pill {
  padding: 10px 14px;
  border-radius: var(--sf-radius-md);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--sf-border);
  color: var(--sf-text-muted);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.sf-roi-track-pill.active {
  background: rgba(255, 77, 46, 0.15);
  border-color: var(--sf-flame);
  color: #ffffff;
}

/* ROI Output Dashboard */
.sf-roi-results-card {
  background: rgba(7, 11, 20, 0.85);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.sf-roi-metric-main small {
  font-size: 12px;
  color: var(--sf-text-muted);
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.sf-roi-metric-main h4 {
  font-size: 38px;
  font-weight: 900;
  color: var(--sf-emerald);
  margin: 4px 0 0;
  font-family: var(--sf-font-mono);
  letter-spacing: -1px;
}

.sf-roi-submetrics-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  border-top: 1px solid var(--sf-border);
  border-bottom: 1px solid var(--sf-border);
  padding: 16px 0;
}

.sf-roi-subitem small {
  font-size: 11.5px;
  color: var(--sf-text-muted);
  display: block;
}

.sf-roi-subitem strong {
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
  font-family: var(--sf-font-mono);
}

/* ==========================================================================
   CURRICULUM 4-PHASE ROADMAP
   ========================================================================== */
.sf-curriculum-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.sf-phase-card {
  background: var(--sf-bg-surface);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.sf-phase-card:hover {
  transform: translateY(-3px);
  border-color: rgba(255, 77, 46, 0.4);
}

.sf-phase-badge {
  font-size: 11px;
  font-weight: 800;
  color: var(--sf-flame);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.sf-phase-title {
  font-size: 18px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 10px;
}

.sf-phase-desc {
  font-size: 13.5px;
  color: var(--sf-text-muted);
  line-height: 1.5;
  margin: 0 0 16px;
}

.sf-phase-output {
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-sm);
  font-size: 12.5px;
  color: #cbd5e1;
  font-weight: 600;
}

/* ==========================================================================
   INSTRUCTORS SHOWCASE
   ========================================================================== */
.sf-instructors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.sf-instructor-card {
  background: var(--sf-bg-surface);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  overflow: hidden;
  transition: all 0.25s ease;
  display: flex;
  flex-direction: column;
}

.sf-instructor-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 77, 46, 0.35);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
}

.sf-inst-img-container {
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  position: relative;
}

.sf-inst-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.sf-instructor-card:hover .sf-inst-img {
  transform: scale(1.04);
}

.sf-inst-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.sf-inst-name {
  font-size: 18px;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
}

.sf-inst-role {
  font-size: 13.5px;
  color: var(--sf-flame);
  font-weight: 700;
}

.sf-inst-company {
  font-size: 12.5px;
  color: var(--sf-text-muted);
}

.sf-inst-skills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.sf-inst-skill-pill {
  padding: 3px 8px;
  border-radius: var(--sf-radius-pill);
  background: rgba(255, 255, 255, 0.06);
  font-size: 11px;
  color: #cbd5e1;
  font-weight: 600;
}

/* ==========================================================================
   ALUMNI OUTCOMES & REVIEWS
   ========================================================================== */
.sf-outcomes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.sf-outcome-card {
  background: var(--sf-bg-surface);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  transition: transform 0.2s ease;
}

.sf-outcome-card:hover {
  transform: translateY(-3px);
  border-color: rgba(255, 255, 255, 0.2);
}

.sf-alumni-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.sf-alumni-avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--sf-flame);
}

.sf-alumni-meta strong {
  display: block;
  font-size: 16px;
  color: #ffffff;
}

.sf-alumni-meta small {
  font-size: 12.5px;
  color: var(--sf-text-muted);
}

.sf-outcome-badge {
  padding: 6px 12px;
  border-radius: var(--sf-radius-pill);
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: var(--sf-emerald);
  font-size: 12.5px;
  font-weight: 800;
  width: fit-content;
}

.sf-alumni-quote {
  font-size: 14.5px;
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0;
  font-style: italic;
}

/* ==========================================================================
   PRICING & FAQ ACCORDION
   ========================================================================== */
.sf-pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.sf-pricing-card {
  background: var(--sf-bg-surface);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}

.sf-pricing-card.featured {
  border-color: var(--sf-flame);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 77, 46, 0.18);
}

.sf-pricing-badge-popular {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--sf-flame-gradient);
  color: #ffffff;
  padding: 4px 14px;
  border-radius: var(--sf-radius-pill);
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.sf-price-val {
  font-size: 42px;
  font-weight: 900;
  color: #ffffff;
  font-family: var(--sf-font-mono);
  margin: 16px 0 20px;
}

.sf-price-val small {
  font-size: 15px;
  color: var(--sf-text-muted);
  font-weight: 500;
}

/* FAQ Accordion */
.sf-faqs-wrap {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sf-faq-item {
  background: var(--sf-bg-surface);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-md);
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.sf-faq-item.open {
  border-color: rgba(255, 77, 46, 0.4);
}

.sf-faq-question-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.sf-faq-answer {
  padding: 0 22px 20px;
  font-size: 14.5px;
  color: var(--sf-text-muted);
  line-height: 1.6;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.sf-footer {
  background: #04060b;
  border-top: 1px solid var(--sf-border);
  padding: 60px 0 30px;
}

.sf-footer-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
  gap: 40px;
  margin-bottom: 40px;
}

.sf-footer-col h4 {
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 16px;
}

.sf-footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sf-footer-col a {
  color: var(--sf-text-muted);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s ease;
}

.sf-footer-col a:hover {
  color: var(--sf-flame);
}

.sf-footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--sf-text-light);
}

/* ==========================================================================
   MODAL DIALOGS
   ========================================================================== */
.sf-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(7, 11, 20, 0.85);
  backdrop-filter: blur(10px);
  z-index: 1100;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
}

.sf-modal-card {
  background: var(--sf-bg-surface);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-lg);
  width: min(540px, 100%);
  padding: 36px;
  position: relative;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(255, 77, 46, 0.15);
}

.sf-modal-close-btn {
  position: absolute;
  top: 18px;
  right: 18px;
  background: rgba(255, 255, 255, 0.08);
  border: none;
  color: #ffffff;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.sf-modal-card h2 {
  font-size: 24px;
  font-weight: 900;
  color: #ffffff;
  margin: 0 0 8px;
}

.sf-modal-card p {
  font-size: 14px;
  color: var(--sf-text-muted);
  margin: 0 0 24px;
}

.sf-form-group {
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sf-form-group label {
  font-size: 13px;
  font-weight: 700;
  color: #cbd5e1;
}

.sf-form-group input,
.sf-form-group select {
  padding: 11px 14px;
  background: rgba(7, 11, 20, 0.8);
  border: 1px solid var(--sf-border);
  border-radius: var(--sf-radius-sm);
  color: #ffffff;
  font-size: 14.5px;
  outline: none;
}

.sf-form-group input:focus,
.sf-form-group select:focus {
  border-color: var(--sf-flame);
  box-shadow: 0 0 10px var(--sf-flame-glow);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1120px) {
  .sf-programs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .sf-instructors-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .sf-curriculum-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .sf-roi-box {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 960px) {
  .sf-nav-links {
    display: none;
  }
  .sf-nav-cta {
    display: none !important;
  }
  .sf-mobile-toggle {
    display: block;
  }
  .sf-carousel-slide {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .sf-outcomes-grid,
  .sf-pricing-grid,
  .sf-footer-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .sf-wrap {
    width: calc(100% - 32px);
  }
  .sf-programs-grid,
  .sf-instructors-grid,
  .sf-curriculum-grid {
    grid-template-columns: 1fr;
  }
  .sf-slide-stats-row {
    grid-template-columns: 1fr;
  }
  .sf-roi-box {
    padding: 24px;
  }
  .sf-roi-tracks-row {
    grid-template-columns: 1fr;
  }
  .sf-hero-buttons {
    flex-direction: column;
    width: 100%;
  }
  .sf-hero-buttons .sf-btn-flame,
  .sf-hero-buttons .sf-btn-glass {
    width: 100%;
  }
}

/* ==========================================================================
   FLOATING SHOWCASE TOOLBAR CLEARANCE
   ========================================================================== */
.sf-footer {
  padding: 60px 0 92px;
}

/* ==========================================================================
   DARK MOOD SUPPORT (REFINED SURFACE HARMONY & NATIVE CONTROLS)
   ========================================================================== */
:root[data-theme-mood="dark"] .sf-app,
:root[data-theme-mood="dark"] .demo-canvas .sf-app,
html.dark .sf-app,
html.dark .demo-canvas .sf-app {
  --sf-bg: var(--theme-bg-base, #070b14);
  --sf-bg-surface: var(--theme-bg-surface, #0d1424);
  --sf-bg-card: var(--theme-bg-card, #121c32);
  --sf-bg-card-hover: var(--theme-bg-card-hover, #182544);
  --sf-bg-glass: color-mix(in srgb, var(--theme-bg-card, #121c32) 78%, transparent);
  --sf-border: var(--theme-border, rgba(255, 255, 255, 0.1));
  --sf-text-main: var(--theme-text-primary, #f8fafc);
  --sf-text-muted: var(--theme-text-secondary, #94a3b8);
  --sf-text-light: var(--theme-text-muted, #94a3b8);
  background-color: var(--sf-bg);
  color: var(--sf-text-main);
  color-scheme: dark;
}

:root[data-theme-mood="dark"] .sf-app .sf-header,
html.dark .sf-app .sf-header {
  background: color-mix(in srgb, var(--sf-bg) 90%, transparent);
}

:root[data-theme-mood="dark"] .sf-app .sf-header.scrolled,
html.dark .sf-app .sf-header.scrolled {
  background: color-mix(in srgb, var(--sf-bg) 97%, transparent);
}

:root[data-theme-mood="dark"] .sf-app .sf-section.darker-bg,
html.dark .sf-app .sf-section.darker-bg {
  background-color: color-mix(in srgb, var(--sf-bg) 82%, #000000 18%);
}

:root[data-theme-mood="dark"] .sf-app .sf-roi-section,
html.dark .sf-app .sf-roi-section {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--sf-bg) 84%, #000000 16%) 0%,
    var(--sf-bg-surface) 100%
  );
}

:root[data-theme-mood="dark"] .sf-app .sf-roi-results-card,
html.dark .sf-app .sf-roi-results-card {
  background: color-mix(in srgb, var(--sf-bg) 88%, var(--sf-bg-surface));
}

:root[data-theme-mood="dark"] .sf-app .sf-footer,
html.dark .sf-app .sf-footer {
  background: color-mix(in srgb, var(--sf-bg) 78%, #000000 22%);
}

/* ==========================================================================
   LIGHT MOOD SUPPORT (CRISP STUDIO DAYLIGHT OVERHAUL)
   ========================================================================== */
:root[data-theme-mood="light"] .sf-app,
:root[data-theme-mood="light"] .demo-canvas .sf-app,
html.light .sf-app,
html.light .demo-canvas .sf-app {
  --sf-bg: var(--theme-bg-base, #f8fafc);
  --sf-bg-surface: var(--theme-bg-surface, #ffffff);
  --sf-bg-card: var(--theme-bg-card, #f1f5f9);
  --sf-bg-card-hover: var(--theme-bg-card-hover, #e2e8f0);
  --sf-bg-glass: rgba(255, 255, 255, 0.92);

  --sf-flame: #e03c1f;
  --sf-flame-hover: #c83217;
  --sf-flame-glow: rgba(224, 60, 31, 0.24);
  --sf-emerald: #047857;
  --sf-violet: #6d28d9;
  --sf-cyan: #0e7490;

  --sf-text-main: var(--theme-text-primary, #0f172a);
  --sf-text-muted: var(--theme-text-secondary, #475569);
  --sf-text-light: var(--theme-text-muted, #64748b);
  --sf-border: var(--theme-border, #e2e8f0);
  --sf-border-hover: rgba(224, 60, 31, 0.38);
  --sf-border-glow: 0 12px 30px rgba(224, 60, 31, 0.12);

  background-color: var(--sf-bg);
  color: var(--sf-text-main);
  color-scheme: light;
}

/* Light Mood: Sticky Header & Mobile Drawer */
:root[data-theme-mood="light"] .sf-app .sf-header,
html.light .sf-app .sf-header {
  background: rgba(255, 255, 255, 0.92) !important;
  border-bottom: 1px solid #e2e8f0 !important;
}

:root[data-theme-mood="light"] .sf-app .sf-header.scrolled,
html.light .sf-app .sf-header.scrolled {
  background: rgba(255, 255, 255, 0.98) !important;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08) !important;
}

:root[data-theme-mood="light"] .sf-app .sf-brand-title,
html.light .sf-app .sf-brand-title,
:root[data-theme-mood="light"] .sf-app .sf-nav-link:hover,
html.light .sf-app .sf-nav-link:hover,
:root[data-theme-mood="light"] .sf-app .sf-nav-link.active,
html.light .sf-app .sf-nav-link.active {
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-btn-glass,
html.light .sf-app .sf-btn-glass {
  background: #ffffff;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .sf-app .sf-btn-glass:hover,
html.light .sf-app .sf-btn-glass:hover {
  background: #fff5f2;
  border-color: var(--sf-flame);
  color: var(--sf-flame);
}

:root[data-theme-mood="light"] .sf-app .sf-mobile-toggle,
html.light .sf-app .sf-mobile-toggle,
:root[data-theme-mood="light"] .sf-app .sf-drawer-close,
html.light .sf-app .sf-drawer-close,
:root[data-theme-mood="light"] .sf-app .sf-modal-close-btn,
html.light .sf-app .sf-modal-close-btn {
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-mobile-overlay,
html.light .sf-app .sf-mobile-overlay,
:root[data-theme-mood="light"] .sf-app .sf-modal-backdrop,
html.light .sf-app .sf-modal-backdrop {
  background: rgba(15, 23, 42, 0.45);
}

:root[data-theme-mood="light"] .sf-app .sf-mobile-drawer,
html.light .sf-app .sf-mobile-drawer {
  background: #ffffff;
  border-left-color: #e2e8f0;
  box-shadow: -10px 0 36px rgba(15, 23, 42, 0.14);
}

:root[data-theme-mood="light"] .sf-app .sf-drawer-link,
html.light .sf-app .sf-drawer-link {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-drawer-link:hover,
html.light .sf-app .sf-drawer-link:hover {
  background: rgba(224, 60, 31, 0.08);
  border-color: var(--sf-flame);
  color: var(--sf-flame);
}

/* Light Mood: Hero Section, Track Tabs & Visual Canvas */
:root[data-theme-mood="light"] .sf-app .sf-hero-section,
html.light .sf-app .sf-hero-section {
  background: radial-gradient(circle at 80% 18%, rgba(224, 60, 31, 0.08) 0%, transparent 48%),
              radial-gradient(circle at 18% 82%, rgba(109, 40, 217, 0.07) 0%, transparent 48%),
              linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border-bottom-color: #e2e8f0;
}

:root[data-theme-mood="light"] .sf-app .sf-hero-grid-pattern,
html.light .sf-app .sf-hero-grid-pattern {
  background-image: radial-gradient(rgba(15, 23, 42, 0.09) 1px, transparent 1px);
  opacity: 0.7;
}

:root[data-theme-mood="light"] .sf-app .sf-track-tab-btn,
html.light .sf-app .sf-track-tab-btn {
  background: #ffffff;
  border-color: #e2e8f0;
  color: #475569;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
}

:root[data-theme-mood="light"] .sf-app .sf-track-tab-btn:hover,
html.light .sf-app .sf-track-tab-btn:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-track-tab-btn.active,
html.light .sf-app .sf-track-tab-btn.active {
  background: rgba(224, 60, 31, 0.1);
  border-color: var(--sf-flame);
  color: #0f172a;
  box-shadow: 0 4px 14px rgba(224, 60, 31, 0.14);
}

:root[data-theme-mood="light"] .sf-app .sf-eyebrow,
html.light .sf-app .sf-eyebrow,
:root[data-theme-mood="light"] .sf-app .sf-badge-pill,
html.light .sf-app .sf-badge-pill {
  background: rgba(224, 60, 31, 0.08);
  border-color: rgba(224, 60, 31, 0.25);
  color: var(--sf-flame);
}

/* Light Mood: Headings, Titles, Prices, FAQs & Cards */
:root[data-theme-mood="light"] .sf-app .sf-hero-title,
html.light .sf-app .sf-hero-title,
:root[data-theme-mood="light"] .sf-app .sf-slide-stat-item strong,
html.light .sf-app .sf-slide-stat-item strong,
:root[data-theme-mood="light"] .sf-app .sf-float-topic,
html.light .sf-app .sf-float-topic,
:root[data-theme-mood="light"] .sf-app .sf-section-title,
html.light .sf-app .sf-section-title,
:root[data-theme-mood="light"] .sf-app .sf-program-title,
html.light .sf-app .sf-program-title,
:root[data-theme-mood="light"] .sf-app .sf-roi-controls h3,
html.light .sf-app .sf-roi-controls h3,
:root[data-theme-mood="light"] .sf-app .sf-slider-val,
html.light .sf-app .sf-slider-val,
:root[data-theme-mood="light"] .sf-app .sf-roi-subitem strong,
html.light .sf-app .sf-roi-subitem strong,
:root[data-theme-mood="light"] .sf-app .sf-phase-title,
html.light .sf-app .sf-phase-title,
:root[data-theme-mood="light"] .sf-app .sf-inst-name,
html.light .sf-app .sf-inst-name,
:root[data-theme-mood="light"] .sf-app .sf-alumni-meta strong,
html.light .sf-app .sf-alumni-meta strong,
:root[data-theme-mood="light"] .sf-app .sf-price-val,
html.light .sf-app .sf-price-val,
:root[data-theme-mood="light"] .sf-app .sf-faq-question-btn,
html.light .sf-app .sf-faq-question-btn,
:root[data-theme-mood="light"] .sf-app .sf-footer-col h4,
html.light .sf-app .sf-footer-col h4,
:root[data-theme-mood="light"] .sf-app .sf-modal-card h2,
html.light .sf-app .sf-modal-card h2 {
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-canvas-card,
html.light .sf-app .sf-canvas-card {
  border-color: #cbd5e1;
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.14);
}

:root[data-theme-mood="light"] .sf-app .sf-canvas-overlay,
html.light .sf-app .sf-canvas-overlay {
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.02) 0%, rgba(15, 23, 42, 0.36) 100%);
}

:root[data-theme-mood="light"] .sf-app .sf-canvas-float-bottom,
html.light .sf-app .sf-canvas-float-bottom {
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.14) !important;
}

:root[data-theme-mood="light"] .sf-app .sf-badge-streaming,
html.light .sf-app .sf-badge-streaming {
  background: #ecfdf5;
  border-color: #a7f3d0;
  color: #047857;
}

:root[data-theme-mood="light"] .sf-app .sf-carousel-arrow-btn,
html.light .sf-app .sf-carousel-arrow-btn {
  background: #ffffff;
  border-color: #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-carousel-arrow-btn:hover,
html.light .sf-app .sf-carousel-arrow-btn:hover {
  background: var(--sf-flame);
  border-color: var(--sf-flame);
  color: var(--sf-btn-contrast, #ffffff);
}

:root[data-theme-mood="light"] .sf-app .sf-carousel-progress-track,
html.light .sf-app .sf-carousel-progress-track,
:root[data-theme-mood="light"] .sf-app .sf-range-slider,
html.light .sf-app .sf-range-slider {
  background: #e2e8f0;
}

/* Light Mood: Alternating Band & ROI Calculator */
:root[data-theme-mood="light"] .sf-app .sf-section.darker-bg,
html.light .sf-app .sf-section.darker-bg {
  background: #f1f5f9 !important;
  border-top-color: #e2e8f0 !important;
  border-bottom-color: #e2e8f0 !important;
}

:root[data-theme-mood="light"] .sf-app .sf-roi-section,
html.light .sf-app .sf-roi-section {
  background: linear-gradient(180deg, #f1f5f9 0%, #f8fafc 100%);
  border-top-color: #e2e8f0;
  border-bottom-color: #e2e8f0;
}

:root[data-theme-mood="light"] .sf-app .sf-roi-box,
html.light .sf-app .sf-roi-box {
  background: #ffffff;
  border-color: rgba(224, 60, 31, 0.28);
  box-shadow: 0 20px 48px rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .sf-app .sf-roi-track-pill,
html.light .sf-app .sf-roi-track-pill {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #475569;
}

:root[data-theme-mood="light"] .sf-app .sf-roi-track-pill.active,
html.light .sf-app .sf-roi-track-pill.active {
  background: rgba(224, 60, 31, 0.1);
  border-color: var(--sf-flame);
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-roi-results-card,
html.light .sf-app .sf-roi-results-card {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
}

:root[data-theme-mood="light"] .demo-canvas .sf-app .sf-roi-metric-main h4,
:root[data-theme-mood="light"] .sf-app .sf-roi-metric-main h4,
html.light .demo-canvas .sf-app .sf-roi-metric-main h4,
html.light .sf-app .sf-roi-metric-main h4,
:root[data-theme-mood="light"] .demo-canvas .sf-app .text-emerald,
:root[data-theme-mood="light"] .sf-app .text-emerald,
html.light .demo-canvas .sf-app .text-emerald,
html.light .sf-app .text-emerald {
  color: #047857;
}

/* Light Mood: Filters, Program Cards, Roadmap, Instructors, Outcomes, Pricing, FAQ */
:root[data-theme-mood="light"] .sf-app .sf-filter-btn,
html.light .sf-app .sf-filter-btn {
  background: #ffffff;
  border-color: #e2e8f0;
  color: #475569;
}

:root[data-theme-mood="light"] .sf-app .sf-filter-btn:hover,
html.light .sf-app .sf-filter-btn:hover {
  background: #f1f5f9;
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-program-card,
html.light .sf-app .sf-program-card,
:root[data-theme-mood="light"] .sf-app .sf-phase-card,
html.light .sf-app .sf-phase-card,
:root[data-theme-mood="light"] .sf-app .sf-instructor-card,
html.light .sf-app .sf-instructor-card,
:root[data-theme-mood="light"] .sf-app .sf-outcome-card,
html.light .sf-app .sf-outcome-card,
:root[data-theme-mood="light"] .sf-app .sf-pricing-card,
html.light .sf-app .sf-pricing-card,
:root[data-theme-mood="light"] .sf-app .sf-faq-item,
html.light .sf-app .sf-faq-item {
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .sf-app .sf-program-card:hover,
html.light .sf-app .sf-program-card:hover,
:root[data-theme-mood="light"] .sf-app .sf-instructor-card:hover,
html.light .sf-app .sf-instructor-card:hover {
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1);
}

:root[data-theme-mood="light"] .sf-app .sf-program-tag,
html.light .sf-app .sf-program-tag,
:root[data-theme-mood="light"] .sf-app .sf-inst-skill-pill,
html.light .sf-app .sf-inst-skill-pill {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #334155;
}

:root[data-theme-mood="light"] .sf-app .sf-program-cta-btn,
html.light .sf-app .sf-program-cta-btn {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-program-cta-btn:hover,
html.light .sf-app .sf-program-cta-btn:hover {
  background: var(--sf-flame);
  border-color: var(--sf-flame);
  color: var(--sf-btn-contrast, #ffffff);
}

:root[data-theme-mood="light"] .sf-app .sf-phase-output,
html.light .sf-app .sf-phase-output {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #334155;
}

:root[data-theme-mood="light"] .sf-app .sf-alumni-quote,
html.light .sf-app .sf-alumni-quote {
  color: #334155;
}

:root[data-theme-mood="light"] .sf-app .sf-outcome-badge,
html.light .sf-app .sf-outcome-badge {
  background: #ecfdf5;
  border-color: #a7f3d0;
  color: #047857;
}

:root[data-theme-mood="light"] .sf-app .sf-pricing-card.featured,
html.light .sf-app .sf-pricing-card.featured {
  box-shadow: 0 18px 42px rgba(224, 60, 31, 0.14);
}

/* Light Mood: Footer & Modals */
:root[data-theme-mood="light"] .sf-app .sf-footer,
html.light .sf-app .sf-footer {
  background: #f1f5f9 !important;
  border-top-color: #e2e8f0 !important;
}

:root[data-theme-mood="light"] .sf-app .sf-footer-bottom,
html.light .sf-app .sf-footer-bottom {
  border-top-color: #e2e8f0;
  color: #64748b;
}

:root[data-theme-mood="light"] .sf-app .sf-modal-card,
html.light .sf-app .sf-modal-card {
  background: #ffffff;
  border-color: #e2e8f0;
  box-shadow: 0 24px 56px rgba(15, 23, 42, 0.18);
}

:root[data-theme-mood="light"] .sf-app .sf-form-group label,
html.light .sf-app .sf-form-group label {
  color: #1e293b;
}

:root[data-theme-mood="light"] .sf-app .sf-form-group input,
html.light .sf-app .sf-form-group input,
:root[data-theme-mood="light"] .sf-app .sf-form-group select,
html.light .sf-app .sf-form-group select {
  background: #ffffff;
  border-color: #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .sf-app .sf-form-group select option,
html.light .sf-app .sf-form-group select option {
  background: #ffffff;
  color: #0f172a;
}

/* ==========================================================================
   THEME SELECTOR & CUSTOM BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .sf-app {
  --sf-flame: var(--theme-accent-primary, #ff4d2e);
  --sf-flame-hover: var(--theme-accent-primary-hover, #ff6a42);
  --sf-flame-glow: var(--theme-accent-glow, rgba(255, 77, 46, 0.35));
  --sf-flame-gradient: var(--theme-accent-gradient, linear-gradient(135deg, var(--theme-accent-primary), var(--theme-accent-secondary)));
  --sf-violet: var(--theme-accent-secondary, #8b5cf6);
  --sf-cyan: var(--theme-accent-secondary, #06b6d4);
  --sf-btn-contrast: var(--theme-accent-contrast, #ffffff);
  --sf-border-hover: color-mix(in srgb, var(--theme-accent-primary, #ff4d2e) 42%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-btn-flame,
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-filter-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-pricing-badge-popular,
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-logo-icon {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  color: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-track-tab-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-roi-track-pill.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-eyebrow,
:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-badge-pill {
  background: var(--theme-accent-primary-light, rgba(255, 77, 46, 0.14));
  border-color: color-mix(in srgb, var(--theme-accent-primary) 42%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .sf-app .sf-roi-box {
  border-color: color-mix(in srgb, var(--theme-accent-primary) 36%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .sf-app,
:root[data-theme-preset]:not([data-theme-preset="original"]).dark .sf-app {
  --sf-flame: color-mix(in srgb, var(--theme-accent-primary, #ff4d2e) 82%, #ffffff);
}

/* Custom Background & Immersive Light Surface Harmony */
:root[data-theme-bg-mode="custom"] .sf-app,
:root[data-theme-bg-mode="custom"] .demo-canvas .sf-app,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .sf-app,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .demo-canvas .sf-app {
  --sf-bg: var(--theme-bg-base);
  --sf-bg-surface: var(--theme-bg-surface);
  --sf-bg-card: var(--theme-bg-card);
  --sf-border: var(--theme-border);
  background-color: var(--theme-bg-base);
  color: var(--theme-text-primary);
}

:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .sf-app .sf-hero-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .sf-app .sf-roi-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .sf-app .sf-section.darker-bg,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .sf-app .sf-footer,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .sf-app .sf-hero-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .sf-app .sf-roi-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .sf-app .sf-section.darker-bg,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .sf-app .sf-footer {
  background: var(--theme-bg-base) !important;
}
`;
