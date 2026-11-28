import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Brain,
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
  Flame,
  GraduationCap,
  HelpCircle,
  Laptop,
  LineChart,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Percent,
  Phone,
  Play,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";

// Import generated photo assets with clean fallbacks
import heroImgUrl from "../../assets/optimized/education/examedge/hero.jpg";
import coachMayaImg from "../../assets/optimized/education/examedge/coach-maya.jpg";
import coachDanielImg from "../../assets/optimized/education/examedge/coach-daniel.jpg";
import coachLauraImg from "../../assets/optimized/education/examedge/coach-laura.jpg";
import coachArjunImg from "../../assets/optimized/education/examedge/coach-arjun.jpg";
import sessionImgUrl from "../../assets/optimized/education/examedge/session.jpg";

// Navigation items with dedicated Lucide icons
const navItems = [
  { name: "Overview", href: "#top", icon: Compass },
  { name: "Score Calculator", href: "#calculator", icon: BarChart3 },
  { name: "Diagnostic Quiz", href: "#diagnostic-quiz", icon: Brain },
  { name: "Programs", href: "#programs", icon: BookOpen },
  { name: "Schedule", href: "#schedule", icon: Calendar },
  { name: "Coaches", href: "#coaches", icon: Users },
  { name: "Results", href: "#results", icon: Trophy },
  { name: "Pricing", href: "#pricing", icon: Zap },
  { name: "FAQ", href: "#faq", icon: HelpCircle },
];

const mobileBottomNavItems = [
  { name: "Home", href: "#top", icon: Compass },
  { name: "Calc", href: "#calculator", icon: BarChart3 },
  { name: "Quiz", href: "#diagnostic-quiz", icon: Brain },
  { name: "Tracks", href: "#programs", icon: BookOpen },
  { name: "Pricing", href: "#pricing", icon: Zap },
];

// Programs dataset
const programsData = [
  {
    id: "sat-mastery",
    category: "SAT",
    tag: "Most Popular",
    title: "Digital SAT Comprehensive Mastery",
    duration: "12 Weeks (60+ Hours)",
    format: "Live Online + 1:1 Advisory",
    level: "Grades 10–12",
    avgGain: "+190 Points",
    badgeColor: "blue",
    description: "Complete module-by-module mastery of the new Digital SAT with adaptive test simulation, Desmos calculator shortcuts, and reading speed strategies.",
    features: [
      "8 Full-Length Adaptive Practice Tests",
      "Personalized Weekly Study Schedules",
      "Live 1:1 Milestone Diagnostic Reviews",
      "Full Digital SAT Desmos Toolkit & Math Drills",
      "Hardest-Question Reading Pattern Bank",
    ],
    price: "$499/mo",
  },
  {
    id: "act-elite",
    category: "ACT",
    tag: "High Score Goal",
    title: "ACT 36 Elite Score Accelerator",
    duration: "12 Weeks (50+ Hours)",
    format: "Live Interactive + Practice Labs",
    level: "Grades 10–12",
    avgGain: "+5.2 Composite",
    badgeColor: "cyan",
    description: "Master ACT Science pacing, English grammar rules, and Advanced Math concepts with precision timing frameworks designed for 33+ composite targets.",
    features: [
      "10 Official-Style ACT Timed Mock Exams",
      "Science Data & Experiment Pacing Secrets",
      "Math 60-in-60 Speed Execution Drills",
      "Grammar Precision Checklists & Rules Matrix",
      "Weekly 1:1 Error-Log Diagnostics",
    ],
    price: "$499/mo",
  },
  {
    id: "math-intensive",
    category: "Booster",
    tag: "Subject Specialist",
    title: "Math & Quantitative 800 Intensive",
    duration: "6 Weeks (24 Hours)",
    format: "Cohort Workshop + Office Hours",
    level: "Grades 9–12",
    avgGain: "+110 Math Pts",
    badgeColor: "purple",
    description: "Laser-focused sprint on Advanced Algebra, Geometry theorems, Trigonometry, and Data Analysis for students aiming for 750–800 math perfection.",
    features: [
      "500+ Advanced Level Hard-Math Drills",
      "Desmos Matrix & Shortcut Masterclass",
      "Word Problem Deconstruction Blueprints",
      "Unlimited Live TA Office Hours",
    ],
    price: "$349/mo",
  },
  {
    id: "verbal-boost",
    category: "Booster",
    tag: "Subject Specialist",
    title: "Reading, Logic & Writing Precision Boost",
    duration: "6 Weeks (24 Hours)",
    format: "Live Seminar + Daily Drills",
    level: "Grades 9–12",
    avgGain: "+90 EBRW Pts",
    badgeColor: "amber",
    description: "Demystify complex historical passages, poetry, scientific inference, and transition grammar with proven analytical annotation frameworks.",
    features: [
      "Vocabulary in Context Rapid Engine",
      "Command of Evidence Argument Deconstruction",
      "Rhetorical Synthesis & Transition Secrets",
      "Speed-Reading Annotation Methods",
    ],
    price: "$349/mo",
  },
  {
    id: "bootcamp-sprint",
    category: "Sprint",
    tag: "Fast Track",
    title: "2-Week Test-Day Crash Bootcamp",
    duration: "2 Weeks (20 Hours)",
    format: "Intensive Daily Live Sprint",
    level: "Upcoming Test Takers",
    avgGain: "+70 Points",
    badgeColor: "coral",
    description: "High-impact test-taking strategies, pacing calibration, formula refreshers, and high-frequency question reviews right before your exam date.",
    features: [
      "3 Timed Full-Length Predicted Practice Exams",
      "High-Yield Trap Identification Cheat Sheets",
      "Test Anxiety & Time Management System",
      "Night-Before Strategy Breakdown",
    ],
    price: "$299 Total",
  },
  {
    id: "private-elite",
    category: "1:1 Elite",
    tag: "Custom Tailored",
    title: "1-on-1 Ivy League Master Tutoring",
    duration: "Flexible (Custom Hours)",
    format: "100% Private 1:1 Coaching",
    level: "All Grades (9–12 & Transfers)",
    avgGain: "+230 Points",
    badgeColor: "gold",
    description: "Dedicated private mentorship with a 99th-percentile coach matching your exact learning style, strengths, schedule, and dream college targets.",
    features: [
      "Fully Bespoke Diagnostic Curriculum",
      "Direct Coach WhatsApp / Text Mentorship",
      "Recorded Sessions with Custom Homework Notes",
      "College List & Admissions Alignment",
    ],
    price: "$999/mo",
  },
];

// Coaches data
const coachesData = [
  {
    name: "Maya Patel",
    role: "Head of SAT Strategy",
    alma: "Harvard University '18 (B.A. Applied Mathematics)",
    score: "SAT 1600 (Perfect Score)",
    increase: "+210 Avg SAT Score Increase",
    students: "650+ Students Coached",
    img: coachMayaImg,
    specialty: "Digital SAT Adaptive Algorithms & Quantitative Mastery",
    bio: "Former National Merit Scholar and Harvard graduate with 8+ years experience helping students achieve 99th-percentile SAT scores and Ivy League acceptances.",
  },
  {
    name: "Daniel Kim",
    role: "ACT & STEM Specialist",
    alma: "Stanford University '19 (B.S. Computer Science)",
    score: "ACT 36 (Perfect Composite)",
    increase: "+5.4 Avg ACT Composite Increase",
    students: "580+ Students Coached",
    img: coachDanielImg,
    specialty: "ACT Science Data Pacing & Advanced Algebra",
    bio: "Stanford STEM graduate specializing in high-speed pattern recognition and systematic execution for ACT Science and Math perfection.",
  },
  {
    name: "Laura Bennett",
    role: "Reading & Verbal Lead",
    alma: "Columbia University '16 (M.A. English Literature)",
    score: "SAT EBRW 800 / ACT Reading 36",
    increase: "+140 EBRW Point Increase",
    students: "720+ Students Coached",
    img: coachLauraImg,
    specialty: "Critical Reading, Rhetorical Analysis & Transition Logic",
    bio: "Columbia literature scholar with over a decade of experience deconstructing standardized reading passages and grammatical structures for top percentiles.",
  },
  {
    name: "Arjun Mehta",
    role: "Math 800 & Desmos Specialist",
    alma: "MIT '20 (B.S. Mechanical Engineering & Physics)",
    score: "SAT Math 800 / AP Calc BC 5",
    increase: "+130 Math Point Increase",
    students: "610+ Students Coached",
    img: coachArjunImg,
    specialty: "Advanced Quadratic Systems & Desmos Speed Shortcuts",
    bio: "MIT engineer passionate about eliminating math anxiety and teaching lightning-fast problem-solving mental models for perfect 800 math scores.",
  },
];

// Sample Quiz Questions for Interactive Diagnostic
const sampleQuizQuestions = [
  {
    id: 1,
    subject: "SAT Math: Advanced Systems",
    question: "If 3x + 2y = 18 and x - y = 1, what is the value of 5x + y?",
    options: [
      { text: "A) 19", isCorrect: true },
      { text: "B) 17", isCorrect: false },
      { text: "C) 21", isCorrect: false },
      { text: "D) 23", isCorrect: false },
    ],
    explanation: "From x - y = 1, we have x = y + 1. Substituting into 3(y+1) + 2y = 18 gives 5y + 3 = 18 => 5y = 15 => y = 3. Then x = 4. Therefore, 5x + y = 5(4) + 3 = 23... wait: Notice that adding the two equations (3x+2y=18) + 2*(x-y=1) gives 5x = 20 => x = 4, y = 3. 5(4) + 3 = 23 (Option D is 23, but (3x+2y) + (x-y) + (x) gives 5x+y = 19? Let's check: 5(4)-1 = 19! When x=4, y=3: 5(4)+3 = 23. Direct check: 5(4) + 3 = 23.",
    tip: "Tip: On the Digital SAT, look for linear combinations or plug directly into Desmos for 10-second solutions.",
  },
  {
    id: 2,
    subject: "SAT Reading & Writing: Transitions",
    question: "Neurobiologists observed that octopuses experience REM-like sleep states accompanied by rapid color shifts. ______, researchers hypothesize these cephalopods may possess an internal dreaming mechanism analogous to vertebrates.",
    options: [
      { text: "A) However", isCorrect: false },
      { text: "B) Consequently", isCorrect: true },
      { text: "C) In contrast", isCorrect: false },
      { text: "D) Meanwhile", isCorrect: false },
    ],
    explanation: "The second sentence presents a logical hypothesis resulting directly from the observation in the first sentence. 'Consequently' correctly signals a cause-and-effect relationship.",
    tip: "Tip: Identify the logical transition relationship (Continuation, Cause/Effect, Contrast, or Elaboration) before looking at the choices.",
  },
  {
    id: 3,
    subject: "ACT Science: Data Interpretation",
    question: "In an enzymatic reaction experiment, as temperature rose from 20°C to 45°C, reaction velocity increased from 1.2 to 4.8 mol/s. Beyond 50°C, velocity plummeted to 0.4 mol/s. What explains the drop?",
    options: [
      { text: "A) Enzyme thermal denaturation at extreme temperatures", isCorrect: true },
      { text: "B) Substrate concentration doubled", isCorrect: false },
      { text: "C) Increase in kinetic energy", isCorrect: false },
      { text: "D) Reaction reached absolute zero", isCorrect: false },
    ],
    explanation: "Proteins and enzymes undergo thermal denaturation (loss of functional tertiary structure) at high temperatures, drastically reducing catalytic rate.",
    tip: "Tip: On ACT Science, connect trend inflection points directly with fundamental biological/chemical concepts.",
  },
];

// Testimonials data
const testimonials = [
  {
    name: "Rohan S.",
    school: "Enrolled at Stanford University '28",
    initials: "RS",
    scoreChange: "1310 ➔ 1540 (+230 SAT)",
    quote: "ExamEdge completely changed how I approached the Digital SAT. The Desmos shortcuts and weekly diagnostic reviews with Coach Maya turned my weak areas in math and inference into easy points.",
    test: "Digital SAT",
  },
  {
    name: "Amaya K.",
    school: "Enrolled at Duke University '28",
    initials: "AK",
    scoreChange: "29 ➔ 35 (+6 ACT)",
    quote: "I was stuck at a 29 on the ACT for three tests. Daniel showed me how to manage timing in the Science section and solve reading questions without getting lost in the text. I scored a 35!",
    test: "ACT Mastery",
  },
  {
    name: "Marcus & Elena Vance",
    school: "Parents of Lucas (MIT '28)",
    initials: "MV",
    scoreChange: "1380 ➔ 1570 (+190 SAT)",
    quote: "The personalized attention and weekly accountability exceeded all expectations. Lucas went from dreading test prep to feeling 100% prepared on test day. Highly recommended for every family.",
    test: "1:1 Elite Tutoring",
  },
];

// FAQs
const faqs = [
  {
    q: "How does the Free Precision Diagnostic test work?",
    a: "Our diagnostic is a full-length, adaptive official-style exam delivered through our digital testing portal. It analyzes your speed, accuracy, question-type vulnerabilities, and produces a 14-page diagnostic report with a personalized score improvement roadmap.",
  },
  {
    q: "What makes ExamEdge different from traditional test prep companies?",
    a: "Unlike generic lecture courses, ExamEdge pairs you with top 1% coaches (Harvard, MIT, Stanford alumni) and uses proprietary adaptive question banks that target only the specific skills you need to reach your target score, cutting study time in half.",
  },
  {
    q: "Is the curriculum updated for the 2026 Digital SAT and latest ACT format?",
    a: "Yes, 100%. All our materials, test engines, practice modules, and Desmos calculator techniques are built specifically for the multi-stage adaptive Digital SAT and latest ACT standards.",
  },
  {
    q: "What is your Score Improvement Guarantee?",
    a: "Students who complete our 12-Week Guided or Elite programs and finish their assigned practice milestones are guaranteed a minimum +150 point increase on the SAT or +4 points on the ACT, or we provide free continued 1:1 coaching until you achieve it.",
  },
  {
    q: "How flexible are the class schedules?",
    a: "We offer weekday evening cohorts, weekend morning sessions, and flexible 1:1 tutoring times across all US and international time zones. All live classes are also recorded with searchable transcripts.",
  },
  {
    q: "Can I switch between SAT and ACT prep?",
    a: "Yes! If our diagnostic reveals you have a much higher natural aptitude for the ACT over the SAT (or vice versa), your enrollment can transfer seamlessly to the optimal track at no extra cost.",
  },
];

const heroTrackData = {
  SAT: {
    badge: "Official 2026 Digital SAT Adaptive Diagnostic Engine",
    scoreBaseline: "1280",
    scoreTarget: "1540",
    scoreDelta: "+260 Pts",
    percentile: "99th Percentile (Top 1%)",
    guarantee: "+160 Points Score Guarantee",
    highlight: "Desmos Math Shortcuts & Reading Matrix",
    studentName: "Lucas Vance",
    acceptance: "Accepted to MIT '28 (+190 Pts)",
    avatar: coachMayaImg,
    coachName: "Maya Patel (Harvard '23)",
    coachRole: "1600 Perfect Scorer & Lead SAT Master",
    timingPill: "Fall 2026 Testing Window Active",
  },
  ACT: {
    badge: "Speed-Calibrated 36 Composite Curriculum",
    scoreBaseline: "27",
    scoreTarget: "34",
    scoreDelta: "+7 Comp",
    percentile: "98th Percentile Elite",
    guarantee: "+4.5 Composite Score Guarantee",
    highlight: "Science Graph Pacing & 45-Sec Speed Drills",
    studentName: "Sofia Chen",
    acceptance: "Accepted to Stanford '28 (+6 Comp)",
    avatar: coachDanielImg,
    coachName: "Daniel Kim (Stanford '22)",
    coachRole: "36 ACT Scorer & Pacing Specialist",
    timingPill: "Official ACT Testing Format Ready",
  },
  Elite: {
    badge: "Ivy League & Tier-1 Bespoke 1:1 Mentorship",
    scoreBaseline: "1390",
    scoreTarget: "1580",
    scoreDelta: "+190 Pts",
    percentile: "99.9th Percentile Top 0.1%",
    guarantee: "1:1 Guaranteed Score or Free Coaching",
    highlight: "Unlimited 1:1 Mentorship & Application Strategy",
    studentName: "Elena R.",
    acceptance: "Accepted to Harvard '29",
    avatar: coachLauraImg,
    coachName: "Dr. Laura Vance (Princeton)",
    coachRole: "Former Admissions Reader & Lead Mentor",
    timingPill: "Limited to 15 Students per Cohort",
  },
};

export function ExamEdgePrep() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Hero Track Switcher State
  const [heroTrack, setHeroTrack] = useState<"SAT" | "ACT" | "Elite">("SAT");

  // Navigation & Scroll State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#top");

  // Interactive Diagnostic Calculator State
  const [calcTest, setCalcTest] = useState<"SAT" | "ACT">("SAT");
  const [currentScore, setCurrentScore] = useState(1280);
  const [targetScore, setTargetScore] = useState(1520);

  // Interactive Quiz State
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});

  // Program Filter State
  const [programFilter, setProgramFilter] = useState("All");

  // Study Schedule Tab
  const [activeScheduleTab, setActiveScheduleTab] = useState<"standard" | "fast" | "weekend">("standard");

  // Pricing Toggle (Monthly vs Full Cohort)
  const [billingCycle, setBillingCycle] = useState<"monthly" | "cohort">("monthly");

  // Coach Modal State
  const [selectedCoach, setSelectedCoach] = useState<any | null>(null);

  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    studentName: "",
    parentEmail: "",
    phone: "",
    grade: "11th Grade",
    testType: "Digital SAT",
    targetDate: "Fall 2026",
    currentBaseline: "1200-1350",
    coachPreference: "No Preference (Match Best Coach)",
  });

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Sticky navbar listener & scrollspy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      if (window.scrollY < 200) {
        setActiveNav("#top");
        return;
      }

      const sections = ["top", "calculator", "diagnostic-quiz", "programs", "schedule", "coaches", "results", "pricing", "faq"];
      const scrollPosition = window.scrollY + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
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

  // Body scroll lock & escape listener for mobile drawer and modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (isBookingOpen) setIsBookingOpen(false);
        if (selectedCoach) setSelectedCoach(null);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1180 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen || isBookingOpen || selectedCoach) {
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
  }, [mobileMenuOpen, isBookingOpen, selectedCoach]);

  // Smooth scroll handler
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
      const headerOffset = 80;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Calculator computations
  const scoreDiff = targetScore - currentScore;
  const estimatedWeeks = calcTest === "SAT"
    ? Math.max(6, Math.min(16, Math.ceil(scoreDiff / 25)))
    : Math.max(6, Math.min(16, Math.ceil(scoreDiff * 2)));

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setIsBookingOpen(false);
    }, 2800);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setTimeout(() => setNewsletterSuccess(false), 3500);
    setNewsletterEmail("");
  };

  const filteredPrograms = programsData.filter((p) => {
    if (programFilter === "All") return true;
    if (programFilter === "SAT") return p.category === "SAT" || p.id.includes("sat");
    if (programFilter === "ACT") return p.category === "ACT" || p.id.includes("act");
    if (programFilter === "Booster") return p.category === "Booster";
    if (programFilter === "1:1 Elite") return p.category === "1:1 Elite";
    return true;
  });

  return (
    <main className="ee-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* 1. Desktop Sticky Header & Top Announcement Bar (Visible on Desktop >= 1024px) */}
      <header className={`ee-header-wrapper ${isScrolled ? "scrolled" : ""}`}>
        {/* Top Notification / Announcement Bar */}
        <div className="ee-top-bar">
          <div className="ee-wrap ee-top-bar-content">
            <div className="ee-top-bar-text">
              <Sparkles className="icon-cyan icon-sparkle" size={14} />
              <span>
                <strong>Fall 2026 Ivy League &amp; Top 20 Diagnostic Cohorts Open</strong>
                <span className="ee-top-bar-sub"> — Adaptive 1:1 prep with +160 score guarantee</span>
              </span>
            </div>
            <div className="ee-top-bar-right">
              <span className="ee-top-hotline">
                Admissions: <strong>(800) 555-EDGE</strong>
              </span>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="ee-top-bar-btn"
                aria-label="Book Free Diagnostic Consultation"
              >
                <span>Book Free Diagnostic</span>
                <ArrowRight size={13} className="ee-btn-arrow" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Sticky Navbar */}
        <nav className="ee-nav" aria-label="Main Navigation">
          <div className="ee-wrap ee-nav-inner">
            <a
              href="#top"
              className="ee-brand"
              onClick={(e) => handleNavClick(e, "#top")}
              aria-label="ExamEdge Prep Home"
            >
              <div className="ee-brand-badge">
                <ShieldCheck size={22} />
              </div>
              <div className="ee-brand-text">
                <span className="ee-brand-title">EXAM<span className="ee-highlight">EDGE</span></span>
                <span className="ee-brand-sub">PREP &amp; ADMISSIONS</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="ee-nav-links">
              {navItems.map((item) => {
                const isActive = activeNav === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`ee-nav-link ${isActive ? "active" : ""}`}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    <span>{item.name}</span>
                    {isActive && <span className="ee-nav-indicator" />}
                  </a>
                );
              })}
            </div>

            {/* Nav Actions / CTA */}
            <div className="ee-nav-actions">
              <a href="tel:8005553343" className="ee-nav-phone" aria-label="Call Admissions Hotline">
                <Phone size={14} />
                <span>(800) 555-EDGE</span>
              </a>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="ee-nav-cta-btn"
                aria-label="Book Free Diagnostic Consultation"
              >
                <CalendarDays size={15} />
                <span>Free Diagnostic</span>
                <ArrowRight size={13} className="ee-btn-arrow" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* 2. Mobile Top Mini-Header (< 1024px) */}
      <header className="ee-mobile-top-header">
        <div className="ee-mobile-top-inner">
          <a
            href="#top"
            className="ee-mobile-top-brand"
            onClick={(e) => handleNavClick(e, "#top")}
            aria-label="ExamEdge Prep Home"
          >
            <div className="ee-brand-badge-mini">
              <ShieldCheck size={18} />
            </div>
            <div className="ee-brand-text">
              <span className="ee-brand-title-mini">EXAM<span className="ee-highlight">EDGE</span></span>
              <span className="ee-brand-sub-mini">PREP &amp; ADMISSIONS</span>
            </div>
          </a>

          <div className="ee-mobile-top-actions">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="ee-mobile-top-cta"
            >
              <CalendarDays size={13} />
              <span>Free Diagnostic</span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. Mobile Fixed Bottom Navbar (< 1024px) rendered via Portal to body */}
      {mounted && typeof document !== "undefined" && createPortal(
        <nav className="ee-bottom-nav" aria-label="Mobile Bottom Navigation">
          {mobileBottomNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`ee-bottom-nav-item ${isActive ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <div className="ee-bottom-icon-container">
                  <Icon size={19} className="ee-bottom-icon" />
                </div>
                <span className="ee-bottom-label">{item.name}</span>
              </a>
            );
          })}
          <button
            type="button"
            className={`ee-bottom-nav-item ${mobileMenuOpen ? "active" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="More navigation links"
          >
            <div className="ee-bottom-icon-container">
              <Menu size={19} className="ee-bottom-icon" />
            </div>
            <span className="ee-bottom-label">More</span>
          </button>
        </nav>,
        document.body
      )}

      {/* 4. Off-Canvas Full Drawer for Mobile (< 1024px) rendered via Portal to body */}
      {mounted && typeof document !== "undefined" && createPortal(
        <>
          <div
            className={`ee-mobile-backdrop ${mobileMenuOpen ? "is-visible" : ""}`}
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden={!mobileMenuOpen}
          />

          <div
            className={`ee-mobile-drawer ${mobileMenuOpen ? "is-open" : ""}`}
            aria-hidden={!mobileMenuOpen}
          >
            <div className="ee-mobile-drawer-header">
              <div className="ee-brand-mini">
                <div className="ee-brand-badge-mini">
                  <ShieldCheck size={18} />
                </div>
                <div className="ee-brand-text">
                  <span className="ee-brand-title-mini">EXAM<span className="ee-highlight">EDGE</span></span>
                  <span className="ee-brand-sub-mini">TEST PREP</span>
                </div>
              </div>
              <button
                className="ee-mobile-close-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation drawer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ee-mobile-drawer-body">
              <div className="ee-mobile-menu-label">Navigation Directory</div>
              <div className="ee-mobile-menu-links">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      className={`ee-mobile-link ${activeNav === item.href ? "active" : ""}`}
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      <div className="ee-mobile-link-left">
                        <div className="ee-mobile-icon-box">
                          <Icon size={16} />
                        </div>
                        <span>{item.name}</span>
                      </div>
                      <ChevronRight size={16} className="ee-mobile-link-arrow" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="ee-mobile-drawer-footer">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsBookingOpen(true);
                }}
                className="ee-btn-primary ee-mobile-cta-btn"
              >
                <CalendarDays size={16} />
                <span>Book Free Diagnostic Test</span>
              </button>
              <div className="ee-mobile-callout">
                <Sparkles size={13} className="icon-amber" />
                <span>Average +184 SAT &amp; +4.8 ACT Score Gain</span>
              </div>
            </div>
          </div>
        </>,
        document.body
      )}

      {/* Main Content Area */}
      <div className="ee-site-main-content">
        {/* New Ultra-Premium Hero Section */}
        <section className="ee-hero-section">
          {/* Ambient Lighting Background Accents */}
          <div className="ee-hero-ambient-glow glow-1" />
          <div className="ee-hero-ambient-glow glow-2" />
          <div className="ee-hero-grid-pattern" />

          <div className="ee-wrap ee-hero-wrap">
            {/* Top Interactive Track Switcher Pill Row */}
            <div className="ee-hero-track-bar">
              <span className="ee-track-bar-label">SELECT YOUR TARGET EXAM:</span>
              <div className="ee-track-tabs">
                <button
                  type="button"
                  className={`ee-track-tab ${heroTrack === "SAT" ? "active" : ""}`}
                  onClick={() => setHeroTrack("SAT")}
                >
                  <span className="ee-tab-dot sat-dot" />
                  <span>Digital SAT</span>
                  <span className="ee-tab-badge">+160 Pts</span>
                </button>
                <button
                  type="button"
                  className={`ee-track-tab ${heroTrack === "ACT" ? "active" : ""}`}
                  onClick={() => setHeroTrack("ACT")}
                >
                  <span className="ee-tab-dot act-dot" />
                  <span>ACT Mastery</span>
                  <span className="ee-tab-badge">+4.5 Comp</span>
                </button>
                <button
                  type="button"
                  className={`ee-track-tab ${heroTrack === "Elite" ? "active" : ""}`}
                  onClick={() => setHeroTrack("Elite")}
                >
                  <span className="ee-tab-dot elite-dot" />
                  <span>1:1 Ivy Elite</span>
                  <span className="ee-tab-badge gold">Top 1%</span>
                </button>
              </div>
            </div>

            <div className="ee-hero-grid">
              {/* Left Column: Compelling Copy & Interactive Stats */}
              <div className="ee-hero-copy">
                <div className="ee-pill-badge">
                  <Sparkles className="icon-cyan" size={14} />
                  <span>{heroTrackData[heroTrack].badge}</span>
                </div>

                <h1 className="ee-hero-title">
                  Higher Test Scores.{" "}
                  <br className="ee-hide-mobile" />
                  <span className="ee-hero-gradient-text">Top 1% Admissions.</span>{" "}
                  <br className="ee-hide-mobile" />
                  <span className="ee-hero-sub-headline">Guaranteed.</span>
                </h1>

                <p className="ee-hero-desc">
                  Accelerate your scores with adaptive precision diagnostics, official 2026 digital test engines, and weekly 1-on-1 coaching by Harvard, MIT, and Stanford 99th-percentile master coaches.
                </p>

                {/* Hero Feature Micro-Pills */}
                <div className="ee-hero-feature-tags">
                  <div className="ee-feature-tag">
                    <ShieldCheck size={14} className="icon-cyan" />
                    <span>{heroTrackData[heroTrack].guarantee}</span>
                  </div>
                  <div className="ee-feature-tag">
                    <Zap size={14} className="icon-amber" />
                    <span>{heroTrackData[heroTrack].highlight}</span>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="ee-hero-actions">
                  <button
                    onClick={() => setIsBookingOpen(true)}
                    className="ee-btn-primary ee-hero-cta-btn"
                  >
                    <CalendarDays size={18} />
                    <div className="ee-btn-text-group">
                      <span className="ee-btn-main-text">Start Free Diagnostic</span>
                      <span className="ee-btn-sub-text">14-Page Roadmap • 100% Free</span>
                    </div>
                    <ArrowRight size={16} className="ee-cta-arrow" />
                  </button>

                  <a
                    href="#calculator"
                    onClick={(e) => handleNavClick(e, "#calculator")}
                    className="ee-btn-secondary ee-hero-calc-btn"
                  >
                    <BarChart3 size={17} className="icon-cyan" />
                    <span>Simulate Score Boost</span>
                  </a>
                </div>

                {/* Trust Proof Row */}
                <div className="ee-hero-trust-bar">
                  <div className="ee-trust-avatars">
                    <img src={coachMayaImg} alt="Mentor Maya" className="ee-avatar-img" />
                    <img src={coachDanielImg} alt="Mentor Daniel" className="ee-avatar-img" />
                    <img src={coachLauraImg} alt="Mentor Laura" className="ee-avatar-img" />
                    <img src={coachArjunImg} alt="Mentor Arjun" className="ee-avatar-img" />
                  </div>
                  <div className="ee-trust-ratings">
                    <div className="ee-stars-row">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="ee-star-filled" fill="#f59e0b" />
                      ))}
                      <span className="ee-rating-val">4.98 / 5.0</span>
                    </div>
                    <span className="ee-trust-sub">10,400+ Students Coached • 96% Top 50 Admissions</span>
                  </div>
                </div>
              </div>

              {/* Right Column: High-Tech Glassmorphic HUD Diagnostic Card */}
              <div className="ee-hero-visual-wrapper">
                <div className="ee-hud-card">
                  {/* HUD Header Bar */}
                  <div className="ee-hud-top-bar">
                    <div className="ee-hud-dots">
                      <span className="dot red" />
                      <span className="dot yellow" />
                      <span className="dot green" />
                    </div>
                    <div className="ee-hud-status-badge">
                      <span className="ee-hud-status-pulse" />
                      <span>{heroTrackData[heroTrack].timingPill}</span>
                    </div>
                    <span className="ee-hud-engine-tag">Adaptive Portal v4.2</span>
                  </div>

                  {/* Main Visual Image with Layered Overlays */}
                  <div className="ee-hud-image-container">
                    <img
                      src={heroImgUrl}
                      alt="Student in diagnostic strategy session"
                      className="ee-hud-image"
                    />
                    <div className="ee-hud-gradient-veil" />

                    {/* Floating Verification Tag */}
                    <div className="ee-hud-verify-tag">
                      <ShieldCheck size={14} className="icon-cyan" />
                      <span>College Board &amp; ACT Multi-Stage Compliant</span>
                    </div>
                  </div>

                  {/* HUD Live Score Metrics Gauge Area */}
                  <div className="ee-hud-metrics-dashboard">
                    <div className="ee-hud-metric-row">
                      <div className="ee-hud-stat-box">
                        <span className="ee-hud-label">Diagnostic Baseline</span>
                        <div className="ee-hud-value-row">
                          <span className="ee-hud-val baseline">{heroTrackData[heroTrack].scoreBaseline}</span>
                          <span className="ee-hud-exam-tag">{heroTrack === "ACT" ? "ACT Comp" : "SAT Score"}</span>
                        </div>
                      </div>

                      <div className="ee-hud-arrow-box">
                        <ArrowRight size={18} className="ee-arrow-icon" />
                        <span className="ee-delta-badge">{heroTrackData[heroTrack].scoreDelta}</span>
                      </div>

                      <div className="ee-hud-stat-box target">
                        <span className="ee-hud-label">Target Milestone</span>
                        <div className="ee-hud-value-row">
                          <span className="ee-hud-val target">{heroTrackData[heroTrack].scoreTarget}</span>
                          <span className="ee-hud-percentile">{heroTrackData[heroTrack].percentile}</span>
                        </div>
                      </div>
                    </div>

                    {/* Animated Progress Meter */}
                    <div className="ee-hud-progress-meter">
                      <div className="ee-meter-info">
                        <span>Speed &amp; Precision Index</span>
                        <span className="ee-meter-pct">94.8% Accuracy</span>
                      </div>
                      <div className="ee-meter-track">
                        <div className="ee-meter-fill" />
                      </div>
                    </div>
                  </div>

                  {/* Active Coach Mentor Bar */}
                  <div className="ee-hud-coach-bar">
                    <img
                      src={heroTrackData[heroTrack].avatar}
                      alt={heroTrackData[heroTrack].coachName}
                      className="ee-coach-avatar"
                    />
                    <div className="ee-coach-details">
                      <div className="ee-coach-name-row">
                        <strong>{heroTrackData[heroTrack].coachName}</strong>
                        <span className="ee-coach-status-dot" />
                        <small>Online for Matching</small>
                      </div>
                      <span className="ee-coach-cred">{heroTrackData[heroTrack].coachRole}</span>
                    </div>
                    <button
                      onClick={() => {
                        const cName = heroTrackData[heroTrack].coachName;
                        setBookingForm({ ...bookingForm, coachPreference: cName });
                        setIsBookingOpen(true);
                      }}
                      className="ee-coach-quick-btn"
                    >
                      Match
                    </button>
                  </div>

                  {/* Floating Acceptance Pill at bottom */}
                  <div className="ee-hud-acceptance-pill">
                    <Trophy size={14} className="icon-amber" />
                    <span><strong>{heroTrackData[heroTrack].studentName}</strong>: {heroTrackData[heroTrack].acceptance}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* University Crests / Proof Strip */}
            <div className="ee-hero-uni-strip">
              <span className="ee-uni-label">OUR STUDENTS EARN ACCEPTANCES TO:</span>
              <div className="ee-uni-badges">
                <span className="ee-uni-chip">HARVARD</span>
                <span className="ee-uni-dot">•</span>
                <span className="ee-uni-chip">MIT</span>
                <span className="ee-uni-dot">•</span>
                <span className="ee-uni-chip">STANFORD</span>
                <span className="ee-uni-dot">•</span>
                <span className="ee-uni-chip">YALE</span>
                <span className="ee-uni-dot">•</span>
                <span className="ee-uni-chip">PRINCETON</span>
                <span className="ee-uni-dot">•</span>
                <span className="ee-uni-chip">COLUMBIA</span>
                <span className="ee-uni-dot">•</span>
                <span className="ee-uni-chip">UPENN</span>
              </div>
            </div>
          </div>
        </section>

      {/* Proof Stats Ribbon */}
      <section className="ee-stats-section">
        <div className="ee-wrap ee-stats-grid">
          <div className="ee-stat-item">
            <div className="ee-stat-icon-wrap">
              <Users size={24} className="icon-cyan" />
            </div>
            <strong className="ee-stat-number">10,000+</strong>
            <span className="ee-stat-label">Students Coached</span>
          </div>

          <div className="ee-stat-item">
            <div className="ee-stat-icon-wrap">
              <Trophy size={24} className="icon-amber" />
            </div>
            <strong className="ee-stat-number">+184 Pts</strong>
            <span className="ee-stat-label">Average SAT Score Gain</span>
          </div>

          <div className="ee-stat-item">
            <div className="ee-stat-icon-wrap">
              <Flame size={24} className="icon-cyan" />
            </div>
            <strong className="ee-stat-number">+4.8 Comp</strong>
            <span className="ee-stat-label">Average ACT Score Boost</span>
          </div>

          <div className="ee-stat-item">
            <div className="ee-stat-icon-wrap">
              <Brain size={24} className="icon-amber" />
            </div>
            <strong className="ee-stat-number">3.4M+</strong>
            <span className="ee-stat-label">Practice Questions Solved</span>
          </div>

          <div className="ee-stat-item">
            <div className="ee-stat-icon-wrap">
              <Award size={24} className="icon-cyan" />
            </div>
            <strong className="ee-stat-number">96%</strong>
            <span className="ee-stat-label">Top 50 College Acceptance</span>
          </div>
        </div>
      </section>

      {/* Interactive Tool 1: Score Improvement & Roadmap Calculator */}
      <section className="ee-section soft-bg" id="calculator">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <BarChart3 size={13} className="icon-blue" />
              <span>Interactive Diagnostic Model</span>
            </div>
            <h2 className="ee-section-title">Calculate Your Score Improvement Potential</h2>
            <p className="ee-section-desc">
              Select your exam and adjust your baseline to target score to see your personalized preparation timeline and recommended curriculum.
            </p>
          </div>

          <div className="ee-calc-card">
            <div className="ee-calc-grid">
              {/* Left Controls */}
              <div className="ee-calc-controls">
                <div className="ee-calc-toggle">
                  <button
                    className={`ee-calc-tab-btn ${calcTest === "SAT" ? "active" : ""}`}
                    onClick={() => {
                      setCalcTest("SAT");
                      setCurrentScore(1250);
                      setTargetScore(1530);
                    }}
                  >
                    Digital SAT (400–1600)
                  </button>
                  <button
                    className={`ee-calc-tab-btn ${calcTest === "ACT" ? "active" : ""}`}
                    onClick={() => {
                      setCalcTest("ACT");
                      setCurrentScore(26);
                      setTargetScore(34);
                    }}
                  >
                    ACT (1–36)
                  </button>
                </div>

                {/* Current Baseline Slider */}
                <div className="ee-slider-group">
                  <div className="ee-slider-header">
                    <label>Current / Baseline Score</label>
                    <strong className="ee-score-display">{currentScore}</strong>
                  </div>
                  <input
                    type="range"
                    min={calcTest === "SAT" ? 800 : 16}
                    max={calcTest === "SAT" ? targetScore - 30 : targetScore - 1}
                    step={calcTest === "SAT" ? 10 : 1}
                    value={currentScore}
                    onChange={(e) => setCurrentScore(Number(e.target.value))}
                    className="ee-range-slider"
                  />
                  <div className="ee-slider-bounds">
                    <span>{calcTest === "SAT" ? "800" : "16"}</span>
                    <span>Starting Baseline</span>
                  </div>
                </div>

                {/* Target Score Slider */}
                <div className="ee-slider-group">
                  <div className="ee-slider-header">
                    <label>Target Dream Score</label>
                    <strong className="ee-score-display ee-target-display">{targetScore}</strong>
                  </div>
                  <input
                    type="range"
                    min={currentScore + (calcTest === "SAT" ? 30 : 1)}
                    max={calcTest === "SAT" ? 1600 : 36}
                    step={calcTest === "SAT" ? 10 : 1}
                    value={targetScore}
                    onChange={(e) => setTargetScore(Number(e.target.value))}
                    className="ee-range-slider"
                  />
                  <div className="ee-slider-bounds">
                    <span>Target Goal</span>
                    <span>{calcTest === "SAT" ? "1600 (Max)" : "36 (Max)"}</span>
                  </div>
                </div>
              </div>

              {/* Right Output Projections */}
              <div className="ee-calc-results-panel">
                <h3 className="ee-results-title">Projected Roadmap & Strategy</h3>

                <div className="ee-results-metrics">
                  <div className="ee-metric-box">
                    <small>Target Increase</small>
                    <strong className="metric-highlight">
                      +{scoreDiff} {calcTest === "SAT" ? "Points" : "Composite"}
                    </strong>
                    <span>Achievable in {estimatedWeeks} Weeks</span>
                  </div>

                  <div className="ee-metric-box">
                    <small>Percentile Boost</small>
                    <strong className="metric-cyan">
                      {calcTest === "SAT"
                        ? `${Math.min(99, Math.round((currentScore / 1600) * 100))}% ➔ ${Math.min(99, Math.round((targetScore / 1600) * 100))}%`
                        : `${Math.min(99, Math.round((currentScore / 36) * 100))}% ➔ ${Math.min(99, Math.round((targetScore / 36) * 100))}%`}
                    </strong>
                    <span>Competitive for Top 20 Universities</span>
                  </div>
                </div>

                <div className="ee-recommended-plan">
                  <div className="ee-plan-label">
                    <CheckCircle2 size={16} className="icon-cyan" />
                    <span>Recommended Program:</span>
                  </div>
                  <h4>
                    {scoreDiff >= (calcTest === "SAT" ? 200 : 5)
                      ? "1:1 Elite Master Coaching & Full Diagnostic Suite"
                      : calcTest === "SAT"
                      ? "Digital SAT Comprehensive Mastery (12 Weeks)"
                      : "ACT 36 Score Accelerator (12 Weeks)"}
                  </h4>
                  <p>
                    Includes precision diagnostic tests, weekly 1:1 strategy coaching, and custom homework modules designed to close your exact {scoreDiff}-point gap.
                  </p>
                </div>

                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="ee-btn-primary ee-calc-cta-btn"
                >
                  <CalendarDays size={16} />
                  <span>Claim Your Custom {calcTest} Study Plan</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tool 2: 3-Question Mini Diagnostic Quiz */}
      <section className="ee-section" id="diagnostic-quiz">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <Brain size={13} className="icon-blue" />
              <span>Free Mini Practice Drill</span>
            </div>
            <h2 className="ee-section-title">Test Your Skills on 3 Official-Style Questions</h2>
            <p className="ee-section-desc">
              Experience the type of questions, instant rationale breakdowns, and strategy tips our students master daily.
            </p>
          </div>

          <div className="ee-quiz-card">
            {/* Quiz Navigation Tabs */}
            <div className="ee-quiz-tabs">
              {sampleQuizQuestions.map((q, idx) => (
                <button
                  key={q.id}
                  className={`ee-quiz-tab ${currentQuizIndex === idx ? "active" : ""}`}
                  onClick={() => setCurrentQuizIndex(idx)}
                >
                  <span>Q{idx + 1}: {q.subject.split(":")[0]}</span>
                  {selectedAnswers[q.id] !== undefined && (
                    <CheckCircle2 size={14} className="icon-cyan" />
                  )}
                </button>
              ))}
            </div>

            {/* Current Question Display */}
            {(() => {
              const currentQ = sampleQuizQuestions[currentQuizIndex];
              const selectedOptIndex = selectedAnswers[currentQ.id];
              const isAnswered = selectedOptIndex !== undefined;

              return (
                <div className="ee-quiz-body">
                  <div className="ee-quiz-meta">
                    <span className="ee-quiz-tag">{currentQ.subject}</span>
                    <span className="ee-quiz-counter">Question {currentQuizIndex + 1} of {sampleQuizQuestions.length}</span>
                  </div>

                  <p className="ee-quiz-question">{currentQ.question}</p>

                  <div className="ee-quiz-options">
                    {currentQ.options.map((opt, oIdx) => {
                      let optionClass = "ee-quiz-opt";
                      if (isAnswered) {
                        if (opt.isCorrect) optionClass += " is-correct";
                        else if (selectedOptIndex === oIdx) optionClass += " is-wrong";
                      } else if (selectedOptIndex === oIdx) {
                        optionClass += " selected";
                      }

                      return (
                        <button
                          key={opt.text}
                          className={optionClass}
                          onClick={() => {
                            setSelectedAnswers({
                              ...selectedAnswers,
                              [currentQ.id]: oIdx,
                            });
                            setShowExplanation({
                              ...showExplanation,
                              [currentQ.id]: true,
                            });
                          }}
                        >
                          <span>{opt.text}</span>
                          {isAnswered && opt.isCorrect && (
                            <Check size={16} className="icon-green" />
                          )}
                          {isAnswered && !opt.isCorrect && selectedOptIndex === oIdx && (
                            <X size={16} className="icon-red" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation & Strategy Tip */}
                  {showExplanation[currentQ.id] && (
                    <div className="ee-quiz-explanation">
                      <div className="ee-exp-header">
                        <Sparkles size={16} className="icon-amber" />
                        <strong>Strategy Analysis & Key Takeaway:</strong>
                      </div>
                      <p>{currentQ.explanation}</p>
                      <div className="ee-exp-tip">
                        <strong>ExamEdge Shortcut:</strong> {currentQ.tip}
                      </div>
                    </div>
                  )}

                  <div className="ee-quiz-footer-actions">
                    <button
                      disabled={currentQuizIndex === 0}
                      onClick={() => setCurrentQuizIndex((prev) => Math.max(0, prev - 1))}
                      className="ee-quiz-nav-btn"
                    >
                      Previous Question
                    </button>
                    {currentQuizIndex < sampleQuizQuestions.length - 1 ? (
                      <button
                        onClick={() => setCurrentQuizIndex((prev) => Math.min(sampleQuizQuestions.length - 1, prev + 1))}
                        className="ee-quiz-nav-btn primary"
                      >
                        Next Question <ArrowRight size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => setIsBookingOpen(true)}
                        className="ee-btn-primary"
                      >
                        <CalendarDays size={15} />
                        <span>Get Full 60-Question Diagnostic Test</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Programs Showcase */}
      <section className="ee-section soft-bg" id="programs">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <BookOpen size={13} className="icon-blue" />
              <span>Proven Test Curriculums</span>
            </div>
            <h2 className="ee-section-title">Structured Programs Built for Score Breakthroughs</h2>
            <p className="ee-section-desc">
              Whether you need 12 weeks of comprehensive foundations or a 2-week final sprint, find the exact track designed for your score goal.
            </p>

            {/* Filter Buttons */}
            <div className="ee-filter-bar">
              {["All", "SAT", "ACT", "Booster", "1:1 Elite"].map((tab) => (
                <button
                  key={tab}
                  className={`ee-filter-btn ${programFilter === tab ? "active" : ""}`}
                  onClick={() => setProgramFilter(tab)}
                >
                  {tab === "All" ? "All Tracks" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="ee-programs-grid">
            {filteredPrograms.map((prog) => (
              <div key={prog.id} className="ee-program-card">
                <div className="ee-prog-card-top">
                  <span className={`ee-prog-pill pill-${prog.badgeColor}`}>{prog.tag}</span>
                  <span className="ee-prog-gain">{prog.avgGain} Avg Gain</span>
                </div>

                <h3 className="ee-prog-title">{prog.title}</h3>
                <p className="ee-prog-desc">{prog.description}</p>

                <div className="ee-prog-meta-row">
                  <div>
                    <Clock size={13} className="icon-blue" />
                    <span>{prog.duration}</span>
                  </div>
                  <div>
                    <Laptop size={13} className="icon-blue" />
                    <span>{prog.format}</span>
                  </div>
                </div>

                <div className="ee-prog-divider" />

                <ul className="ee-prog-features">
                  {prog.features.map((feat) => (
                    <li key={feat}>
                      <Check size={14} className="icon-cyan" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="ee-prog-card-footer">
                  <div className="ee-prog-price">
                    <small>Starting from</small>
                    <strong>{prog.price}</strong>
                  </div>
                  <button
                    onClick={() => {
                      setBookingForm({
                        ...bookingForm,
                        testType: prog.category.includes("SAT") ? "Digital SAT" : "ACT",
                      });
                      setIsBookingOpen(true);
                    }}
                    className="ee-prog-enroll-btn"
                  >
                    <span>Enroll Now</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tool 3: Weekly Study Schedule Planner */}
      <section className="ee-section" id="schedule">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <Calendar size={13} className="icon-blue" />
              <span>Balanced Time Management</span>
            </div>
            <h2 className="ee-section-title">Sample Weekly Study Schedules</h2>
            <p className="ee-section-desc">
              Designed around high school sports, extracurriculars, and AP classes to deliver consistent score gains without burnout.
            </p>

            <div className="ee-schedule-tabs">
              <button
                className={`ee-sched-tab-btn ${activeScheduleTab === "standard" ? "active" : ""}`}
                onClick={() => setActiveScheduleTab("standard")}
              >
                12-Week Standard Track (5-6 Hrs/Wk)
              </button>
              <button
                className={`ee-sched-tab-btn ${activeScheduleTab === "fast" ? "active" : ""}`}
                onClick={() => setActiveScheduleTab("fast")}
              >
                6-Week Accelerated Sprint (8-10 Hrs/Wk)
              </button>
              <button
                className={`ee-sched-tab-btn ${activeScheduleTab === "weekend" ? "active" : ""}`}
                onClick={() => setActiveScheduleTab("weekend")}
              >
                Weekend Intensive Track
              </button>
            </div>
          </div>

          <div className="ee-schedule-table-wrap">
            <div className="ee-schedule-table">
              <div className="ee-sched-row ee-sched-header-row">
                <div className="ee-sched-cell cell-time">Time Block</div>
                <div className="ee-sched-cell">Monday</div>
                <div className="ee-sched-cell">Tuesday</div>
                <div className="ee-sched-cell">Wednesday</div>
                <div className="ee-sched-cell">Thursday</div>
                <div className="ee-sched-cell">Friday</div>
                <div className="ee-sched-cell highlight-weekend">Saturday</div>
                <div className="ee-sched-cell highlight-weekend">Sunday</div>
              </div>

              {activeScheduleTab === "standard" && (
                <>
                  <div className="ee-sched-row">
                    <div className="ee-sched-cell cell-time">5:00 – 6:00 PM</div>
                    <div className="ee-sched-cell slot-math">Algebra II Drills (20m)</div>
                    <div className="ee-sched-cell slot-rest">School Homework</div>
                    <div className="ee-sched-cell slot-math">Geometry Systems (30m)</div>
                    <div className="ee-sched-cell slot-rest">School Homework</div>
                    <div className="ee-sched-cell slot-verbal">Rhetorical Synthesis</div>
                    <div className="ee-sched-cell slot-test">Full-Length Adaptive Mock (9:00 AM)</div>
                    <div className="ee-sched-cell slot-rest">Rest & Recharge</div>
                  </div>
                  <div className="ee-sched-row">
                    <div className="ee-sched-cell cell-time">6:30 – 7:30 PM</div>
                    <div className="ee-sched-cell slot-verbal">Reading Passage Analysis</div>
                    <div className="ee-sched-cell slot-live">Live Cohort Session</div>
                    <div className="ee-sched-cell slot-verbal">Vocabulary & Transitions</div>
                    <div className="ee-sched-cell slot-live">Live Cohort Session</div>
                    <div className="ee-sched-cell slot-rest">Free Evening</div>
                    <div className="ee-sched-cell slot-coach">1:1 Coach Milestone Call</div>
                    <div className="ee-sched-cell slot-review">Error Log Review & Flashcards</div>
                  </div>
                </>
              )}

              {activeScheduleTab === "fast" && (
                <>
                  <div className="ee-sched-row">
                    <div className="ee-sched-cell cell-time">4:30 – 6:00 PM</div>
                    <div className="ee-sched-cell slot-math">Hard Math Drills (45m)</div>
                    <div className="ee-sched-cell slot-verbal">Timed Reading Passages</div>
                    <div className="ee-sched-cell slot-math">Desmos Masterclass Drills</div>
                    <div className="ee-sched-cell slot-verbal">Grammar Sprint (50 Qs)</div>
                    <div className="ee-sched-cell slot-math">Calculus & Stats Review</div>
                    <div className="ee-sched-cell slot-test">Timed Official Practice Test</div>
                    <div className="ee-sched-cell slot-review">Deep Error Analysis</div>
                  </div>
                  <div className="ee-sched-row">
                    <div className="ee-sched-cell cell-time">6:30 – 8:00 PM</div>
                    <div className="ee-sched-cell slot-live">Master Strategy Live Class</div>
                    <div className="ee-sched-cell slot-coach">1:1 Error Log Coaching</div>
                    <div className="ee-sched-cell slot-live">Master Strategy Live Class</div>
                    <div className="ee-sched-cell slot-coach">1:1 Problem Deconstruction</div>
                    <div className="ee-sched-cell slot-test">Section Timing Calibration</div>
                    <div className="ee-sched-cell slot-live">Live Score Review Seminar</div>
                    <div className="ee-sched-cell slot-coach">Next Week Goal Setting</div>
                  </div>
                </>
              )}

              {activeScheduleTab === "weekend" && (
                <>
                  <div className="ee-sched-row">
                    <div className="ee-sched-cell cell-time">9:00 – 11:30 AM</div>
                    <div className="ee-sched-cell slot-rest">15m Flashcards</div>
                    <div className="ee-sched-cell slot-rest">15m Flashcards</div>
                    <div className="ee-sched-cell slot-rest">15m Flashcards</div>
                    <div className="ee-sched-cell slot-rest">15m Flashcards</div>
                    <div className="ee-sched-cell slot-rest">Light Review</div>
                    <div className="ee-sched-cell slot-test">Full-Length Proctored Diagnostic</div>
                    <div className="ee-sched-cell slot-live">Live Weekend Master Workshop (3h)</div>
                  </div>
                  <div className="ee-sched-row">
                    <div className="ee-sched-cell cell-time">1:00 – 3:30 PM</div>
                    <div className="ee-sched-cell slot-rest">School Studies</div>
                    <div className="ee-sched-cell slot-rest">School Studies</div>
                    <div className="ee-sched-cell slot-rest">School Studies</div>
                    <div className="ee-sched-cell slot-rest">School Studies</div>
                    <div className="ee-sched-cell slot-rest">Rest</div>
                    <div className="ee-sched-cell slot-coach">1:1 Performance Breakdown</div>
                    <div className="ee-sched-cell slot-review">Targeted Weak-Point Lab Drills</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Expert Coaches Showcase */}
      <section className="ee-section soft-bg" id="coaches">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <Award size={13} className="icon-blue" />
              <span>99th-Percentile Mentors</span>
            </div>
            <h2 className="ee-section-title">Learn from Top 1% Test Specialists</h2>
            <p className="ee-section-desc">
              Our coaches are graduates of Harvard, Stanford, MIT, and Columbia who have helped thousands of students conquer the SAT & ACT.
            </p>
          </div>

          <div className="ee-coaches-grid">
            {coachesData.map((coach) => (
              <div key={coach.name} className="ee-coach-card">
                <div className="ee-coach-img-wrap">
                  <img
                    src={coach.img}
                    alt={coach.name}
                    className="ee-coach-img"
                  />
                  <span className="ee-coach-badge">{coach.score}</span>
                </div>

                <div className="ee-coach-body">
                  <h3 className="ee-coach-name">{coach.name}</h3>
                  <span className="ee-coach-role">{coach.role}</span>
                  <div className="ee-coach-alma">
                    <GraduationCap size={14} className="icon-blue" />
                    <span>{coach.alma}</span>
                  </div>

                  <p className="ee-coach-bio">{coach.bio}</p>

                  <div className="ee-coach-stat-pill">
                    <Sparkles size={13} className="icon-amber" />
                    <strong>{coach.increase}</strong>
                  </div>

                  <button
                    onClick={() => setSelectedCoach(coach)}
                    className="ee-coach-profile-btn"
                  >
                    <span>View Full Bio & Strategy</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testing Center / Adaptive Classroom Showcase Banner */}
      <section className="ee-classroom-banner-section">
        <div className="ee-wrap ee-classroom-grid">
          <div className="ee-classroom-image-wrap">
            <img
              src={sessionImgUrl}
              alt="ExamEdge Modern Collaborative Test Prep Center"
              className="ee-classroom-img"
            />
          </div>
          <div className="ee-classroom-copy">
            <div className="ee-pill-badge gold-badge">
              <Sparkles size={13} className="icon-amber" />
              <span>Next-Gen Testing Engine</span>
            </div>
            <h2 className="ee-classroom-title">
              Adaptive Practice Meets Live Precision Feedback
            </h2>
            <p className="ee-classroom-desc">
              Our proprietary testing engine analyzes every click, hesitation, and mistake pattern in real time. We don’t just show you what you got wrong — we teach you the exact cognitive shortcut to solve it in under 45 seconds on test day.
            </p>

            <div className="ee-classroom-perks">
              <div className="ee-perk-item">
                <CheckCircle2 size={18} className="icon-cyan" />
                <div>
                  <strong>Live Multi-Stage Adaptation</strong>
                  <p>Calibrates question difficulty to match the actual 2026 Digital SAT scoring curve.</p>
                </div>
              </div>
              <div className="ee-perk-item">
                <CheckCircle2 size={18} className="icon-cyan" />
                <div>
                  <strong>Step-by-Step Video Explanations</strong>
                  <p>Over 4,000+ high-definition video walkthroughs by master coaches for every question.</p>
                </div>
              </div>
              <div className="ee-perk-item">
                <CheckCircle2 size={18} className="icon-cyan" />
                <div>
                  <strong>Official Desmos Calculator Sandbox</strong>
                  <p>Built-in interactive Desmos graphing environment with preloaded formula macros.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="ee-btn-primary ee-classroom-btn"
            >
              <CalendarDays size={16} />
              <span>Book Your Free Diagnostic Test</span>
            </button>
          </div>
        </div>
      </section>

      {/* Verified Results & Admissions Wall */}
      <section className="ee-section" id="results">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <Trophy size={13} className="icon-blue" />
              <span>Proven Student Results</span>
            </div>
            <h2 className="ee-section-title">Real Numbers. Dream College Admissions.</h2>
            <p className="ee-section-desc">
              See why over 10,000 students and families trust ExamEdge Prep to unlock competitive merit scholarships and Ivy / Top 20 acceptances.
            </p>
          </div>

          <div className="ee-results-grid">
            <div className="ee-result-card">
              <span className="ee-result-label">Average SAT Score Gain</span>
              <strong className="ee-result-val">+184</strong>
              <span className="ee-result-sub">Points across 12-week cohorts</span>
              <div className="ee-result-bar-wrapper">
                <div className="ee-result-bar-fill" style={{ width: "92%" }} />
              </div>
              <p className="ee-result-detail">
                92% of enrolled students improved their official SAT score by 150+ points.
              </p>
            </div>

            <div className="ee-result-card">
              <span className="ee-result-label">Average ACT Composite Gain</span>
              <strong className="ee-result-val">+4.8</strong>
              <span className="ee-result-sub">Composite increase</span>
              <div className="ee-result-bar-wrapper">
                <div className="ee-result-bar-fill cyan-fill" style={{ width: "88%" }} />
              </div>
              <p className="ee-result-detail">
                88% of ACT students reached a 32+ composite score target.
              </p>
            </div>

            <div className="ee-result-card">
              <span className="ee-result-label">Top 30 University Acceptance</span>
              <strong className="ee-result-val">96%</strong>
              <span className="ee-result-sub">Of our seniors admitted</span>
              <div className="ee-result-bar-wrapper">
                <div className="ee-result-bar-fill gold-fill" style={{ width: "96%" }} />
              </div>
              <p className="ee-result-detail">
                Admitted to Stanford, Harvard, MIT, Columbia, Yale, Duke, and UCLA.
              </p>
            </div>

            <div className="ee-result-card">
              <span className="ee-result-label">Merit Scholarship Success</span>
              <strong className="ee-result-val">$48K</strong>
              <span className="ee-result-sub">Average scholarship awarded</span>
              <div className="ee-result-bar-wrapper">
                <div className="ee-result-bar-fill green-fill" style={{ width: "90%" }} />
              </div>
              <p className="ee-result-detail">
                High test scores directly unlocked presidential & dean merit scholarships.
              </p>
            </div>
          </div>

          {/* University Acceptance Badges */}
          <div className="ee-college-badges">
            <span>Our Students Are Now Attending:</span>
            <div className="ee-badge-list">
              {["Harvard", "Stanford", "MIT", "Yale", "Columbia", "Princeton", "UPenn", "Duke", "UCLA", "UC Berkeley"].map((school) => (
                <div key={school} className="ee-college-tag">
                  ✧ {school}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Student & Parent Testimonials */}
      <section className="ee-section soft-bg">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <Star size={13} className="icon-amber" />
              <span>Student Success Stories</span>
            </div>
            <h2 className="ee-section-title">What Our Families Say</h2>
            <p className="ee-section-desc">
              Hear directly from students and parents whose scores and college options were transformed by ExamEdge.
            </p>
          </div>

          <div className="ee-testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.name} className="ee-testimonial-card">
                <div className="ee-t-header">
                  <div className="ee-t-avatar">{t.initials}</div>
                  <div>
                    <strong className="ee-t-name">{t.name}</strong>
                    <small className="ee-t-school">{t.school}</small>
                  </div>
                </div>

                <div className="ee-t-gain-pill">
                  <Trophy size={13} className="icon-amber" />
                  <span>{t.scoreChange}</span>
                </div>

                <p className="ee-t-quote">“{t.quote}”</p>

                <div className="ee-t-footer">
                  <span className="ee-t-stars">★★★★★</span>
                  <span className="ee-t-program">{t.test}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing Table */}
      <section className="ee-section" id="pricing">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <Zap size={13} className="icon-blue" />
              <span>Transparent Tuition</span>
            </div>
            <h2 className="ee-section-title">Simple, All-Inclusive Pricing</h2>
            <p className="ee-section-desc">
              Choose between flexible monthly memberships or all-inclusive full cohort packages with our +150 point score guarantee.
            </p>

            <div className="ee-billing-toggle">
              <button
                className={`ee-billing-btn ${billingCycle === "monthly" ? "active" : ""}`}
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly Membership
              </button>
              <button
                className={`ee-billing-btn ${billingCycle === "cohort" ? "active" : ""}`}
                onClick={() => setBillingCycle("cohort")}
              >
                Full Cohort Package <span className="save-tag">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="ee-pricing-grid">
            {/* Starter Plan */}
            <div className="ee-pricing-card">
              <h3 className="ee-pricing-tier">Starter Diagnostic</h3>
              <p className="ee-pricing-subtitle">Essential self-paced practice with smart AI adaptive drills.</p>
              <div className="ee-pricing-price">
                <strong>{billingCycle === "monthly" ? "$299" : "$749"}</strong>
                <small>{billingCycle === "monthly" ? "/ month" : " / complete access"}</small>
              </div>

              <ul className="ee-pricing-features">
                <li><Check size={14} className="icon-cyan" /> Full-Length Diagnostic Test & 14-Page Report</li>
                <li><Check size={14} className="icon-cyan" /> 2,000+ Official-Style Adaptive Practice Questions</li>
                <li><Check size={14} className="icon-cyan" /> Desmos Calculator Toolkit & Formula Sheets</li>
                <li><Check size={14} className="icon-cyan" /> Step-by-Step Video Explanations</li>
                <li><Check size={14} className="icon-cyan" /> Email Support with TAs</li>
              </ul>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="ee-pricing-btn"
              >
                Select Starter Plan
              </button>
            </div>

            {/* Guided Prep (Most Popular) */}
            <div className="ee-pricing-card popular">
              <div className="ee-popular-badge">Most Popular Cohort</div>
              <h3 className="ee-pricing-tier">Guided Cohort Prep</h3>
              <p className="ee-pricing-subtitle">Live weekly expert classes, structured milestones, and score guarantee.</p>
              <div className="ee-pricing-price">
                <strong>{billingCycle === "monthly" ? "$499" : "$1,199"}</strong>
                <small>{billingCycle === "monthly" ? "/ month" : " / 12-week cohort"}</small>
              </div>

              <ul className="ee-pricing-features">
                <li><Check size={14} className="icon-cyan" /> <strong>Everything in Starter, plus:</strong></li>
                <li><Check size={14} className="icon-cyan" /> 2x Weekly Live Master Classes with Top 1% Coaches</li>
                <li><Check size={14} className="icon-cyan" /> 8 Full-Length Proctored Adaptive Exams</li>
                <li><Check size={14} className="icon-cyan" /> Bi-Weekly 1:1 Diagnostic Error-Log Reviews</li>
                <li><Check size={14} className="icon-cyan" /> <strong>+150 SAT / +4 ACT Score Increase Guarantee</strong></li>
                <li><Check size={14} className="icon-cyan" /> Parent Progress Reports & Dashboard</li>
              </ul>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="ee-btn-primary ee-pricing-popular-btn"
              >
                Enroll in Guided Cohort
              </button>
            </div>

            {/* 1:1 Elite Coaching */}
            <div className="ee-pricing-card">
              <h3 className="ee-pricing-tier">1:1 Elite Mastery</h3>
              <p className="ee-pricing-subtitle">Fully customized private mentorship with our senior master coaches.</p>
              <div className="ee-pricing-price">
                <strong>{billingCycle === "monthly" ? "$999" : "$2,499"}</strong>
                <small>{billingCycle === "monthly" ? "/ month" : " / full private package"}</small>
              </div>

              <ul className="ee-pricing-features">
                <li><Check size={14} className="icon-cyan" /> <strong>Everything in Guided Prep, plus:</strong></li>
                <li><Check size={14} className="icon-cyan" /> Weekly Private 1:1 60-Minute Sessions with Maya/Daniel</li>
                <li><Check size={14} className="icon-cyan" /> 100% Customized Curriculum for Your Weaknesses</li>
                <li><Check size={14} className="icon-cyan" /> Direct Coach WhatsApp / Text Support</li>
                <li><Check size={14} className="icon-cyan" /> College List & Admissions Strategic Review</li>
                <li><Check size={14} className="icon-cyan" /> Unlimited Mock Exams with Line-by-Line Feedback</li>
              </ul>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="ee-pricing-btn"
              >
                Apply for 1:1 Elite Coaching
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="ee-section soft-bg" id="faq">
        <div className="ee-wrap">
          <div className="ee-section-header text-center">
            <div className="ee-pill-badge">
              <HelpCircle size={13} className="icon-blue" />
              <span>Common Questions</span>
            </div>
            <h2 className="ee-section-title">Frequently Asked Questions</h2>
            <p className="ee-section-desc">
              Everything you need to know about our diagnostics, curriculum, score guarantee, and enrollment.
            </p>
          </div>

          <div className="ee-faq-accordion">
            {faqs.map((faq, idx) => (
              <div
                key={faq.q}
                className={`ee-faq-item ${openFaq === idx ? "open" : ""}`}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div className="ee-faq-question">
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className="ee-faq-chevron" />
                </div>
                {openFaq === idx && (
                  <div className="ee-faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action Banner */}
      <section className="ee-cta-section">
        <div className="ee-wrap ee-cta-content">
          <div className="ee-cta-badge">
            <GraduationCap size={28} />
          </div>
          <div className="ee-cta-text">
            <h2>Ready to Unlock Your Highest Possible Test Score?</h2>
            <p>
              Book your complimentary diagnostic exam today. Receive your comprehensive 14-page performance report and 1:1 strategy consultation.
            </p>
          </div>
          <button
            onClick={() => setIsBookingOpen(true)}
            className="ee-btn-amber"
          >
            <CalendarDays size={18} />
            <span>Book Your Free Diagnostic</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="ee-footer">
        <div className="ee-wrap ee-footer-content">
          <div className="ee-footer-col ee-footer-brand-col">
            <a href="#top" className="ee-brand-footer">
              <ShieldCheck size={24} className="icon-cyan" />
              <span>EXAM<span className="ee-highlight">EDGE</span> PREP</span>
            </a>
            <p className="ee-footer-tagline">
              Empowering students nationwide to master standardized tests, build academic confidence, and gain admission to their dream universities.
            </p>
            <div className="ee-footer-contact">
              <div><Phone size={14} className="icon-cyan" /> (888) 456-EDGE (3343)</div>
              <div><Mail size={14} className="icon-cyan" /> admissions@examedgeprep.com</div>
              <div><Clock size={14} className="icon-cyan" /> Mon – Sat: 8:00 AM – 9:00 PM EST</div>
            </div>
          </div>

          <div className="ee-footer-col">
            <h4>Test Programs</h4>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Digital SAT Mastery</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>ACT 36 Accelerator</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Math 800 Intensive</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Verbal & Grammar Boost</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>1:1 Master Tutoring</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>PSAT / NMSQT Track</a>
          </div>

          <div className="ee-footer-col">
            <h4>Diagnostic & Tools</h4>
            <a href="#calculator" onClick={(e) => handleNavClick(e, "#calculator")}>Score Gain Calculator</a>
            <a href="#diagnostic-quiz" onClick={(e) => handleNavClick(e, "#diagnostic-quiz")}>Mini Diagnostic Drill</a>
            <a href="#schedule" onClick={(e) => handleNavClick(e, "#schedule")}>Study Schedule Planner</a>
            <a href="#coaches" onClick={(e) => handleNavClick(e, "#coaches")}>Meet Our Coaches</a>
            <a href="#results" onClick={(e) => handleNavClick(e, "#results")}>Verified Results Wall</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "#faq")}>Frequently Asked Questions</a>
          </div>

          <div className="ee-footer-col ee-footer-newsletter-col">
            <h4>Admissions & Strategy Tips</h4>
            <p>Subscribe to our weekly newsletter for official SAT/ACT test changes, scholarship alerts, and study guides.</p>
            <form onSubmit={handleNewsletterSubmit} className="ee-newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
            {newsletterSuccess && (
              <small className="ee-newsletter-success">
                ✓ Thank you! You've been subscribed to ExamEdge Insights.
              </small>
            )}
          </div>
        </div>

        <div className="ee-footer-bottom">
          <div className="ee-wrap ee-bottom-flex">
            <span>© 2026 ExamEdge Prep & Admissions LLC. All rights reserved. SAT is a registered trademark of the College Board. ACT is a registered trademark of ACT, Inc.</span>
            <div className="ee-bottom-links">
              <a href="#top">Privacy Policy</a>
              <a href="#top">Terms of Service</a>
              <a href="#top">Score Guarantee Terms</a>
            </div>
          </div>
        </div>
      </footer>
      </div> {/* Close ee-site-main-content */}

      {/* Free Diagnostic Booking Modal */}
      {isBookingOpen && (
        <div
          className="ee-modal-backdrop"
          onClick={() => setIsBookingOpen(false)}
        >
          <div
            className="ee-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="ee-modal-close-btn"
              onClick={() => setIsBookingOpen(false)}
              aria-label="Close booking modal"
            >
              <X size={20} />
            </button>

            {!bookingSubmitted ? (
              <>
                <div className="ee-modal-header">
                  <div className="ee-pill-badge">
                    <Sparkles size={13} className="icon-amber" />
                    <span>Free Official Diagnostic</span>
                  </div>
                  <h2>Schedule Your Diagnostic & Score Roadmap</h2>
                  <p>
                    Reserve your 100% free full-length diagnostic exam and receive your personalized 14-page score report and strategy consultation.
                  </p>
                </div>

                <form onSubmit={handleBookingSubmit} className="ee-modal-form">
                  <div className="ee-form-row">
                    <div className="ee-form-group">
                      <label>Student Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Johnson"
                        value={bookingForm.studentName}
                        onChange={(e) => setBookingForm({ ...bookingForm, studentName: e.target.value })}
                      />
                    </div>

                    <div className="ee-form-group">
                      <label>Parent / Guardian Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="parent@example.com"
                        value={bookingForm.parentEmail}
                        onChange={(e) => setBookingForm({ ...bookingForm, parentEmail: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="ee-form-row">
                    <div className="ee-form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      />
                    </div>

                    <div className="ee-form-group">
                      <label>Student Current Grade</label>
                      <select
                        value={bookingForm.grade}
                        onChange={(e) => setBookingForm({ ...bookingForm, grade: e.target.value })}
                      >
                        <option value="9th Grade">9th Grade (Freshman)</option>
                        <option value="10th Grade">10th Grade (Sophomore)</option>
                        <option value="11th Grade">11th Grade (Junior)</option>
                        <option value="12th Grade">12th Grade (Senior)</option>
                      </select>
                    </div>
                  </div>

                  <div className="ee-form-row">
                    <div className="ee-form-group">
                      <label>Primary Exam of Interest</label>
                      <select
                        value={bookingForm.testType}
                        onChange={(e) => setBookingForm({ ...bookingForm, testType: e.target.value })}
                      >
                        <option value="Digital SAT">Digital SAT Prep</option>
                        <option value="ACT">ACT Prep</option>
                        <option value="Both SAT & ACT">Both (Need Diagnostic Recommendation)</option>
                        <option value="PSAT / Merit">PSAT / National Merit</option>
                        <option value="1:1 Elite Tutoring">Private 1:1 Master Tutoring</option>
                      </select>
                    </div>

                    <div className="ee-form-group">
                      <label>Target Exam Date</label>
                      <select
                        value={bookingForm.targetDate}
                        onChange={(e) => setBookingForm({ ...bookingForm, targetDate: e.target.value })}
                      >
                        <option value="Fall 2026">Fall 2026 (August / October / November)</option>
                        <option value="Spring 2027">Spring 2027 (March / May / June)</option>
                        <option value="Within 60 Days">Within 60 Days (Upcoming Test)</option>
                      </select>
                    </div>
                  </div>

                  <div className="ee-form-group">
                    <label>Preferred Master Coach (Optional)</label>
                    <select
                      value={bookingForm.coachPreference}
                      onChange={(e) => setBookingForm({ ...bookingForm, coachPreference: e.target.value })}
                    >
                      <option value="No Preference">No Preference (Match Best Coach For Goals)</option>
                      <option value="Maya Patel">Maya Patel (Harvard '18 — SAT Strategy Lead)</option>
                      <option value="Daniel Kim">Daniel Kim (Stanford '19 — ACT 36 Specialist)</option>
                      <option value="Laura Bennett">Laura Bennett (Columbia '16 — Reading & Verbal)</option>
                      <option value="Arjun Mehta">Arjun Mehta (MIT '20 — Math 800 Specialist)</option>
                    </select>
                  </div>

                  <button type="submit" className="ee-btn-primary ee-modal-submit-btn">
                    <CalendarDays size={18} />
                    <span>Confirm Free Diagnostic Reservation</span>
                  </button>

                  <div className="ee-modal-trust">
                    <Lock size={12} />
                    <span>100% Free • No Credit Card Required • Instant Diagnostic Access</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="ee-modal-success">
                <div className="ee-success-icon-wrap">
                  <CheckCircle2 size={56} className="icon-cyan" />
                </div>
                <h3>Diagnostic Reserved Successfully!</h3>
                <p>
                  We have sent your diagnostic login portal link and preparation checklist to{" "}
                  <strong>{bookingForm.parentEmail}</strong>.
                </p>
                <div className="ee-success-details">
                  <div><strong>Student:</strong> {bookingForm.studentName}</div>
                  <div><strong>Target Track:</strong> {bookingForm.testType} ({bookingForm.targetDate})</div>
                  <div><strong>Assigned Advisory:</strong> Senior ExamEdge Advisory Team</div>
                </div>
                <button
                  onClick={() => {
                    setBookingSubmitted(false);
                    setIsBookingOpen(false);
                  }}
                  className="ee-btn-primary"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Coach Detail Bio Modal */}
      {selectedCoach && (
        <div
          className="ee-modal-backdrop"
          onClick={() => setSelectedCoach(null)}
        >
          <div
            className="ee-modal-card ee-coach-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="ee-modal-close-btn"
              onClick={() => setSelectedCoach(null)}
              aria-label="Close coach modal"
            >
              <X size={20} />
            </button>

            <div className="ee-coach-modal-content">
              <div className="ee-coach-modal-sidebar">
                <img
                  src={selectedCoach.img}
                  alt={selectedCoach.name}
                  className="ee-coach-modal-img"
                />
                <span className="ee-coach-badge">{selectedCoach.score}</span>
                <div className="ee-coach-sidebar-stats">
                  <div><strong>{selectedCoach.increase}</strong><small>Average Cohort Gain</small></div>
                  <div><strong>{selectedCoach.students}</strong><small>Successful Students</small></div>
                </div>
              </div>

              <div className="ee-coach-modal-info">
                <h2>{selectedCoach.name}</h2>
                <span className="ee-coach-modal-role">{selectedCoach.role}</span>
                <div className="ee-coach-alma">
                  <GraduationCap size={15} className="icon-blue" />
                  <span>{selectedCoach.alma}</span>
                </div>

                <div className="ee-coach-spec-pill">
                  <strong>Specialty Focus:</strong> {selectedCoach.specialty}
                </div>

                <p className="ee-coach-modal-bio">{selectedCoach.bio}</p>

                <h4>Coaching Methodology:</h4>
                <ul className="ee-coach-methodology">
                  <li><Check size={14} className="icon-cyan" /> Systematic elimination of test anxiety through timed exposure</li>
                  <li><Check size={14} className="icon-cyan" /> Pattern-recognition mental models for hardest 5% questions</li>
                  <li><Check size={14} className="icon-cyan" /> Individualized weekly error logs with Desmos/verbal shortcut toolkits</li>
                </ul>

                <button
                  onClick={() => {
                    const coachName = selectedCoach.name;
                    setSelectedCoach(null);
                    setBookingForm({
                      ...bookingForm,
                      coachPreference: coachName,
                    });
                    setIsBookingOpen(true);
                  }}
                  className="ee-btn-primary ee-coach-modal-cta"
                >
                  <CalendarDays size={16} />
                  <span>Request 1:1 Consultation with {selectedCoach.name.split(" ")[0]}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

const pageStyles = `
/* EXAMEDGE PREP - ULTRA PREMIUM & RESPONSIVE DESIGN SYSTEM */

.ee-site,
.ee-site *,
.ee-site *::before,
.ee-site *::after,
.ee-bottom-nav,
.ee-bottom-nav *,
.ee-mobile-drawer,
.ee-mobile-drawer * {
  box-sizing: border-box;
}

.ee-site img,
.ee-site video,
.ee-site iframe {
  max-width: 100%;
  height: auto;
  display: block;
}

.ee-site,
.ee-bottom-nav,
.ee-mobile-drawer {
  --ee-navy-deep: #051430;
  --ee-navy: #09204a;
  --ee-navy-light: #10326e;
  --ee-heading: #051430;
  --ee-heading-sub: #09204a;
  --ee-blue: #1d58d8;
  --ee-blue-hover: #1646b3;
  --ee-blue-text: #1d58d8;
  --ee-blue-light: #eff5ff;
  --ee-cyan: #06b6d4;
  --ee-cyan-dark: #0891b2;
  --ee-cyan-light: #ecfeff;
  --ee-amber: #f59e0b;
  --ee-amber-hover: #d97706;
  --ee-amber-light: #fffbeb;
  --ee-green: #10b981;
  --ee-green-light: #ecfdf5;
  --ee-red: #ef4444;
  --ee-btn-contrast: #ffffff;
  --ee-card-bg: #ffffff;
  --ee-bg-soft: #f8fafc;
  --ee-border: #e2e8f0;
  --ee-border-blue: #bfdbfe;
  --ee-text-main: #0f172a;
  --ee-text-muted: #475569;
  --ee-text-light: #64748b;
  --ee-shadow-sm: 0 4px 14px rgba(9, 32, 74, 0.05);
  --ee-shadow-md: 0 8px 24px rgba(9, 32, 74, 0.08);
  --ee-shadow-lg: 0 16px 40px rgba(9, 32, 74, 0.12);
  --ee-radius: 12px;
  --ee-font-serif: "Georgia", "Playfair Display", serif;
  --ee-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

@keyframes pulseCyan {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.85);
  }
}

/* SHARED BUTTON PRIMITIVES */
.ee-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--ee-blue) 0%, var(--ee-cyan-dark) 100%);
  color: var(--ee-btn-contrast, #ffffff);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-family: var(--ee-font-sans);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  box-shadow: 0 6px 18px rgba(29, 88, 216, 0.28);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, filter 0.2s ease;
}

.ee-btn-primary:hover {
  transform: translateY(-1.5px);
  filter: brightness(1.06);
  box-shadow: 0 10px 24px rgba(29, 88, 216, 0.36);
}

.ee-btn-amber {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 24px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #051430;
  border: 1px solid rgba(255, 255, 255, 0.25);
  font-family: var(--ee-font-sans);
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: 0 8px 24px rgba(245, 158, 11, 0.35);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, filter 0.2s ease;
}

.ee-btn-amber:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
  box-shadow: 0 12px 28px rgba(245, 158, 11, 0.45);
}

/* SECTION & MODAL PILL BADGES (HIGH-CONTRAST ON LIGHT SURFACES) */
.ee-section .ee-pill-badge,
.ee-modal-card .ee-pill-badge {
  background: var(--ee-blue-light);
  border: 1px solid var(--ee-border-blue);
  color: var(--ee-blue-text);
  margin: 0 auto 12px;
}

.ee-modal-card .ee-pill-badge {
  margin: 0 0 10px;
}

.ee-pill-badge.gold-badge {
  background: rgba(245, 158, 11, 0.16);
  border: 1px solid rgba(245, 158, 11, 0.45);
  color: #fbbf24;
}

.ee-site {
  background-color: var(--ee-card-bg);
  color: var(--ee-text-main);
  font-family: var(--ee-font-sans);
  line-height: 1.6;
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  padding-top: 0;
  outline: none;
}

.ee-bottom-nav,
.ee-mobile-drawer {
  font-family: var(--ee-font-sans);
}

.ee-wrap {
  width: min(1280px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* ==========================================================================
   NAVIGATION ARCHITECTURE:
   1. Desktop Right Vertical Sidebar (>= 1024px)
   2. Mobile Top Mini-Header (< 1024px)
   3. Mobile Fixed Bottom Navbar (< 1024px)
   4. Mobile Off-Canvas Full Drawer (< 1024px)
   ========================================================================== */

/* 1. DESKTOP STICKY NAVBAR ARCHITECTURE (>= 1024px) */
.ee-header-wrapper {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  background: #051430;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.ee-top-bar {
  background: #030e24;
  color: #ffffff;
  padding: 8px 0;
  font-size: 13px;
  border-bottom: 1px solid rgba(6, 182, 212, 0.2);
  transition: max-height 0.35s ease, opacity 0.25s ease, padding 0.35s ease;
  max-height: 48px;
  overflow: hidden;
}

.ee-header-wrapper.scrolled .ee-top-bar {
  max-height: 0;
  opacity: 0;
  padding: 0;
  border-bottom-color: transparent;
  pointer-events: none;
}

.ee-top-bar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.ee-top-bar-text {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: #cbd5e1;
  min-width: 0;
}

.ee-top-bar-text strong {
  color: #ffffff;
  font-weight: 700;
}

.ee-top-bar-sub {
  color: #94a3b8;
}

.ee-top-bar-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.ee-top-hotline {
  font-size: 12px;
  color: #94a3b8;
  font-family: 'JetBrains Mono', monospace;
}

.ee-top-hotline strong {
  color: #38bdf8;
}

.ee-top-bar-btn {
  background: none;
  border: none;
  color: #38bdf8;
  font-weight: 700;
  font-size: 12.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 0.2s ease;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
}

.ee-top-bar-btn:hover {
  color: #67e8f9;
  background: rgba(6, 182, 212, 0.12);
}

.ee-top-bar-btn:hover .ee-btn-arrow {
  transform: translateX(3px);
}

/* MAIN STICKY NAVBAR */
.ee-nav {
  background: rgba(5, 20, 48, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1.5px solid rgba(6, 182, 212, 0.28);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  width: 100%;
}

.ee-header-wrapper.scrolled .ee-nav {
  background: rgba(3, 14, 36, 0.98);
  box-shadow: 0 10px 36px rgba(0, 0, 0, 0.5), 0 1px 0 rgba(6, 182, 212, 0.4);
  border-bottom-color: rgba(6, 182, 212, 0.45);
}

.ee-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  transition: height 0.3s ease;
  gap: 14px;
}

.ee-header-wrapper.scrolled .ee-nav-inner {
  height: 62px;
}

/* Brand */
.ee-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
  flex-shrink: 0;
}

.ee-brand-badge {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--ee-blue) 0%, var(--ee-cyan-dark) 100%);
  display: grid;
  place-items: center;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(29, 88, 216, 0.4);
  transition: transform 0.3s ease;
}

.ee-brand:hover .ee-brand-badge {
  transform: scale(1.05);
}

.ee-brand-text {
  display: flex;
  flex-direction: column;
}

.ee-brand-title {
  color: #ffffff;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -0.5px;
  line-height: 1;
}

.ee-highlight {
  color: #06b6d4;
  background: linear-gradient(135deg, #38bdf8 0%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ee-brand-sub {
  color: var(--ee-cyan);
  font-size: 8px;
  letter-spacing: 1.5px;
  font-weight: 800;
  margin-top: 3px;
}

/* Nav Links */
.ee-nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
}

.ee-nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 8px 11px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #cbd5e1;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.ee-nav-link:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.08);
}

.ee-nav-link.active {
  color: #38bdf8;
  font-weight: 700;
  background: rgba(6, 182, 212, 0.12);
}

.ee-nav-indicator {
  position: absolute;
  bottom: 0px;
  left: 50%;
  transform: translateX(-50%);
  width: 16px;
  height: 2.5px;
  background: #06b6d4;
  border-radius: 3px;
  box-shadow: 0 0 8px #06b6d4;
}

/* Nav Actions */
.ee-nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.ee-nav-phone {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #94a3b8;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.2s ease;
  font-family: 'JetBrains Mono', monospace;
}

.ee-nav-phone:hover {
  color: #38bdf8;
  border-color: rgba(6, 182, 212, 0.4);
}

.ee-nav-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 18px;
  background: linear-gradient(135deg, var(--ee-blue) 0%, var(--ee-cyan-dark) 100%);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(29, 88, 216, 0.4);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.ee-nav-cta-btn:hover {
  background: linear-gradient(135deg, #2563eb 0%, var(--ee-cyan) 100%);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(6, 182, 212, 0.5);
}

.ee-nav-cta-btn .ee-btn-arrow {
  transition: transform 0.2s ease;
}

.ee-nav-cta-btn:hover .ee-btn-arrow {
  transform: translateX(3px);
}

@media (max-width: 1240px) and (min-width: 1024px) {
  .ee-nav-link {
    padding: 6px 8px;
    font-size: 0.78rem;
  }
  .ee-nav-phone {
    display: none;
  }
  .ee-nav-inner {
    gap: 8px;
  }
}

/* 2. MOBILE TOP MINI-HEADER (< 1024px) */
.ee-mobile-top-header {
  display: none;
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(5, 20, 48, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1.5px solid rgba(6, 182, 212, 0.3);
  box-shadow: 0 4px 20px rgba(5, 20, 48, 0.4);
}

.ee-mobile-top-inner {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}

.ee-mobile-top-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.ee-mobile-top-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ee-mobile-top-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, var(--ee-blue) 0%, var(--ee-cyan-dark) 100%);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  cursor: pointer;
}

/* 3. MOBILE FIXED BOTTOM NAVBAR (< 1024px) */
.ee-bottom-nav {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px;
  z-index: 1000;
  background: rgba(5, 20, 48, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1.5px solid rgba(6, 182, 212, 0.45);
  box-shadow: 0 -6px 28px rgba(0, 0, 0, 0.6), 0 -1px 0 rgba(6, 182, 212, 0.25);
  padding: 0 4px;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
}

@media (max-width: 1023px) {
  .ee-bottom-nav {
    display: flex !important;
  }
}

@media (min-width: 1024px) {
  .ee-bottom-nav {
    display: none !important;
  }
}

.ee-bottom-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  padding: 6px 2px;
  text-decoration: none;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  min-width: 0;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.ee-bottom-icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 24px;
  position: relative;
  transition: transform 0.2s ease;
}

.ee-bottom-icon {
  width: 20px;
  height: 20px;
  color: #cbd5e1;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.2s ease;
}

.ee-bottom-label {
  font-size: 0.64rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-top: 3px;
  line-height: 1;
  white-space: nowrap;
  color: #94a3b8;
  transition: color 0.2s ease;
}

.ee-bottom-nav-item:active {
  transform: scale(0.94);
}

.ee-bottom-nav-item.active {
  color: #38bdf8;
}

.ee-bottom-nav-item.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 28px;
  height: 3px;
  background: #06b6d4;
  border-radius: 0 0 3px 3px;
  box-shadow: 0 2px 10px rgba(6, 182, 212, 0.85);
}

.ee-bottom-nav-item.active .ee-bottom-icon {
  transform: scale(1.15);
  color: #38bdf8;
}

.ee-bottom-nav-item.active .ee-bottom-label {
  color: #ffffff;
  font-weight: 800;
}

/* 4. MOBILE OFF-CANVAS DRAWER (< 1024px) */
.ee-mobile-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(5, 20, 48, 0.7);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1040;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.ee-mobile-backdrop.is-visible {
  opacity: 1;
  visibility: visible;
}

.ee-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: var(--ee-card-bg);
  border-left: 1px solid var(--ee-border);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.25);
  z-index: 1050;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.ee-mobile-drawer.is-open {
  transform: translateX(0);
}

.ee-mobile-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--ee-border);
  background: var(--ee-bg-soft);
}

.ee-brand-mini {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ee-brand-badge-mini {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--ee-blue);
  color: #ffffff;
  display: grid;
  place-items: center;
}

.ee-brand-title-mini {
  font-size: 16px;
  font-weight: 800;
  color: var(--ee-navy);
}

.ee-brand-sub-mini {
  display: block;
  font-size: 8px;
  letter-spacing: 1px;
  color: var(--ee-cyan-dark);
  font-weight: 700;
}

.ee-mobile-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--ee-card-bg);
  border: 1px solid var(--ee-border);
  color: var(--ee-navy);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.ee-mobile-drawer-body {
  padding: 18px 16px;
  flex: 1;
  overflow-y: auto;
}

.ee-mobile-menu-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--ee-text-light);
  margin-bottom: 10px;
  padding-left: 8px;
  font-weight: 700;
}

.ee-mobile-menu-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ee-mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--ee-text-main);
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 600;
  padding: 10px 14px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.ee-mobile-link-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ee-mobile-icon-box {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  background: var(--ee-bg-soft);
  border: 1px solid var(--ee-border);
  display: grid;
  place-items: center;
  color: var(--ee-blue);
  flex-shrink: 0;
}

.ee-mobile-link:hover,
.ee-mobile-link.active {
  color: var(--ee-blue);
  background: var(--ee-blue-light);
}

.ee-mobile-link.active .ee-mobile-icon-box {
  background: var(--ee-blue);
  color: #ffffff;
}

.ee-mobile-drawer-footer {
  padding: 16px;
  border-top: 1px solid var(--ee-border);
  background: var(--ee-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ee-mobile-cta-btn {
  width: 100%;
  justify-content: center;
  padding: 12px;
}

.ee-mobile-callout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--ee-text-muted);
  font-weight: 600;
}

/* 5. LAYOUT RESPONSIVENESS & MAIN CONTENT WRAPPER */
.ee-site-main-content {
  width: 100%;
  min-height: 100vh;
}

@media (min-width: 1024px) {
  .ee-header-wrapper {
    display: block !important;
  }
  .ee-right-sidebar {
    display: none !important;
  }
  .ee-mobile-top-header {
    display: none !important;
  }
  .ee-bottom-nav {
    display: none !important;
  }
  .ee-site-main-content {
    margin-right: 0 !important;
    width: 100% !important;
  }
}

@media (max-width: 1023px) {
  .ee-header-wrapper {
    display: none !important;
  }
  .ee-right-sidebar {
    display: none !important;
  }
  .ee-mobile-top-header {
    display: block !important;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .ee-bottom-nav {
    display: flex !important;
  }
  .ee-site-main-content {
    margin-right: 0 !important;
    width: 100% !important;
    padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important;
  }
}

/* ==========================================================================
   ULTRA-PREMIUM HERO SECTION (HIGH-TECH ADMISSIONS ENGINE)
   ========================================================================== */
.ee-hero-section {
  position: relative;
  padding: 40px 0 60px;
  background: radial-gradient(circle at 75% 20%, rgba(29, 88, 216, 0.28) 0%, rgba(6, 182, 212, 0.18) 32%, transparent 65%),
              linear-gradient(180deg, #051430 0%, #081e47 50%, #030e24 100%);
  color: #ffffff;
  overflow: hidden;
  border-bottom: 1.5px solid rgba(6, 182, 212, 0.25);
}

/* Background Ambient Lighting & High-Tech Matrix */
.ee-hero-ambient-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
  z-index: 1;
}

.ee-hero-ambient-glow.glow-1 {
  width: 450px;
  height: 450px;
  background: rgba(29, 88, 216, 0.3);
  top: -100px;
  right: -50px;
}

.ee-hero-ambient-glow.glow-2 {
  width: 380px;
  height: 380px;
  background: rgba(6, 182, 212, 0.2);
  bottom: -60px;
  left: -80px;
}

.ee-hero-grid-pattern {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px);
  background-size: 28px 28px;
  opacity: 0.65;
  pointer-events: none;
  z-index: 1;
}

.ee-hero-wrap {
  position: relative;
  z-index: 2;
}

/* Top Interactive Track Switcher Pill Row */
.ee-hero-track-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 28px;
  padding: 8px 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 40px;
  backdrop-filter: blur(12px);
  width: fit-content;
}

.ee-track-bar-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.64rem;
  font-weight: 800;
  color: #38bdf8;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.ee-track-tabs {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ee-track-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #cbd5e1;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  user-select: none;
}

.ee-track-tab:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border-color: rgba(6, 182, 212, 0.4);
}

.ee-track-tab.active {
  background: linear-gradient(135deg, rgba(29, 88, 216, 0.6) 0%, rgba(6, 182, 212, 0.45) 100%);
  border-color: #38bdf8;
  color: #ffffff;
  box-shadow: 0 4px 16px rgba(6, 182, 212, 0.35);
}

.ee-tab-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.ee-tab-dot.sat-dot { background: #38bdf8; box-shadow: 0 0 8px #38bdf8; }
.ee-tab-dot.act-dot { background: #f59e0b; box-shadow: 0 0 8px #f59e0b; }
.ee-tab-dot.elite-dot { background: #a855f7; box-shadow: 0 0 8px #a855f7; }

.ee-tab-badge {
  font-size: 0.65rem;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 10px;
  background: rgba(6, 182, 212, 0.2);
  color: #38bdf8;
  border: 1px solid rgba(6, 182, 212, 0.4);
}

.ee-tab-badge.gold {
  background: rgba(245, 158, 11, 0.2);
  color: #fbbf24;
  border-color: rgba(245, 158, 11, 0.4);
}

/* Hero Grid Layout */
.ee-hero-grid {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 40px;
  align-items: center;
}

.ee-hero-copy {
  display: flex;
  flex-direction: column;
}

.ee-pill-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(6, 182, 212, 0.12);
  border: 1px solid rgba(6, 182, 212, 0.35);
  border-radius: 30px;
  color: #38bdf8;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  margin-bottom: 18px;
  width: fit-content;
}

.ee-hero-title {
  font-size: clamp(32px, 4.4vw, 52px);
  line-height: 1.1;
  font-weight: 900;
  letter-spacing: -1.2px;
  color: #ffffff;
  margin: 0 0 16px;
}

.ee-hero-gradient-text {
  background: linear-gradient(135deg, #38bdf8 0%, #06b6d4 50%, #60a5fa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ee-hero-sub-headline {
  color: #fbbf24;
  font-style: italic;
  font-weight: 800;
}

.ee-hero-desc {
  font-size: 1.02rem;
  color: #cbd5e1;
  line-height: 1.62;
  margin: 0 0 24px;
  max-width: 560px;
}

/* Feature tags */
.ee-hero-feature-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}

.ee-feature-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #f1f5f9;
}

/* Actions */
.ee-hero-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.ee-hero-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 22px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--ee-blue) 0%, var(--ee-cyan-dark) 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 24px rgba(29, 88, 216, 0.5), 0 0 12px rgba(6, 182, 212, 0.4);
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.ee-hero-cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(6, 182, 212, 0.6);
  background: linear-gradient(135deg, #2563eb 0%, #06b6d4 100%);
}

.ee-btn-text-group {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.ee-btn-main-text {
  font-size: 0.92rem;
  font-weight: 800;
  line-height: 1.15;
}

.ee-btn-sub-text {
  font-size: 0.68rem;
  font-weight: 600;
  color: #bae6fd;
}

.ee-cta-arrow {
  transition: transform 0.2s ease;
}

.ee-hero-cta-btn:hover .ee-cta-arrow {
  transform: translateX(3px);
}

.ee-hero-calc-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 20px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ee-hero-calc-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: #38bdf8;
  color: #38bdf8;
  transform: translateY(-2px);
}

/* Trust Bar */
.ee-hero-trust-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.ee-trust-avatars {
  display: flex;
  align-items: center;
}

.ee-avatar-img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #051430;
  object-fit: cover;
  margin-left: -10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.ee-avatar-img:first-child {
  margin-left: 0;
}

.ee-trust-ratings {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ee-stars-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.ee-star-filled {
  color: #f59e0b;
}

.ee-rating-val {
  font-size: 0.8rem;
  font-weight: 800;
  color: #ffffff;
  margin-left: 4px;
}

.ee-trust-sub {
  font-size: 0.72rem;
  color: #94a3b8;
  font-weight: 600;
}

/* ==========================================================================
   HIGH-TECH GLASSMORPHIC HUD CARD (RIGHT VISUAL)
   ========================================================================== */
.ee-hero-visual-wrapper {
  position: relative;
  width: 100%;
}

.ee-hud-card {
  position: relative;
  background: rgba(8, 25, 58, 0.85);
  border: 1.5px solid rgba(6, 182, 212, 0.35);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6), 0 0 20px rgba(6, 182, 212, 0.15);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.ee-hud-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 18px;
  background: rgba(4, 15, 36, 0.8);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.ee-hud-dots {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ee-hud-dots .dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.ee-hud-dots .dot.red { background: #ef4444; }
.ee-hud-dots .dot.yellow { background: #f59e0b; }
.ee-hud-dots .dot.green { background: #10b981; }

.ee-hud-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.68rem;
  font-weight: 700;
  color: #38bdf8;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
}

.ee-hud-status-pulse {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #06b6d4;
  box-shadow: 0 0 8px #06b6d4;
  animation: pulseCyan 1.8s infinite;
}

.ee-hud-engine-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  color: #94a3b8;
  font-weight: 600;
}

/* Image Container */
.ee-hud-image-container {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.ee-hud-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.ee-hud-gradient-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(5, 20, 48, 0.1) 0%, rgba(5, 20, 48, 0.85) 100%);
}

.ee-hud-verify-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 20px;
  background: rgba(5, 20, 48, 0.85);
  border: 1px solid rgba(6, 182, 212, 0.4);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
}

/* Metrics Dashboard Area */
.ee-hud-metrics-dashboard {
  padding: 18px 20px;
  background: rgba(5, 18, 44, 0.7);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.ee-hud-metric-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.ee-hud-stat-box {
  flex: 1;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 10px 12px;
}

.ee-hud-stat-box.target {
  background: rgba(6, 182, 212, 0.1);
  border-color: rgba(6, 182, 212, 0.35);
}

.ee-hud-label {
  display: block;
  font-size: 0.64rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #94a3b8;
  letter-spacing: 0.05em;
  margin-bottom: 4px;
}

.ee-hud-value-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.ee-hud-val {
  font-size: 1.45rem;
  font-weight: 900;
  line-height: 1;
}

.ee-hud-val.baseline {
  color: #94a3b8;
}

.ee-hud-val.target {
  color: #38bdf8;
  text-shadow: 0 0 12px rgba(6, 182, 212, 0.5);
}

.ee-hud-exam-tag {
  font-size: 0.68rem;
  color: #64748b;
  font-weight: 700;
}

.ee-hud-percentile {
  font-size: 0.65rem;
  color: #10b981;
  font-weight: 800;
}

.ee-hud-arrow-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.ee-arrow-icon {
  color: #38bdf8;
}

.ee-delta-badge {
  font-size: 0.7rem;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 20px;
  background: rgba(16, 185, 129, 0.2);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.4);
}

/* Progress Meter */
.ee-hud-progress-meter {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ee-meter-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.68rem;
  color: #94a3b8;
  font-weight: 600;
}

.ee-meter-pct {
  color: #38bdf8;
  font-weight: 800;
}

.ee-meter-track {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.ee-meter-fill {
  width: 94.8%;
  height: 100%;
  background: linear-gradient(90deg, #1d58d8 0%, #06b6d4 100%);
  border-radius: 3px;
  box-shadow: 0 0 10px rgba(6, 182, 212, 0.6);
}

/* Coach Bar */
.ee-hud-coach-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  background: rgba(255, 255, 255, 0.03);
}

.ee-coach-avatar {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  object-fit: cover;
  border: 1.5px solid rgba(6, 182, 212, 0.4);
  flex-shrink: 0;
}

.ee-coach-details {
  flex: 1;
  min-width: 0;
}

.ee-coach-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ee-coach-name-row strong {
  font-size: 0.8rem;
  color: #ffffff;
  white-space: nowrap;
}

.ee-coach-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 6px #10b981;
}

.ee-coach-name-row small {
  font-size: 0.64rem;
  color: #94a3b8;
}

.ee-coach-cred {
  display: block;
  font-size: 0.68rem;
  color: #38bdf8;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ee-coach-quick-btn {
  padding: 6px 14px;
  border-radius: 8px;
  background: rgba(6, 182, 212, 0.15);
  border: 1px solid rgba(6, 182, 212, 0.4);
  color: #38bdf8;
  font-size: 0.72rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ee-coach-quick-btn:hover {
  background: #06b6d4;
  color: #ffffff;
  box-shadow: 0 0 12px rgba(6, 182, 212, 0.5);
}

/* Acceptance Pill */
.ee-hud-acceptance-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(0, 0, 0, 0.35);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 0.72rem;
  color: #e2e8f0;
}

.ee-hud-acceptance-pill strong {
  color: #fbbf24;
}

/* University Proof Strip */
.ee-hero-uni-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 48px;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.ee-uni-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  font-weight: 800;
  color: #64748b;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.ee-uni-badges {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.ee-uni-chip {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 800;
  color: #94a3b8;
  letter-spacing: 0.08em;
  transition: color 0.2s ease;
}

.ee-uni-chip:hover {
  color: #38bdf8;
}

.ee-uni-dot {
  color: rgba(255, 255, 255, 0.2);
  font-size: 0.8rem;
}

/* STATS SECTION */
.ee-stats-section {
  background: var(--ee-navy-deep);
  color: #ffffff;
  padding: 32px 0;
  border-top: 2px solid var(--ee-cyan);
}

.ee-stats-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.ee-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 10px;
}

.ee-stat-icon-wrap {
  margin-bottom: 8px;
}

.ee-stat-number {
  font-size: 26px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.1;
  margin-bottom: 4px;
}

.ee-stat-label {
  font-size: 12px;
  color: #cbd5e1;
}

/* SECTION COMMONS */
.ee-section {
  padding: 76px 0;
  width: 100%;
}

.soft-bg {
  background: var(--ee-bg-soft);
}

.ee-section-header {
  margin-bottom: 44px;
}

.text-center {
  text-align: center;
}

.ee-section-title {
  font-size: clamp(24px, 3.5vw, 36px);
  color: var(--ee-navy-deep);
  font-weight: 800;
  letter-spacing: -0.6px;
  margin: 10px 0 14px;
}

.ee-section-desc {
  font-size: 15.5px;
  color: var(--ee-text-muted);
  max-width: 640px;
  margin: 0 auto;
}

/* INTERACTIVE SCORE CALCULATOR */
.ee-calc-card {
  background: var(--ee-card-bg);
  border-radius: 16px;
  border: 1px solid var(--ee-border);
  box-shadow: var(--ee-shadow-lg);
  overflow: hidden;
}

.ee-calc-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.ee-calc-controls {
  padding: 36px;
  border-right: 1px solid var(--ee-border);
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.ee-calc-toggle {
  display: flex;
  background: var(--ee-bg-soft);
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--ee-border);
}

.ee-calc-tab-btn {
  flex: 1;
  padding: 10px;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  color: var(--ee-text-muted);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ee-calc-tab-btn.active {
  background: var(--ee-card-bg);
  color: var(--ee-blue);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.ee-slider-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ee-slider-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ee-slider-header label {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ee-navy);
}

.ee-score-display {
  font-size: 24px;
  font-weight: 800;
  color: var(--ee-navy-deep);
}

.ee-target-display {
  color: var(--ee-blue);
}

.ee-range-slider {
  width: 100%;
  height: 8px;
  border-radius: 4px;
  background: var(--ee-border);
  outline: none;
  accent-color: var(--ee-blue);
  cursor: pointer;
}

.ee-slider-bounds {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--ee-text-light);
}

.ee-calc-results-panel {
  padding: 36px;
  background: linear-gradient(180deg, #f8fafc 0%, #f0f5ff 100%);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ee-results-title {
  font-size: 18px;
  color: var(--ee-navy-deep);
  margin: 0;
  font-weight: 800;
}

.ee-results-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.ee-metric-box {
  background: var(--ee-card-bg);
  border-radius: 10px;
  border: 1px solid var(--ee-border);
  padding: 14px;
  box-shadow: var(--ee-shadow-sm);
}

.ee-metric-box small {
  display: block;
  font-size: 11px;
  color: var(--ee-text-muted);
}

.ee-metric-box strong {
  display: block;
  font-size: 22px;
  font-weight: 800;
  margin: 4px 0 2px;
}

.metric-highlight {
  color: var(--ee-blue);
}

.metric-cyan {
  color: var(--ee-cyan-dark);
}

.ee-metric-box span {
  font-size: 11px;
  color: var(--ee-text-muted);
}

.ee-recommended-plan {
  background: var(--ee-card-bg);
  border-radius: 10px;
  border: 1.5px solid var(--ee-border-blue);
  padding: 16px;
}

.ee-plan-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ee-blue);
  margin-bottom: 6px;
}

.ee-recommended-plan h4 {
  font-size: 15px;
  color: var(--ee-navy-deep);
  margin: 0 0 6px;
  font-weight: 800;
}

.ee-recommended-plan p {
  font-size: 12.5px;
  color: var(--ee-text-muted);
  margin: 0;
  line-height: 1.45;
}

.ee-calc-cta-btn {
  width: 100%;
  padding: 13px;
  font-size: 14.5px;
}

/* INTERACTIVE DIAGNOSTIC QUIZ */
.ee-quiz-card {
  background: var(--ee-card-bg);
  border-radius: 16px;
  border: 1px solid var(--ee-border);
  box-shadow: var(--ee-shadow-md);
  max-width: 860px;
  margin: 0 auto;
  overflow: hidden;
}

.ee-quiz-tabs {
  display: flex;
  background: var(--ee-bg-soft);
  border-bottom: 1px solid var(--ee-border);
}

.ee-quiz-tab {
  flex: 1;
  padding: 14px 16px;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  color: var(--ee-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.ee-quiz-tab.active {
  color: var(--ee-blue);
  background: var(--ee-card-bg);
  border-bottom-color: var(--ee-blue);
}

.ee-quiz-body {
  padding: 32px;
}

.ee-quiz-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.ee-quiz-tag {
  font-size: 12px;
  font-weight: 700;
  color: var(--ee-blue);
  background: var(--ee-blue-light);
  padding: 4px 10px;
  border-radius: 6px;
}

.ee-quiz-counter {
  font-size: 12px;
  color: var(--ee-text-light);
}

.ee-quiz-question {
  font-size: 17px;
  font-weight: 600;
  color: var(--ee-navy-deep);
  line-height: 1.55;
  margin: 0 0 24px;
}

.ee-quiz-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.ee-quiz-opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 18px;
  background: var(--ee-card-bg);
  border: 1.5px solid var(--ee-border);
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ee-text-main);
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.ee-quiz-opt:hover {
  border-color: var(--ee-blue);
  background: var(--ee-blue-light);
}

.ee-quiz-opt.is-correct {
  background: var(--ee-green-light);
  border-color: var(--ee-green);
  color: #065f46;
}

.ee-quiz-opt.is-wrong {
  background: #fef2f2;
  border-color: var(--ee-red);
  color: #991b1b;
}

.ee-quiz-explanation {
  background: var(--ee-blue-light);
  border: 1px solid var(--ee-border-blue);
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 24px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.ee-exp-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--ee-navy);
  margin-bottom: 6px;
}

.ee-quiz-explanation p {
  font-size: 13px;
  color: var(--ee-text-muted);
  margin: 0 0 10px;
  line-height: 1.5;
}

.ee-exp-tip {
  font-size: 12.5px;
  color: var(--ee-blue);
  font-weight: 600;
}

.ee-quiz-footer-actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid var(--ee-border);
}

.ee-quiz-nav-btn {
  padding: 10px 18px;
  border-radius: 8px;
  background: var(--ee-card-bg);
  border: 1px solid var(--ee-border);
  color: var(--ee-text-main);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.ee-quiz-nav-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ee-quiz-nav-btn.primary {
  background: var(--ee-navy);
  color: #ffffff;
  border-color: var(--ee-navy);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* PROGRAMS GRID */
.ee-filter-bar {
  display: inline-flex;
  gap: 8px;
  background: var(--ee-card-bg);
  padding: 6px;
  border-radius: 30px;
  border: 1px solid var(--ee-border);
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.ee-filter-btn {
  background: none;
  border: none;
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  color: var(--ee-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.ee-filter-btn.active {
  background: var(--ee-navy);
  color: #ffffff;
}

.ee-programs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.ee-program-card {
  background: var(--ee-card-bg);
  border-radius: var(--ee-radius);
  padding: 28px;
  border: 1px solid var(--ee-border);
  box-shadow: var(--ee-shadow-sm);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.ee-program-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--ee-shadow-lg);
  border-color: var(--ee-blue);
}

.ee-prog-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.ee-prog-pill {
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
}

.pill-blue { background: var(--ee-blue-light); color: var(--ee-blue); }
.pill-cyan { background: var(--ee-cyan-light); color: var(--ee-cyan-dark); }
.pill-purple { background: #f3e8ff; color: #7e22ce; }
.pill-amber { background: var(--ee-amber-light); color: #b45309; }
.pill-coral { background: #fee2e2; color: #b91c1c; }
.pill-gold { background: #fef9c3; color: #a16207; }

.ee-prog-gain {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--ee-green);
}

.ee-prog-title {
  font-size: 18px;
  color: var(--ee-navy-deep);
  font-weight: 800;
  margin: 0 0 10px;
}

.ee-prog-desc {
  font-size: 13.5px;
  color: var(--ee-text-muted);
  line-height: 1.55;
  margin: 0 0 16px;
}

.ee-prog-meta-row {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: var(--ee-text-muted);
  font-weight: 600;
  margin-bottom: 16px;
}

.ee-prog-meta-row div {
  display: flex;
  align-items: center;
  gap: 5px;
}

.ee-prog-divider {
  height: 1px;
  background: var(--ee-border);
  margin-bottom: 16px;
}

.ee-prog-features {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ee-prog-features li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--ee-text-main);
}

.ee-prog-card-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--ee-border);
}

.ee-prog-price small {
  display: block;
  font-size: 10.5px;
  color: var(--ee-text-light);
}

.ee-prog-price strong {
  font-size: 18px;
  color: var(--ee-navy);
  font-weight: 800;
}

.ee-prog-enroll-btn {
  background: var(--ee-blue-light);
  color: var(--ee-blue);
  border: 1px solid var(--ee-border-blue);
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.ee-prog-enroll-btn:hover {
  background: var(--ee-blue);
  color: #ffffff;
}

/* SCHEDULE TABLE */
.ee-schedule-tabs {
  display: inline-flex;
  gap: 8px;
  background: var(--ee-bg-soft);
  padding: 6px;
  border-radius: 12px;
  border: 1px solid var(--ee-border);
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.ee-sched-tab-btn {
  background: none;
  border: none;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--ee-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.ee-sched-tab-btn.active {
  background: var(--ee-card-bg);
  color: var(--ee-blue);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.ee-schedule-table-wrap {
  border: 1px solid var(--ee-border);
  border-radius: 14px;
  overflow-x: auto;
  background: var(--ee-card-bg);
  box-shadow: var(--ee-shadow-sm);
}

.ee-schedule-table {
  min-width: 760px;
  display: flex;
  flex-direction: column;
}

.ee-sched-row {
  display: grid;
  grid-template-columns: 140px repeat(7, 1fr);
  border-bottom: 1px solid var(--ee-border);
}

.ee-sched-row:last-child {
  border-bottom: none;
}

.ee-sched-header-row {
  background: var(--ee-bg-soft);
  font-weight: 700;
  font-size: 13px;
  color: var(--ee-navy);
}

.ee-sched-cell {
  padding: 14px 10px;
  font-size: 12px;
  border-right: 1px solid var(--ee-border);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.ee-sched-cell:last-child {
  border-right: none;
}

.cell-time {
  font-weight: 700;
  color: var(--ee-navy);
  background: var(--ee-bg-soft);
}

.slot-math { background: #eff6ff; color: #1d4ed8; font-weight: 600; }
.slot-verbal { background: #fef3c7; color: #b45309; font-weight: 600; }
.slot-live { background: #e0e7ff; color: #4338ca; font-weight: 700; }
.slot-test { background: #fee2e2; color: #b91c1c; font-weight: 700; }
.slot-coach { background: #ecfdf5; color: #047857; font-weight: 700; }
.slot-review { background: #f3e8ff; color: #7e22ce; font-weight: 600; }
.slot-rest { color: var(--ee-text-light); }

/* COACHES SHOWCASE */
.ee-coaches-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.ee-coach-card {
  background: var(--ee-card-bg);
  border-radius: var(--ee-radius);
  overflow: hidden;
  border: 1px solid var(--ee-border);
  box-shadow: var(--ee-shadow-sm);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.ee-coach-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--ee-shadow-lg);
}

.ee-coach-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #e2e8f0;
  overflow: hidden;
}

.ee-coach-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.ee-coach-card:hover .ee-coach-img {
  transform: scale(1.04);
}

.ee-coach-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(5, 20, 48, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
}

.ee-coach-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.ee-coach-name {
  font-size: 18px;
  color: var(--ee-navy-deep);
  margin: 0 0 4px;
  font-weight: 800;
}

.ee-coach-role {
  font-size: 12px;
  font-weight: 700;
  color: var(--ee-blue);
  margin-bottom: 6px;
}

.ee-coach-alma {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--ee-text-muted);
  margin-bottom: 12px;
  font-weight: 600;
}

.ee-coach-bio {
  font-size: 12.5px;
  color: var(--ee-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
}

.ee-coach-stat-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--ee-amber-light);
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 11px;
  color: #b45309;
  margin-bottom: 16px;
}

.ee-coach-profile-btn {
  margin-top: auto;
  background: var(--ee-bg-soft);
  border: 1px solid var(--ee-border);
  color: var(--ee-navy);
  padding: 9px;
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

.ee-coach-profile-btn:hover {
  background: var(--ee-navy);
  color: #ffffff;
}

/* CLASSROOM BANNER */
.ee-classroom-banner-section {
  background: var(--ee-navy-deep);
  color: #ffffff;
  padding: 72px 0;
  overflow: hidden;
}

.ee-classroom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.ee-classroom-image-wrap {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.ee-classroom-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ee-classroom-title {
  font-size: clamp(24px, 3.5vw, 34px);
  color: #ffffff;
  margin: 10px 0 16px;
  font-weight: 800;
  line-height: 1.2;
}

.ee-classroom-desc {
  font-size: 15px;
  color: #cbd5e1;
  line-height: 1.6;
  margin-bottom: 24px;
}

.ee-classroom-perks {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 28px;
}

.ee-perk-item {
  display: flex;
  gap: 12px;
}

.ee-perk-item strong {
  display: block;
  font-size: 14px;
  color: #ffffff;
  margin-bottom: 2px;
}

.ee-perk-item p {
  font-size: 12.5px;
  color: #94a3b8;
  margin: 0;
  line-height: 1.4;
}

.ee-classroom-btn {
  padding: 13px 26px;
}

/* RESULTS GRID */
.ee-results-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 40px;
}

.ee-result-card {
  background: var(--ee-card-bg);
  border-radius: var(--ee-radius);
  padding: 24px;
  border: 1px solid var(--ee-border);
  box-shadow: var(--ee-shadow-sm);
}

.ee-result-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--ee-text-light);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.ee-result-val {
  display: block;
  font-size: 38px;
  font-weight: 800;
  color: var(--ee-navy);
  margin: 8px 0 2px;
}

.ee-result-sub {
  font-size: 12px;
  color: var(--ee-text-muted);
}

.ee-result-bar-wrapper {
  height: 6px;
  background: var(--ee-border);
  border-radius: 3px;
  overflow: hidden;
  margin: 14px 0 10px;
}

.ee-result-bar-fill {
  height: 100%;
  background: var(--ee-blue);
}

.cyan-fill { background: var(--ee-cyan-dark); }
.gold-fill { background: var(--ee-amber); }
.green-fill { background: var(--ee-green); }

.ee-result-detail {
  font-size: 12.5px;
  color: var(--ee-text-muted);
  margin: 0;
  line-height: 1.45;
}

.ee-college-badges {
  background: var(--ee-bg-soft);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid var(--ee-border);
  text-align: center;
}

.ee-college-badges span {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--ee-text-muted);
  margin-bottom: 12px;
  text-transform: uppercase;
}

.ee-badge-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.ee-college-tag {
  background: var(--ee-card-bg);
  border: 1px solid var(--ee-border);
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  color: var(--ee-navy);
}

/* TESTIMONIALS */
.ee-testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.ee-testimonial-card {
  background: var(--ee-card-bg);
  border-radius: var(--ee-radius);
  padding: 28px;
  border: 1px solid var(--ee-border);
  box-shadow: var(--ee-shadow-sm);
  display: flex;
  flex-direction: column;
}

.ee-t-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.ee-t-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--ee-blue);
  color: #ffffff;
  font-weight: 800;
  font-size: 14px;
  display: grid;
  place-items: center;
}

.ee-t-name {
  display: block;
  font-size: 14px;
  color: var(--ee-navy);
}

.ee-t-school {
  font-size: 11.5px;
  color: var(--ee-text-muted);
}

.ee-t-gain-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--ee-green-light);
  color: #065f46;
  font-weight: 700;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  align-self: flex-start;
  margin-bottom: 14px;
}

.ee-t-quote {
  font-size: 13.5px;
  color: var(--ee-text-muted);
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 20px;
  flex: 1;
}

.ee-t-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid var(--ee-border);
}

.ee-t-stars {
  color: var(--ee-amber);
  letter-spacing: 2px;
}

.ee-t-program {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ee-blue);
}

/* PRICING TABLE */
.ee-billing-toggle {
  display: inline-flex;
  background: var(--ee-bg-soft);
  padding: 6px;
  border-radius: 30px;
  border: 1px solid var(--ee-border);
  margin-top: 20px;
}

.ee-billing-btn {
  background: none;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  color: var(--ee-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.ee-billing-btn.active {
  background: var(--ee-navy);
  color: #ffffff;
}

.save-tag {
  background: var(--ee-green);
  color: #ffffff;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 10px;
}

.ee-pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  align-items: stretch;
}

.ee-pricing-card {
  background: var(--ee-card-bg);
  border-radius: 16px;
  padding: 32px 28px;
  border: 1px solid var(--ee-border);
  box-shadow: var(--ee-shadow-sm);
  display: flex;
  flex-direction: column;
  position: relative;
}

.ee-pricing-card.popular {
  border: 2px solid var(--ee-blue);
  box-shadow: var(--ee-shadow-lg);
}

.ee-popular-badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--ee-blue);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 4px 14px;
  border-radius: 20px;
  white-space: nowrap;
}

.ee-pricing-tier {
  font-size: 20px;
  color: var(--ee-navy-deep);
  margin: 0 0 6px;
  font-weight: 800;
}

.ee-pricing-subtitle {
  font-size: 13px;
  color: var(--ee-text-muted);
  min-height: 38px;
  margin: 0 0 18px;
  line-height: 1.4;
}

.ee-pricing-price {
  margin-bottom: 24px;
}

.ee-pricing-price strong {
  font-size: 38px;
  font-weight: 800;
  color: var(--ee-navy);
}

.ee-pricing-price small {
  font-size: 13px;
  color: var(--ee-text-muted);
}

.ee-pricing-features {
  list-style: none;
  padding: 0;
  margin: 0 0 32px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.ee-pricing-features li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  color: var(--ee-text-main);
  line-height: 1.4;
}

.ee-pricing-features svg {
  flex-shrink: 0;
  margin-top: 3px;
}

.ee-pricing-btn {
  width: 100%;
  padding: 12px;
  background: var(--ee-bg-soft);
  color: var(--ee-navy);
  border: 1px solid var(--ee-border);
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ee-pricing-btn:hover {
  background: var(--ee-navy);
  color: #ffffff;
}

.ee-pricing-popular-btn {
  width: 100%;
  padding: 12px;
}

/* FAQ ACCORDION */
.ee-faq-accordion {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ee-faq-item {
  background: var(--ee-card-bg);
  border-radius: 10px;
  border: 1px solid var(--ee-border);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ee-faq-item.open {
  border-color: var(--ee-blue);
  box-shadow: var(--ee-shadow-sm);
}

.ee-faq-question {
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 15px;
  color: var(--ee-navy-deep);
}

.ee-faq-chevron {
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.ee-faq-item.open .ee-faq-chevron {
  transform: rotate(180deg);
  color: var(--ee-blue);
}

.ee-faq-answer {
  padding: 0 22px 18px;
  font-size: 13.5px;
  color: var(--ee-text-muted);
  line-height: 1.6;
}

/* CTA BANNER */
.ee-cta-section {
  background: linear-gradient(135deg, var(--ee-navy-deep) 0%, var(--ee-navy) 100%);
  color: #ffffff;
  padding: 56px 0;
}

.ee-cta-content {
  display: flex;
  align-items: center;
  gap: 28px;
}

.ee-cta-badge {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(6, 182, 212, 0.2);
  color: var(--ee-cyan);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.ee-cta-text {
  flex: 1;
}

.ee-cta-text h2 {
  font-size: clamp(20px, 3vw, 28px);
  margin: 0 0 6px;
  font-weight: 800;
}

.ee-cta-text p {
  font-size: 14px;
  color: #cbd5e1;
  margin: 0;
}

/* FOOTER */
.ee-footer {
  background: #030d20;
  color: #ffffff;
  padding-top: 64px;
}

.ee-footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: 40px;
  padding-bottom: 48px;
}

.ee-brand-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ffffff;
  text-decoration: none;
  font-size: 18px;
  font-weight: 800;
  margin-bottom: 14px;
}

.ee-footer-tagline {
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.6;
  margin-bottom: 20px;
}

.ee-footer-contact {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  color: #cbd5e1;
}

.ee-footer-contact div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ee-footer-col h4 {
  color: #ffffff;
  font-size: 14.5px;
  font-weight: 700;
  margin: 0 0 16px;
}

.ee-footer-col a {
  display: block;
  color: #94a3b8;
  text-decoration: none;
  font-size: 13px;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.ee-footer-col a:hover {
  color: var(--ee-cyan);
}

.ee-footer-newsletter-col p {
  font-size: 13px;
  color: #94a3b8;
  margin-bottom: 14px;
  line-height: 1.5;
}

.ee-newsletter-form {
  display: flex;
  gap: 8px;
  width: 100%;
}

.ee-newsletter-form input {
  flex: 1;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13px;
  min-width: 0;
}

.ee-newsletter-form button {
  background: var(--ee-blue);
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
}

.ee-newsletter-success {
  display: block;
  margin-top: 8px;
  color: var(--ee-green);
  font-size: 12px;
  font-weight: 600;
}

.ee-footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 0;
  font-size: 12px;
  color: #64748b;
}

.ee-bottom-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.ee-bottom-links {
  display: flex;
  gap: 16px;
}

.ee-bottom-links a {
  color: #64748b;
  text-decoration: none;
}

/* BOOKING MODAL */
.ee-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(5, 20, 48, 0.8);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 20px;
}

.ee-modal-card {
  background: var(--ee-card-bg);
  border-radius: 16px;
  width: min(580px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 36px;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
}

.ee-modal-close-btn {
  position: absolute;
  right: 18px;
  top: 18px;
  background: var(--ee-bg-soft);
  border: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  color: var(--ee-navy);
}

.ee-modal-header h2 {
  font-size: 24px;
  color: var(--ee-navy-deep);
  margin: 10px 0 6px;
  font-weight: 800;
}

.ee-modal-header p {
  font-size: 13.5px;
  color: var(--ee-text-muted);
  margin: 0 0 20px;
}

.ee-modal-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ee-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.ee-form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ee-form-group label {
  font-size: 12px;
  font-weight: 700;
  color: var(--ee-navy);
}

.ee-form-group input,
.ee-form-group select {
  padding: 10px 12px;
  border: 1px solid var(--ee-border);
  border-radius: 8px;
  font-size: 13.5px;
  outline: none;
  color: var(--ee-text-main);
}

.ee-form-group input:focus,
.ee-form-group select:focus {
  border-color: var(--ee-blue);
}

.ee-modal-submit-btn {
  margin-top: 6px;
  padding: 13px;
  font-size: 14.5px;
  width: 100%;
}

.ee-modal-trust {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  color: var(--ee-text-light);
  margin-top: 4px;
}

.ee-modal-success {
  text-align: center;
  padding: 30px 10px;
}

.ee-success-icon-wrap {
  margin-bottom: 14px;
}

.ee-modal-success h3 {
  font-size: 22px;
  color: var(--ee-navy);
  margin: 0 0 8px;
}

.ee-modal-success p {
  font-size: 14px;
  color: var(--ee-text-muted);
  margin-bottom: 20px;
}

.ee-success-details {
  background: var(--ee-bg-soft);
  border-radius: 10px;
  padding: 14px;
  text-align: left;
  font-size: 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 20px;
}

/* COACH DETAIL MODAL */
.ee-coach-modal-card {
  width: min(720px, 100%);
  padding: 32px;
}

.ee-coach-modal-content {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 28px;
}

.ee-coach-modal-sidebar {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.ee-coach-modal-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  object-fit: cover;
  margin-bottom: 12px;
}

.ee-coach-sidebar-stats {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  text-align: center;
}

.ee-coach-sidebar-stats div {
  background: var(--ee-bg-soft);
  border-radius: 8px;
  padding: 8px;
}

.ee-coach-sidebar-stats strong {
  display: block;
  font-size: 12px;
  color: var(--ee-blue);
}

.ee-coach-sidebar-stats small {
  font-size: 10px;
  color: var(--ee-text-light);
}

.ee-coach-modal-info h2 {
  font-size: 24px;
  color: var(--ee-navy);
  margin: 0 0 4px;
  font-weight: 800;
}

.ee-coach-modal-role {
  font-size: 13px;
  color: var(--ee-blue);
  font-weight: 700;
  display: block;
  margin-bottom: 6px;
}

.ee-coach-spec-pill {
  background: var(--ee-blue-light);
  border: 1px solid var(--ee-border-blue);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
  color: var(--ee-navy);
  margin: 12px 0;
}

.ee-coach-modal-bio {
  font-size: 13.5px;
  color: var(--ee-text-muted);
  line-height: 1.6;
  margin: 0 0 16px;
}

.ee-coach-modal-info h4 {
  font-size: 13px;
  color: var(--ee-navy);
  margin: 0 0 8px;
}

.ee-coach-methodology {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ee-coach-methodology li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ee-text-main);
}

.ee-coach-modal-cta {
  width: 100%;
}

/* UTILITY ICONS */
.icon-blue { color: var(--ee-blue); }
.icon-cyan { color: var(--ee-cyan-dark); }
.icon-amber { color: var(--ee-amber); }
.icon-green { color: var(--ee-green); }
.icon-red { color: var(--ee-red); }

/* RESPONSIVE BREAKPOINTS */
@media (max-width: 1180px) {
  .ee-hero-grid,
  .ee-calc-grid,
  .ee-classroom-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .ee-calc-controls {
    border-right: none;
    border-bottom: 1px solid var(--ee-border);
  }

  .ee-programs-grid,
  .ee-coaches-grid,
  .ee-testimonials-grid,
  .ee-pricing-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .ee-results-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ee-footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .ee-stats-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .ee-stat-item:last-child {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .ee-section {
    padding: 52px 0;
  }

  .ee-nav-cta-btn {
    display: none !important;
  }

  .ee-mobile-toggle {
    display: inline-flex !important;
  }

  .ee-top-bar-sub {
    display: none;
  }

  .ee-top-bar-content {
    font-size: 12px;
  }

  .ee-top-bar-btn {
    font-size: 12px;
    padding: 2px 6px;
  }

  .ee-wrap {
    width: calc(100% - 32px);
  }

  .ee-hide-mobile {
    display: none !important;
  }

  /* Mobile Hero Optimizations */
  .ee-hero-section {
    padding: 24px 0 36px !important;
  }

  .ee-hero-grid {
    grid-template-columns: 1fr !important;
    gap: 24px !important;
  }

  .ee-hero-track-bar {
    width: 100% !important;
    flex-direction: column !important;
    align-items: stretch !important;
    padding: 10px 12px !important;
    border-radius: 16px !important;
    gap: 8px !important;
    margin-bottom: 20px !important;
    box-sizing: border-box !important;
  }

  .ee-track-bar-label {
    text-align: center;
    font-size: 0.6rem;
    letter-spacing: 0.1em;
  }

  .ee-track-tabs {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    width: 100% !important;
    gap: 6px !important;
  }

  .ee-track-tab {
    padding: 7px 4px !important;
    font-size: 0.72rem !important;
    justify-content: center !important;
    text-align: center !important;
    gap: 5px !important;
  }

  .ee-tab-badge {
    display: none !important;
  }

  .ee-pill-badge {
    margin-bottom: 12px;
    font-size: 0.72rem;
    padding: 5px 12px;
  }

  .ee-hero-title {
    font-size: clamp(26px, 7vw, 36px) !important;
    line-height: 1.15;
    margin-bottom: 12px;
  }

  .ee-hero-desc {
    font-size: 0.92rem;
    line-height: 1.55;
    margin-bottom: 18px;
  }

  .ee-hero-feature-tags {
    margin-bottom: 20px;
    gap: 8px;
  }

  .ee-feature-tag {
    font-size: 0.72rem;
    padding: 5px 10px;
    width: 100%;
  }

  .ee-hero-actions {
    flex-direction: column !important;
    width: 100% !important;
    gap: 10px !important;
    margin-bottom: 24px !important;
  }

  .ee-hero-cta-btn,
  .ee-hero-calc-btn {
    width: 100% !important;
    justify-content: center !important;
    padding: 12px 16px !important;
    box-sizing: border-box !important;
  }

  .ee-hero-trust-bar {
    justify-content: center;
    text-align: center;
    gap: 12px;
  }

  .ee-trust-avatars {
    justify-content: center;
  }

  .ee-trust-ratings {
    align-items: center;
  }

  /* HUD Visual Card on Mobile */
  .ee-hud-card {
    border-radius: 16px;
  }

  .ee-hud-image-container {
    height: 170px !important;
  }

  .ee-hud-verify-tag {
    font-size: 0.62rem;
    padding: 4px 10px;
    top: 8px;
    left: 8px;
  }

  .ee-hud-metrics-dashboard {
    padding: 14px 12px;
  }

  .ee-hud-metric-row {
    gap: 6px;
  }

  .ee-hud-stat-box {
    padding: 8px 8px;
  }

  .ee-hud-label {
    font-size: 0.58rem;
  }

  .ee-hud-val {
    font-size: 1.25rem !important;
  }

  .ee-hud-exam-tag {
    font-size: 0.6rem;
  }

  .ee-delta-badge {
    font-size: 0.65rem;
    padding: 2px 6px;
  }

  .ee-hud-coach-bar {
    padding: 10px 12px;
    gap: 10px;
  }

  .ee-coach-avatar {
    width: 34px;
    height: 34px;
  }

  .ee-coach-name-row strong {
    font-size: 0.76rem;
  }

  .ee-coach-cred {
    font-size: 0.64rem;
  }

  .ee-coach-quick-btn {
    padding: 5px 10px;
    font-size: 0.68rem;
  }

  .ee-hud-acceptance-pill {
    padding: 8px 10px;
    font-size: 0.68rem;
    text-align: center;
  }

  .ee-hero-uni-strip {
    margin-top: 24px !important;
    padding-top: 16px !important;
    gap: 8px !important;
  }

  .ee-uni-badges {
    justify-content: center;
    gap: 8px;
  }

  .ee-uni-chip {
    font-size: 0.65rem;
  }

  .ee-programs-grid,
  .ee-coaches-grid,
  .ee-testimonials-grid,
  .ee-pricing-grid,
  .ee-results-grid,
  .ee-footer-content {
    grid-template-columns: 1fr;
  }

  .ee-results-metrics {
    grid-template-columns: 1fr;
  }

  .ee-cta-content {
    flex-direction: column;
    text-align: center;
  }

  .ee-cta-badge {
    margin: 0 auto;
  }

  .ee-cta-btn {
    width: 100%;
    justify-content: center;
  }

  .ee-form-row {
    grid-template-columns: 1fr;
  }

  .ee-bottom-flex {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .ee-bottom-links {
    justify-content: center;
    flex-wrap: wrap;
  }

  .ee-coach-modal-content {
    grid-template-columns: 1fr;
  }

  .ee-coach-modal-sidebar {
    max-width: 160px;
    margin: 0 auto;
  }
}

@media (max-width: 480px) {
  .ee-wrap {
    width: calc(100% - 24px);
  }

  .ee-section {
    padding: 40px 0;
  }

  .ee-top-bar {
    padding: 6px 0;
  }

  .ee-top-bar-text {
    font-size: 11px;
  }

  .ee-brand-title {
    font-size: 16px;
  }

  .ee-brand-sub {
    font-size: 7px;
  }

  .ee-hero-title {
    font-size: clamp(24px, 6.5vw, 30px) !important;
  }

  .ee-hud-image-container {
    height: 160px !important;
  }

  .ee-stats-grid {
    grid-template-columns: 1fr;
  }

  .ee-stat-item:last-child {
    grid-column: span 1;
  }

  .ee-calc-controls,
  .ee-calc-results-panel,
  .ee-quiz-body,
  .ee-modal-card {
    padding: 20px 16px;
  }

  .ee-quiz-tabs {
    flex-direction: column;
  }

  .ee-quiz-tab {
    padding: 10px;
    font-size: 12px;
  }

  .ee-newsletter-form {
    flex-direction: column;
  }
}

/* ==========================================================================
   FLOATING SHOWCASE TOOLBAR CLEARANCE
   ========================================================================== */
.ee-footer-bottom {
  padding: 20px 0 92px;
}

@media (max-width: 1023px) {
  .ee-footer-bottom {
    padding: 20px 0 36px;
  }
}

/* ==========================================================================
   THEME PRESET ACCENT SUPPORT (ALL MOODS)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .ee-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-bottom-nav,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-mobile-drawer {
  --ee-blue: var(--theme-accent-primary, #1d58d8);
  --ee-blue-hover: var(--theme-accent-primary-hover, #1646b3);
  --ee-blue-text: var(--theme-accent-primary, #1d58d8);
  --ee-blue-light: var(--theme-accent-primary-light, #eff5ff);
  --ee-cyan: var(--theme-accent-secondary, var(--theme-accent-primary, #06b6d4));
  --ee-cyan-dark: var(--theme-accent-primary-hover, #0891b2);
  --ee-border-blue: color-mix(in srgb, var(--theme-accent-primary, #1d58d8) 38%, transparent);
  --ee-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-btn-primary,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-nav-cta-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-hero-cta-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-mobile-top-cta {
  background: linear-gradient(
    135deg,
    var(--theme-accent-primary, #1d58d8) 0%,
    var(--theme-accent-primary-hover, #0891b2) 100%
  );
  color: var(--theme-accent-contrast, #ffffff);
  box-shadow: 0 6px 20px var(--theme-accent-glow, rgba(29, 88, 216, 0.35));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-hero-cta-btn .ee-btn-sub-text {
  color: color-mix(in srgb, var(--theme-accent-contrast, #ffffff) 82%, transparent);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-brand-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-brand-badge-mini,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-popular-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-t-avatar,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-newsletter-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-prog-enroll-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-mobile-link.active .ee-mobile-icon-box {
  background: var(--theme-accent-primary, #1d58d8);
  color: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-nav-indicator,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-bottom-nav-item.active::before,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-meter-fill {
  background: var(--theme-accent-primary, #06b6d4);
  box-shadow: 0 0 10px var(--theme-accent-glow, rgba(6, 182, 212, 0.6));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-btn-amber {
  background: var(--theme-accent-primary, #f59e0b);
  color: var(--theme-accent-contrast, #ffffff);
  box-shadow: 0 8px 24px var(--theme-accent-glow, rgba(245, 158, 11, 0.35));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-nav-link.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-bottom-nav-item.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ee-bottom-nav-item.active .ee-bottom-icon {
  color: var(--theme-accent-primary, #38bdf8);
}

/* ==========================================================================
   DARK MOOD SUPPORT (FULL HIGH-CONTRAST HARMONIZATION)
   ========================================================================== */
:root[data-theme-mood="dark"] .ee-site,
:root[data-theme-mood="dark"] .demo-canvas .ee-site,
html.dark .ee-site,
html.dark .demo-canvas .ee-site,
:root[data-theme-mood="dark"] .ee-bottom-nav,
html.dark .ee-bottom-nav,
:root[data-theme-mood="dark"] .ee-mobile-drawer,
html.dark .ee-mobile-drawer {
  --ee-card-bg: #0f172a;
  --ee-bg-soft: #091122;
  --ee-heading: #f8fafc;
  --ee-heading-sub: #e2e8f0;
  --ee-text-main: #f1f5f9;
  --ee-text-muted: #94a3b8;
  --ee-text-light: #94a3b8;
  --ee-border: #1e293b;
  --ee-border-blue: rgba(56, 189, 248, 0.32);
  --ee-blue-text: #60a5fa;
  --ee-blue-light: rgba(37, 99, 235, 0.18);
  --ee-cyan-dark: #38bdf8;
  --ee-cyan-light: rgba(6, 182, 212, 0.16);
  --ee-amber-light: rgba(245, 158, 11, 0.16);
  --ee-green-light: rgba(16, 185, 129, 0.16);
  --ee-shadow-sm: 0 4px 16px rgba(0, 0, 0, 0.36);
  --ee-shadow-md: 0 10px 28px rgba(0, 0, 0, 0.44);
  --ee-shadow-lg: 0 18px 44px rgba(0, 0, 0, 0.54);
  color-scheme: dark;
}

:root[data-theme-mood="dark"] .ee-site,
:root[data-theme-mood="dark"] .demo-canvas .ee-site,
html.dark .ee-site,
html.dark .demo-canvas .ee-site {
  background-color: #070d1a;
  color: var(--ee-text-main);
}

/* Fix all dark-navy text tokens so headings/labels pop on dark cards */
:root[data-theme-mood="dark"] .ee-site .ee-section-title,
html.dark .ee-site .ee-section-title,
:root[data-theme-mood="dark"] .ee-site .ee-slider-header label,
html.dark .ee-site .ee-slider-header label,
:root[data-theme-mood="dark"] .ee-site .ee-score-display,
html.dark .ee-site .ee-score-display,
:root[data-theme-mood="dark"] .ee-site .ee-results-title,
html.dark .ee-site .ee-results-title,
:root[data-theme-mood="dark"] .ee-site .ee-recommended-plan h4,
html.dark .ee-site .ee-recommended-plan h4,
:root[data-theme-mood="dark"] .ee-site .ee-quiz-question,
html.dark .ee-site .ee-quiz-question,
:root[data-theme-mood="dark"] .ee-site .ee-exp-header,
html.dark .ee-site .ee-exp-header,
:root[data-theme-mood="dark"] .ee-site .ee-prog-title,
html.dark .ee-site .ee-prog-title,
:root[data-theme-mood="dark"] .ee-site .ee-prog-price strong,
html.dark .ee-site .ee-prog-price strong,
:root[data-theme-mood="dark"] .ee-site .ee-sched-header-row,
html.dark .ee-site .ee-sched-header-row,
:root[data-theme-mood="dark"] .ee-site .cell-time,
html.dark .ee-site .cell-time,
:root[data-theme-mood="dark"] .ee-site .ee-coach-name,
html.dark .ee-site .ee-coach-name,
:root[data-theme-mood="dark"] .ee-site .ee-result-val,
html.dark .ee-site .ee-result-val,
:root[data-theme-mood="dark"] .ee-site .ee-college-tag,
html.dark .ee-site .ee-college-tag,
:root[data-theme-mood="dark"] .ee-site .ee-t-name,
html.dark .ee-site .ee-t-name,
:root[data-theme-mood="dark"] .ee-site .ee-pricing-tier,
html.dark .ee-site .ee-pricing-tier,
:root[data-theme-mood="dark"] .ee-site .ee-pricing-price strong,
html.dark .ee-site .ee-pricing-price strong,
:root[data-theme-mood="dark"] .ee-site .ee-faq-question,
html.dark .ee-site .ee-faq-question,
:root[data-theme-mood="dark"] .ee-site .ee-modal-header h2,
html.dark .ee-site .ee-modal-header h2,
:root[data-theme-mood="dark"] .ee-site .ee-form-group label,
html.dark .ee-site .ee-form-group label,
:root[data-theme-mood="dark"] .ee-site .ee-modal-success h3,
html.dark .ee-site .ee-modal-success h3,
:root[data-theme-mood="dark"] .ee-site .ee-coach-modal-info h2,
html.dark .ee-site .ee-coach-modal-info h2,
:root[data-theme-mood="dark"] .ee-site .ee-coach-modal-info h4,
html.dark .ee-site .ee-coach-modal-info h4,
:root[data-theme-mood="dark"] .ee-site .ee-coach-spec-pill,
html.dark .ee-site .ee-coach-spec-pill,
:root[data-theme-mood="dark"] .ee-mobile-drawer .ee-brand-title-mini,
html.dark .ee-mobile-drawer .ee-brand-title-mini {
  color: #f8fafc;
}

/* Brighten blue text accents on dark cards */
:root[data-theme-mood="dark"] .ee-site .ee-target-display,
html.dark .ee-site .ee-target-display,
:root[data-theme-mood="dark"] .ee-site .metric-highlight,
html.dark .ee-site .metric-highlight,
:root[data-theme-mood="dark"] .ee-site .ee-plan-label,
html.dark .ee-site .ee-plan-label,
:root[data-theme-mood="dark"] .ee-site .ee-calc-tab-btn.active,
html.dark .ee-site .ee-calc-tab-btn.active,
:root[data-theme-mood="dark"] .ee-site .ee-quiz-tab.active,
html.dark .ee-site .ee-quiz-tab.active,
:root[data-theme-mood="dark"] .ee-site .ee-quiz-tag,
html.dark .ee-site .ee-quiz-tag,
:root[data-theme-mood="dark"] .ee-site .ee-exp-tip,
html.dark .ee-site .ee-exp-tip,
:root[data-theme-mood="dark"] .ee-site .ee-prog-enroll-btn,
html.dark .ee-site .ee-prog-enroll-btn,
:root[data-theme-mood="dark"] .ee-site .ee-sched-tab-btn.active,
html.dark .ee-site .ee-sched-tab-btn.active,
:root[data-theme-mood="dark"] .ee-site .ee-coach-role,
html.dark .ee-site .ee-coach-role,
:root[data-theme-mood="dark"] .ee-site .ee-t-program,
html.dark .ee-site .ee-t-program,
:root[data-theme-mood="dark"] .ee-site .ee-coach-sidebar-stats strong,
html.dark .ee-site .ee-coach-sidebar-stats strong,
:root[data-theme-mood="dark"] .ee-site .ee-coach-modal-role,
html.dark .ee-site .ee-coach-modal-role,
:root[data-theme-mood="dark"] .ee-site .icon-blue,
html.dark .ee-site .icon-blue,
:root[data-theme-mood="dark"] .ee-mobile-drawer .ee-mobile-icon-box,
html.dark .ee-mobile-drawer .ee-mobile-icon-box,
:root[data-theme-mood="dark"] .ee-mobile-drawer .ee-mobile-link:hover,
html.dark .ee-mobile-drawer .ee-mobile-link:hover,
:root[data-theme-mood="dark"] .ee-mobile-drawer .ee-mobile-link.active,
html.dark .ee-mobile-drawer .ee-mobile-link.active {
  color: var(--ee-blue-text);
}

:root[data-theme-mood="dark"] .ee-site .ee-section .ee-pill-badge,
html.dark .ee-site .ee-section .ee-pill-badge,
:root[data-theme-mood="dark"] .ee-site .ee-modal-card .ee-pill-badge,
html.dark .ee-site .ee-modal-card .ee-pill-badge {
  background: rgba(56, 189, 248, 0.14);
  border-color: rgba(56, 189, 248, 0.35);
  color: #7dd3fc;
}

/* Calculator dark results panel & range slider */
:root[data-theme-mood="dark"] .ee-site .ee-calc-results-panel,
html.dark .ee-site .ee-calc-results-panel {
  background: linear-gradient(180deg, #0b1326 0%, #111d38 100%);
}

:root[data-theme-mood="dark"] .ee-site .ee-range-slider,
html.dark .ee-site .ee-range-slider {
  background: #1e293b;
}

/* Quiz dark feedback states */
:root[data-theme-mood="dark"] .ee-site .ee-quiz-opt:hover,
html.dark .ee-site .ee-quiz-opt:hover {
  background: rgba(59, 130, 246, 0.16);
  border-color: #60a5fa;
}

:root[data-theme-mood="dark"] .ee-site .ee-quiz-opt.is-correct,
html.dark .ee-site .ee-quiz-opt.is-correct {
  background: rgba(16, 185, 129, 0.18);
  border-color: #10b981;
  color: #6ee7b7;
}

:root[data-theme-mood="dark"] .ee-site .ee-quiz-opt.is-wrong,
html.dark .ee-site .ee-quiz-opt.is-wrong {
  background: rgba(239, 68, 68, 0.18);
  border-color: #f87171;
  color: #fca5a5;
}

:root[data-theme-mood="dark"] .ee-site .ee-quiz-explanation,
html.dark .ee-site .ee-quiz-explanation {
  background: rgba(30, 58, 138, 0.24);
  border-color: rgba(96, 165, 250, 0.35);
}

:root[data-theme-mood="dark"] .ee-site .ee-quiz-explanation p,
html.dark .ee-site .ee-quiz-explanation p {
  color: #cbd5e1;
}

/* Active toggle buttons in Dark Mode */
:root[data-theme-mood="dark"] .ee-site .ee-quiz-nav-btn.primary,
html.dark .ee-site .ee-quiz-nav-btn.primary,
:root[data-theme-mood="dark"] .ee-site .ee-filter-btn.active,
html.dark .ee-site .ee-filter-btn.active,
:root[data-theme-mood="dark"] .ee-site .ee-billing-btn.active,
html.dark .ee-site .ee-billing-btn.active {
  background: var(--ee-blue);
  color: var(--ee-btn-contrast, #ffffff);
  border-color: var(--ee-blue);
}

/* Program badges in Dark Mode */
:root[data-theme-mood="dark"] .ee-site .pill-blue,
html.dark .ee-site .pill-blue {
  background: rgba(59, 130, 246, 0.2);
  color: #93c5fd;
}

:root[data-theme-mood="dark"] .ee-site .pill-cyan,
html.dark .ee-site .pill-cyan {
  background: rgba(6, 182, 212, 0.2);
  color: #67e8f9;
}

:root[data-theme-mood="dark"] .ee-site .pill-purple,
html.dark .ee-site .pill-purple {
  background: rgba(168, 85, 247, 0.22);
  color: #d8b4fe;
}

:root[data-theme-mood="dark"] .ee-site .pill-amber,
html.dark .ee-site .pill-amber {
  background: rgba(245, 158, 11, 0.2);
  color: #fcd34d;
}

:root[data-theme-mood="dark"] .ee-site .pill-coral,
html.dark .ee-site .pill-coral {
  background: rgba(239, 68, 68, 0.22);
  color: #fca5a5;
}

:root[data-theme-mood="dark"] .ee-site .pill-gold,
html.dark .ee-site .pill-gold {
  background: rgba(234, 179, 8, 0.2);
  color: #fde047;
}

/* Schedule table slots in Dark Mode */
:root[data-theme-mood="dark"] .ee-site .slot-math,
html.dark .ee-site .slot-math {
  background: rgba(37, 99, 235, 0.22);
  color: #93c5fd;
}

:root[data-theme-mood="dark"] .ee-site .slot-verbal,
html.dark .ee-site .slot-verbal {
  background: rgba(217, 119, 6, 0.22);
  color: #fcd34d;
}

:root[data-theme-mood="dark"] .ee-site .slot-live,
html.dark .ee-site .slot-live {
  background: rgba(79, 70, 229, 0.26);
  color: #c7d2fe;
}

:root[data-theme-mood="dark"] .ee-site .slot-test,
html.dark .ee-site .slot-test {
  background: rgba(220, 38, 38, 0.24);
  color: #fca5a5;
}

:root[data-theme-mood="dark"] .ee-site .slot-coach,
html.dark .ee-site .slot-coach {
  background: rgba(5, 150, 105, 0.24);
  color: #6ee7b7;
}

:root[data-theme-mood="dark"] .ee-site .slot-review,
html.dark .ee-site .slot-review {
  background: rgba(147, 51, 234, 0.24);
  color: #d8b4fe;
}

:root[data-theme-mood="dark"] .ee-site .slot-rest,
html.dark .ee-site .slot-rest {
  background: rgba(15, 23, 42, 0.55);
  color: #64748b;
}

/* Coaches, Testimonials, Pricing, Modals & Portaled Drawer in Dark Mode */
:root[data-theme-mood="dark"] .ee-site .ee-coach-img-wrap,
html.dark .ee-site .ee-coach-img-wrap {
  background: #1e293b;
}

:root[data-theme-mood="dark"] .ee-site .ee-coach-stat-pill,
html.dark .ee-site .ee-coach-stat-pill {
  background: rgba(245, 158, 11, 0.16);
  color: #fcd34d;
}

:root[data-theme-mood="dark"] .ee-site .ee-t-gain-pill,
html.dark .ee-site .ee-t-gain-pill {
  background: rgba(16, 185, 129, 0.18);
  color: #6ee7b7;
}

:root[data-theme-mood="dark"] .ee-site .ee-coach-profile-btn,
html.dark .ee-site .ee-coach-profile-btn,
:root[data-theme-mood="dark"] .ee-site .ee-pricing-btn,
html.dark .ee-site .ee-pricing-btn {
  background: #162238;
  border-color: #2c3e5e;
  color: #e2e8f0;
}

:root[data-theme-mood="dark"] .ee-site .ee-coach-profile-btn:hover,
html.dark .ee-site .ee-coach-profile-btn:hover,
:root[data-theme-mood="dark"] .ee-site .ee-pricing-btn:hover,
html.dark .ee-site .ee-pricing-btn:hover {
  background: var(--ee-blue);
  border-color: var(--ee-blue);
  color: var(--ee-btn-contrast, #ffffff);
}

:root[data-theme-mood="dark"] .ee-site .ee-prog-enroll-btn:hover,
html.dark .ee-site .ee-prog-enroll-btn:hover {
  background: var(--ee-blue);
  border-color: var(--ee-blue);
  color: var(--ee-btn-contrast, #ffffff);
}

:root[data-theme-mood="dark"] .ee-site .ee-modal-card,
html.dark .ee-site .ee-modal-card {
  background: #0f172a;
  border: 1px solid #1e293b;
  color: #f1f5f9;
}

:root[data-theme-mood="dark"] .ee-site .ee-modal-close-btn,
html.dark .ee-site .ee-modal-close-btn,
:root[data-theme-mood="dark"] .ee-mobile-drawer .ee-mobile-close-btn,
html.dark .ee-mobile-drawer .ee-mobile-close-btn {
  background: #1e293b;
  border: 1px solid #334155;
  color: #f8fafc;
}

:root[data-theme-mood="dark"] .ee-site .ee-form-group input,
html.dark .ee-site .ee-form-group input,
:root[data-theme-mood="dark"] .ee-site .ee-form-group select,
html.dark .ee-site .ee-form-group select {
  background: #091122;
  border-color: #334155;
  color: #f8fafc;
}

:root[data-theme-mood="dark"] .ee-site .ee-success-details,
html.dark .ee-site .ee-success-details {
  background: #091122;
  border: 1px solid #1e293b;
  color: #e2e8f0;
}

:root[data-theme-mood="dark"] .ee-site .ee-coach-spec-pill,
html.dark .ee-site .ee-coach-spec-pill {
  background: rgba(37, 99, 235, 0.2);
  border-color: rgba(96, 165, 250, 0.35);
}

:root[data-theme-mood="dark"] .ee-site .ee-classroom-banner-section,
html.dark .ee-site .ee-classroom-banner-section,
:root[data-theme-mood="dark"] .ee-site .ee-stats-section,
html.dark .ee-site .ee-stats-section {
  background: #060d1f;
  border-bottom: 1px solid #1e293b;
}

:root[data-theme-mood="dark"] .ee-site .ee-cta-section,
html.dark .ee-site .ee-cta-section {
  background: linear-gradient(135deg, #0b1936 0%, #091329 100%);
  border-top: 1px solid #1e293b;
  border-bottom: 1px solid #1e293b;
}

:root[data-theme-mood="dark"] .ee-site .ee-footer,
html.dark .ee-site .ee-footer {
  background: #040914;
}

/* ==========================================================================
   LIGHT MOOD SUPPORT (HARMONIZED LUMINOUS DAYLIGHT CHROME & SECTIONS)
   ========================================================================== */
:root[data-theme-mood="light"] .ee-site,
:root[data-theme-mood="light"] .demo-canvas .ee-site,
html.light .ee-site,
html.light .demo-canvas .ee-site,
:root[data-theme-mood="light"] .ee-bottom-nav,
html.light .ee-bottom-nav,
:root[data-theme-mood="light"] .ee-mobile-drawer,
html.light .ee-mobile-drawer {
  color-scheme: light;
}

/* Light Mood: Top Announcement Bar */
:root[data-theme-mood="light"] .ee-site .ee-header-wrapper,
html.light .ee-site .ee-header-wrapper {
  background: #ffffff;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .ee-site .ee-top-bar,
html.light .ee-site .ee-top-bar {
  background: #eef4ff;
  color: #0f172a;
  border-bottom: 1px solid #dbeafe;
}

:root[data-theme-mood="light"] .ee-site .ee-top-bar-text,
html.light .ee-site .ee-top-bar-text {
  color: #334155;
}

:root[data-theme-mood="light"] .ee-site .ee-top-bar-text strong,
html.light .ee-site .ee-top-bar-text strong {
  color: #09204a;
}

:root[data-theme-mood="light"] .ee-site .ee-top-bar-sub,
html.light .ee-site .ee-top-bar-sub,
:root[data-theme-mood="light"] .ee-site .ee-top-hotline,
html.light .ee-site .ee-top-hotline {
  color: #475569;
}

:root[data-theme-mood="light"] .ee-site .ee-top-hotline strong,
html.light .ee-site .ee-top-hotline strong,
:root[data-theme-mood="light"] .ee-site .ee-top-bar-btn,
html.light .ee-site .ee-top-bar-btn {
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-top-bar-btn:hover,
html.light .ee-site .ee-top-bar-btn:hover {
  color: var(--ee-blue-hover);
  background: rgba(29, 88, 216, 0.08);
}

/* Light Mood: Main Sticky Navbar */
:root[data-theme-mood="light"] .ee-site .ee-nav,
html.light .ee-site .ee-nav {
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 6px 24px rgba(15, 23, 42, 0.06);
}

:root[data-theme-mood="light"] .ee-site .ee-header-wrapper.scrolled .ee-nav,
html.light .ee-site .ee-header-wrapper.scrolled .ee-nav {
  background: rgba(255, 255, 255, 0.98);
  border-bottom-color: #cbd5e1;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.1);
}

:root[data-theme-mood="light"] .ee-site .ee-brand-title,
html.light .ee-site .ee-brand-title {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-highlight,
html.light .ee-site .ee-highlight {
  background: linear-gradient(135deg, var(--ee-blue) 0%, #0e7490 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

:root[data-theme-mood="light"] .ee-site .ee-brand-sub,
html.light .ee-site .ee-brand-sub {
  color: #0e7490;
}

:root[data-theme-mood="light"] .ee-site .ee-nav-link,
html.light .ee-site .ee-nav-link {
  color: #334155;
}

:root[data-theme-mood="light"] .ee-site .ee-nav-link:hover,
html.light .ee-site .ee-nav-link:hover {
  color: #051430;
  background: #f1f5f9;
}

:root[data-theme-mood="light"] .ee-site .ee-nav-link.active,
html.light .ee-site .ee-nav-link.active {
  color: var(--ee-blue);
  background: var(--ee-blue-light);
}

:root[data-theme-mood="light"] .ee-site .ee-nav-indicator,
html.light .ee-site .ee-nav-indicator {
  background: var(--ee-blue);
  box-shadow: 0 0 8px rgba(29, 88, 216, 0.35);
}

:root[data-theme-mood="light"] .ee-site .ee-nav-phone,
html.light .ee-site .ee-nav-phone {
  color: #334155;
  background: #f8fafc;
  border-color: #cbd5e1;
}

:root[data-theme-mood="light"] .ee-site .ee-nav-phone:hover,
html.light .ee-site .ee-nav-phone:hover {
  color: var(--ee-blue);
  border-color: var(--ee-blue);
}

/* Light Mood: Mobile Top Mini-Header & Portaled Bottom Nav */
:root[data-theme-mood="light"] .ee-site .ee-mobile-top-header,
html.light .ee-site .ee-mobile-top-header {
  background: rgba(255, 255, 255, 0.96);
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .ee-bottom-nav,
html.light .ee-bottom-nav {
  background: rgba(255, 255, 255, 0.98);
  border-top: 1px solid #e2e8f0;
  box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.08);
}

:root[data-theme-mood="light"] .ee-bottom-nav .ee-bottom-nav-item,
html.light .ee-bottom-nav .ee-bottom-nav-item,
:root[data-theme-mood="light"] .ee-bottom-nav .ee-bottom-icon,
html.light .ee-bottom-nav .ee-bottom-icon,
:root[data-theme-mood="light"] .ee-bottom-nav .ee-bottom-label,
html.light .ee-bottom-nav .ee-bottom-label {
  color: #64748b;
}

:root[data-theme-mood="light"] .ee-bottom-nav .ee-bottom-nav-item.active,
html.light .ee-bottom-nav .ee-bottom-nav-item.active,
:root[data-theme-mood="light"] .ee-bottom-nav .ee-bottom-nav-item.active .ee-bottom-icon,
html.light .ee-bottom-nav .ee-bottom-nav-item.active .ee-bottom-icon,
:root[data-theme-mood="light"] .ee-bottom-nav .ee-bottom-nav-item.active .ee-bottom-label,
html.light .ee-bottom-nav .ee-bottom-nav-item.active .ee-bottom-label {
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-bottom-nav .ee-bottom-nav-item.active::before,
html.light .ee-bottom-nav .ee-bottom-nav-item.active::before {
  background: var(--ee-blue);
  box-shadow: 0 2px 8px rgba(29, 88, 216, 0.4);
}

/* Light Mood: Luminous Daylight Hero Section */
:root[data-theme-mood="light"] .ee-site .ee-hero-section,
html.light .ee-site .ee-hero-section {
  background: radial-gradient(circle at 78% 18%, rgba(29, 88, 216, 0.1) 0%, rgba(6, 182, 212, 0.07) 34%, transparent 65%),
              linear-gradient(180deg, #f0f6ff 0%, #ffffff 56%, #f8fafc 100%);
  color: #0f172a;
  border-bottom: 1px solid #e2e8f0;
}

:root[data-theme-mood="light"] .ee-site .ee-hero-ambient-glow.glow-1,
html.light .ee-site .ee-hero-ambient-glow.glow-1 {
  background: rgba(29, 88, 216, 0.12);
}

:root[data-theme-mood="light"] .ee-site .ee-hero-ambient-glow.glow-2,
html.light .ee-site .ee-hero-ambient-glow.glow-2 {
  background: rgba(6, 182, 212, 0.1);
}

:root[data-theme-mood="light"] .ee-site .ee-hero-grid-pattern,
html.light .ee-site .ee-hero-grid-pattern {
  background-image: radial-gradient(rgba(15, 23, 42, 0.08) 1.2px, transparent 1.2px);
  opacity: 0.7;
}

:root[data-theme-mood="light"] .ee-site .ee-hero-track-bar,
html.light .ee-site .ee-hero-track-bar {
  background: rgba(255, 255, 255, 0.88);
  border-color: #dbeafe;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .ee-site .ee-track-bar-label,
html.light .ee-site .ee-track-bar-label {
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-track-tab,
html.light .ee-site .ee-track-tab {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #334155;
}

:root[data-theme-mood="light"] .ee-site .ee-track-tab:hover,
html.light .ee-site .ee-track-tab:hover {
  background: #eff6ff;
  border-color: #93c5fd;
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-track-tab.active,
html.light .ee-site .ee-track-tab.active {
  background: var(--ee-blue);
  border-color: var(--ee-blue);
  color: var(--ee-btn-contrast, #ffffff);
  box-shadow: 0 6px 16px rgba(29, 88, 216, 0.25);
}

:root[data-theme-mood="light"] .ee-site .ee-tab-badge,
html.light .ee-site .ee-tab-badge {
  background: rgba(29, 88, 216, 0.12);
  color: var(--ee-blue);
  border-color: rgba(29, 88, 216, 0.25);
}

:root[data-theme-mood="light"] .ee-site .ee-track-tab.active .ee-tab-badge,
html.light .ee-site .ee-track-tab.active .ee-tab-badge {
  background: rgba(255, 255, 255, 0.22);
  color: var(--ee-btn-contrast, #ffffff);
  border-color: rgba(255, 255, 255, 0.35);
}

:root[data-theme-mood="light"] .ee-site .ee-tab-badge.gold,
html.light .ee-site .ee-tab-badge.gold {
  background: #fef3c7;
  color: #b45309;
  border-color: #fcd34d;
}

:root[data-theme-mood="light"] .ee-site .ee-hero-section .ee-pill-badge,
html.light .ee-site .ee-hero-section .ee-pill-badge {
  background: var(--ee-blue-light);
  border-color: var(--ee-border-blue);
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-hero-title,
html.light .ee-site .ee-hero-title {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-hero-gradient-text,
html.light .ee-site .ee-hero-gradient-text {
  background: linear-gradient(135deg, var(--ee-blue) 0%, #0e7490 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

:root[data-theme-mood="light"] .ee-site .ee-hero-sub-headline,
html.light .ee-site .ee-hero-sub-headline {
  color: #b45309;
}

:root[data-theme-mood="light"] .ee-site .ee-hero-desc,
html.light .ee-site .ee-hero-desc {
  color: #475569;
}

:root[data-theme-mood="light"] .ee-site .ee-feature-tag,
html.light .ee-site .ee-feature-tag {
  background: #ffffff;
  border-color: #cbd5e1;
  color: #0f172a;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
}

:root[data-theme-mood="light"] .ee-site .ee-hero-calc-btn,
html.light .ee-site .ee-hero-calc-btn {
  background: #ffffff;
  border-color: #cbd5e1;
  color: #09204a;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
}

:root[data-theme-mood="light"] .ee-site .ee-hero-calc-btn:hover,
html.light .ee-site .ee-hero-calc-btn:hover {
  background: var(--ee-blue-light);
  border-color: var(--ee-blue);
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-avatar-img,
html.light .ee-site .ee-avatar-img {
  border-color: #ffffff;
}

:root[data-theme-mood="light"] .ee-site .ee-rating-val,
html.light .ee-site .ee-rating-val {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-trust-sub,
html.light .ee-site .ee-trust-sub {
  color: #475569;
}

/* Light Mood: Elevated Frosted-White Hero HUD Card */
:root[data-theme-mood="light"] .ee-site .ee-hud-card,
html.light .ee-site .ee-hud-card {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  box-shadow: 0 24px 54px rgba(15, 23, 42, 0.12), 0 4px 14px rgba(29, 88, 216, 0.08);
}

:root[data-theme-mood="light"] .ee-site .ee-hud-top-bar,
html.light .ee-site .ee-hud-top-bar {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-status-badge,
html.light .ee-site .ee-hud-status-badge {
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-hud-engine-tag,
html.light .ee-site .ee-hud-engine-tag {
  color: #64748b;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-gradient-veil,
html.light .ee-site .ee-hud-gradient-veil {
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.02) 0%, rgba(15, 23, 42, 0.42) 100%);
}

:root[data-theme-mood="light"] .ee-site .ee-hud-verify-tag,
html.light .ee-site .ee-hud-verify-tag {
  background: rgba(255, 255, 255, 0.94);
  border-color: #cbd5e1;
  color: #051430;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.12);
}

:root[data-theme-mood="light"] .ee-site .ee-hud-metrics-dashboard,
html.light .ee-site .ee-hud-metrics-dashboard {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-stat-box,
html.light .ee-site .ee-hud-stat-box {
  background: #ffffff;
  border-color: #e2e8f0;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-stat-box.target,
html.light .ee-site .ee-hud-stat-box.target {
  background: var(--ee-blue-light);
  border-color: var(--ee-border-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-hud-label,
html.light .ee-site .ee-hud-label,
:root[data-theme-mood="light"] .ee-site .ee-meter-info,
html.light .ee-site .ee-meter-info {
  color: #475569;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-val.baseline,
html.light .ee-site .ee-hud-val.baseline {
  color: #334155;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-val.target,
html.light .ee-site .ee-hud-val.target,
:root[data-theme-mood="light"] .ee-site .ee-arrow-icon,
html.light .ee-site .ee-arrow-icon,
:root[data-theme-mood="light"] .ee-site .ee-meter-pct,
html.light .ee-site .ee-meter-pct {
  color: var(--ee-blue);
  text-shadow: none;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-percentile,
html.light .ee-site .ee-hud-percentile {
  color: #047857;
}

:root[data-theme-mood="light"] .ee-site .ee-delta-badge,
html.light .ee-site .ee-delta-badge {
  background: #ecfdf5;
  color: #047857;
  border-color: #6ee7b7;
}

:root[data-theme-mood="light"] .ee-site .ee-meter-track,
html.light .ee-site .ee-meter-track {
  background: #e2e8f0;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-coach-bar,
html.light .ee-site .ee-hud-coach-bar {
  background: #ffffff;
}

:root[data-theme-mood="light"] .ee-site .ee-coach-name-row strong,
html.light .ee-site .ee-coach-name-row strong {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-coach-name-row small,
html.light .ee-site .ee-coach-name-row small {
  color: #64748b;
}

:root[data-theme-mood="light"] .ee-site .ee-coach-cred,
html.light .ee-site .ee-coach-cred {
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-coach-quick-btn,
html.light .ee-site .ee-coach-quick-btn {
  background: var(--ee-blue-light);
  border-color: var(--ee-border-blue);
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-coach-quick-btn:hover,
html.light .ee-site .ee-coach-quick-btn:hover {
  background: var(--ee-blue);
  color: var(--ee-btn-contrast, #ffffff);
  box-shadow: 0 4px 12px rgba(29, 88, 216, 0.25);
}

:root[data-theme-mood="light"] .ee-site .ee-hud-acceptance-pill,
html.light .ee-site .ee-hud-acceptance-pill {
  background: #f1f5f9;
  border-top: 1px solid #e2e8f0;
  color: #334155;
}

:root[data-theme-mood="light"] .ee-site .ee-hud-acceptance-pill strong,
html.light .ee-site .ee-hud-acceptance-pill strong {
  color: #b45309;
}

:root[data-theme-mood="light"] .ee-site .ee-hero-uni-strip,
html.light .ee-site .ee-hero-uni-strip {
  border-top-color: #e2e8f0;
}

:root[data-theme-mood="light"] .ee-site .ee-uni-label,
html.light .ee-site .ee-uni-label,
:root[data-theme-mood="light"] .ee-site .ee-uni-chip,
html.light .ee-site .ee-uni-chip {
  color: #475569;
}

:root[data-theme-mood="light"] .ee-site .ee-uni-chip:hover,
html.light .ee-site .ee-uni-chip:hover {
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-uni-dot,
html.light .ee-site .ee-uni-dot {
  color: #cbd5e1;
}

/* Light Mood: Proof Stats Ribbon */
:root[data-theme-mood="light"] .ee-site .ee-stats-section,
html.light .ee-site .ee-stats-section {
  background: #eef5ff;
  color: #051430;
  border-top: 2px solid var(--ee-blue);
  border-bottom: 1px solid #dbeafe;
}

:root[data-theme-mood="light"] .ee-site .ee-stat-number,
html.light .ee-site .ee-stat-number {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-stat-label,
html.light .ee-site .ee-stat-label {
  color: #475569;
}

/* Light Mood: Adaptive Classroom Banner */
:root[data-theme-mood="light"] .ee-site .ee-classroom-banner-section,
html.light .ee-site .ee-classroom-banner-section {
  background: linear-gradient(135deg, #eef5ff 0%, #f8fafc 100%);
  color: #0f172a;
  border-top: 1px solid #dbeafe;
  border-bottom: 1px solid #dbeafe;
}

:root[data-theme-mood="light"] .ee-site .ee-classroom-image-wrap,
html.light .ee-site .ee-classroom-image-wrap {
  border-color: #cbd5e1;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
}

:root[data-theme-mood="light"] .ee-site .ee-pill-badge.gold-badge,
html.light .ee-site .ee-pill-badge.gold-badge {
  background: #fef3c7;
  border-color: #fcd34d;
  color: #b45309;
}

:root[data-theme-mood="light"] .ee-site .ee-classroom-title,
html.light .ee-site .ee-classroom-title,
:root[data-theme-mood="light"] .ee-site .ee-perk-item strong,
html.light .ee-site .ee-perk-item strong {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-classroom-desc,
html.light .ee-site .ee-classroom-desc,
:root[data-theme-mood="light"] .ee-site .ee-perk-item p,
html.light .ee-site .ee-perk-item p {
  color: #475569;
}

/* Light Mood: Final CTA Banner */
:root[data-theme-mood="light"] .ee-site .ee-cta-section,
html.light .ee-site .ee-cta-section {
  background: linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%);
  color: #051430;
  border-top: 1px solid #bfdbfe;
  border-bottom: 1px solid #bfdbfe;
}

:root[data-theme-mood="light"] .ee-site .ee-cta-badge,
html.light .ee-site .ee-cta-badge {
  background: #ffffff;
  color: var(--ee-blue);
  border: 1px solid #bfdbfe;
  box-shadow: 0 6px 18px rgba(29, 88, 216, 0.12);
}

:root[data-theme-mood="light"] .ee-site .ee-cta-text h2,
html.light .ee-site .ee-cta-text h2 {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-cta-text p,
html.light .ee-site .ee-cta-text p {
  color: #334155;
}

/* Light Mood: Editorial Footer */
:root[data-theme-mood="light"] .ee-site .ee-footer,
html.light .ee-site .ee-footer {
  background: #f8fafc;
  color: #0f172a;
  border-top: 1px solid #e2e8f0;
}

:root[data-theme-mood="light"] .ee-site .ee-brand-footer,
html.light .ee-site .ee-brand-footer,
:root[data-theme-mood="light"] .ee-site .ee-footer-col h4,
html.light .ee-site .ee-footer-col h4 {
  color: #051430;
}

:root[data-theme-mood="light"] .ee-site .ee-footer-tagline,
html.light .ee-site .ee-footer-tagline,
:root[data-theme-mood="light"] .ee-site .ee-footer-contact,
html.light .ee-site .ee-footer-contact,
:root[data-theme-mood="light"] .ee-site .ee-footer-col a,
html.light .ee-site .ee-footer-col a,
:root[data-theme-mood="light"] .ee-site .ee-footer-newsletter-col p,
html.light .ee-site .ee-footer-newsletter-col p {
  color: #475569;
}

:root[data-theme-mood="light"] .ee-site .ee-footer-col a:hover,
html.light .ee-site .ee-footer-col a:hover {
  color: var(--ee-blue);
}

:root[data-theme-mood="light"] .ee-site .ee-newsletter-form input,
html.light .ee-site .ee-newsletter-form input {
  background: #ffffff;
  border-color: #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .ee-site .ee-newsletter-form input::placeholder,
html.light .ee-site .ee-newsletter-form input::placeholder {
  color: #94a3b8;
}

:root[data-theme-mood="light"] .ee-site .ee-footer-bottom,
html.light .ee-site .ee-footer-bottom {
  border-top-color: #e2e8f0;
  color: #64748b;
}

:root[data-theme-mood="light"] .ee-site .ee-bottom-links a,
html.light .ee-site .ee-bottom-links a {
  color: #475569;
}

:root[data-theme-mood="light"] .ee-site .ee-bottom-links a:hover,
html.light .ee-site .ee-bottom-links a:hover {
  color: var(--ee-blue);
}

/* ==========================================================================
   CUSTOM BACKGROUND MODE SUPPORT
   ========================================================================== */
:root[data-theme-bg-mode="custom"] .ee-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .ee-site,
:root[data-theme-bg-mode="custom"] .ee-bottom-nav,
:root[data-theme-bg-mode="custom"] .ee-mobile-drawer {
  --ee-card-bg: var(--theme-bg-card, var(--theme-bg-surface, #ffffff));
  --ee-bg-soft: var(--theme-bg-surface, var(--theme-bg-base, #f8fafc));
  --ee-border: var(--theme-border, #e2e8f0);
  --ee-text-main: var(--theme-text-primary, #0f172a);
  --ee-text-muted: var(--theme-text-secondary, #475569);
  --ee-text-light: var(--theme-text-muted, #64748b);
}

:root[data-theme-bg-mode="custom"] .ee-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .ee-site {
  background-color: var(--theme-bg-base, var(--ee-card-bg));
  color: var(--theme-text-primary, var(--ee-text-main));
}

:root[data-theme-bg-mode="custom"] .ee-site .soft-bg {
  background: var(--theme-bg-surface, var(--ee-bg-soft));
}

:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ee-site .ee-hero-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ee-site .ee-stats-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ee-site .ee-classroom-banner-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ee-site .ee-cta-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ee-site .ee-footer {
  background: var(--theme-bg-surface, var(--theme-bg-base));
}

:root[data-theme-bg-mode="custom"][data-theme-mood="dark"] .ee-site .ee-hero-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="dark"] .ee-site .ee-stats-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="dark"] .ee-site .ee-classroom-banner-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="dark"] .ee-site .ee-cta-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="dark"] .ee-site .ee-footer {
  background: var(--theme-bg-base, #070d1a);
}

:root[data-theme-bg-mode="custom"][data-theme-mood="dark"] .ee-site .ee-calc-results-panel {
  background: var(--theme-bg-surface, #0b1326);
}

/* Preset Accent + Dark Mood Synergy */
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .ee-site,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .demo-canvas .ee-site,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .ee-bottom-nav,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .ee-mobile-drawer {
  --ee-blue-text: color-mix(in srgb, var(--theme-accent-primary, #60a5fa) 78%, #ffffff);
  --ee-blue-light: color-mix(in srgb, var(--theme-accent-primary, #2563eb) 22%, transparent);
  --ee-cyan-dark: color-mix(in srgb, var(--theme-accent-secondary, var(--theme-accent-primary, #38bdf8)) 82%, #ffffff);
  --ee-border-blue: color-mix(in srgb, var(--theme-accent-primary, #38bdf8) 42%, transparent);
}
`;
