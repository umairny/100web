import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Award,
  Baby,
  BookOpen,
  Calculator,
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
  Globe,
  GraduationCap,
  Heart,
  HeartHandshake,
  HelpCircle,
  Home,
  Laptop,
  Layers,
  Leaf,
  LineChart,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Mic,
  Music,
  Paintbrush,
  Palette,
  Phone,
  Play,
  Puzzle,
  RotateCcw,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
  UserCheck,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";

// Photo Assets (Authentic High-Resolution Preschool Assets)
import heroChildImg from "../../assets/optimized/education/scholarspring/hero-child.jpg";
import heroClassImg from "../../assets/optimized/education/scholarspring/hero-class.jpg";
import heroKidsImg from "../../assets/optimized/education/scholarspring/hero-kids.jpg";
import programToddlerImg from "../../assets/optimized/education/scholarspring/program-toddler.jpg";
import programPreschoolImg from "../../assets/optimized/education/scholarspring/program-preschool.jpg";
import programPrekImg from "../../assets/optimized/education/scholarspring/program-prek.jpg";
import programEnrichmentImg from "../../assets/optimized/education/scholarspring/program-enrichment.jpg";
import teacherOliviaImg from "../../assets/optimized/education/scholarspring/teacher-olivia.jpg";
import teacherSophiaImg from "../../assets/optimized/education/scholarspring/teacher-sophia.jpg";
import teacherAishaImg from "../../assets/optimized/education/scholarspring/teacher-aisha.jpg";
import teacherDanielImg from "../../assets/optimized/education/scholarspring/teacher-daniel.jpg";
import familyMartinezImg from "../../assets/optimized/education/scholarspring/family-martinez.jpg";
import familyJohnsonImg from "../../assets/optimized/education/scholarspring/family-johnson.jpg";
import familyPatelImg from "../../assets/optimized/education/scholarspring/family-patel.jpg";
import bannerPaintedHandsImg from "../../assets/optimized/education/scholarspring/banner-painted-hands.jpg";

// Multi-Color Flower Logo Icon
function ScholarFlowerLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="5" fill="#f59e0b" />
      <circle cx="18" cy="7" r="4.5" fill="#38bdf8" />
      <circle cx="26" cy="11" r="4.5" fill="#fb7185" />
      <circle cx="28" cy="20" r="4.5" fill="#fb923c" />
      <circle cx="23" cy="28" r="4.5" fill="#34d399" />
      <circle cx="13" cy="28" r="4.5" fill="#818cf8" />
      <circle cx="8" cy="20" r="4.5" fill="#fb7185" />
      <circle cx="10" cy="11" r="4.5" fill="#fbbf24" />
    </svg>
  );
}

// Programs Dataset
const programsList = [
  {
    id: "toddlers",
    title: "Toddlers",
    age: "18 – 36 Months",
    desc: "Building trust, sensory exploration, and loving routine in a secure play space.",
    img: programToddlerImg,
    colorClass: "card-mint",
    badge: "1:4 Ratio",
    highlights: [
      "Sensory exploration & texture stations",
      "Gentle predictable routine building",
      "First words, songs & language games",
      "Loving potty training & independence support",
    ],
  },
  {
    id: "preschool",
    title: "Preschool",
    age: "3 – 4 Years",
    desc: "Fostering curiosity, empathy, friendships, and early phonemic awareness through play.",
    img: programPreschoolImg,
    colorClass: "card-amber",
    badge: "1:6 Ratio",
    highlights: [
      "Foundational letter, shape & number play",
      "Collaborative art, cutting & story circles",
      "Social sharing & emotional self-regulation",
      "Daily outdoor nature discovery & garden play",
    ],
  },
  {
    id: "pre-k",
    title: "Pre-K",
    age: "4 – 5 Years",
    desc: "Preparing confident kindergarten learners with phonics, early math, and STEM problem solving.",
    img: programPrekImg,
    colorClass: "card-blue",
    badge: "Kindergarten Prep",
    highlights: [
      "Early phonics, sight words & handwriting readiness",
      "STEM investigations & mathematical patterns",
      "Self-advocacy, turn-taking & executive functioning",
      "Smooth transition plans for elementary kindergarten",
    ],
  },
  {
    id: "enrichment",
    title: "Enrichment",
    age: "Ages 2 – 5",
    desc: "Music rhythm, Little Scientists lab, mindfulness yoga, and dual-language discovery.",
    img: programEnrichmentImg,
    colorClass: "card-pink",
    badge: "Specialty Tracks",
    highlights: [
      "Orff rhythm instruments & singing circle",
      "Hands-on Little Scientists sensory experiments",
      "Junior mindfulness, stretching & yoga play",
      "Spanish immersion songs and cultural rhymes",
    ],
  },
];

// Interactive Campus Spaces
const campusSpaces = [
  {
    id: "montessori-atelier",
    title: "Sensory & Montessori Atelier",
    tagline: "Natural materials & fine-motor exploration",
    description:
      "Designed with low wooden shelves, tactile natural materials, and child-safe manipulatives that foster independent discovery, problem-solving, and joyful curiosity.",
    img: programToddlerImg,
    features: [
      "Child-height wooden shelves",
      "Natural wooden blocks & puzzles",
      "Tactile sensory basins",
      "Self-selected activity trays",
    ],
  },
  {
    id: "literacy-nook",
    title: "Story & Literacy Reading Nook",
    tagline: "Cozy spaces for blooming book lovers",
    description:
      "A warm, cushioned sanctuary lined with hundreds of diverse picture books, phonetic games, and soft storytelling cushions where children develop a lifelong love for reading.",
    img: heroClassImg,
    features: [
      "500+ curated early reader books",
      "Soft reading circle rugs & plush pillows",
      "Puppet theater for creative retelling",
      "Daily educator-guided story circles",
    ],
  },
  {
    id: "creative-studio",
    title: "Creative Arts & Rhythm Studio",
    tagline: "Expressive painting, crafts & musical movement",
    description:
      "Equipped with standing easels, non-toxic washable paints, natural sculpting dough, and child-sized percussion instruments where self-expression and imagination come to life.",
    img: programEnrichmentImg,
    features: [
      "Double-sided child art easels",
      "Orff percussion & rhythm instruments",
      "Washable sensory finger-painting station",
      "Daily music & movement circles",
    ],
  },
  {
    id: "outdoor-garden",
    title: "Nature Discovery & Play Garden",
    tagline: "Fresh air, gross-motor fun & mini gardens",
    description:
      "A private, securely fenced green playground featuring sensory herb planter boxes, soft-landing play structures, tricycle discovery paths, and shaded picnic spaces.",
    img: heroKidsImg,
    features: [
      "Organic sensory herb & vegetable beds",
      "Padded soft-fall turf and shade sails",
      "Trike and push-car discovery loop",
      "Mud kitchen & sand discovery area",
    ],
  },
];

// Teachers Dataset
const teachersList = [
  {
    name: "Ms. Olivia",
    role: "Lead Toddler Teacher",
    exp: "10+ years experience",
    creds: "B.A. Early Childhood Education, CDA Certified",
    quote: "Building secure trust, nurturing early curiosity, and showering every toddler with warmth.",
    img: teacherOliviaImg,
    color: "#22c55e",
  },
  {
    name: "Ms. Sophia",
    role: "Preschool Lead Educator",
    exp: "8+ years experience",
    creds: "M.Ed. Curriculum & Instruction",
    quote: "Growing independence, empathy, and social confidence through hands-on creative play.",
    img: teacherSophiaImg,
    color: "#f59e0b",
  },
  {
    name: "Ms. Aisha",
    role: "Pre-K & Kindergarten Prep Lead",
    exp: "11+ years experience",
    creds: "State Certified ECE Specialist, Phonics Master",
    quote: "I empower our pre-kindergarten learners to step into elementary school confident, curious, and excited.",
    img: teacherAishaImg,
    color: "#06b6d4",
  },
  {
    name: "Mr. Daniel",
    role: "Enrichment & Music Specialist",
    exp: "9+ years experience",
    creds: "B.M. Music Education, Orff Schulwerk Certified",
    quote: "Bringing musical joy, rhythm, and big smiles into every child's preschool day.",
    img: teacherDanielImg,
    color: "#3b82f6",
  },
];

// Schedules by Track
const scheduleTracks: Record<string, { time: string; title: string; desc: string; icon: any; color: string }[]> = {
  preschool: [
    { time: "7:30 - 8:30 AM", title: "Early Arrival & Choice Time", desc: "Warm welcomes, quiet table toys & sensory puzzles", icon: Sun, color: "text-amber" },
    { time: "8:30 - 9:15 AM", title: "Morning Circle & Songs", desc: "Community greeting, calendar song, and daily story introduction", icon: Users, color: "text-blue" },
    { time: "9:15 - 10:15 AM", title: "Discovery Learning Centers", desc: "Small-group literacy, math blocks, and science exploration", icon: Puzzle, color: "text-teal" },
    { time: "10:15 - 10:45 AM", title: "Organic Snack & Table Talk", desc: "Fresh organic fruits, whole grain snacks & conversational skills", icon: Leaf, color: "text-green" },
    { time: "10:45 - 11:45 AM", title: "Outdoor Garden Play", desc: "Fresh air, gross-motor climbing, tricycle loop & sandbox", icon: Sparkles, color: "text-orange" },
    { time: "11:45 AM - 12:30 PM", title: "Phonics & Story Immersion", desc: "Interactive read-alouds, rhyming games & vocabulary expansion", icon: BookOpen, color: "text-purple" },
    { time: "12:30 - 1:15 PM", title: "Healthy Lunch", desc: "Family-style nutritious dining and table manners practice", icon: Heart, color: "text-pink" },
    { time: "1:15 - 2:30 PM", title: "Rest & Recharging Quiet Time", desc: "Soothing lullabies, cozy mats, and quiet book reading", icon: Clock, color: "text-indigo" },
    { time: "2:30 - 3:15 PM", title: "Creative Arts & Atelier", desc: "Finger paints, easel art, clay modeling & sensory crafts", icon: Palette, color: "text-red" },
    { time: "3:15 - 3:30 PM", title: "Closing Reflection & Pickup", desc: "Celebration of daily wins, hugs & parent updates", icon: Smile, color: "text-pink" },
  ],
  toddler: [
    { time: "7:30 - 8:45 AM", title: "Gentle Welcome & Free Play", desc: "Cuddles, soft toys, and gentle transition into the classroom", icon: Sun, color: "text-amber" },
    { time: "8:45 - 9:15 AM", title: "Toddler Song Circle", desc: "Fingerplays, sensory shakers, and simple nursery rhymes", icon: Users, color: "text-blue" },
    { time: "9:15 - 10:00 AM", title: "Sensory Explorations", desc: "Soft blocks, tactile water tables, and texture matching", icon: Puzzle, color: "text-teal" },
    { time: "10:00 - 10:30 AM", title: "Nourishing Morning Snack", desc: "Organic fruit slices, gentle motor cup practice", icon: Leaf, color: "text-green" },
    { time: "10:30 - 11:30 AM", title: "Toddler Turf Playground", desc: "Low slides, push carts, and balance grass area", icon: Sparkles, color: "text-orange" },
    { time: "11:30 AM - 12:15 PM", title: "Toddler Lunch & Story", desc: "Supported eating, warm wipes, and cozy board books", icon: BookOpen, color: "text-purple" },
    { time: "12:15 - 2:30 PM", title: "Peaceful Naptime", desc: "Soft sound machines, dimmed lights, and restful slumber", icon: Clock, color: "text-indigo" },
    { time: "2:30 - 3:30 PM", title: "Wake-up & Fine Motor Games", desc: "Diaper/potty routines, shape sorters, and cheerful goodbyes", icon: Smile, color: "text-pink" },
  ],
  extended: [
    { time: "3:30 - 4:15 PM", title: "Afternoon Snack & Movement", desc: "Energizing healthy crunch & music movement dance party", icon: Zap, color: "text-amber" },
    { time: "4:15 - 5:15 PM", title: "Enrichment Clubs & STEM", desc: "Junior science experiments, Spanish song circle, or yoga", icon: Puzzle, color: "text-teal" },
    { time: "5:15 - 5:45 PM", title: "Sunset Outdoor Games", desc: "Parachute games, bubble fun, and free cooperative play", icon: Sparkles, color: "text-orange" },
    { time: "5:45 - 6:00 PM", title: "Quiet Centers & Late Pickup", desc: "Puzzles, drawing, and parent reunion with daily report", icon: Smile, color: "text-pink" },
  ],
};

// FAQs Dataset
const faqsList = [
  {
    q: "What are your hours of operation?",
    a: "ScholarSpring Preschool is open Monday through Friday from 7:00 AM to 6:00 PM. We offer flexible core preschool hours (8:30 AM – 3:30 PM) as well as early bird (from 7:00 AM) and extended after-care (until 6:00 PM).",
  },
  {
    q: "Do you offer part-time programs?",
    a: "Yes! We offer flexible 2-day (Tues/Thurs), 3-day (Mon/Wed/Fri), and full-time 5-day schedules to suit every family's work and home routines.",
  },
  {
    q: "What is your teacher-to-child ratio?",
    a: "We maintain industry-leading low ratios: 1:4 for Toddlers, 1:6 for Preschool, and 1:8 for Pre-K, ensuring every child receives individualized love, care, and developmental attention.",
  },
  {
    q: "How do you handle illness, sanitation, and campus security?",
    a: "We follow rigorous pediatric healthcare standards. Classrooms and toys are sanitized throughout the day with eco-friendly products. Our campus features keypad-controlled biometric check-in, 24/7 security surveillance, and 100% CPR/First-Aid certified staff.",
  },
  {
    q: "Are organic snacks and meals included in tuition?",
    a: "Yes! All organic morning and afternoon snacks, pure filtered water, and milk are included. We accommodate all nut-free, dairy-free, vegetarian, and allergy requirements with meticulous care.",
  },
  {
    q: "Is tuition assistance or sibling discount available?",
    a: "Yes, ScholarSpring offers a 10% sibling discount on the second child, need-based tuition assistance, and actively accepts state childcare subsidy vouchers.",
  },
];

export function ScholarSpring() {
  // Navigation & Scroll
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#top");

  // Modal States
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<any | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Interactive Spaces Tab State
  const [activeSpaceIndex, setActiveSpaceIndex] = useState(0);

  // Interactive Schedule Track State
  const [activeScheduleTrack, setActiveScheduleTrack] = useState<"preschool" | "toddler" | "extended">("preschool");

  // Interactive Tuition Calculator State
  const [calcTier, setCalcTier] = useState<"preschool" | "toddler" | "prek">("preschool");
  const [calcDays, setCalcDays] = useState<2 | 3 | 5>(5);
  const [calcHours, setCalcHours] = useState<"core" | "extended">("core");
  const [siblingDiscount, setSiblingDiscount] = useState(false);

  // Form State
  const [tourForm, setTourForm] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    childAge: "Preschool (3 – 4 Years)",
    tourDate: "Tomorrow Morning (9:30 AM)",
    startTerm: "Fall 2026 (September Start)",
    notes: "",
  });

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Calculate Tuition with Sibling Discount & Savings breakdown
  const getTuitionData = () => {
    const baseRates: Record<string, Record<number, { core: number; extended: number }>> = {
      toddler: {
        2: { core: 780, extended: 980 },
        3: { core: 1050, extended: 1280 },
        5: { core: 1420, extended: 1690 },
      },
      preschool: {
        2: { core: 720, extended: 910 },
        3: { core: 960, extended: 1180 },
        5: { core: 1290, extended: 1550 },
      },
      prek: {
        2: { core: 720, extended: 910 },
        3: { core: 920, extended: 1140 },
        5: { core: 1250, extended: 1490 },
      },
    };

    const base = baseRates[calcTier][calcDays][calcHours];
    const final = siblingDiscount ? Math.round(base * 0.9) : base;
    const savings = base - final;
    return { base, final, savings };
  };

  const tuitionData = getTuitionData();

  // Scrollspy & sticky listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);

      const sections = ["top", "about", "campus", "programs", "curriculum", "tuition", "teachers", "schedule", "enrollment", "faq"];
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
        if (isTourOpen) setIsTourOpen(false);
        if (isEnrollOpen) setIsEnrollOpen(false);
        if (selectedProgram) setSelectedProgram(null);
      }
    };

    if (mobileMenuOpen || isTourOpen || isEnrollOpen || selectedProgram) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, isTourOpen, isEnrollOpen, selectedProgram]);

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

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setIsTourOpen(false);
      setIsEnrollOpen(false);
    }, 2800);
  };

  return (
    <main className="ss-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Sticky Header Navbar */}
      <header className={`ss-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="ss-wrap ss-nav-inner">
          {/* Logo */}
          <a
            href="#top"
            className="ss-brand"
            onClick={(e) => handleNavClick(e, "#top")}
            aria-label="ScholarSpring Preschool Home"
          >
            <ScholarFlowerLogo size={36} />
            <div className="ss-brand-text">
              <span className="ss-brand-title">ScholarSpring</span>
              <span className="ss-brand-sub">Preschool & Nursery</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="ss-nav-links">
            <a href="#about" className={`ss-nav-link ${activeNav === "#about" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#about")}>
              About
            </a>
            <a href="#campus" className={`ss-nav-link ${activeNav === "#campus" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#campus")}>
              Campus
            </a>
            <a href="#programs" className={`ss-nav-link ${activeNav === "#programs" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#programs")}>
              Programs
            </a>
            <a href="#curriculum" className={`ss-nav-link ${activeNav === "#curriculum" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#curriculum")}>
              Curriculum
            </a>
            <a href="#tuition" className={`ss-nav-link ${activeNav === "#tuition" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#tuition")}>
              Tuition
            </a>
            <a href="#teachers" className={`ss-nav-link ${activeNav === "#teachers" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#teachers")}>
              Teachers
            </a>
            <a href="#schedule" className={`ss-nav-link ${activeNav === "#schedule" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#schedule")}>
              Schedule
            </a>
            <a href="#faq" className={`ss-nav-link ${activeNav === "#faq" ? "active" : ""}`} onClick={(e) => handleNavClick(e, "#faq")}>
              FAQ
            </a>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="ss-nav-actions">
            <a href="tel:5551234567" className="ss-nav-phone-link" aria-label="Call Preschool">
              <Phone size={15} />
              <span>(555) 123-4567</span>
            </a>

            <button
              onClick={() => setIsTourOpen(true)}
              className="ss-btn-coral ss-nav-tour-btn"
            >
              <CalendarDays size={16} />
              <span>Book a Tour</span>
            </button>

            <button
              className={`ss-mobile-toggle ${mobileMenuOpen ? "open" : ""}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`ss-mobile-overlay ${mobileMenuOpen ? "visible" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`ss-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="ss-drawer-header">
          <div className="ss-brand">
            <ScholarFlowerLogo size={30} />
            <div className="ss-brand-text">
              <span className="ss-brand-title">ScholarSpring</span>
              <span className="ss-brand-sub">Preschool</span>
            </div>
          </div>
          <button
            className="ss-drawer-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="ss-drawer-body">
          <div className="ss-drawer-links">
            {[
              { name: "About Our Preschool", href: "#about" },
              { name: "Peek Inside Campus", href: "#campus" },
              { name: "Programs for Every Age", href: "#programs" },
              { name: "Learning Roadmap (6 Pillars)", href: "#curriculum" },
              { name: "Tuition Estimator", href: "#tuition" },
              { name: "Meet Our Educators", href: "#teachers" },
              { name: "Daily Routines", href: "#schedule" },
              { name: "Enrollment Steps", href: "#enrollment" },
              { name: "Parent FAQ", href: "#faq" },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="ss-drawer-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                <span>{link.name}</span>
                <ChevronRight size={16} />
              </a>
            ))}
          </div>

          <div className="ss-drawer-footer">
            <a href="tel:5551234567" className="ss-drawer-phone-btn">
              <Phone size={16} />
              <span>Call Us: (555) 123-4567</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsTourOpen(true);
              }}
              className="ss-btn-coral full-w"
            >
              <CalendarDays size={16} />
              <span>Schedule a Campus Tour</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="ss-hero-section">
        {/* Soft Background Doodles */}
        <div className="ss-doodle doodle-sun">☀️</div>
        <div className="ss-doodle doodle-cloud">☁️</div>
        <div className="ss-doodle doodle-butterfly">🦋</div>
        <div className="ss-doodle doodle-star">✨</div>

        <div className="ss-wrap ss-hero-grid">
          {/* Left Copy */}
          <div className="ss-hero-copy">
            <div className="ss-hero-tag-pill">
              <Sparkles size={15} className="icon-gold" />
              <span>Now Enrolling for Fall 2026 • Limited Spots Available</span>
            </div>

            <h1 className="ss-hero-title">
              <span className="ss-title-coral">Joyful Learning.</span>
              <br />
              <span className="ss-title-navy">Confident First Steps.</span>
            </h1>

            <p className="ss-hero-desc">
              A warm, loving preschool sanctuary where curiosity flourishes, lifelong friendships bloom, and every little learner is prepared for a brilliant future.
            </p>

            <div className="ss-hero-btn-row">
              <button
                onClick={() => setIsTourOpen(true)}
                className="ss-btn-coral ss-btn-hero"
              >
                <CalendarDays size={18} />
                <span>Book a Campus Tour</span>
              </button>
              <button
                onClick={() => setIsEnrollOpen(true)}
                className="ss-btn-mint ss-btn-hero"
              >
                <FileText size={18} />
                <span>Start Enrollment</span>
              </button>
            </div>

            {/* Quick Trust Highlights */}
            <div className="ss-hero-trust-row">
              <div className="ss-trust-item">
                <CheckCircle2 size={16} className="text-green" />
                <span>Licensed Facility #098421</span>
              </div>
              <div className="ss-trust-item">
                <CheckCircle2 size={16} className="text-green" />
                <span>Low 1:4 & 1:6 Ratios</span>
              </div>
              <div className="ss-trust-item">
                <CheckCircle2 size={16} className="text-green" />
                <span>100% CPR Certified</span>
              </div>
            </div>
          </div>

          {/* Right Visual Collage with Real Photos & Badges */}
          <div className="ss-hero-collage">
            <div className="ss-collage-main-img-card">
              <img
                src={heroChildImg}
                alt="ScholarSpring Preschool Child playing with colorful blocks"
                className="ss-main-img"
              />
              <div className="ss-main-img-overlay-caption">
                <span>Play-Based Exploration Everyday</span>
              </div>
            </div>

            <div className="ss-collage-side-stack">
              <div className="ss-side-img-card top">
                <img src={heroClassImg} alt="Teacher reading storybook to attentive preschool children" />
                <span className="ss-side-tag">Interactive Storytime</span>
              </div>
              <div className="ss-side-img-card bottom">
                <img src={heroKidsImg} alt="Diverse preschool children laughing together doing puzzles" />
                <span className="ss-side-tag">Social Friendships</span>
              </div>
            </div>

            {/* Floating Trust Pills */}
            <div className="ss-floating-badge badge-top">
              <div className="ss-badge-icon icon-blue"><Puzzle size={18} /></div>
              <div>
                <strong>Small Class Sizes</strong>
                <small>Max 12 children per group</small>
              </div>
            </div>

            <div className="ss-floating-badge badge-mid">
              <div className="ss-badge-icon icon-pink"><Heart size={18} /></div>
              <div>
                <strong>Caring Educators</strong>
                <small>Warm, certified teachers</small>
              </div>
            </div>

            <div className="ss-floating-badge badge-bot">
              <div className="ss-badge-icon icon-green"><Phone size={18} /></div>
              <div>
                <strong>Daily Family App</strong>
                <small>Real-time photos & milestones</small>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-Friendly Trust Pill Strip (clean on tablet & phone) */}
        <div className="ss-wrap ss-mobile-trust-strip">
          <div className="ss-mobile-chip">
            <Puzzle size={16} className="text-sky" />
            <span>Small Class Sizes (Max 12)</span>
          </div>
          <div className="ss-mobile-chip">
            <Heart size={16} className="text-coral" />
            <span>Loving Certified Teachers</span>
          </div>
          <div className="ss-mobile-chip">
            <Phone size={16} className="text-mint" />
            <span>Daily Photo App Updates</span>
          </div>
        </div>
      </section>

      {/* Key Stats Ribbon */}
      <section className="ss-stats-section">
        <div className="ss-wrap ss-stats-grid">
          <div className="ss-stat-pill">
            <div className="ss-stat-icon-wrap icon-pink"><Heart size={20} /></div>
            <div>
              <strong>12+</strong>
              <span>Years Serving Families</span>
            </div>
          </div>

          <div className="ss-stat-pill">
            <div className="ss-stat-icon-wrap icon-teal"><Users size={20} /></div>
            <div>
              <strong>1:4 - 1:6</strong>
              <span>Teacher to Child Ratio</span>
            </div>
          </div>

          <div className="ss-stat-pill">
            <div className="ss-stat-icon-wrap icon-amber"><Smile size={20} /></div>
            <div>
              <strong>98%</strong>
              <span>Parent Satisfaction</span>
            </div>
          </div>

          <div className="ss-stat-pill">
            <div className="ss-stat-icon-wrap icon-blue"><Home size={20} /></div>
            <div>
              <strong>6</strong>
              <span>Bright Classrooms</span>
            </div>
          </div>

          <div className="ss-stat-pill">
            <div className="ss-stat-icon-wrap icon-gold"><Star size={20} /></div>
            <div>
              <strong>96%</strong>
              <span>Kindergarten Readiness</span>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation & Safety Bar */}
      <section className="ss-accreditation-bar">
        <div className="ss-wrap ss-accreditation-inner">
          <div className="ss-acc-badge">
            <ShieldCheck size={20} className="text-mint" />
            <span>NAEYC Aligned Standards</span>
          </div>
          <div className="ss-acc-divider" />
          <div className="ss-acc-badge">
            <Award size={20} className="text-amber" />
            <span>State Licensed Facility #098421</span>
          </div>
          <div className="ss-acc-divider" />
          <div className="ss-acc-badge">
            <HeartHandshake size={20} className="text-coral" />
            <span>100% CPR & First-Aid Certified</span>
          </div>
          <div className="ss-acc-divider" />
          <div className="ss-acc-badge">
            <Leaf size={20} className="text-mint" />
            <span>Organic Snacks & Nut-Free Campus</span>
          </div>
        </div>
      </section>

      {/* Why Families Choose ScholarSpring */}
      <section className="ss-section" id="about">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Our Foundation</span>
            <h2 className="ss-section-title">
              Why Families Choose ScholarSpring <span className="title-emoji">💖</span>
            </h2>
            <p className="ss-section-desc">
              Every detail of our campus and day is crafted to provide your child with safety, joy, and individual encouragement.
            </p>
          </div>

          <div className="ss-why-grid">
            <div className="ss-why-card">
              <div className="ss-why-icon-wrap icon-green"><Leaf size={26} /></div>
              <h3>Nurturing Environment</h3>
              <p>Warm, inclusive spaces where every child feels seen, heard, and cherished from day one.</p>
            </div>

            <div className="ss-why-card">
              <div className="ss-why-icon-wrap icon-orange"><Sun size={26} /></div>
              <h3>Joyful Play-Based Learning</h3>
              <p>Hands-on discovery that turns natural curiosity into deep, lasting cognitive foundations.</p>
            </div>

            <div className="ss-why-card">
              <div className="ss-why-icon-wrap icon-blue"><Shield size={26} /></div>
              <h3>Safe & Secure Campus</h3>
              <p>Biometric check-in, secure gated playgrounds, and round-the-clock child safety protocols.</p>
            </div>

            <div className="ss-why-card">
              <div className="ss-why-icon-wrap icon-pink"><MessageSquare size={26} /></div>
              <h3>Connected Family App</h3>
              <p>Real-time photo streams, daily learning logs, meal reports, and instant teacher chat.</p>
            </div>

            <div className="ss-why-card">
              <div className="ss-why-icon-wrap icon-purple"><Users size={26} /></div>
              <h3>Passionate Educators</h3>
              <p>Degree-qualified teachers with an average 9+ years of dedicated early education tenure.</p>
            </div>

            <div className="ss-why-card">
              <div className="ss-why-icon-wrap icon-amber"><Clock size={26} /></div>
              <h3>Balanced Routines</h3>
              <p>Predictable daily rhythms that build emotional security, confidence, and self-direction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Peek Inside Our Campus (Interactive Spaces Explorer) */}
      <section className="ss-section ss-campus-section" id="campus">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Campus Tour Preview</span>
            <h2 className="ss-section-title">
              Peek Inside Our Joyful Classrooms <span className="title-emoji">🏫</span>
            </h2>
            <p className="ss-section-desc">
              Explore the carefully curated spaces where your child plays, discovers, and makes lifelong memories.
            </p>
          </div>

          <div className="ss-campus-explorer">
            {/* Space Tabs */}
            <div className="ss-space-tabs">
              {campusSpaces.map((space, idx) => (
                <button
                  key={space.id}
                  className={`ss-space-tab-btn ${activeSpaceIndex === idx ? "active" : ""}`}
                  onClick={() => setActiveSpaceIndex(idx)}
                >
                  <span className="ss-tab-num">0{idx + 1}</span>
                  <span className="ss-tab-title">{space.title}</span>
                </button>
              ))}
            </div>

            {/* Active Space Content */}
            <div className="ss-space-display-card">
              <div className="ss-space-media-col">
                <img
                  src={campusSpaces[activeSpaceIndex].img}
                  alt={campusSpaces[activeSpaceIndex].title}
                  className="ss-space-img"
                />
                <div className="ss-space-badge">
                  <Sparkles size={15} />
                  <span>{campusSpaces[activeSpaceIndex].tagline}</span>
                </div>
              </div>

              <div className="ss-space-info-col">
                <span className="ss-space-label">Interactive Learning Environment</span>
                <h3>{campusSpaces[activeSpaceIndex].title}</h3>
                <p>{campusSpaces[activeSpaceIndex].description}</p>

                <h4>What Children Love Here:</h4>
                <div className="ss-space-features-grid">
                  {campusSpaces[activeSpaceIndex].features.map((feat) => (
                    <div key={feat} className="ss-space-feature-pill">
                      <CheckCircle2 size={16} className="text-mint" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="ss-space-cta-row">
                  <button
                    onClick={() => setIsTourOpen(true)}
                    className="ss-btn-coral"
                  >
                    <CalendarDays size={16} />
                    <span>See It in Person on a Tour</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs for Every Stage */}
      <section className="ss-section ss-programs-section" id="programs">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Tailored Age Groups</span>
            <h2 className="ss-section-title">
              Programs for Every Stage <span className="title-emoji">🎒</span>
            </h2>
            <p className="ss-section-desc">
              Carefully designed curriculums that match your child's developmental milestones with love and expertise.
            </p>
          </div>

          <div className="ss-programs-grid">
            {programsList.map((prog) => (
              <div
                key={prog.id}
                className={`ss-program-card ${prog.colorClass}`}
                onClick={() => setSelectedProgram(prog)}
              >
                <div className="ss-program-img-wrap">
                  <img src={prog.img} alt={prog.title} />
                  <span className="ss-program-badge">{prog.badge}</span>
                </div>

                <div className="ss-program-body">
                  <div className="ss-program-head">
                    <h3 className="ss-program-name">{prog.title}</h3>
                    <span className="ss-program-age">{prog.age}</span>
                  </div>

                  <p className="ss-program-desc">{prog.desc}</p>

                  <div className="ss-program-highlights-mini">
                    {prog.highlights.slice(0, 2).map((h) => (
                      <div key={h} className="ss-mini-hl">
                        <Check size={14} className="text-mint" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <button className="ss-btn-learn-more" aria-label={`Learn more about ${prog.title}`}>
                    <span>View Curriculum Details</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Learning Roadmap (6 Pillars) */}
      <section className="ss-section ss-roadmap-section" id="curriculum">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Holistic Whole-Child Growth</span>
            <h2 className="ss-section-title">
              Our Learning Roadmap <span className="title-emoji">🌟</span>
            </h2>
            <p className="ss-section-desc">Six developmental pillars that guide every curious young mind.</p>
          </div>

          <div className="ss-roadmap-grid">
            <div className="ss-pillar-card p-blue">
              <span className="ss-pillar-num">1</span>
              <div className="ss-pillar-icon"><BookOpen size={24} /></div>
              <h4>Language & Literacy</h4>
              <p>Phonics immersion, story sharing, vocabulary expansion, and early print concepts.</p>
            </div>

            <div className="ss-pillar-card p-yellow">
              <span className="ss-pillar-num">2</span>
              <div className="ss-pillar-icon"><Sparkles size={24} /></div>
              <h4>Math Discovery</h4>
              <p>Pattern building, sorting, number sense, and geometry puzzles explored through tactile play.</p>
            </div>

            <div className="ss-pillar-card p-red">
              <span className="ss-pillar-num">3</span>
              <div className="ss-pillar-icon"><Heart size={24} /></div>
              <h4>Social-Emotional Growth</h4>
              <p>Empathy, self-regulation, cooperative play, and positive conflict resolution skills.</p>
            </div>

            <div className="ss-pillar-card p-purple">
              <span className="ss-pillar-num">4</span>
              <div className="ss-pillar-icon"><Palette size={24} /></div>
              <h4>Creativity & Expression</h4>
              <p>Open-ended art, rhythm instruments, storytelling puppet shows, and dramatic play.</p>
            </div>

            <div className="ss-pillar-card p-indigo">
              <span className="ss-pillar-num">5</span>
              <div className="ss-pillar-icon"><Zap size={24} /></div>
              <h4>Movement & Health</h4>
              <p>Gross-motor coordination, playground climbing, mindfulness yoga, and healthy hygiene habits.</p>
            </div>

            <div className="ss-pillar-card p-green">
              <span className="ss-pillar-num">6</span>
              <div className="ss-pillar-icon"><Leaf size={24} /></div>
              <h4>Nature & Science</h4>
              <p>Outdoor exploration, garden planting, weather observation, and Little Scientist experiments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tuition & Schedule Estimator */}
      <section className="ss-section ss-tuition-section" id="tuition">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Transparent & Predictable</span>
            <h2 className="ss-section-title">
              Tuition & Schedule Estimator <span className="title-emoji">🧮</span>
            </h2>
            <p className="ss-section-desc">
              Choose your child's age, attendance days, and care hours to see real-time estimated monthly tuition.
            </p>
          </div>

          <div className="ss-tuition-card-box">
            <div className="ss-tuition-controls">
              {/* Step 1: Program Tier */}
              <div className="ss-calc-group">
                <label className="ss-calc-label">1. Select Age Group:</label>
                <div className="ss-calc-btn-group">
                  <button
                    className={`ss-calc-option ${calcTier === "toddler" ? "active" : ""}`}
                    onClick={() => setCalcTier("toddler")}
                  >
                    <Baby size={16} />
                    <span>Toddlers (18–36m)</span>
                  </button>
                  <button
                    className={`ss-calc-option ${calcTier === "preschool" ? "active" : ""}`}
                    onClick={() => setCalcTier("preschool")}
                  >
                    <Smile size={16} />
                    <span>Preschool (3–4y)</span>
                  </button>
                  <button
                    className={`ss-calc-option ${calcTier === "prek" ? "active" : ""}`}
                    onClick={() => setCalcTier("prek")}
                  >
                    <GraduationCap size={16} />
                    <span>Pre-K (4–5y)</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Schedule Days */}
              <div className="ss-calc-group">
                <label className="ss-calc-label">2. Weekly Schedule:</label>
                <div className="ss-calc-btn-group">
                  <button
                    className={`ss-calc-option ${calcDays === 2 ? "active" : ""}`}
                    onClick={() => setCalcDays(2)}
                  >
                    2 Days (Tue / Thu)
                  </button>
                  <button
                    className={`ss-calc-option ${calcDays === 3 ? "active" : ""}`}
                    onClick={() => setCalcDays(3)}
                  >
                    3 Days (Mon / Wed / Fri)
                  </button>
                  <button
                    className={`ss-calc-option ${calcDays === 5 ? "active" : ""}`}
                    onClick={() => setCalcDays(5)}
                  >
                    5 Days (Full Week)
                  </button>
                </div>
              </div>

              {/* Step 3: Daily Hours */}
              <div className="ss-calc-group">
                <label className="ss-calc-label">3. Care Hours:</label>
                <div className="ss-calc-btn-group">
                  <button
                    className={`ss-calc-option ${calcHours === "core" ? "active" : ""}`}
                    onClick={() => setCalcHours("core")}
                  >
                    <Sun size={16} />
                    <span>Core Preschool (8:30 AM – 3:30 PM)</span>
                  </button>
                  <button
                    className={`ss-calc-option ${calcHours === "extended" ? "active" : ""}`}
                    onClick={() => setCalcHours("extended")}
                  >
                    <Clock size={16} />
                    <span>Full Extended Day (7:00 AM – 6:00 PM)</span>
                  </button>
                </div>
              </div>

              {/* Step 4: Family Sibling Savings Toggle */}
              <div className="ss-calc-group">
                <label className="ss-calc-label">4. Family Discount:</label>
                <button
                  type="button"
                  className={`ss-sibling-toggle-btn ${siblingDiscount ? "active" : ""}`}
                  onClick={() => setSiblingDiscount(!siblingDiscount)}
                  aria-pressed={siblingDiscount}
                >
                  <span className={`ss-sibling-check ${siblingDiscount ? "checked" : ""}`}>
                    {siblingDiscount && <Check size={14} />}
                  </span>
                  <div className="ss-sibling-copy">
                    <strong>Enrolling a sibling?</strong>
                    <span>Apply 10% Family Discount across monthly tuition</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Tuition Price Result Box */}
            <div className="ss-tuition-result-panel">
              <span className="ss-result-tag">Estimated All-Inclusive Monthly Tuition</span>
              <div className="ss-price-display">
                <span className="ss-curr">$</span>
                <span className="ss-amt">{tuitionData.final.toLocaleString()}</span>
                <span className="ss-mo">/ month</span>
                {siblingDiscount && (
                  <span className="ss-orig-price" title="Original Rate">${tuitionData.base}</span>
                )}
              </div>

              {siblingDiscount && (
                <div className="ss-discount-ribbon">
                  <Sparkles size={14} />
                  <span>Saving <strong>${tuitionData.savings}/mo</strong> with 10% Sibling Discount!</span>
                </div>
              )}

              <div className="ss-tuition-included-list">
                <div className="ss-inc-item">
                  <CheckCircle2 size={16} className="text-mint" />
                  <span>All organic snacks, milk, and seasonal fruits included</span>
                </div>
                <div className="ss-inc-item">
                  <CheckCircle2 size={16} className="text-mint" />
                  <span>Daily real-time app photo updates & milestone records</span>
                </div>
                <div className="ss-inc-item">
                  <CheckCircle2 size={16} className="text-mint" />
                  <span>All art materials, books, and music supplies included</span>
                </div>
                <div className="ss-inc-item">
                  <CheckCircle2 size={16} className="text-mint" />
                  <span>10% Sibling Discount for second enrolled child</span>
                </div>
              </div>

              <div className="ss-calc-btn-actions">
                <button
                  onClick={() => {
                    const mappedAge =
                      calcTier === "toddler"
                        ? "Toddlers (18 – 36 Months)"
                        : calcTier === "prek"
                        ? "Pre-K (4 – 5 Years)"
                        : "Preschool (3 – 4 Years)";
                    setTourForm((prev) => ({ ...prev, childAge: mappedAge }));
                    setIsTourOpen(true);
                  }}
                  className="ss-btn-coral ss-calc-cta"
                >
                  <CalendarDays size={17} />
                  <span>Book Tour</span>
                </button>
                <button
                  onClick={() => {
                    const mappedAge =
                      calcTier === "toddler"
                        ? "Toddlers (18 – 36 Months)"
                        : calcTier === "prek"
                        ? "Pre-K (4 – 5 Years)"
                        : "Preschool (3 – 4 Years)";
                    setTourForm((prev) => ({ ...prev, childAge: mappedAge }));
                    setIsEnrollOpen(true);
                  }}
                  className="ss-btn-mint ss-calc-cta"
                >
                  <FileText size={17} />
                  <span>Start Enrollment</span>
                </button>
              </div>
              <small className="ss-calc-note">* Need-based scholarships & state childcare subsidy vouchers accepted.</small>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Amazing Teachers */}
      <section className="ss-section" id="teachers">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Dedicated & Compassionate</span>
            <h2 className="ss-section-title">
              Meet Our Loving Educators <span className="title-emoji">🌿</span>
            </h2>
            <p className="ss-section-desc">
              Experienced, background-checked, and CPR-certified teachers dedicated to each child's happiness.
            </p>
          </div>

          <div className="ss-teachers-grid">
            {teachersList.map((t) => (
              <div key={t.name} className="ss-teacher-card">
                <div className="ss-teacher-img-wrap">
                  <img src={t.img} alt={t.name} />
                </div>
                <div className="ss-teacher-info">
                  <h3 className="ss-teacher-name">{t.name}</h3>
                  <span className="ss-teacher-role">{t.role}</span>
                  <div className="ss-teacher-badge-row">
                    <span className="ss-teacher-exp">{t.exp}</span>
                  </div>
                  <p className="ss-teacher-creds">{t.creds}</p>
                  <p className="ss-teacher-quote">“{t.quote}”</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Daily Schedule Timeline & Growing Today */}
      <section className="ss-section ss-schedule-split-section" id="schedule">
        <div className="ss-wrap ss-split-grid">
          {/* Left Column: Daily Schedule */}
          <div className="ss-schedule-col">
            <div className="ss-schedule-head-row">
              <div>
                <span className="ss-section-tag">Structured & Joyful</span>
                <h2 className="ss-col-title">
                  A Day Full of Discovery <span className="title-emoji">☁️</span>
                </h2>
              </div>
            </div>

            {/* Schedule Filter Tabs */}
            <div className="ss-schedule-filter-tabs">
              <button
                className={`ss-sched-btn ${activeScheduleTrack === "preschool" ? "active" : ""}`}
                onClick={() => setActiveScheduleTrack("preschool")}
              >
                Preschool Routine
              </button>
              <button
                className={`ss-sched-btn ${activeScheduleTrack === "toddler" ? "active" : ""}`}
                onClick={() => setActiveScheduleTrack("toddler")}
              >
                Toddler Rhythm
              </button>
              <button
                className={`ss-sched-btn ${activeScheduleTrack === "extended" ? "active" : ""}`}
                onClick={() => setActiveScheduleTrack("extended")}
              >
                Extended Day (3:30–6pm)
              </button>
            </div>

            <div className="ss-schedule-table">
              {scheduleTracks[activeScheduleTrack].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.time} className="ss-schedule-row">
                    <div className="ss-time-col">
                      <Icon size={16} className={item.color} />
                      <span>{item.time}</span>
                    </div>
                    <div className="ss-activity-col">
                      <strong>{item.title}</strong>
                      <small>{item.desc}</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Growing Today, Ready for Tomorrow */}
          <div className="ss-milestone-col">
            <span className="ss-section-tag">Developmental Success</span>
            <h2 className="ss-col-title">
              Growing Today, Ready for Tomorrow <span className="title-emoji">☀️</span>
            </h2>

            <div className="ss-milestone-cards-stack">
              <div className="ss-m-card">
                <div className="ss-m-icon icon-blue"><Puzzle size={22} /></div>
                <div className="ss-m-body">
                  <h4>Confident Self-Motivated Learners</h4>
                  <p>Building natural problem-solving independence and excitement for learning.</p>
                </div>
              </div>

              <div className="ss-m-card">
                <div className="ss-m-icon icon-purple"><GraduationCap size={22} /></div>
                <div className="ss-m-body">
                  <div className="ss-m-bar-head">
                    <h4>Kindergarten Academic Readiness</h4>
                    <strong>96%</strong>
                  </div>
                  <p>Phonics, early math, and social-emotional preparedness for elementary school.</p>
                  <div className="ss-m-bar-track">
                    <div className="ss-m-bar-fill" style={{ width: "96%" }} />
                  </div>
                </div>
              </div>

              <div className="ss-m-card">
                <div className="ss-m-icon icon-green"><Phone size={22} /></div>
                <div className="ss-m-body">
                  <h4>Connected Parent Community</h4>
                  <p>Real-time photo updates, direct messaging with teachers, and milestone logs.</p>
                </div>
              </div>

              <div className="ss-m-card">
                <div className="ss-m-icon icon-teal"><Leaf size={22} /></div>
                <div className="ss-m-body">
                  <h4>Milestones That Matter</h4>
                  <p>Quarterly developmental assessments across speech, motor, social, and cognitive skills.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Enrollment Journey (6 Step Flow) */}
      <section className="ss-section ss-enrollment-section" id="enrollment">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Simple & Transparent</span>
            <h2 className="ss-section-title">Your 6-Step Enrollment Journey</h2>
            <p className="ss-section-desc">We make onboarding warm, seamless, and joyful for your entire family.</p>
          </div>

          <div className="ss-enroll-steps-row">
            <div className="ss-enroll-step">
              <div className="ss-step-bubble icon-green"><Phone size={20} /></div>
              <span className="ss-step-badge">Step 1</span>
              <h4>Inquire Online</h4>
              <p>Reach out through our quick online form or give us a phone call.</p>
            </div>

            <div className="ss-step-line" />

            <div className="ss-enroll-step">
              <div className="ss-step-bubble icon-orange"><Calendar size={20} /></div>
              <span className="ss-step-badge">Step 2</span>
              <h4>Book a Tour</h4>
              <p>Visit our campus, tour bright classrooms, and meet our teachers.</p>
            </div>

            <div className="ss-step-line" />

            <div className="ss-enroll-step">
              <div className="ss-step-bubble icon-pink"><Users size={20} /></div>
              <span className="ss-step-badge">Step 3</span>
              <h4>Family Chat</h4>
              <p>We learn about your child's routines, personality, and milestones.</p>
            </div>

            <div className="ss-step-line" />

            <div className="ss-enroll-step">
              <div className="ss-step-bubble icon-blue"><FileText size={20} /></div>
              <span className="ss-step-badge">Step 4</span>
              <h4>Submit Application</h4>
              <p>Complete simple digital enrollment forms and immunization records.</p>
            </div>

            <div className="ss-step-line" />

            <div className="ss-enroll-step">
              <div className="ss-step-bubble icon-purple"><Heart size={20} /></div>
              <span className="ss-step-badge">Step 5</span>
              <h4>Orientation</h4>
              <p>Short playdate visit to help your child feel comfortable and at home.</p>
            </div>

            <div className="ss-step-line" />

            <div className="ss-enroll-step">
              <div className="ss-step-bubble icon-gold"><Star size={20} /></div>
              <span className="ss-step-badge">Step 6</span>
              <h4>First Day of School!</h4>
              <p>Welcome smiles, cubby setup, and wonderful new adventures begin.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Loved by Our ScholarSpring Families */}
      <section className="ss-section ss-reviews-section">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Parent Testimonials</span>
            <h2 className="ss-section-title">
              Loved by Our ScholarSpring Families <span className="title-emoji">💖</span>
            </h2>
            <div className="ss-google-badge">
              <div className="ss-fam-stars">★★★★★</div>
              <span><strong>4.9 out of 5.0</strong> based on 80+ verified Google Reviews</span>
            </div>
          </div>

          <div className="ss-family-reviews-grid">
            <div className="ss-review-card">
              <div className="ss-review-top">
                <img src={familyMartinezImg} alt="The Martinez Family" className="ss-fam-img" />
                <div>
                  <strong className="ss-fam-name">The Martinez Family</strong>
                  <span className="ss-fam-tag">Parents of Maya (Preschool)</span>
                  <div className="ss-fam-stars">★★★★★</div>
                </div>
              </div>
              <p className="ss-fam-quote">
                “ScholarSpring has been a true blessing for our family. Maya comes home beaming every day, singing new songs and excited to tell us about her science explorations!”
              </p>
            </div>

            <div className="ss-review-card">
              <div className="ss-review-top">
                <img src={familyJohnsonImg} alt="The Johnson Family" className="ss-fam-img" />
                <div>
                  <strong className="ss-fam-name">The Johnson Family</strong>
                  <span className="ss-fam-tag">Parents of Caleb (Toddler Room)</span>
                  <div className="ss-fam-stars">★★★★★</div>
                </div>
              </div>
              <p className="ss-fam-quote">
                “The teachers are simply exceptional. The daily photo updates through the app keep us connected, and the kindness and low ratios give us complete peace of mind while at work.”
              </p>
            </div>

            <div className="ss-review-card">
              <div className="ss-review-top">
                <img src={familyPatelImg} alt="The Patel Family" className="ss-fam-img" />
                <div>
                  <strong className="ss-fam-name">The Patel Family</strong>
                  <span className="ss-fam-tag">Parents of Anaya (Pre-K)</span>
                  <div className="ss-fam-stars">★★★★★</div>
                </div>
              </div>
              <p className="ss-fam-quote">
                “We adore the blend of structured phonics readiness and creative outdoor nature play. Anaya is reading early sight words and cannot wait for kindergarten next fall!”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support for Families (4 Support Cards) */}
      <section className="ss-section ss-support-section">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Convenience for Parents</span>
            <h2 className="ss-section-title">Support for Busy Modern Families</h2>
          </div>

          <div className="ss-support-grid">
            <div className="ss-support-card">
              <div className="ss-supp-icon icon-green"><Sparkles size={26} /></div>
              <h3>Flexible Schedules</h3>
              <p>2-day, 3-day, and 5-day options tailored to your family's dynamic routine.</p>
            </div>

            <div className="ss-support-card">
              <div className="ss-supp-icon icon-amber"><Clock size={26} /></div>
              <h3>Extended Care Available</h3>
              <p>Early bird drop-off starting at 7:00 AM and after-care until 6:00 PM.</p>
            </div>

            <div className="ss-support-card">
              <div className="ss-supp-icon icon-pink"><Heart size={26} /></div>
              <h3>Nutritious Organic Snacks</h3>
              <p>Wholesome seasonal fruits, dairy, and whole grains included daily.</p>
            </div>

            <div className="ss-support-card">
              <div className="ss-supp-icon icon-blue"><Phone size={26} /></div>
              <h3>Real-Time Mobile App</h3>
              <p>Daily live updates, photos, meal logs, and direct teacher communication.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="ss-section" id="faq">
        <div className="ss-wrap">
          <div className="ss-section-header text-center">
            <span className="ss-section-tag">Got Questions?</span>
            <h2 className="ss-section-title">
              Frequently Asked Questions <span className="title-emoji">💭</span>
            </h2>
          </div>

          <div className="ss-faq-grid">
            {faqsList.map((faq, idx) => (
              <div
                key={faq.q}
                className={`ss-faq-card ${openFaq === idx ? "open" : ""}`}
                role="button"
                tabIndex={0}
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenFaq(openFaq === idx ? null : idx);
                  }
                }}
              >
                <div className="ss-faq-q">
                  <span>{faq.q}</span>
                  <span className="ss-faq-arrow" aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
                </div>
                {openFaq === idx && (
                  <div className="ss-faq-a">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Come See the ScholarSpring Difference Banner */}
      <section className="ss-banner-section">
        <div className="ss-wrap ss-banner-box">
          <div className="ss-banner-content">
            <div className="ss-banner-img-col">
              <img
                src={bannerPaintedHandsImg}
                alt="Preschooler smiling happily during creative art"
                className="ss-banner-photo"
              />
            </div>

            <div className="ss-banner-text-col">
              <h2>Come See the ScholarSpring Difference!</h2>
              <p>We cannot wait to welcome your family for a warm, guided campus tour.</p>

              <div className="ss-banner-btn-group">
                <button
                  onClick={() => setIsTourOpen(true)}
                  className="ss-btn-coral"
                >
                  <CalendarDays size={18} />
                  <span>Book a Campus Tour 📅</span>
                </button>
                <button
                  onClick={() => setIsEnrollOpen(true)}
                  className="ss-btn-mint"
                >
                  <FileText size={18} />
                  <span>Start Enrollment 📝</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="ss-footer">
        <div className="ss-wrap ss-footer-grid">
          <div className="ss-footer-brand-col">
            <div className="ss-brand">
              <ScholarFlowerLogo size={34} />
              <div className="ss-brand-text">
                <span className="ss-brand-title">ScholarSpring</span>
                <span className="ss-brand-sub">Preschool & Nursery</span>
              </div>
            </div>
            <p className="ss-footer-slogan">Joyful learning with love, gentle guidance, and confident first steps.</p>
            <div className="ss-footer-socials">
              <a href="#top" aria-label="Facebook">f</a>
              <a href="#top" aria-label="Instagram">📷</a>
              <a href="#top" aria-label="YouTube">▶</a>
            </div>
          </div>

          <div className="ss-footer-col">
            <h4>Contact & Campus</h4>
            <div className="ss-contact-item">
              <MapPin size={16} />
              <span>1154 Happy Hills Lane, Springfield, CA 90210</span>
            </div>
            <div className="ss-contact-item">
              <Phone size={16} />
              <a href="tel:5551234567">(555) 123-4567</a>
            </div>
            <div className="ss-contact-item">
              <Mail size={16} />
              <a href="mailto:hello@scholarspringpreschool.com">hello@scholarspringpreschool.com</a>
            </div>
          </div>

          <div className="ss-footer-col">
            <h4>Quick Links</h4>
            <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>About Our School</a>
            <a href="#campus" onClick={(e) => handleNavClick(e, "#campus")}>Classroom Spaces</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Programs by Age</a>
            <a href="#curriculum" onClick={(e) => handleNavClick(e, "#curriculum")}>Learning Roadmap</a>
            <a href="#tuition" onClick={(e) => handleNavClick(e, "#tuition")}>Tuition Estimator</a>
            <a href="#teachers" onClick={(e) => handleNavClick(e, "#teachers")}>Our Educators</a>
            <a href="#schedule" onClick={(e) => handleNavClick(e, "#schedule")}>Daily Schedule</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "#faq")}>Parent FAQ</a>
          </div>

          <div className="ss-footer-col">
            <h4>School Hours</h4>
            <p>Monday – Friday<br /><strong>7:00 AM – 6:00 PM</strong></p>
            <p><small>Core Day: 8:30 AM – 3:30 PM<br />Closed on major federal holidays.</small></p>
          </div>
        </div>

        <div className="ss-footer-bottom">
          <div className="ss-wrap">
            <p>© 2026 ScholarSpring Preschool. All rights reserved. State Licensed Facility #098421.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick Action Bar */}
      <div className={`ss-mobile-bottom-bar ${(isTourOpen || isEnrollOpen || selectedProgram || mobileMenuOpen) ? "hidden-modal" : ""}`}>
        <a href="tel:5551234567" className="ss-mob-action-btn phone">
          <Phone size={16} />
          <span>Call School</span>
        </a>
        <button onClick={() => setIsTourOpen(true)} className="ss-mob-action-btn tour">
          <CalendarDays size={16} />
          <span>Book Tour</span>
        </button>
      </div>

      {/* Program Curriculum Details Modal */}
      {selectedProgram && (
        <div
          className="ss-modal-backdrop"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="ss-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="ss-modal-close"
              onClick={() => setSelectedProgram(null)}
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <div className="ss-modal-header">
              <span className="ss-program-badge">{selectedProgram.badge}</span>
              <h2>{selectedProgram.title} Program</h2>
              <span className="ss-program-age">{selectedProgram.age}</span>
              <p>{selectedProgram.desc}</p>
            </div>

            <div className="ss-modal-img-preview">
              <img src={selectedProgram.img} alt={selectedProgram.title} />
            </div>

            <h4>Core Daily Developmental Focus:</h4>
            <ul className="ss-modal-list">
              {selectedProgram.highlights.map((h: string) => (
                <li key={h}><Check size={16} className="text-mint" /> {h}</li>
              ))}
            </ul>

            <div className="ss-modal-btn-row">
              <button
                onClick={() => {
                  const targetAge =
                    selectedProgram.id === "toddlers"
                      ? "Toddlers (18 – 36 Months)"
                      : selectedProgram.id === "preschool"
                      ? "Preschool (3 – 4 Years)"
                      : selectedProgram.id === "pre-k"
                      ? "Pre-K (4 – 5 Years)"
                      : "Enrichment (Ages 2 – 5)";
                  setTourForm((prev) => ({ ...prev, childAge: targetAge }));
                  setSelectedProgram(null);
                  setIsTourOpen(true);
                }}
                className="ss-btn-coral"
              >
                <CalendarDays size={16} />
                <span>Book Campus Tour</span>
              </button>
              <button
                onClick={() => {
                  const targetAge =
                    selectedProgram.id === "toddlers"
                      ? "Toddlers (18 – 36 Months)"
                      : selectedProgram.id === "preschool"
                      ? "Preschool (3 – 4 Years)"
                      : selectedProgram.id === "pre-k"
                      ? "Pre-K (4 – 5 Years)"
                      : "Enrichment (Ages 2 – 5)";
                  setTourForm((prev) => ({ ...prev, childAge: targetAge }));
                  setSelectedProgram(null);
                  setIsEnrollOpen(true);
                }}
                className="ss-btn-mint"
              >
                <FileText size={16} />
                <span>Start Enrollment</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tour Booking / Enrollment Modal */}
      {(isTourOpen || isEnrollOpen) && (
        <div
          className="ss-modal-backdrop"
          onClick={() => {
            setIsTourOpen(false);
            setIsEnrollOpen(false);
          }}
        >
          <div
            className="ss-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="ss-modal-close"
              onClick={() => {
                setIsTourOpen(false);
                setIsEnrollOpen(false);
              }}
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            {!formSubmitted ? (
              <>
                <div className="ss-modal-header">
                  <h2>{isTourOpen ? "Schedule a Campus Tour 🌸" : "Start Enrollment 🎒"}</h2>
                  <p>
                    {isTourOpen
                      ? "Come meet our loving educators, tour our bright classrooms, and see joyful learning in action."
                      : "Begin your child's ScholarSpring application in just 2 minutes. Our team is here to support you."}
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="ss-modal-form">
                  <div className="ss-form-2col">
                    <div className="ss-form-group">
                      <label>Parent / Guardian Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jessica Miller"
                        value={tourForm.parentName}
                        onChange={(e) => setTourForm({ ...tourForm, parentName: e.target.value })}
                      />
                    </div>
                    <div className="ss-form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="parent@example.com"
                        value={tourForm.email}
                        onChange={(e) => setTourForm({ ...tourForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="ss-form-2col">
                    <div className="ss-form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={tourForm.phone}
                        onChange={(e) => setTourForm({ ...tourForm, phone: e.target.value })}
                      />
                    </div>
                    <div className="ss-form-group">
                      <label>Child's Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Liam Miller"
                        value={tourForm.childName}
                        onChange={(e) => setTourForm({ ...tourForm, childName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="ss-form-2col">
                    <div className="ss-form-group">
                      <label>Target Age Group</label>
                      <select
                        value={tourForm.childAge}
                        onChange={(e) => setTourForm({ ...tourForm, childAge: e.target.value })}
                      >
                        <option value="Toddlers (18 – 36 Months)">Toddlers (18 – 36 Months)</option>
                        <option value="Preschool (3 – 4 Years)">Preschool (3 – 4 Years)</option>
                        <option value="Pre-K (4 – 5 Years)">Pre-K (4 – 5 Years)</option>
                        <option value="Enrichment (Ages 2 – 5)">Enrichment Track (Ages 2 – 5)</option>
                      </select>
                    </div>

                    {isTourOpen ? (
                      <div className="ss-form-group">
                        <label>Preferred Tour Time</label>
                        <select
                          value={tourForm.tourDate}
                          onChange={(e) => setTourForm({ ...tourForm, tourDate: e.target.value })}
                        >
                          <option value="Tomorrow Morning (9:30 AM)">Tomorrow Morning (9:30 AM)</option>
                          <option value="Tomorrow Afternoon (2:30 PM)">Tomorrow Afternoon (2:30 PM)</option>
                          <option value="This Thursday (10:00 AM)">This Thursday (10:00 AM)</option>
                          <option value="This Saturday (11:00 AM)">This Saturday (11:00 AM)</option>
                        </select>
                      </div>
                    ) : (
                      <div className="ss-form-group">
                        <label>Desired Start Term</label>
                        <select
                          value={tourForm.startTerm}
                          onChange={(e) => setTourForm({ ...tourForm, startTerm: e.target.value })}
                        >
                          <option value="Fall 2026 (September Start)">Fall 2026 (September Start)</option>
                          <option value="Immediate Rolling Admission (Current Term)">Immediate Rolling Admission (Current Term)</option>
                          <option value="Summer Camp 2026 (June Start)">Summer Camp 2026 (June Start)</option>
                          <option value="Spring 2027 (January Start)">Spring 2027 (January Start)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <button type="submit" className="ss-btn-coral full-w">
                    <CalendarDays size={18} />
                    <span>{isTourOpen ? "Confirm Campus Tour Visit" : "Submit Enrollment Application"}</span>
                  </button>

                  <div className="ss-modal-security">
                    <Lock size={13} />
                    <span>We respect your family's privacy. 100% confidential.</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="ss-modal-success">
                <Smile size={56} className="text-coral" />
                <h3>{isTourOpen ? "We Can't Wait to Meet You! 🌸" : "Application Received! 🎉"}</h3>
                <p>
                  {isTourOpen
                    ? <>Your campus tour has been scheduled. We have sent your family welcome pack and parking directions to <strong>{tourForm.email}</strong>.</>
                    : <>Thank you for applying to ScholarSpring! We have sent your enrollment confirmation and next steps packet to <strong>{tourForm.email}</strong>. Our admissions director will reach out within 24 hours.</>}
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setIsTourOpen(false);
                    setIsEnrollOpen(false);
                  }}
                  className="ss-btn-coral full-w"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default ScholarSpring;

const pageStyles = `
/* ==========================================================================
   SCHOLARSPRING PRESCHOOL - ULTRA-PREMIUM, JOYFUL & FULLY RESPONSIVE CSS
   ========================================================================== */

.ss-site,
.ss-site *,
.ss-site *::before,
.ss-site *::after {
  box-sizing: border-box;
}

.ss-site img,
.ss-site video {
  max-width: 100%;
  height: auto;
  display: block;
}

.ss-site {
  --ss-coral: #fb7185;
  --ss-coral-dark: #e11d48;
  --ss-coral-light: #fff1f2;
  --ss-mint: #22c55e;
  --ss-mint-dark: #16a34a;
  --ss-mint-light: #f0fdf4;
  --ss-navy: #0f172a;
  --ss-navy-soft: #1e293b;
  --ss-sky: #0284c7;
  --ss-sky-light: #f0f9ff;
  --ss-amber: #d97706;
  --ss-amber-light: #fffbeb;
  --ss-purple: #9333ea;
  --ss-purple-light: #faf5ff;
  --ss-teal: #0d9488;
  --ss-teal-light: #f0fdfa;
  --ss-gold: #ca8a04;
  --ss-gold-light: #fefce8;
  --ss-btn-contrast: #ffffff;
  --ss-card-bg: #ffffff;
  --ss-surface-soft: #f8fafc;
  --ss-text-main: #1e293b;
  --ss-text-muted: #475569;
  --ss-text-light: #64748b;
  --ss-border: #f1f5f9;
  --ss-border-dark: #e2e8f0;
  --ss-radius-pill: 9999px;
  --ss-radius-xl: 28px;
  --ss-radius-lg: 20px;
  --ss-radius-md: 14px;
  --ss-radius-sm: 8px;
  --ss-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --ss-shadow-subtle: 0 4px 18px rgba(15, 23, 42, 0.05);
  --ss-shadow-card: 0 10px 30px rgba(15, 23, 42, 0.08);
  --ss-shadow-float: 0 20px 45px rgba(15, 23, 42, 0.12);

  background-color: var(--ss-card-bg);
  color: var(--ss-text-main);
  font-family: var(--ss-font);
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
  padding-bottom: 70px; /* Space for mobile sticky action bar */
}

@media (min-width: 769px) {
  .ss-site {
    padding-bottom: 0;
  }
}

.ss-wrap {
  width: min(1200px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* Helper text colors (scoped to .ss-site) */
.ss-site .text-green, .ss-site .text-mint { color: var(--ss-mint) !important; }
.ss-site .text-coral, .ss-site .text-pink { color: var(--ss-coral) !important; }
.ss-site .text-sky, .ss-site .text-blue { color: var(--ss-sky) !important; }
.ss-site .text-amber, .ss-site .text-orange { color: var(--ss-amber) !important; }
.ss-site .text-purple { color: var(--ss-purple) !important; }
.ss-site .text-teal { color: var(--ss-teal) !important; }
.ss-site .text-indigo { color: #6366f1 !important; }
.ss-site .text-red { color: #ef4444 !important; }

/* ==========================================================================
   STICKY HEADER NAVBAR
   ========================================================================== */
.ss-header {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  background: var(--ss-card-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--ss-border);
  transition: all 0.3s ease;
}

.ss-header.scrolled {
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.07);
}

.ss-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 74px;
  gap: 16px;
}

.ss-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  flex-shrink: 0;
}

.ss-brand-text {
  display: flex;
  flex-direction: column;
}

.ss-brand-title {
  font-size: 22px;
  font-weight: 800;
  color: var(--ss-navy);
  letter-spacing: -0.5px;
  line-height: 1.1;
}

.ss-brand-sub {
  font-size: 12.5px;
  color: var(--ss-coral-dark);
  font-weight: 800;
  letter-spacing: 0.5px;
}

.ss-nav-links {
  display: flex;
  align-items: center;
  gap: 18px;
}

.ss-nav-link {
  color: var(--ss-text-muted);
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  transition: color 0.2s ease;
  white-space: nowrap;
  padding: 6px 4px;
  position: relative;
}

.ss-nav-link:hover,
.ss-nav-link.active {
  color: var(--ss-coral-dark);
}

.ss-nav-link.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 4px;
  right: 4px;
  height: 2.5px;
  background: var(--ss-coral);
  border-radius: var(--ss-radius-pill);
}

.ss-nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.ss-nav-phone-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ss-navy);
  font-size: 14.5px;
  font-weight: 700;
  text-decoration: none;
  padding: 8px 14px;
  background: #f8fafc;
  border-radius: var(--ss-radius-pill);
  border: 1px solid var(--ss-border);
  transition: all 0.2s ease;
}

.ss-nav-phone-link:hover {
  background: var(--ss-coral-light);
  color: var(--ss-coral-dark);
}

.ss-btn-coral {
  background: var(--ss-coral);
  color: #ffffff;
  border: none;
  padding: 11px 22px;
  border-radius: var(--ss-radius-pill);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(251, 113, 133, 0.35);
  text-decoration: none;
  white-space: nowrap;
}

.ss-btn-coral:hover {
  background: var(--ss-coral-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(251, 113, 133, 0.45);
}

.ss-btn-coral.full-w {
  width: 100%;
  padding: 13px;
}

.ss-btn-mint {
  background: var(--ss-mint);
  color: #ffffff;
  border: none;
  padding: 11px 22px;
  border-radius: var(--ss-radius-pill);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(34, 197, 94, 0.35);
  text-decoration: none;
  white-space: nowrap;
}

.ss-btn-mint:hover {
  background: var(--ss-mint-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(34, 197, 94, 0.45);
}

/* MOBILE TOGGLE & DRAWER */
.ss-mobile-toggle {
  display: none;
  background: var(--ss-coral-light);
  border: 1px solid rgba(251, 113, 133, 0.3);
  color: var(--ss-coral-dark);
  width: 42px;
  height: 42px;
  border-radius: 10px;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

.ss-mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(6px);
  z-index: 1040;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.ss-mobile-overlay.visible {
  opacity: 1;
  visibility: visible;
}

.ss-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: var(--ss-card-bg);
  border-left: 1px solid var(--ss-border);
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.15);
  z-index: 1050;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  overflow-y: auto;
}

.ss-mobile-drawer.open {
  transform: translateX(0);
}

.ss-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--ss-border);
}

.ss-drawer-close {
  background: #f1f5f9;
  border: none;
  color: var(--ss-text-main);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.ss-drawer-body {
  padding: 20px 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.ss-drawer-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ss-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  color: var(--ss-navy);
  text-decoration: none;
  font-size: 15.5px;
  font-weight: 600;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.ss-drawer-link:hover {
  background: var(--ss-coral-light);
  color: var(--ss-coral-dark);
}

.ss-drawer-footer {
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ss-drawer-phone-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: #f8fafc;
  border: 1px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-pill);
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ss-navy);
  text-decoration: none;
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.ss-hero-section {
  position: relative;
  padding: 50px 0 70px;
  background: linear-gradient(180deg, #f0fdfa 0%, #fffbf5 60%, #ffffff 100%);
  overflow: hidden;
}

.ss-doodle {
  position: absolute;
  font-size: 28px;
  pointer-events: none;
  opacity: 0.8;
  animation: floatDoodle 4.5s infinite ease-in-out;
}

.doodle-sun { top: 30px; left: 4%; font-size: 38px; }
.doodle-cloud { top: 60px; right: 6%; font-size: 34px; animation-delay: 1.5s; }
.doodle-butterfly { bottom: 40px; left: 3%; font-size: 28px; animation-delay: 2.2s; }
.doodle-star { top: 160px; left: 44%; font-size: 24px; animation-delay: 0.8s; }

@keyframes floatDoodle {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-8px) rotate(4deg); }
}

.ss-hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 1.15fr;
  gap: 48px;
  align-items: center;
}

.ss-hero-tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--ss-card-bg);
  border: 1px solid rgba(245, 158, 11, 0.35);
  box-shadow: 0 4px 14px rgba(245, 158, 11, 0.12);
  padding: 6px 14px;
  border-radius: var(--ss-radius-pill);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ss-navy);
  margin-bottom: 18px;
}

.ss-hero-title {
  font-size: clamp(34px, 4.8vw, 56px);
  line-height: 1.12;
  font-weight: 900;
  letter-spacing: -1.2px;
  margin: 0 0 20px;
}

.ss-title-coral {
  color: var(--ss-coral-dark);
}

.ss-title-navy {
  color: var(--ss-navy);
}

.ss-hero-desc {
  font-size: 18px;
  color: var(--ss-text-muted);
  line-height: 1.65;
  margin: 0 0 30px;
  max-width: 520px;
}

.ss-hero-btn-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 26px;
}

.ss-btn-hero {
  padding: 13px 26px;
  font-size: 15.5px;
}

.ss-hero-trust-row {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.ss-trust-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ss-text-muted);
}

/* HERO COLLAGE */
.ss-hero-collage {
  position: relative;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 18px;
  align-items: center;
}

.ss-collage-main-img-card {
  position: relative;
  border-radius: var(--ss-radius-xl);
  overflow: hidden;
  border: 6px solid #ffffff;
  box-shadow: var(--ss-shadow-float);
  aspect-ratio: 4 / 4.4;
}

.ss-main-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.ss-collage-main-img-card:hover .ss-main-img {
  transform: scale(1.02);
}

.ss-main-img-overlay-caption {
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 14px;
  border-radius: var(--ss-radius-pill);
  font-size: 13px;
  font-weight: 700;
  text-align: center;
}

.ss-collage-side-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ss-side-img-card {
  position: relative;
  border-radius: var(--ss-radius-lg);
  overflow: hidden;
  border: 5px solid #ffffff;
  box-shadow: var(--ss-shadow-card);
  aspect-ratio: 4 / 3.2;
}

.ss-side-img-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.ss-side-img-card:hover img {
  transform: scale(1.03);
}

.ss-side-tag {
  position: absolute;
  bottom: 8px;
  left: 8px;
  background: var(--ss-card-bg);
  padding: 4px 10px;
  border-radius: var(--ss-radius-pill);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ss-navy);
}

/* FLOATING TRUST PILLS */
.ss-floating-badge {
  position: absolute;
  background: var(--ss-card-bg);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: var(--ss-radius-pill);
  padding: 9px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
  z-index: 10;
}

.badge-top {
  top: 14px;
  right: -14px;
}

.badge-mid {
  top: 52%;
  left: -20px;
  transform: translateY(-50%);
}

.badge-bot {
  bottom: -16px;
  right: 18px;
  left: auto;
}

.ss-badge-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.icon-blue { background: var(--ss-sky-light); color: var(--ss-sky); }
.icon-pink { background: var(--ss-coral-light); color: var(--ss-coral); }
.icon-green { background: var(--ss-mint-light); color: var(--ss-mint); }
.icon-amber, .icon-orange { background: var(--ss-amber-light); color: var(--ss-amber); }
.icon-teal { background: var(--ss-teal-light); color: var(--ss-teal); }
.icon-purple { background: var(--ss-purple-light); color: var(--ss-purple); }
.icon-gold { background: var(--ss-gold-light); color: var(--ss-gold); }

.ss-floating-badge strong {
  display: block;
  font-size: 14px;
  color: var(--ss-navy);
  line-height: 1.2;
}

.ss-floating-badge small {
  display: block;
  font-size: 12px;
  color: var(--ss-text-muted);
}

/* Mobile Trust Strip (Hidden on Desktop) */
.ss-mobile-trust-strip {
  display: none;
  margin-top: 24px;
  gap: 10px;
  flex-wrap: wrap;
}

.ss-mobile-chip {
  background: var(--ss-card-bg);
  border: 1px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-pill);
  padding: 8px 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--ss-navy);
  box-shadow: var(--ss-shadow-subtle);
}

/* ==========================================================================
   KEY STATS RIBBON
   ========================================================================== */
.ss-stats-section {
  background: var(--ss-card-bg);
  padding: 24px 0;
  border-bottom: 1px solid var(--ss-border);
}

.ss-stats-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
}

.ss-stat-pill {
  background: #f8fafc;
  border: 1px solid var(--ss-border);
  border-radius: var(--ss-radius-pill);
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.ss-stat-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.ss-stat-pill strong {
  display: block;
  font-size: 19px;
  font-weight: 900;
  color: var(--ss-navy);
  line-height: 1;
}

.ss-stat-pill span {
  font-size: 13px;
  color: var(--ss-text-muted);
  display: block;
  margin-top: 2px;
}

/* ==========================================================================
   ACCREDITATION & SAFETY BAR
   ========================================================================== */
.ss-accreditation-bar {
  background: #f8fafc;
  border-bottom: 1px solid var(--ss-border);
  padding: 14px 0;
}

.ss-accreditation-inner {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 16px;
}

.ss-acc-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ss-navy);
}

.ss-acc-divider {
  width: 1px;
  height: 20px;
  background: var(--ss-border-dark);
}

/* ==========================================================================
   SECTION COMMONS
   ========================================================================== */
.ss-section {
  padding: 72px 0;
  width: 100%;
}

.ss-section-header {
  margin-bottom: 42px;
}

.ss-section-header.text-center {
  text-align: center;
}

.ss-section-tag {
  display: inline-block;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--ss-coral-dark);
  background: var(--ss-coral-light);
  padding: 4px 12px;
  border-radius: var(--ss-radius-pill);
  margin-bottom: 10px;
}

.ss-section-title {
  font-size: clamp(26px, 3.4vw, 36px);
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 12px;
}

.title-emoji {
  font-size: 26px;
}

.ss-section-desc {
  font-size: 16.5px;
  color: var(--ss-text-muted);
  max-width: 640px;
  margin: 0 auto;
}

/* ==========================================================================
   WHY FAMILIES CHOOSE SCHOLARSPRING (6 CARDS)
   ========================================================================== */
.ss-why-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.ss-why-card {
  background: var(--ss-card-bg);
  border: 1px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-lg);
  padding: 28px 24px;
  text-align: left;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  box-shadow: var(--ss-shadow-subtle);
}

.ss-why-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--ss-shadow-card);
  border-color: rgba(251, 113, 133, 0.4);
}

.ss-why-icon-wrap {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  margin-bottom: 16px;
}

.ss-why-card h3 {
  font-size: 18px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 8px;
}

.ss-why-card p {
  font-size: 14.5px;
  color: var(--ss-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* ==========================================================================
   CAMPUS SPACES EXPLORER
   ========================================================================== */
.ss-campus-section {
  background: #f8fafc;
}

.ss-campus-explorer {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ss-space-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.ss-space-tab-btn {
  background: var(--ss-card-bg);
  border: 1px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-md);
  padding: 14px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  transition: all 0.2s ease;
}

.ss-tab-num {
  font-size: 12px;
  font-weight: 800;
  color: var(--ss-coral);
  background: var(--ss-coral-light);
  padding: 3px 7px;
  border-radius: 6px;
}

.ss-tab-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ss-navy);
}

.ss-space-tab-btn:hover {
  border-color: var(--ss-coral);
}

.ss-space-tab-btn.active {
  background: var(--ss-coral);
  border-color: var(--ss-coral);
  box-shadow: 0 6px 18px rgba(251, 113, 133, 0.35);
}

.ss-space-tab-btn.active .ss-tab-num {
  background: var(--ss-card-bg);
  color: var(--ss-coral-dark);
}

.ss-space-tab-btn.active .ss-tab-title {
  color: #ffffff;
}

.ss-space-display-card {
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-xl);
  border: 1px solid var(--ss-border);
  box-shadow: var(--ss-shadow-card);
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
}

.ss-space-media-col {
  position: relative;
  min-height: 380px;
}

.ss-space-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ss-space-badge {
  position: absolute;
  bottom: 16px;
  left: 16px;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: var(--ss-radius-pill);
  font-size: 13.5px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}

.ss-space-info-col {
  padding: 36px 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.ss-space-label {
  font-size: 12.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--ss-mint-dark);
  margin-bottom: 8px;
}

.ss-space-info-col h3 {
  font-size: 26px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 12px;
}

.ss-space-info-col p {
  font-size: 15.5px;
  color: var(--ss-text-muted);
  line-height: 1.6;
  margin: 0 0 20px;
}

.ss-space-info-col h4 {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 12px;
}

.ss-space-features-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 24px;
}

.ss-space-feature-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: var(--ss-text-main);
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: 8px;
}

.ss-space-cta-row {
  margin-top: 6px;
}

/* ==========================================================================
   PROGRAMS FOR EVERY STAGE
   ========================================================================== */
.ss-programs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.ss-program-card {
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-xl);
  overflow: hidden;
  border: 1px solid var(--ss-border-dark);
  box-shadow: var(--ss-shadow-card);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.ss-program-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--ss-shadow-float);
}

.card-mint:hover { border-color: var(--ss-mint); }
.card-amber:hover { border-color: var(--ss-amber); }
.card-blue:hover { border-color: var(--ss-sky); }
.card-pink:hover { border-color: var(--ss-coral); }

.ss-program-img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.ss-program-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.ss-program-card:hover .ss-program-img-wrap img {
  transform: scale(1.04);
}

.ss-program-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: var(--ss-card-bg);
  color: var(--ss-navy);
  font-size: 12px;
  font-weight: 800;
  padding: 5px 12px;
  border-radius: var(--ss-radius-pill);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.ss-program-body {
  padding: 22px 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.ss-program-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 6px;
  flex-wrap: wrap;
  gap: 6px;
}

.ss-program-name {
  font-size: 20px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0;
}

.ss-program-age {
  font-size: 13px;
  font-weight: 700;
  color: var(--ss-coral-dark);
}

.ss-program-desc {
  font-size: 14.5px;
  color: var(--ss-text-muted);
  line-height: 1.5;
  margin: 0 0 16px;
  flex: 1;
}

.ss-program-highlights-mini {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
  padding-top: 10px;
  border-top: 1px dashed var(--ss-border-dark);
}

.ss-mini-hl {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ss-text-main);
}

.ss-btn-learn-more {
  background: #f8fafc;
  border: 1px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-pill);
  padding: 10px 16px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ss-navy);
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ss-program-card:hover .ss-btn-learn-more {
  background: var(--ss-navy);
  color: #ffffff;
  border-color: var(--ss-navy);
}

/* ==========================================================================
   LEARNING ROADMAP (6 PILLARS)
   ========================================================================== */
.ss-roadmap-section {
  background: var(--ss-card-bg);
}

.ss-roadmap-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.ss-pillar-card {
  position: relative;
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-lg);
  padding: 32px 24px 26px;
  border: 1px solid var(--ss-border-dark);
  box-shadow: var(--ss-shadow-subtle);
  transition: all 0.25s ease;
}

.ss-pillar-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--ss-shadow-card);
}

.ss-pillar-num {
  position: absolute;
  top: 16px;
  right: 18px;
  font-size: 26px;
  font-weight: 900;
  color: #e2e8f0;
}

.ss-pillar-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  margin-bottom: 16px;
}

.p-blue .ss-pillar-icon { background: var(--ss-sky-light); color: var(--ss-sky); }
.p-yellow .ss-pillar-icon { background: var(--ss-gold-light); color: var(--ss-gold); }
.p-red .ss-pillar-icon { background: var(--ss-coral-light); color: var(--ss-coral); }
.p-purple .ss-pillar-icon { background: var(--ss-purple-light); color: var(--ss-purple); }
.p-indigo .ss-pillar-icon { background: #e0e7ff; color: #4338ca; }
.p-green .ss-pillar-icon { background: var(--ss-mint-light); color: var(--ss-mint); }

.ss-pillar-card h4 {
  font-size: 18px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 8px;
}

.ss-pillar-card p {
  font-size: 14.5px;
  color: var(--ss-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* ==========================================================================
   TUITION & SCHEDULE ESTIMATOR
   ========================================================================== */
.ss-tuition-section {
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
}

.ss-tuition-card-box {
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-xl);
  border: 1px solid var(--ss-border);
  box-shadow: var(--ss-shadow-card);
  padding: 36px;
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 36px;
  align-items: center;
}

.ss-tuition-controls {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.ss-calc-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ss-calc-label {
  font-size: 14px;
  font-weight: 800;
  color: var(--ss-navy);
}

.ss-calc-btn-group {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.ss-calc-option {
  flex: 1;
  min-width: 120px;
  background: #f8fafc;
  border: 1.5px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-md);
  padding: 12px 14px;
  font-size: 14px;
  font-weight: 700;
  color: var(--ss-navy);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
}

.ss-calc-option:hover {
  border-color: var(--ss-coral);
}

.ss-calc-option.active {
  background: var(--ss-coral-light);
  border-color: var(--ss-coral);
  color: var(--ss-coral-dark);
}

.ss-tuition-result-panel {
  background: linear-gradient(145deg, #0f172a 0%, #1e293b 100%);
  border-radius: var(--ss-radius-lg);
  padding: 32px 28px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
}

.ss-result-tag {
  font-size: 12.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #38bdf8;
  margin-bottom: 8px;
}

.ss-price-display {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 20px;
}

.ss-curr {
  font-size: 26px;
  font-weight: 800;
  color: #ffffff;
}

.ss-amt {
  font-size: 44px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: -1px;
}

.ss-mo {
  font-size: 16px;
  color: #94a3b8;
  margin-left: 4px;
}

.ss-tuition-included-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.ss-inc-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  color: #cbd5e1;
}

.ss-sibling-toggle-btn {
  background: #f8fafc;
  border: 1.5px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-md);
  padding: 12px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
  width: 100%;
}

.ss-sibling-toggle-btn:hover {
  border-color: var(--ss-coral);
  background: var(--ss-card-bg);
}

.ss-sibling-toggle-btn.active {
  background: var(--ss-coral-light);
  border-color: var(--ss-coral);
}

.ss-sibling-check {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 2px solid var(--ss-border-dark);
  background: var(--ss-card-bg);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  color: #ffffff;
  transition: all 0.2s ease;
}

.ss-sibling-check.checked {
  background: var(--ss-coral);
  border-color: var(--ss-coral);
}

.ss-sibling-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ss-sibling-copy strong {
  font-size: 13.5px;
  color: var(--ss-navy);
}

.ss-sibling-copy span {
  font-size: 12px;
  color: var(--ss-text-muted);
}

.ss-orig-price {
  font-size: 22px;
  font-weight: 700;
  color: #94a3b8;
  text-decoration: line-through;
  margin-left: 10px;
}

.ss-discount-ribbon {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.35);
  color: #34d399;
  font-size: 12.5px;
  padding: 6px 12px;
  border-radius: var(--ss-radius-pill);
  margin-bottom: 16px;
}

.ss-discount-ribbon strong {
  color: #6ee7b7;
}

.ss-calc-btn-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ss-calc-cta {
  padding: 12px 14px;
  font-size: 14.5px;
}

.ss-calc-note {
  display: block;
  font-size: 11.5px;
  color: #94a3b8;
  margin-top: 10px;
  text-align: center;
}

/* ==========================================================================
   TEACHERS SECTION
   ========================================================================== */
.ss-teachers-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.ss-teacher-card {
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-xl);
  overflow: hidden;
  border: 1px solid var(--ss-border-dark);
  box-shadow: var(--ss-shadow-card);
  transition: all 0.25s ease;
  display: flex;
  flex-direction: column;
}

.ss-teacher-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--ss-shadow-float);
}

.ss-teacher-img-wrap {
  aspect-ratio: 1 / 1;
  overflow: hidden;
  position: relative;
}

.ss-teacher-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.ss-teacher-card:hover .ss-teacher-img-wrap img {
  transform: scale(1.03);
}

.ss-teacher-info {
  padding: 22px 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.ss-teacher-name {
  font-size: 20px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 4px;
}

.ss-teacher-role {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ss-coral-dark);
  margin-bottom: 8px;
}

.ss-teacher-badge-row {
  margin-bottom: 8px;
}

.ss-teacher-exp {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  background: #f1f5f9;
  color: var(--ss-navy);
  padding: 3px 8px;
  border-radius: 6px;
}

.ss-teacher-creds {
  font-size: 12px;
  color: var(--ss-text-light);
  margin: 0 0 10px;
  line-height: 1.4;
}

.ss-teacher-quote {
  font-size: 13.5px;
  font-style: italic;
  color: var(--ss-text-muted);
  line-height: 1.5;
  margin: auto 0 0;
  padding-top: 10px;
  border-top: 1px dashed var(--ss-border-dark);
}

/* ==========================================================================
   SCHEDULE TIMELINE & MILESTONES
   ========================================================================== */
.ss-schedule-split-section {
  background: #f8fafc;
}

.ss-split-grid {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 40px;
  align-items: start;
}

.ss-col-title {
  font-size: 28px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 18px;
}

.ss-schedule-filter-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.ss-sched-btn {
  background: var(--ss-card-bg);
  border: 1px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-pill);
  padding: 8px 16px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ss-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.ss-sched-btn:hover {
  color: var(--ss-navy);
  border-color: var(--ss-navy);
}

.ss-sched-btn.active {
  background: var(--ss-navy);
  color: #ffffff;
  border-color: var(--ss-navy);
}

.ss-schedule-table {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-lg);
  padding: 16px;
  border: 1px solid var(--ss-border);
  box-shadow: var(--ss-shadow-card);
}

.ss-schedule-row {
  display: grid;
  grid-template-columns: 160px 1fr;
  align-items: center;
  padding: 11px 14px;
  border-radius: 10px;
  transition: background 0.15s ease;
}

.ss-schedule-row:hover {
  background: #f8fafc;
}

.ss-time-col {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ss-navy);
}

.ss-activity-col strong {
  display: block;
  font-size: 14.5px;
  color: var(--ss-navy);
}

.ss-activity-col small {
  display: block;
  font-size: 13px;
  color: var(--ss-text-muted);
}

/* MILESTONE CARDS */
.ss-milestone-cards-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ss-m-card {
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-lg);
  padding: 20px;
  border: 1px solid var(--ss-border);
  box-shadow: var(--ss-shadow-subtle);
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.ss-m-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.ss-m-body {
  flex: 1;
}

.ss-m-body h4 {
  font-size: 16px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 4px;
}

.ss-m-body p {
  font-size: 13.5px;
  color: var(--ss-text-muted);
  line-height: 1.45;
  margin: 0;
}

.ss-m-bar-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2px;
}

.ss-m-bar-head strong {
  font-size: 14px;
  color: var(--ss-purple);
  font-weight: 800;
}

.ss-m-bar-track {
  width: 100%;
  height: 8px;
  background: #f1f5f9;
  border-radius: var(--ss-radius-pill);
  overflow: hidden;
  margin-top: 8px;
}

.ss-m-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--ss-coral) 0%, var(--ss-purple) 100%);
  border-radius: var(--ss-radius-pill);
}

/* ==========================================================================
   ENROLLMENT JOURNEY
   ========================================================================== */
.ss-enrollment-section {
  background: var(--ss-card-bg);
}

.ss-enroll-steps-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  position: relative;
}

.ss-enroll-step {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: var(--ss-card-bg);
  padding: 16px 10px;
}

.ss-step-bubble {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  margin-bottom: 12px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
}

.ss-step-badge {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--ss-coral-dark);
  background: var(--ss-coral-light);
  padding: 2px 8px;
  border-radius: var(--ss-radius-pill);
  margin-bottom: 6px;
}

.ss-enroll-step h4 {
  font-size: 15.5px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 6px;
}

.ss-enroll-step p {
  font-size: 13px;
  color: var(--ss-text-muted);
  line-height: 1.45;
  margin: 0;
}

.ss-step-line {
  flex: 0 0 30px;
  height: 2px;
  background: var(--ss-border-dark);
  align-self: center;
  margin-top: -30px;
}

/* ==========================================================================
   FAMILY REVIEWS
   ========================================================================== */
.ss-reviews-section {
  background: linear-gradient(180deg, #ffffff 0%, #fff7ed 100%);
}

.ss-google-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--ss-card-bg);
  border: 1px solid var(--ss-border-dark);
  padding: 6px 16px;
  border-radius: var(--ss-radius-pill);
  box-shadow: var(--ss-shadow-subtle);
  font-size: 13.5px;
  color: var(--ss-navy);
  margin-top: 8px;
}

.ss-family-reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.ss-review-card {
  background: var(--ss-card-bg);
  border-radius: var(--ss-radius-xl);
  padding: 28px 24px;
  border: 1px solid var(--ss-border-dark);
  box-shadow: var(--ss-shadow-card);
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
}

.ss-review-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--ss-shadow-float);
}

.ss-review-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.ss-fam-img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  flex-shrink: 0;
}

.ss-fam-name {
  display: block;
  font-size: 15.5px;
  color: var(--ss-navy);
}

.ss-fam-tag {
  display: block;
  font-size: 12.5px;
  color: var(--ss-coral-dark);
  font-weight: 600;
}

.ss-fam-stars {
  color: #f59e0b;
  letter-spacing: 2px;
  font-size: 14px;
  margin-top: 2px;
}

.ss-fam-quote {
  font-size: 14.5px;
  font-style: italic;
  color: var(--ss-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   SUPPORT FOR FAMILIES
   ========================================================================== */
.ss-support-section {
  background: var(--ss-card-bg);
}

.ss-support-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.ss-support-card {
  background: #f8fafc;
  border-radius: var(--ss-radius-lg);
  padding: 26px 20px;
  border: 1px solid var(--ss-border);
  transition: all 0.25s ease;
}

.ss-support-card:hover {
  background: var(--ss-card-bg);
  border-color: var(--ss-coral);
  box-shadow: var(--ss-shadow-card);
  transform: translateY(-3px);
}

.ss-supp-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  margin-bottom: 16px;
}

.ss-support-card h3 {
  font-size: 17px;
  font-weight: 800;
  color: var(--ss-navy);
  margin: 0 0 6px;
}

.ss-support-card p {
  font-size: 14px;
  color: var(--ss-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* ==========================================================================
   FAQS
   ========================================================================== */
.ss-faq-grid {
  max-width: 860px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ss-faq-card {
  background: var(--ss-card-bg);
  border: 1px solid var(--ss-border-dark);
  border-radius: var(--ss-radius-md);
  padding: 18px 22px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ss-faq-card:hover {
  border-color: var(--ss-coral);
}

.ss-faq-card.open {
  border-color: var(--ss-coral);
  box-shadow: var(--ss-shadow-subtle);
}

.ss-faq-q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 16px;
  font-weight: 700;
  color: var(--ss-navy);
}

.ss-faq-arrow {
  font-size: 20px;
  font-weight: 700;
  color: var(--ss-coral-dark);
  flex-shrink: 0;
}

.ss-faq-card:focus-visible {
  outline: 2px solid var(--ss-coral);
  outline-offset: 2px;
}

.ss-faq-a {
  padding-top: 12px;
  margin-top: 10px;
  border-top: 1px dashed var(--ss-border-dark);
  animation: ssFaqFadeIn 0.22s ease-out;
}

@keyframes ssFaqFadeIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.ss-faq-a p {
  font-size: 14.5px;
  color: var(--ss-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   COME SEE THE DIFFERENCE BANNER
   ========================================================================== */
.ss-banner-section {
  padding: 40px 0 60px;
}

.ss-banner-box {
  background: linear-gradient(135deg, #059669 0%, #10b981 100%);
  border-radius: var(--ss-radius-xl);
  padding: 40px 48px;
  box-shadow: 0 16px 40px rgba(5, 150, 105, 0.25);
}

.ss-banner-content {
  display: flex;
  align-items: center;
  gap: 36px;
}

.ss-banner-img-col {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  overflow: hidden;
  border: 5px solid #ffffff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.ss-banner-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ss-banner-text-col {
  flex: 1;
}

.ss-banner-text-col h2 {
  font-size: clamp(24px, 3.2vw, 34px);
  color: #ffffff;
  font-weight: 900;
  margin: 0 0 8px;
}

.ss-banner-text-col p {
  font-size: 16.5px;
  color: #d1fae5;
  margin: 0 0 22px;
}

.ss-banner-btn-group {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

/* ==========================================================================
   FOOTER
   ========================================================================== */
.ss-footer {
  background: var(--ss-navy);
  color: #ffffff;
  padding-top: 60px;
}

.ss-footer-grid {
  display: grid;
  grid-template-columns: 2fr 1.8fr 1.4fr 1.4fr;
  gap: 36px;
  padding-bottom: 50px;
}

.ss-footer-brand-col .ss-brand-title {
  color: #ffffff;
}

.ss-footer-slogan {
  font-size: 14.5px;
  color: #94a3b8;
  margin: 14px 0 16px;
  max-width: 320px;
}

.ss-footer-socials {
  display: flex;
  gap: 10px;
}

.ss-footer-socials a {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: grid;
  place-items: center;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}

.ss-footer-socials a:hover {
  background: var(--ss-coral);
  transform: translateY(-2px);
}

.ss-footer-col h4 {
  font-size: 15.5px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 16px;
}

.ss-footer-col p {
  font-size: 14px;
  color: #94a3b8;
  line-height: 1.55;
  margin: 0 0 8px;
}

.ss-footer-col a {
  display: block;
  font-size: 14px;
  color: #94a3b8;
  text-decoration: none;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.ss-footer-col a:hover {
  color: var(--ss-coral);
}

.ss-contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #94a3b8;
  margin-bottom: 12px;
}

.ss-contact-item a {
  display: inline;
  margin: 0;
}

.ss-footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 0;
  font-size: 13px;
  color: #64748b;
  text-align: center;
}

/* ==========================================================================
   MOBILE STICKY ACTION BAR
   ========================================================================== */
.ss-mobile-bottom-bar {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--ss-card-bg);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--ss-border);
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom, 0px));
  z-index: 990;
  box-shadow: 0 -4px 18px rgba(0, 0, 0, 0.08);
  gap: 12px;
}

.ss-mobile-bottom-bar.hidden-modal {
  display: none !important;
}

.ss-mob-action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 14px;
  min-height: 46px;
  border-radius: var(--ss-radius-pill);
  font-size: 14.5px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition: transform 0.15s ease, background 0.2s ease;
}

.ss-mob-action-btn:active {
  transform: scale(0.98);
}

.ss-mob-action-btn.phone {
  background: #f1f5f9;
  color: var(--ss-navy);
}

.ss-mob-action-btn.tour {
  background: var(--ss-coral);
  color: #ffffff;
}

/* ==========================================================================
   MODALS
   ========================================================================== */
.ss-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 20px 16px;
}

.ss-modal-card {
  background: var(--ss-card-bg);
  border-radius: 24px;
  width: min(560px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 34px;
  position: relative;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  margin: auto;
}

.ss-modal-close {
  position: absolute;
  right: 18px;
  top: 18px;
  background: #f1f5f9;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  color: #64748b;
  transition: all 0.2s ease;
}

.ss-modal-close:hover {
  background: #e2e8f0;
  color: var(--ss-navy);
}

.ss-modal-header h2 {
  font-size: 24px;
  color: var(--ss-navy);
  margin: 0 0 8px;
}

.ss-modal-header p {
  font-size: 14.5px;
  color: var(--ss-text-muted);
  margin: 0 0 20px;
}

.ss-modal-img-preview {
  border-radius: 14px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  margin-bottom: 20px;
  border: 1px solid var(--ss-border);
}

.ss-modal-img-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ss-modal-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ss-modal-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14.5px;
  color: var(--ss-text-main);
}

.ss-modal-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ss-form-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.ss-form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ss-form-group label {
  font-size: 13px;
  font-weight: 700;
  color: var(--ss-navy);
}

.ss-form-group input,
.ss-form-group select {
  padding: 11px 14px;
  border: 1px solid var(--ss-border-dark);
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  background: var(--ss-card-bg);
  transition: border-color 0.2s ease;
}

.ss-form-group input:focus,
.ss-form-group select:focus {
  border-color: var(--ss-coral);
}

.ss-modal-security {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 12px;
  color: #94a3b8;
  margin-top: 4px;
}

.ss-modal-success {
  text-align: center;
  padding: 24px 10px;
}

.ss-modal-success h3 {
  font-size: 22px;
  color: var(--ss-navy);
  margin: 14px 0 10px;
}

.ss-modal-success p {
  font-size: 14.5px;
  color: var(--ss-text-muted);
  margin-bottom: 22px;
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS
   ========================================================================== */
@media (max-width: 1180px) {
  .ss-nav-links {
    display: none !important;
  }

  .ss-mobile-toggle {
    display: inline-flex !important;
  }

  .ss-programs-grid,
  .ss-teachers-grid,
  .ss-support-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ss-space-tabs {
    grid-template-columns: repeat(2, 1fr);
  }

  .ss-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 992px) {
  .ss-hero-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .ss-hero-collage {
    max-width: 680px;
    margin: 0 auto;
  }

  .ss-space-display-card {
    grid-template-columns: 1fr;
  }

  .ss-space-media-col {
    min-height: 280px;
  }

  .ss-tuition-card-box {
    grid-template-columns: 1fr;
  }

  .ss-split-grid {
    grid-template-columns: 1fr;
  }

  .ss-why-grid,
  .ss-roadmap-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ss-family-reviews-grid {
    grid-template-columns: 1fr;
    max-width: 600px;
    margin: 0 auto;
  }

  .ss-banner-content {
    flex-direction: column;
    text-align: center;
  }

  .ss-banner-img-col {
    margin: 0 auto;
  }

  .ss-banner-btn-group {
    justify-content: center;
  }

  .ss-stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .ss-stat-pill:nth-child(4),
  .ss-stat-pill:nth-child(5) {
    grid-column: span 1;
  }

  .ss-enroll-steps-row {
    flex-direction: column;
    gap: 16px;
  }

  .ss-step-line {
    display: none;
  }
}

@media (max-width: 768px) {
  .ss-nav-tour-btn,
  .ss-nav-phone-link {
    display: none !important;
  }

  .ss-mobile-bottom-bar {
    display: flex;
  }

  .ss-hero-section {
    padding: 36px 0 48px;
  }

  .ss-section {
    padding: 50px 0;
  }

  .ss-wrap {
    width: calc(100% - 32px);
  }

  /* Floating badges -> convert to mobile strip for clean display */
  .badge-top, .badge-mid, .badge-bot {
    display: none;
  }

  .ss-mobile-trust-strip {
    display: flex;
  }

  .ss-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ss-stat-pill:last-child {
    grid-column: span 2;
  }

  .ss-accreditation-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .ss-acc-divider {
    display: none;
  }

  .ss-space-tabs {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .ss-space-features-grid {
    grid-template-columns: 1fr;
  }

  .ss-space-info-col {
    padding: 24px 20px;
  }

  .ss-why-grid,
  .ss-roadmap-grid,
  .ss-programs-grid,
  .ss-teachers-grid,
  .ss-support-grid,
  .ss-footer-grid {
    grid-template-columns: 1fr;
  }

  .ss-schedule-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }

  .ss-form-2col {
    grid-template-columns: 1fr;
  }

  .ss-tuition-card-box {
    padding: 22px 18px;
  }

  .ss-modal-card {
    padding: 24px 18px;
  }
}

@media (max-width: 480px) {
  .ss-wrap {
    width: calc(100% - 24px);
  }

  .ss-hero-btn-row {
    flex-direction: column;
    width: 100%;
  }

  .ss-btn-hero {
    width: 100%;
  }

  .ss-hero-collage {
    grid-template-columns: 1fr;
  }

  .ss-collage-side-stack {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .ss-stats-grid {
    grid-template-columns: 1fr;
  }

  .ss-stat-pill:last-child {
    grid-column: span 1;
  }

  .ss-banner-box {
    padding: 28px 18px;
  }

  .ss-calc-btn-group,
  .ss-calc-btn-actions {
    flex-direction: column;
    grid-template-columns: 1fr;
  }

  .ss-space-tab-btn {
    padding: 10px 10px;
    gap: 6px;
  }

  .ss-tab-title {
    font-size: 13px;
  }
}

/* ==========================================================================
   FLOATING SHOWCASE TOOLBAR CLEARANCE
   ========================================================================== */
.ss-footer-bottom {
  padding: 20px 0 92px;
}

@media (max-width: 768px) {
  .ss-footer-bottom {
    padding: 20px 0 36px;
  }
}

/* ==========================================================================
   DARK MOOD SUPPORT (FULL HIGH-CONTRAST WARM MIDNIGHT HARMONIZATION)
   ========================================================================== */
:root[data-theme-mood="dark"] .ss-site,
:root[data-theme-mood="dark"] .demo-canvas .ss-site,
html.dark .ss-site,
html.dark .demo-canvas .ss-site {
  --ss-card-bg: var(--theme-bg-surface, #131a29);
  --ss-surface-soft: var(--theme-bg-card, #182235);
  --ss-text-main: var(--theme-text-primary, #f8fafc);
  --ss-text-muted: var(--theme-text-secondary, #cbd5e1);
  --ss-text-light: var(--theme-text-muted, #94a3b8);
  --ss-border: var(--theme-border, rgba(255, 255, 255, 0.1));
  --ss-border-dark: rgba(255, 255, 255, 0.14);

  --ss-coral: #fb7185;
  --ss-coral-dark: #fda4af;
  --ss-coral-light: rgba(251, 113, 133, 0.16);
  --ss-mint: #4ade80;
  --ss-mint-dark: #86efac;
  --ss-mint-light: rgba(34, 197, 94, 0.16);
  --ss-sky: #38bdf8;
  --ss-sky-light: rgba(56, 189, 248, 0.16);
  --ss-amber: #fbbf24;
  --ss-amber-light: rgba(245, 158, 11, 0.16);
  --ss-purple: #c084fc;
  --ss-purple-light: rgba(168, 85, 247, 0.18);
  --ss-teal: #2dd4bf;
  --ss-teal-light: rgba(20, 184, 166, 0.16);
  --ss-gold: #fde047;
  --ss-gold-light: rgba(234, 179, 8, 0.16);

  --ss-shadow-subtle: 0 4px 18px rgba(0, 0, 0, 0.34);
  --ss-shadow-card: 0 12px 32px rgba(0, 0, 0, 0.44);
  --ss-shadow-float: 0 22px 48px rgba(0, 0, 0, 0.56);

  background-color: var(--theme-bg-base, #0b101b);
  color: var(--ss-text-main);
  color-scheme: dark;
}

/* Dark Mood: Fix all --ss-navy dark text on dark surfaces */
:root[data-theme-mood="dark"] .ss-site .ss-brand-title,
html.dark .ss-site .ss-brand-title,
:root[data-theme-mood="dark"] .ss-site .ss-nav-phone-link,
html.dark .ss-site .ss-nav-phone-link,
:root[data-theme-mood="dark"] .ss-site .ss-drawer-link,
html.dark .ss-site .ss-drawer-link,
:root[data-theme-mood="dark"] .ss-site .ss-drawer-phone-btn,
html.dark .ss-site .ss-drawer-phone-btn,
:root[data-theme-mood="dark"] .ss-site .ss-hero-tag-pill,
html.dark .ss-site .ss-hero-tag-pill,
:root[data-theme-mood="dark"] .ss-site .ss-title-navy,
html.dark .ss-site .ss-title-navy,
:root[data-theme-mood="dark"] .ss-site .ss-side-tag,
html.dark .ss-site .ss-side-tag,
:root[data-theme-mood="dark"] .ss-site .ss-floating-badge strong,
html.dark .ss-site .ss-floating-badge strong,
:root[data-theme-mood="dark"] .ss-site .ss-mobile-chip,
html.dark .ss-site .ss-mobile-chip,
:root[data-theme-mood="dark"] .ss-site .ss-stat-pill strong,
html.dark .ss-site .ss-stat-pill strong,
:root[data-theme-mood="dark"] .ss-site .ss-acc-badge,
html.dark .ss-site .ss-acc-badge,
:root[data-theme-mood="dark"] .ss-site .ss-section-title,
html.dark .ss-site .ss-section-title,
:root[data-theme-mood="dark"] .ss-site .ss-why-card h3,
html.dark .ss-site .ss-why-card h3,
:root[data-theme-mood="dark"] .ss-site .ss-tab-title,
html.dark .ss-site .ss-tab-title,
:root[data-theme-mood="dark"] .ss-site .ss-space-info-col h3,
html.dark .ss-site .ss-space-info-col h3,
:root[data-theme-mood="dark"] .ss-site .ss-space-info-col h4,
html.dark .ss-site .ss-space-info-col h4,
:root[data-theme-mood="dark"] .ss-site .ss-program-badge,
html.dark .ss-site .ss-program-badge,
:root[data-theme-mood="dark"] .ss-site .ss-program-name,
html.dark .ss-site .ss-program-name,
:root[data-theme-mood="dark"] .ss-site .ss-btn-learn-more,
html.dark .ss-site .ss-btn-learn-more,
:root[data-theme-mood="dark"] .ss-site .ss-pillar-card h4,
html.dark .ss-site .ss-pillar-card h4,
:root[data-theme-mood="dark"] .ss-site .ss-calc-label,
html.dark .ss-site .ss-calc-label,
:root[data-theme-mood="dark"] .ss-site .ss-calc-option,
html.dark .ss-site .ss-calc-option,
:root[data-theme-mood="dark"] .ss-site .ss-sibling-copy strong,
html.dark .ss-site .ss-sibling-copy strong,
:root[data-theme-mood="dark"] .ss-site .ss-teacher-name,
html.dark .ss-site .ss-teacher-name,
:root[data-theme-mood="dark"] .ss-site .ss-teacher-exp,
html.dark .ss-site .ss-teacher-exp,
:root[data-theme-mood="dark"] .ss-site .ss-col-title,
html.dark .ss-site .ss-col-title,
:root[data-theme-mood="dark"] .ss-site .ss-time-col,
html.dark .ss-site .ss-time-col,
:root[data-theme-mood="dark"] .ss-site .ss-activity-col strong,
html.dark .ss-site .ss-activity-col strong,
:root[data-theme-mood="dark"] .ss-site .ss-m-body h4,
html.dark .ss-site .ss-m-body h4,
:root[data-theme-mood="dark"] .ss-site .ss-enroll-step h4,
html.dark .ss-site .ss-enroll-step h4,
:root[data-theme-mood="dark"] .ss-site .ss-google-badge,
html.dark .ss-site .ss-google-badge,
:root[data-theme-mood="dark"] .ss-site .ss-fam-name,
html.dark .ss-site .ss-fam-name,
:root[data-theme-mood="dark"] .ss-site .ss-support-card h3,
html.dark .ss-site .ss-support-card h3,
:root[data-theme-mood="dark"] .ss-site .ss-faq-q,
html.dark .ss-site .ss-faq-q,
:root[data-theme-mood="dark"] .ss-site .ss-mob-action-btn.phone,
html.dark .ss-site .ss-mob-action-btn.phone,
:root[data-theme-mood="dark"] .ss-site .ss-modal-header h2,
html.dark .ss-site .ss-modal-header h2,
:root[data-theme-mood="dark"] .ss-site .ss-modal-card h4,
html.dark .ss-site .ss-modal-card h4,
:root[data-theme-mood="dark"] .ss-site .ss-form-group label,
html.dark .ss-site .ss-form-group label,
:root[data-theme-mood="dark"] .ss-site .ss-modal-success h3,
html.dark .ss-site .ss-modal-success h3 {
  color: #f8fafc;
}

/* Dark Mood: Replace all hardcoded light section gradients & #f8fafc / #f1f5f9 surfaces */
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-hero-section,
:root[data-theme-mood="dark"] .ss-site .ss-hero-section,
html.dark .demo-canvas .ss-site .ss-hero-section,
html.dark .ss-site .ss-hero-section {
  background: radial-gradient(circle at 18% 20%, rgba(20, 184, 166, 0.14) 0%, transparent 48%),
              radial-gradient(circle at 82% 24%, rgba(251, 113, 133, 0.12) 0%, transparent 46%),
              linear-gradient(180deg, var(--theme-bg-base, #0b101b) 0%, var(--ss-card-bg) 100%);
}

:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-stats-section,
:root[data-theme-mood="dark"] .ss-site .ss-stats-section,
html.dark .demo-canvas .ss-site .ss-stats-section,
html.dark .ss-site .ss-stats-section,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-roadmap-section,
:root[data-theme-mood="dark"] .ss-site .ss-roadmap-section,
html.dark .demo-canvas .ss-site .ss-roadmap-section,
html.dark .ss-site .ss-roadmap-section,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-enrollment-section,
:root[data-theme-mood="dark"] .ss-site .ss-enrollment-section,
html.dark .demo-canvas .ss-site .ss-enrollment-section,
html.dark .ss-site .ss-enrollment-section,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-support-section,
:root[data-theme-mood="dark"] .ss-site .ss-support-section,
html.dark .demo-canvas .ss-site .ss-support-section,
html.dark .ss-site .ss-support-section,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-section,
:root[data-theme-mood="dark"] .ss-site .ss-section,
html.dark .demo-canvas .ss-site .ss-section,
html.dark .ss-site .ss-section {
  background: var(--theme-bg-base, #0b101b);
}

:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-accreditation-bar,
:root[data-theme-mood="dark"] .ss-site .ss-accreditation-bar,
html.dark .demo-canvas .ss-site .ss-accreditation-bar,
html.dark .ss-site .ss-accreditation-bar,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-campus-section,
:root[data-theme-mood="dark"] .ss-site .ss-campus-section,
html.dark .demo-canvas .ss-site .ss-campus-section,
html.dark .ss-site .ss-campus-section,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-tuition-section,
:root[data-theme-mood="dark"] .ss-site .ss-tuition-section,
html.dark .demo-canvas .ss-site .ss-tuition-section,
html.dark .ss-site .ss-tuition-section,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-schedule-split-section,
:root[data-theme-mood="dark"] .ss-site .ss-schedule-split-section,
html.dark .demo-canvas .ss-site .ss-schedule-split-section,
html.dark .ss-site .ss-schedule-split-section,
:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-reviews-section,
:root[data-theme-mood="dark"] .ss-site .ss-reviews-section,
html.dark .demo-canvas .ss-site .ss-reviews-section,
html.dark .ss-site .ss-reviews-section {
  background: color-mix(in srgb, var(--ss-card-bg) 72%, var(--theme-bg-base, #0b101b));
}

:root[data-theme-mood="dark"] .ss-site .ss-nav-phone-link,
html.dark .ss-site .ss-nav-phone-link,
:root[data-theme-mood="dark"] .ss-site .ss-drawer-close,
html.dark .ss-site .ss-drawer-close,
:root[data-theme-mood="dark"] .ss-site .ss-drawer-phone-btn,
html.dark .ss-site .ss-drawer-phone-btn,
:root[data-theme-mood="dark"] .ss-site .ss-stat-pill,
html.dark .ss-site .ss-stat-pill,
:root[data-theme-mood="dark"] .ss-site .ss-space-feature-pill,
html.dark .ss-site .ss-space-feature-pill,
:root[data-theme-mood="dark"] .ss-site .ss-btn-learn-more,
html.dark .ss-site .ss-btn-learn-more,
:root[data-theme-mood="dark"] .ss-site .ss-calc-option,
html.dark .ss-site .ss-calc-option,
:root[data-theme-mood="dark"] .ss-site .ss-sibling-toggle-btn,
html.dark .ss-site .ss-sibling-toggle-btn,
:root[data-theme-mood="dark"] .ss-site .ss-teacher-exp,
html.dark .ss-site .ss-teacher-exp,
:root[data-theme-mood="dark"] .ss-site .ss-schedule-row:hover,
html.dark .ss-site .ss-schedule-row:hover,
:root[data-theme-mood="dark"] .ss-site .ss-m-bar-track,
html.dark .ss-site .ss-m-bar-track,
:root[data-theme-mood="dark"] .ss-site .ss-support-card,
html.dark .ss-site .ss-support-card,
:root[data-theme-mood="dark"] .ss-site .ss-mob-action-btn.phone,
html.dark .ss-site .ss-mob-action-btn.phone,
:root[data-theme-mood="dark"] .ss-site .ss-modal-close,
html.dark .ss-site .ss-modal-close {
  background: var(--ss-surface-soft);
  border-color: var(--ss-border-dark);
}

:root[data-theme-mood="dark"] .ss-site .ss-modal-close,
html.dark .ss-site .ss-modal-close,
:root[data-theme-mood="dark"] .ss-site .ss-drawer-close,
html.dark .ss-site .ss-drawer-close {
  color: #f8fafc;
}

:root[data-theme-mood="dark"] .ss-site .ss-collage-main-img-card,
html.dark .ss-site .ss-collage-main-img-card,
:root[data-theme-mood="dark"] .ss-site .ss-side-img-card,
html.dark .ss-site .ss-side-img-card,
:root[data-theme-mood="dark"] .ss-site .ss-fam-img,
html.dark .ss-site .ss-fam-img {
  border-color: rgba(255, 255, 255, 0.16);
}

:root[data-theme-mood="dark"] .ss-site .ss-floating-badge,
html.dark .ss-site .ss-floating-badge {
  background: color-mix(in srgb, var(--ss-card-bg) 94%, transparent);
  border-color: rgba(255, 255, 255, 0.16);
}

:root[data-theme-mood="dark"] .ss-site .ss-pillar-num,
html.dark .ss-site .ss-pillar-num {
  color: rgba(255, 255, 255, 0.12);
}

:root[data-theme-mood="dark"] .ss-site .p-indigo .ss-pillar-icon,
html.dark .ss-site .p-indigo .ss-pillar-icon {
  background: rgba(99, 102, 241, 0.2);
  color: #a5b4fc;
}

:root[data-theme-mood="dark"] .ss-site .ss-enroll-step,
html.dark .ss-site .ss-enroll-step {
  background: transparent;
}

:root[data-theme-mood="dark"] .ss-site .ss-calc-option.active,
html.dark .ss-site .ss-calc-option.active,
:root[data-theme-mood="dark"] .ss-site .ss-sibling-toggle-btn.active,
html.dark .ss-site .ss-sibling-toggle-btn.active {
  background: var(--ss-coral-light);
  border-color: var(--ss-coral);
  color: #fda4af;
}

:root[data-theme-mood="dark"] .ss-site .ss-sched-btn:hover,
html.dark .ss-site .ss-sched-btn:hover {
  color: #f8fafc;
  border-color: var(--ss-coral);
}

:root[data-theme-mood="dark"] .ss-site .ss-sched-btn.active,
html.dark .ss-site .ss-sched-btn.active,
:root[data-theme-mood="dark"] .ss-site .ss-program-card:hover .ss-btn-learn-more,
html.dark .ss-site .ss-program-card:hover .ss-btn-learn-more {
  background: var(--ss-coral);
  border-color: var(--ss-coral);
  color: var(--ss-btn-contrast, #ffffff);
}

:root[data-theme-mood="dark"] .ss-site .ss-tuition-result-panel,
html.dark .ss-site .ss-tuition-result-panel {
  background: linear-gradient(145deg, #090f1d 0%, #162238 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

:root[data-theme-mood="dark"] .ss-site .ss-btn-coral,
html.dark .ss-site .ss-btn-coral {
  background: #e11d48;
  color: #ffffff;
}

:root[data-theme-mood="dark"] .ss-site .ss-btn-coral:hover,
html.dark .ss-site .ss-btn-coral:hover {
  background: #be123c;
}

:root[data-theme-mood="dark"] .ss-site .ss-btn-mint,
html.dark .ss-site .ss-btn-mint {
  background: #16a34a;
  color: #ffffff;
}

:root[data-theme-mood="dark"] .ss-site .ss-btn-mint:hover,
html.dark .ss-site .ss-btn-mint:hover {
  background: #15803d;
}

:root[data-theme-mood="dark"] .ss-site .ss-banner-box,
html.dark .ss-site .ss-banner-box {
  background: linear-gradient(135deg, #065f46 0%, #047857 100%);
  border: 1px solid rgba(52, 211, 153, 0.25);
}

:root[data-theme-mood="dark"] .ss-site .ss-footer,
html.dark .ss-site .ss-footer {
  background: color-mix(in srgb, var(--theme-bg-base, #0b101b) 78%, #000000 22%);
  border-top: 1px solid var(--ss-border);
}

:root[data-theme-mood="dark"] .demo-canvas .ss-site .ss-modal-backdrop,
:root[data-theme-mood="dark"] .ss-site .ss-modal-backdrop,
html.dark .demo-canvas .ss-site .ss-modal-backdrop,
html.dark .ss-site .ss-modal-backdrop {
  background: rgba(7, 11, 20, 0.78);
}

:root[data-theme-mood="dark"] .ss-site .ss-form-group select option,
html.dark .ss-site .ss-form-group select option {
  background: var(--ss-card-bg);
  color: #f8fafc;
}

/* ==========================================================================
   LIGHT MOOD SUPPORT (HARMONIZED AIRY PRESCHOOL DAYLIGHT)
   ========================================================================== */
:root[data-theme-mood="light"] .ss-site,
:root[data-theme-mood="light"] .demo-canvas .ss-site,
html.light .ss-site,
html.light .demo-canvas .ss-site {
  color-scheme: light;
}

/* Light Mood: Tuition Estimator Result Panel */
:root[data-theme-mood="light"] .ss-site .ss-tuition-result-panel,
html.light .ss-site .ss-tuition-result-panel {
  background: linear-gradient(145deg, #f0f9ff 0%, #fff1f2 100%);
  border: 1px solid #e2e8f0;
  color: #0f172a;
}

:root[data-theme-mood="light"] .ss-site .ss-result-tag,
html.light .ss-site .ss-result-tag {
  color: var(--ss-coral-dark);
}

:root[data-theme-mood="light"] .ss-site .ss-curr,
html.light .ss-site .ss-curr,
:root[data-theme-mood="light"] .ss-site .ss-amt,
html.light .ss-site .ss-amt {
  color: #0f172a;
}

:root[data-theme-mood="light"] .ss-site .ss-mo,
html.light .ss-site .ss-mo,
:root[data-theme-mood="light"] .ss-site .ss-orig-price,
html.light .ss-site .ss-orig-price,
:root[data-theme-mood="light"] .ss-site .ss-calc-note,
html.light .ss-site .ss-calc-note {
  color: #475569;
}

:root[data-theme-mood="light"] .ss-site .ss-inc-item,
html.light .ss-site .ss-inc-item {
  color: #334155;
}

:root[data-theme-mood="light"] .ss-site .ss-discount-ribbon,
html.light .ss-site .ss-discount-ribbon {
  background: #ecfdf5;
  border-color: #6ee7b7;
  color: #047857;
}

:root[data-theme-mood="light"] .ss-site .ss-discount-ribbon strong,
html.light .ss-site .ss-discount-ribbon strong {
  color: #065f46;
}

/* Light Mood: Warm Daylight Editorial Footer */
:root[data-theme-mood="light"] .ss-site .ss-footer,
html.light .ss-site .ss-footer {
  background: #f8fafc;
  color: #0f172a;
  border-top: 1px solid #e2e8f0;
}

:root[data-theme-mood="light"] .ss-site .ss-footer-brand-col .ss-brand-title,
html.light .ss-site .ss-footer-brand-col .ss-brand-title,
:root[data-theme-mood="light"] .ss-site .ss-footer-col h4,
html.light .ss-site .ss-footer-col h4 {
  color: #0f172a;
}

:root[data-theme-mood="light"] .ss-site .ss-footer-slogan,
html.light .ss-site .ss-footer-slogan,
:root[data-theme-mood="light"] .ss-site .ss-footer-col p,
html.light .ss-site .ss-footer-col p,
:root[data-theme-mood="light"] .ss-site .ss-footer-col a,
html.light .ss-site .ss-footer-col a,
:root[data-theme-mood="light"] .ss-site .ss-contact-item,
html.light .ss-site .ss-contact-item {
  color: #475569;
}

:root[data-theme-mood="light"] .ss-site .ss-footer-col a:hover,
html.light .ss-site .ss-footer-col a:hover {
  color: var(--ss-coral-dark);
}

:root[data-theme-mood="light"] .ss-site .ss-footer-socials a,
html.light .ss-site .ss-footer-socials a {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #0f172a;
}

:root[data-theme-mood="light"] .ss-site .ss-footer-socials a:hover,
html.light .ss-site .ss-footer-socials a:hover {
  background: var(--ss-coral);
  border-color: var(--ss-coral);
  color: #ffffff;
}

:root[data-theme-mood="light"] .ss-site .ss-footer-bottom,
html.light .ss-site .ss-footer-bottom {
  border-top-color: #e2e8f0;
  color: #64748b;
}

/* ==========================================================================
   THEME SELECTOR & CUSTOM BACKGROUND SUPPORT
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .ss-site {
  --ss-coral: var(--theme-accent-primary, #fb7185);
  --ss-coral-dark: var(--theme-accent-primary-hover, #e11d48);
  --ss-coral-light: var(--theme-accent-primary-light, rgba(251, 113, 133, 0.14));
  --ss-mint: var(--theme-accent-secondary, #22c55e);
  --ss-mint-dark: var(--theme-accent-secondary-hover, var(--theme-accent-secondary, #16a34a));
  --ss-mint-light: color-mix(in srgb, var(--theme-accent-secondary, #22c55e) 15%, transparent);
  --ss-btn-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site .ss-btn-coral,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site .ss-space-tab-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site .ss-mob-action-btn.tour,
:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site .ss-sched-btn.active {
  background: var(--theme-accent-primary);
  border-color: var(--theme-accent-primary);
  color: var(--theme-accent-contrast, #ffffff);
  box-shadow: 0 6px 18px var(--theme-accent-glow, rgba(0, 0, 0, 0.2));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site .ss-btn-mint {
  background: var(--theme-accent-secondary);
  color: #ffffff;
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site .ss-banner-box {
  background: var(--theme-accent-gradient, linear-gradient(135deg, var(--theme-accent-primary), var(--theme-accent-secondary)));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .ss-site .ss-m-bar-fill {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
}

:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .ss-site,
:root[data-theme-preset]:not([data-theme-preset="original"]).dark .ss-site {
  --ss-coral-dark: color-mix(in srgb, var(--theme-accent-primary, #fb7185) 82%, #ffffff);
  --ss-mint-dark: color-mix(in srgb, var(--theme-accent-secondary, #4ade80) 82%, #ffffff);
}

/* Custom Background & Immersive Light Surface Harmony */
:root[data-theme-bg-mode="custom"] .ss-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .ss-site,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .demo-canvas .ss-site {
  --ss-card-bg: var(--theme-bg-surface, #ffffff);
  --ss-surface-soft: var(--theme-bg-card, #f8fafc);
  --ss-border: var(--theme-border, #e2e8f0);
  --ss-border-dark: var(--theme-border, #cbd5e1);
  --ss-text-main: var(--theme-text-primary, #1e293b);
  --ss-text-muted: var(--theme-text-secondary, #475569);
  background-color: var(--theme-bg-base, var(--ss-card-bg));
  color: var(--theme-text-primary, var(--ss-text-main));
}

:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ss-site .ss-hero-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ss-site .ss-tuition-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ss-site .ss-reviews-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ss-site .ss-campus-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ss-site .ss-schedule-split-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ss-site .ss-accreditation-bar,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .ss-site .ss-footer,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site .ss-hero-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site .ss-tuition-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site .ss-reviews-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site .ss-campus-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site .ss-schedule-split-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site .ss-accreditation-bar,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .ss-site .ss-footer {
  background: var(--theme-bg-base, #ffffff);
}
`;
