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
  ChevronLeft,
  ChevronRight,
  Clock,
  Clock3,
  Compass,
  FileCheck2,
  FileText,
  Flame,
  Globe,
  Globe2,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  Laptop,
  Languages,
  LineChart,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Mic,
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
  Video,
  Volume2,
  X,
  Zap,
} from "lucide-react";

// Import generated photo assets
import heroImgUrl from "../../assets/optimized/education/fluentpath/hero.jpg";
import instructorDanielaImg from "../../assets/optimized/education/fluentpath/instructor-daniela.jpg";
import instructorMichaelImg from "../../assets/optimized/education/fluentpath/instructor-michael.jpg";
import instructorLeilaImg from "../../assets/optimized/education/fluentpath/instructor-leila.jpg";
import instructorJeanImg from "../../assets/optimized/education/fluentpath/instructor-jean.jpg";
import classroomImgUrl from "../../assets/optimized/education/fluentpath/classroom.jpg";
import carouselFrenchImg from "../../assets/optimized/education/fluentpath/carousel-french.jpg";
import carouselItalianImg from "../../assets/optimized/education/fluentpath/carousel-italian.jpg";

// Language programs dataset
const programsData = [
  {
    id: "spanish-mastery",
    language: "Spanish",
    flag: "🇪🇸",
    tag: "Most Popular",
    badgeColor: "terracotta",
    title: "Spanish for Real-Life & Travel Fluency",
    cefr: "A1 ➔ B2 (Foundations to Advanced)",
    duration: "12 Weeks (36 Live Hours)",
    format: "Small Cohort (Max 6) + Speaking Labs",
    description: "Master conversational Spanish for travel, daily life, and cultural immersion with natural pronunciation, spontaneous dialogues, and essential grammar frameworks.",
    highlights: [
      "2x Weekly Live Speaking Cohort Classes",
      "Weekly Wine & Tapas Virtual Conversation Club",
      "Native-Speaker Audio Roleplays & Pronunciation Lab",
      "Official CEFR B2 Certificate of Completion",
    ],
    price: "$249/mo",
  },
  {
    id: "english-business",
    language: "English",
    flag: "🇬🇧",
    tag: "Career Accelerator",
    badgeColor: "navy",
    title: "English for Global Professionals & Executive Meetings",
    cefr: "B1 ➔ C1 (Intermediate to Fluency)",
    duration: "12 Weeks (40 Live Hours)",
    format: "Executive Seminar + 1:1 Coaching",
    description: "Conquer boardroom presentations, cross-border negotiations, email precision, and clear accent modulation for high-stakes international business careers.",
    highlights: [
      "Business Case Study Discussions & Pitch Practice",
      "Executive Vocabulary & Email Crafting Lab",
      "Bi-Weekly 1:1 Private Pronunciation Feedback",
      "LinkedIn Verified CEFR C1 Professional Credential",
    ],
    price: "$279/mo",
  },
  {
    id: "french-culture",
    language: "French",
    flag: "🇫🇷",
    tag: "Culture & Living",
    badgeColor: "blue",
    title: "French for Communication, Arts & Living Abroad",
    cefr: "A1 ➔ B2 (Beginner to Fluent)",
    duration: "12 Weeks (36 Live Hours)",
    format: "Live Interactive + Cultural Immersion",
    description: "Develop authentic Parisian rhythm, conversational confidence, and cultural competence for relocating, studying, or savoring the French lifestyle.",
    highlights: [
      "Authentic French Cinema & Literature Seminars",
      "Interactive Cafe & Everyday Scenarios Workshop",
      "Subjunctive & Verb Tense Mastery Without Rote Memorization",
      "Comprehensive DELF / DALF Exam Preparation Track",
    ],
    price: "$249/mo",
  },
  {
    id: "german-work",
    language: "German",
    flag: "🇩🇪",
    tag: "Work & Relocation",
    badgeColor: "sage",
    title: "German for Career, Tech & University Relocation",
    cefr: "A1 ➔ B2 (Complete Pathway)",
    duration: "12 Weeks (40 Live Hours)",
    format: "Live Online + Technical Writing Lab",
    description: "Build robust grammar foundations, technical workplace vocabulary, and spontaneous speaking skills tailored for the German, Austrian, and Swiss job markets.",
    highlights: [
      "German Workplace Culture & Business Etiquette",
      "Case Accusative / Dative Demystification Drills",
      "Job Interview & Visa Assessment Simulations",
      "Goethe-Zertifikat B1/B2 Practice Modules",
    ],
    price: "$269/mo",
  },
  {
    id: "arabic-foundations",
    language: "Arabic",
    flag: "🇦🇪",
    tag: "Heritage & Business",
    badgeColor: "gold",
    title: "Modern Standard & Levantine Arabic Foundations",
    cefr: "A1 ➔ B1 (Alphabet to Conversation)",
    duration: "12 Weeks (36 Live Hours)",
    format: "Interactive Studio + Audio Practice",
    description: "From reading the beautiful Arabic script in week one to holding lively conversations in Modern Standard Arabic and everyday Spoken Levantine dialect.",
    highlights: [
      "Rapid Arabic Script & Calligraphy Mastery Module",
      "Dialect vs. MSA Dual-Stream Speaking Framework",
      "Middle East Commercial & Cultural Nuance Coaching",
      "1:1 Weekly Pronunciation Audio Reviews",
    ],
    price: "$249/mo",
  },
  {
    id: "italian-lifestyle",
    language: "Italian",
    flag: "🇮🇹",
    tag: "Travel & Heritage",
    badgeColor: "terracotta",
    title: "Italian for Travel, Gastronomy & Dolce Vita",
    cefr: "A1 ➔ B2 (Conversational Pathway)",
    duration: "10 Weeks (30 Live Hours)",
    format: "Live Interactive + Travel Labs",
    description: "Immerse yourself in melodic Italian cadence, regional colloquialisms, food vocabulary, and effortless small talk for your next journey through Italy.",
    highlights: [
      "Regional Dialects & Italian Travel Simulation",
      "Art, History & Gastronomy Discussion Clubs",
      "Gesture & Conversational Rhythm Workshops",
      "Certificate of Italian Language Competence",
    ],
    price: "$229/mo",
  },
];

// Expert Instructors dataset
const instructorsData = [
  {
    name: "Daniela Ruiz",
    role: "Lead Spanish & Hispanic Culture Specialist",
    origin: "Madrid, Spain & Salamanca",
    alma: "Universidad de Salamanca (M.A. Applied Hispanic Linguistics)",
    experience: "11+ Years Teaching Adult Learners",
    students: "1,400+ Fluent Graduates",
    img: instructorDanielaImg,
    badge: "Native Castilian & Latin Am. Specialist",
    bio: "Daniela believes language is a bridge to authentic human connection. Her dynamic immersion workshops combine cultural storytelling with practical conversational instincts.",
  },
  {
    name: "Michael Chen",
    role: "Director of Business English & IELTS",
    origin: "London, UK & Cambridge",
    alma: "University of Cambridge (Delta / M.A. TESOL)",
    experience: "12+ Years Corporate Language Coaching",
    students: "1,850+ Executives & Professionals",
    img: instructorMichaelImg,
    badge: "Cambridge Delta Certified Master Coach",
    bio: "Former executive communication consultant in London and Singapore. Michael specializes in unlocking effortless confidence for non-native leaders in high-stakes environments.",
  },
  {
    name: "Leila Haddad",
    role: "Head of Arabic & Levantine Studies",
    origin: "Beirut, Lebanon",
    alma: "American University of Beirut (M.A. Arabic Literature & Pedagogy)",
    experience: "9+ Years Adult Immersion Instruction",
    students: "920+ Fluent Graduates",
    img: instructorLeilaImg,
    badge: "MSA & Levantine Dialect Expert",
    bio: "Leila has guided diplomats, journalists, and heritage learners to Arabic fluency using her proprietary phonetic deconstruction method.",
  },
  {
    name: "Jean-Baptiste Lefèvre",
    role: "French Literature & DELF Specialist",
    origin: "Paris, France",
    alma: "Sorbonne Université (M.A. French Pedagogy & Philosophy)",
    experience: "10+ Years International Language Coaching",
    students: "1,200+ Fluent Graduates",
    img: instructorJeanImg,
    badge: "Sorbonne Alum & DELF Examiner",
    bio: "Born and raised in Paris, Jean-Baptiste turns complex French grammar and idioms into intuitive conversations through cinema, literature, and humor.",
  },
];

// Interactive Placement Quiz Questions
const quizQuestions = [
  {
    id: 1,
    subject: "Conversational Instinct & Context",
    prompt: "A colleague in Madrid asks you: '¿Te apetece tomar un café después de la reunión?' What is the most natural, idiomatic response?",
    options: [
      { text: "A) ¡Claro que sí! Me vendría genial desconectar un poco.", isCorrect: true, cefr: "B1/B2 Natural" },
      { text: "B) Yo bebo café en la mesa con leche.", isCorrect: false, cefr: "A1 Literal" },
      { text: "C) El café es una bebida caliente de Colombia.", isCorrect: false, cefr: "A1 Grammar" },
      { text: "D) Sí, reunión es buena para nosotros.", isCorrect: false, cefr: "A0 Broken" },
    ],
    explanation: "'Me vendría genial desconectar un poco' demonstrates natural phrasing, conversational agility, and idiomatic ease.",
    tip: "FluentPath Method: We replace rigid textbook phrasing with real colloquial phrases used by native speakers daily.",
  },
  {
    id: 2,
    subject: "Professional English Precision",
    prompt: "Which sentence conveys diplomacy and authority when requesting a project revision from senior leadership?",
    options: [
      { text: "A) You made mistakes, so please change the entire timeline now.", isCorrect: false, cefr: "A2 Direct" },
      { text: "B) In light of the recent client feedback, I propose we adjust the milestones to ensure optimal deliverable quality.", isCorrect: true, cefr: "B2/C1 Executive" },
      { text: "C) We can maybe do something different if everyone is agreeing.", isCorrect: false, cefr: "B1 Hesitant" },
      { text: "D) The project is not happy with current dates.", isCorrect: false, cefr: "A1 Syntax" },
    ],
    explanation: "Option B utilizes diplomatic framing ('In light of...', 'I propose we adjust...') essential for international executive discussions.",
    tip: "FluentPath Method: Executive English classes drill pragmatic diplomacy and persuasive nuance.",
  },
  {
    id: 3,
    subject: "French Nuance & Social Register",
    prompt: "You are invited to a dinner party in Paris. How do you warmly compliment the host on the homemade meal?",
    options: [
      { text: "A) Ce plat est vraiment succulent, vous me donnerez la recette !", isCorrect: true, cefr: "B1/B2 Courteous" },
      { text: "B) La nourriture a des calories suffisantes pour moi.", isCorrect: false, cefr: "A1 Literal" },
      { text: "C) Je mange votre cuisine rapidement.", isCorrect: false, cefr: "A1 Mechanical" },
      { text: "D) C'est un dîner de Paris.", isCorrect: false, cefr: "A0 Fragment" },
    ],
    explanation: "'C'est vraiment succulent, vous me donnerez la recette !' is a quintessential warm French social compliment showing cultural flair.",
    tip: "FluentPath Method: Cultural etiquette is integrated seamlessly into every speaking module.",
  },
];

// Testimonials data
const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Senior UX Designer (Berlin)",
    lang: "German for Work",
    flag: "🇩🇪",
    gain: "A2 ➔ B2 in 14 Weeks",
    quote: "I had tried apps for two years and couldn't order a coffee without panicking. With FluentPath's live cohorts and Daniela's coaching, I just passed my B2 exam and lead design sprints in German!",
  },
  {
    name: "Arjun Patel",
    role: "Product Director (Global Fintech)",
    lang: "Business English & Executive",
    flag: "🇬🇧",
    gain: "C1 Fluency Mastered",
    quote: "The executive communication scenarios with Michael gave me the vocabulary and subtle diplomacy I needed for global boardroom pitches. My speaking confidence grew exponentially.",
  },
  {
    name: "Claire Montagne",
    role: "Travel Journalist & Author",
    lang: "Spanish Immersion",
    flag: "🇪🇸",
    gain: "B1 ➔ C1 Cultural Fluency",
    quote: "The wine and conversation clubs were the highlight of my week. You aren't memorizing conjugations in a void—you're laughing, debating, and living the language with incredible people.",
  },
];

// FAQs dataset
const faqs = [
  {
    q: "How does the FluentPath Placement Call & Assessment work?",
    a: "You'll meet 1-on-1 for 15 minutes with a Senior Language Advisor over video. We assess your spoken comfort, listening comprehension, grammar agility, and exact learning goals, placing you into a perfectly matched cohort of peers at your level.",
  },
  {
    q: "How large are the live cohort classes?",
    a: "We keep all our live group cohorts strictly capped at 4 to 6 adult students. This ensures that every learner speaks for a minimum of 20 to 30 minutes in every single 60-minute session with direct instructor guidance.",
  },
  {
    q: "What if I miss a live class due to work or travel?",
    a: "All live classes are recorded in HD and uploaded to your student portal within 2 hours, complete with searchable transcripts, instructor whiteboard notes, and speaking exercises. You can also drop into an alternate live session during the same week.",
  },
  {
    q: "Are the instructors native speakers with certified credentials?",
    a: "Yes, 100%. Every FluentPath instructor is a native speaker with a Master’s degree in Applied Linguistics, TESOL, or modern language pedagogy, and has a minimum of 5 years experience coaching adult professionals.",
  },
  {
    q: "Do I receive an official CEFR certificate upon graduation?",
    a: "Yes. Upon completing your 12-week course and passing the final spoken fluency capstone project, you receive a verified, shareable digital CEFR certificate recognized by employers and institutions worldwide.",
  },
  {
    q: "What is your 14-Day Fluency Guarantee?",
    a: "If after your first two weeks you don't feel noticeably more confident speaking your target language, simply let us know. We will switch your instructor, adjust your cohort level, or provide a 100% full refund with no hassle.",
  },
];

// Rich Hero Carousel Tracks Dataset
const heroSlides = [
  {
    id: "spanish",
    language: "Spanish",
    flag: "🇪🇸",
    badge: "Live Speaking Cohorts • Max 6 Adults",
    title: "Speak Spanish with",
    titleHighlight: "Native Fluency & Ease",
    desc: "Structured CEFR pathways, native Colombian & Castilian educators, and micro-cohorts designed for adults who want effortless conversations for travel, career, and culture.",
    img: heroImgUrl,
    accent: "terracotta",
    accentGlow: "rgba(214, 104, 79, 0.45)",
    primaryCta: "Book Spanish Placement Call",
    secondaryCta: "Take 3-Min Placement Quiz",
    secondaryTarget: "#quiz",
    hudTitle: "Real-Time Cohort Progress",
    cohortName: "Spanish Spoken Cohort B2",
    cohortWeek: "Week 7 of 12 (Fluency Accelerator)",
    currentLevel: "CEFR B2",
    gain: "+1.6 Levels",
    streak: "24 Days Active",
    focusTopic: "Spontaneous Idioms & Cultural Stories",
    fluencyScore: "88%",
    nextSession: "Today, 7:00 PM with Daniela Ruiz",
    tagline: "Live speaking cohorts & natural pronunciation",
    stats: [
      { label: "CEFR Velocity", val: "2.4x Faster" },
      { label: "Speaking Ratio", val: "70% Student Talk" },
      { label: "Cohort Size", val: "Max 6 Learners" },
    ],
  },
  {
    id: "english",
    language: "Executive English",
    flag: "🇬🇧",
    badge: "Executive Fluency • C1 Professional Credential",
    title: "Command Boardrooms & Meetings in",
    titleHighlight: "Polished Global English",
    desc: "Conquer high-stakes international presentations, cross-border negotiations, nuanced executive vocabulary, and clear accent modulation for senior corporate leadership.",
    img: classroomImgUrl,
    accent: "navy",
    accentGlow: "rgba(37, 99, 235, 0.45)",
    primaryCta: "Schedule Executive Diagnostic",
    secondaryCta: "Take 3-Min Placement Quiz",
    secondaryTarget: "#quiz",
    hudTitle: "Executive Speech Telemetry",
    cohortName: "Global Leadership Seminar C1",
    cohortWeek: "Week 5 of 12 (Boardroom Track)",
    currentLevel: "CEFR C1",
    gain: "+1.8 Levels",
    streak: "31 Days Active",
    focusTopic: "Cross-Border Negotiations & Pitching",
    fluencyScore: "94%",
    nextSession: "Tomorrow, 8:30 AM with Michael Vance",
    tagline: "Oxford & Ivy League certified corporate mentors",
    stats: [
      { label: "Career Velocity", val: "+42% Promoted" },
      { label: "Accent Clarity", val: "99% Metric" },
      { label: "Format", val: "1:1 + Masterclass" },
    ],
  },
  {
    id: "french",
    language: "French",
    flag: "🇫🇷",
    badge: "Parisian Conversation Salons • DELF/DALF",
    title: "Master Parisian French for",
    titleHighlight: "Travel, Art & Living Abroad",
    desc: "Cultivate authentic Parisian rhythm, effortless pronunciation, and cultural depth in conversational salon cohorts led by Sorbonne-educated native French language scholars.",
    img: carouselFrenchImg,
    accent: "blue",
    accentGlow: "rgba(59, 130, 246, 0.45)",
    primaryCta: "Join French Speaking Salon",
    secondaryCta: "Take 3-Min Placement Quiz",
    secondaryTarget: "#quiz",
    hudTitle: "Acoustic Phonetics Lab",
    cohortName: "Rive Gauche Speaking Salon B1+",
    cohortWeek: "Week 8 of 12 (Conversational Ease)",
    currentLevel: "CEFR B2.1",
    gain: "+1.5 Levels",
    streak: "19 Days Active",
    focusTopic: "Subjunctive Nuance & Cafe Scenarios",
    fluencyScore: "86%",
    nextSession: "Wednesday, 6:30 PM with Jean-Luc Dubois",
    tagline: "Authentic Parisian rhythm & cultural depth",
    stats: [
      { label: "DELF Pass Rate", val: "98.4%" },
      { label: "Cultural Salons", val: "Weekly Included" },
      { label: "Cohort Cap", val: "6 Adults Max" },
    ],
  },
  {
    id: "italian",
    language: "Italian",
    flag: "🇮🇹",
    badge: "Convivial Speaking Tables • A1 ➔ B2 Mastery",
    title: "Immerse in the Rhythm of",
    titleHighlight: "Authentic Conversational Italian",
    desc: "From ordering espresso with native cadence to unscripted cultural debates in convivial small circles, speak authentic Italian with warmth, gesture, and spontaneous confidence.",
    img: carouselItalianImg,
    accent: "gold",
    accentGlow: "rgba(212, 163, 89, 0.45)",
    primaryCta: "Begin Italian Journey",
    secondaryCta: "Take 3-Min Placement Quiz",
    secondaryTarget: "#quiz",
    hudTitle: "Spontaneous Speech Lab",
    cohortName: "Toscana Immersion Cohort",
    cohortWeek: "Week 6 of 12 (Real-World Speech)",
    currentLevel: "CEFR B1",
    gain: "+1.4 Levels",
    streak: "22 Days Active",
    focusTopic: "Gastronomy, Travel & Regional Nuances",
    fluencyScore: "91%",
    nextSession: "Thursday, 6:00 PM with Daniela & Matteo",
    tagline: "Warm Mediterranean immersion & expressive fluency",
    stats: [
      { label: "Fluency Velocity", val: "3.1 Months" },
      { label: "Speaking Time", val: "75% In Italian" },
      { label: "Community", val: "1,200+ Alumni" },
    ],
  },
];

export function FluentPathLanguages() {
  // Navigation & Scroll State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#top");

  // Program Filter State
  const [programFilter, setProgramFilter] = useState("All");

  // Interactive Placement Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizShowExp, setQuizShowExp] = useState<Record<number, boolean>>({});

  // Calculator State
  const [calcLang, setCalcLang] = useState("Spanish");
  const [currentLevel, setCurrentLevel] = useState("A2 (Elementary)");
  const [targetGoal, setTargetGoal] = useState("B2 (Fluent Conversational)");

  // Schedule Tab State
  const [scheduleTime, setScheduleTime] = useState<"evening" | "weekend" | "morning">("evening");

  // Pricing Toggle (Monthly vs Full Cohort)
  const [billingCycle, setBillingCycle] = useState<"monthly" | "cohort">("monthly");

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-advance hero carousel every 6.5s
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Instructor Modal State
  const [selectedInstructor, setSelectedInstructor] = useState<any | null>(null);

  // Placement Call Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    language: "Spanish",
    currentLevel: "Beginner (A1/A2)",
    preferredTime: "Weekday Evenings (6-9 PM)",
    goal: "Career & Workplace Fluency",
  });

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Sticky navbar listener & scrollspy
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ["top", "quiz", "programs", "calculator", "curriculum", "schedule", "instructors", "outcomes", "pricing", "faq"];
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

  // Body scroll lock & escape listener for mobile drawer and modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (isBookingOpen) setIsBookingOpen(false);
        if (selectedInstructor) setSelectedInstructor(null);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1180 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen || isBookingOpen || selectedInstructor) {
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
  }, [mobileMenuOpen, isBookingOpen, selectedInstructor]);

  // Smooth scroll handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveNav(href);
    setMobileMenuOpen(false);

    const targetId = href.substring(1);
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
    return p.language === programFilter;
  });

  return (
    <main className="fl-site" id="top" tabIndex={-1}>
      <style>{pageStyles}</style>
      {/* Sticky Header & Top Notification Bar */}
      <header className={`fl-header-wrapper ${isScrolled ? "scrolled" : ""}`}>
        {/* Top Announcement Bar */}
        <div className="fl-top-bar">
          <div className="fl-wrap fl-top-bar-content">
            <div className="fl-top-bar-text">
              <Sparkles className="icon-gold icon-sparkle" size={14} />
              <span>
                <strong>Summer & Fall 2026 Live Language Cohorts Open</strong>
                <span className="fl-top-bar-sub"> — Small cohorts limited to 6 adult learners per class</span>
              </span>
            </div>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="fl-top-bar-btn"
              aria-label="Book Free Placement Call"
            >
              <span>Book Placement Call</span>
              <ArrowRight size={13} className="fl-btn-arrow" />
            </button>
          </div>
        </div>

        {/* Main Sticky Navbar */}
        <nav className="fl-nav" aria-label="Main Navigation">
          <div className="fl-wrap fl-nav-inner">
            <a
              href="#top"
              className="fl-brand"
              onClick={(e) => handleNavClick(e, "#top")}
              aria-label="FluentPath Languages Home"
            >
              <div className="fl-brand-badge">
                <Globe2 size={22} />
              </div>
              <div className="fl-brand-text">
                <span className="fl-brand-title">Fluent<span className="fl-highlight">Path</span></span>
                <span className="fl-brand-sub">LANGUAGES & CULTURE</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="fl-nav-links">
              {[
                { name: "Overview", href: "#top" },
                { name: "Placement Quiz", href: "#quiz" },
                { name: "Programs", href: "#programs" },
                { name: "Curriculum", href: "#curriculum" },
                { name: "Schedule", href: "#schedule" },
                { name: "Instructors", href: "#instructors" },
                { name: "Outcomes", href: "#outcomes" },
                { name: "Pricing", href: "#pricing" },
                { name: "FAQ", href: "#faq" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`fl-nav-link ${activeNav === item.href ? "active" : ""}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Right Action Buttons */}
            <div className="fl-nav-cta-wrap">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="fl-btn-terracotta fl-nav-cta-btn"
              >
                <CalendarDays size={16} />
                <span>Book Placement Call</span>
              </button>

              <button
                className={`fl-mobile-toggle ${mobileMenuOpen ? "open" : ""}`}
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

      {/* Off-Canvas Mobile Drawer Overlay */}
      <div
        className={`fl-mobile-backdrop ${mobileMenuOpen ? "is-visible" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`fl-mobile-drawer ${mobileMenuOpen ? "is-open" : ""}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="fl-mobile-drawer-header">
          <div className="fl-brand-mini">
            <div className="fl-brand-badge-mini">
              <Globe2 size={18} />
            </div>
            <div className="fl-brand-text">
              <span className="fl-brand-title-mini">Fluent<span className="fl-highlight">Path</span></span>
              <span className="fl-brand-sub-mini">LANGUAGES</span>
            </div>
          </div>
          <button
            className="fl-mobile-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation drawer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="fl-mobile-drawer-body">
          <div className="fl-mobile-menu-label">Navigation Menu</div>
          <div className="fl-mobile-menu-links">
            {[
              { name: "Overview", href: "#top" },
              { name: "Placement Quiz", href: "#quiz" },
              { name: "Language Programs", href: "#programs" },
              { name: "Curriculum Roadmap", href: "#curriculum" },
              { name: "Weekly Schedule", href: "#schedule" },
              { name: "Native Instructors", href: "#instructors" },
              { name: "Student Outcomes", href: "#outcomes" },
              { name: "Pricing Plans", href: "#pricing" },
              { name: "FAQ", href: "#faq" },
            ].map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`fl-mobile-link ${activeNav === item.href ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span>{item.name}</span>
                <ChevronRight size={16} className="fl-mobile-link-arrow" />
              </a>
            ))}
          </div>
        </div>

        <div className="fl-mobile-drawer-footer">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsBookingOpen(true);
            }}
            className="fl-btn-terracotta fl-mobile-cta-btn"
          >
            <CalendarDays size={16} />
            <span>Book Free Placement Call</span>
          </button>
          <div className="fl-mobile-callout">
            <Sparkles size={13} className="icon-terracotta" />
            <span>15,000+ Adult Learners Reached Fluency</span>
          </div>
        </div>
      </div>

      {/* Hero Interactive Carousel Section */}
      <section
        id="top"
        className="fl-hero-carousel-wrap"
        aria-label="Language Immersion Programs Carousel"
        onMouseEnter={() => setIsPlaying(false)}
        onMouseLeave={() => setIsPlaying(true)}
      >
        <div className="fl-wrap">
          {/* Integrated Language Track Switcher Bar */}
          <div className="fl-track-switcher-bar">
            <div className="fl-track-tabs">
              {heroSlides.map((slide, sIdx) => {
                const isCurrent = sIdx === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentSlide(sIdx)}
                    className={`fl-track-tab ${isCurrent ? "active" : ""}`}
                    aria-label={`Select ${slide.language} immersion track`}
                  >
                    <span className="fl-tab-flag">{slide.flag}</span>
                    <span className="fl-tab-name">{slide.language}</span>
                    {isCurrent && <div className="fl-tab-progress-indicator" />}
                  </button>
                );
              })}
            </div>

            <div className="fl-track-nav-controls">
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                className="fl-track-arrow-btn"
                aria-label="Previous language slide"
                title="Previous track"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="fl-track-counter">
                <span>0{currentSlide + 1}</span>
                <span className="fl-counter-divider">/</span>
                <span>0{heroSlides.length}</span>
              </div>

              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                className="fl-track-arrow-btn"
                aria-label="Next language slide"
                title="Next track"
              >
                <ChevronRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="fl-track-play-btn"
                title={isPlaying ? "Pause autoplay" : "Resume autoplay"}
                aria-label={isPlaying ? "Pause autoplay" : "Resume autoplay"}
              >
                {isPlaying ? (
                  <span className="fl-pause-bars">
                    <span />
                    <span />
                  </span>
                ) : (
                  <Play size={12} />
                )}
              </button>
            </div>
          </div>

          {/* Carousel Slide Stage */}
          <div className="fl-carousel-stage">
            {heroSlides.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <div
                  key={slide.id}
                  className={`fl-carousel-slide ${isActive ? "active" : ""}`}
                  aria-hidden={!isActive}
                >
                  <div className="fl-slide-grid">
                    {/* Left Column: Copy & Actions */}
                    <div className="fl-slide-copy">
                      <div className={`fl-pill-badge fl-badge-${slide.accent}`}>
                        <Sparkles className="icon-terracotta" size={14} />
                        <span>{slide.badge}</span>
                      </div>

                      <h1 className="fl-hero-title">
                        {slide.title}
                        <br />
                        <span className={`fl-hero-gradient-text fl-grad-${slide.accent}`}>
                          {slide.titleHighlight}
                        </span>
                      </h1>

                      <p className="fl-hero-desc">{slide.desc}</p>

                      {/* Interactive Slide Feature Chips */}
                      <div className="fl-slide-stats-row">
                        {slide.stats.map((stat, sIdx) => (
                          <div key={sIdx} className="fl-slide-stat-chip">
                            <span className="fl-stat-chip-val">{stat.val}</span>
                            <span className="fl-stat-chip-lbl">{stat.label}</span>
                          </div>
                        ))}
                      </div>

                      {/* Slide Action Buttons */}
                      <div className="fl-hero-actions">
                        <button
                          type="button"
                          onClick={() => {
                            setBookingForm((prev) => ({
                              ...prev,
                              language: slide.language.includes("English") ? "English" : slide.language,
                            }));
                            setIsBookingOpen(true);
                          }}
                          className={`fl-btn-terracotta fl-hero-btn fl-btn-accent-${slide.accent}`}
                        >
                          <CalendarDays size={18} />
                          <span>{slide.primaryCta}</span>
                        </button>

                        <a
                          href="#quiz"
                          onClick={(e) => handleNavClick(e, "#quiz")}
                          className="fl-btn-secondary"
                        >
                          <span>{slide.secondaryCta}</span>
                          <ArrowRight size={16} />
                        </a>
                      </div>

                      {/* Trust Bar */}
                      <div className="fl-hero-trust-bar">
                        <div className="fl-trust-item">
                          <CheckCircle2 size={16} className="icon-sage" />
                          <span>Small Cohorts (Max 6)</span>
                        </div>
                        <div className="fl-trust-item">
                          <CheckCircle2 size={16} className="icon-sage" />
                          <span>Native-Level Educators</span>
                        </div>
                        <div className="fl-trust-item">
                          <Star size={16} className="icon-gold" />
                          <span>4.9/5 Rating (15,000+ Learners)</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Visual Photo Card with Floating Fluency Widgets */}
                    <div className="fl-hero-visual-wrapper">
                      <div className="fl-hero-image-card">
                        <img
                          src={slide.img}
                          alt={`${slide.language} Immersion Program`}
                          className="fl-hero-img"
                        />
                        <div className="fl-hero-overlay" />
                      </div>

                      {/* Floating Live Fluency Progress Card */}
                      <div className="fl-floating-fluency-card">
                        <div className="fl-floating-header">
                          <div className="fl-floating-avatar">
                            <span className="fl-flag-mini">{slide.flag}</span>
                          </div>
                          <div>
                            <strong>{slide.cohortName}</strong>
                            <small>{slide.cohortWeek}</small>
                          </div>
                        </div>

                        <div className="fl-fluency-mini-grid">
                          <div className="fl-fluency-badge">
                            <span>Current Level</span>
                            <strong>{slide.currentLevel}</strong>
                            <small className="fluency-gain">{slide.gain}</small>
                          </div>
                          <div className="fl-fluency-badge">
                            <span>Speaking Streak</span>
                            <strong>{slide.streak.split(" ")[0]} Days</strong>
                            <small className="fluency-gain">
                              <Flame size={12} style={{ display: "inline", verticalAlign: "middle", marginRight: "2px" }} /> Active
                            </small>
                          </div>
                        </div>

                        <div className="fl-progress-wrap">
                          <div className="fl-progress-label">
                            <span>{slide.focusTopic}</span>
                            <b>{slide.fluencyScore} Fluency Score</b>
                          </div>
                          <div className="fl-progress-bar">
                            <div
                              className={`fl-progress-fill fl-fill-${slide.accent}`}
                              style={{ width: slide.fluencyScore }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Floating Upcoming Conversation Club Badge */}
                      <div className="fl-floating-session-card">
                        <div className="fl-session-icon">
                          <MessageCircle size={16} />
                        </div>
                        <div className="fl-session-info">
                          <span>Next Live Speaking Lab</span>
                          <strong>{slide.nextSession}</strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setBookingForm((prev) => ({
                              ...prev,
                              language: slide.language.includes("English") ? "English" : slide.language,
                            }));
                            setIsBookingOpen(true);
                          }}
                          className="fl-session-join-btn"
                        >
                          Join
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proof Stats Ribbon */}
      <section className="fl-stats-section">
        <div className="fl-wrap fl-stats-grid">
          <div className="fl-stat-item">
            <div className="fl-stat-icon-wrap">
              <Users size={24} className="icon-gold" />
            </div>
            <strong className="fl-stat-number">15,000+</strong>
            <span className="fl-stat-label">Adult Learners Coached</span>
          </div>

          <div className="fl-stat-item">
            <div className="fl-stat-icon-wrap">
              <Trophy size={24} className="icon-terracotta" />
            </div>
            <strong className="fl-stat-number">92%</strong>
            <span className="fl-stat-label">Course Completion Rate</span>
          </div>

          <div className="fl-stat-item">
            <div className="fl-stat-icon-wrap">
              <Star size={24} className="icon-gold" />
            </div>
            <strong className="fl-stat-number">4.9 / 5.0</strong>
            <span className="fl-stat-label">Learner Satisfaction</span>
          </div>

          <div className="fl-stat-item">
            <div className="fl-stat-icon-wrap">
              <Globe size={24} className="icon-sage" />
            </div>
            <strong className="fl-stat-number">30+</strong>
            <span className="fl-stat-label">Countries Represented</span>
          </div>

          <div className="fl-stat-item">
            <div className="fl-stat-icon-wrap">
              <Award size={24} className="icon-gold" />
            </div>
            <strong className="fl-stat-number">CEFR</strong>
            <span className="fl-stat-label">Certified Framework</span>
          </div>
        </div>
      </section>

      {/* Interactive Tool 1: 3-Question Placement Quiz Drill */}
      <section className="fl-section soft-bg" id="quiz">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <Compass size={13} className="icon-terracotta" />
              <span>Interactive Level Check</span>
            </div>
            <h2 className="fl-section-title">Test Your Conversational Intuition</h2>
            <p className="fl-section-desc">
              Experience the type of real-life situational challenges, idiomatic nuances, and immediate feedback our learners practice every week.
            </p>
          </div>

          <div className="fl-quiz-card">
            {/* Quiz Navigation Tabs */}
            <div className="fl-quiz-tabs">
              {quizQuestions.map((q, idx) => (
                <button
                  key={q.id}
                  className={`fl-quiz-tab ${quizIndex === idx ? "active" : ""}`}
                  onClick={() => setQuizIndex(idx)}
                >
                  <span>Scenario {idx + 1}: {q.subject.split("&")[0]}</span>
                  {quizAnswers[q.id] !== undefined && (
                    <CheckCircle2 size={14} className="icon-sage" />
                  )}
                </button>
              ))}
            </div>

            {/* Current Question */}
            {(() => {
              const currentQ = quizQuestions[quizIndex];
              const selectedOptIndex = quizAnswers[currentQ.id];
              const isAnswered = selectedOptIndex !== undefined;

              return (
                <div className="fl-quiz-body">
                  <div className="fl-quiz-meta">
                    <span className="fl-quiz-tag">{currentQ.subject}</span>
                    <span className="fl-quiz-counter">Challenge {quizIndex + 1} of {quizQuestions.length}</span>
                  </div>

                  <p className="fl-quiz-prompt">{currentQ.prompt}</p>

                  <div className="fl-quiz-options">
                    {currentQ.options.map((opt, oIdx) => {
                      let optClass = "fl-quiz-opt";
                      if (isAnswered) {
                        if (opt.isCorrect) optClass += " is-correct";
                        else if (selectedOptIndex === oIdx) optClass += " is-wrong";
                      } else if (selectedOptIndex === oIdx) {
                        optClass += " selected";
                      }

                      return (
                        <button
                          key={opt.text}
                          className={optClass}
                          onClick={() => {
                            setQuizAnswers({
                              ...quizAnswers,
                              [currentQ.id]: oIdx,
                            });
                            setQuizShowExp({
                              ...quizShowExp,
                              [currentQ.id]: true,
                            });
                          }}
                        >
                          <div className="fl-opt-left">
                            <span>{opt.text}</span>
                            <small className="fl-opt-cefr">{opt.cefr}</small>
                          </div>
                          {isAnswered && opt.isCorrect && (
                            <Check size={16} className="icon-sage" />
                          )}
                          {isAnswered && !opt.isCorrect && selectedOptIndex === oIdx && (
                            <X size={16} className="icon-red" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Card */}
                  {quizShowExp[currentQ.id] && (
                    <div className="fl-quiz-explanation">
                      <div className="fl-exp-header">
                        <Sparkles size={16} className="icon-gold" />
                        <strong>Linguistic Breakdown & Rationale:</strong>
                      </div>
                      <p>{currentQ.explanation}</p>
                      <div className="fl-exp-tip">
                        <strong>FluentPath Insight:</strong> {currentQ.tip}
                      </div>
                    </div>
                  )}

                  <div className="fl-quiz-footer-actions">
                    <button
                      disabled={quizIndex === 0}
                      onClick={() => setQuizIndex((prev) => Math.max(0, prev - 1))}
                      className="fl-quiz-nav-btn"
                    >
                      Previous Scenario
                    </button>
                    {quizIndex < quizQuestions.length - 1 ? (
                      <button
                        onClick={() => setQuizIndex((prev) => Math.min(quizQuestions.length - 1, prev + 1))}
                        className="fl-quiz-nav-btn primary"
                      >
                        Next Scenario <ArrowRight size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => setIsBookingOpen(true)}
                        className="fl-btn-terracotta"
                      >
                        <CalendarDays size={15} />
                        <span>Book 15-Min Oral Placement Call</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Language Programs Showcase */}
      <section className="fl-section" id="programs">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <BookOpen size={13} className="icon-terracotta" />
              <span>Tailored Immersion Tracks</span>
            </div>
            <h2 className="fl-section-title">Explore Our Live Language Cohorts</h2>
            <p className="fl-section-desc">
              All courses are live, interactive, and outcomes-driven with a maximum of 6 adult students per cohort.
            </p>

            {/* Filter Buttons */}
            <div className="fl-filter-bar">
              {["All", "Spanish", "English", "French", "German", "Arabic", "Italian"].map((tab) => (
                <button
                  key={tab}
                  className={`fl-filter-btn ${programFilter === tab ? "active" : ""}`}
                  onClick={() => setProgramFilter(tab)}
                >
                  {tab === "All" ? "All Languages" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="fl-programs-grid">
            {filteredPrograms.map((prog) => (
              <div key={prog.id} className="fl-program-card">
                <div className="fl-prog-top">
                  <div className="fl-prog-flag-wrap">
                    <span className="fl-prog-flag">{prog.flag}</span>
                    <span className={`fl-prog-badge badge-${prog.badgeColor}`}>{prog.tag}</span>
                  </div>
                  <span className="fl-prog-cefr">{prog.cefr}</span>
                </div>

                <h3 className="fl-prog-title">{prog.title}</h3>
                <p className="fl-prog-desc">{prog.description}</p>

                <div className="fl-prog-meta-row">
                  <div>
                    <Clock size={13} className="icon-terracotta" />
                    <span>{prog.duration}</span>
                  </div>
                  <div>
                    <Users size={13} className="icon-terracotta" />
                    <span>{prog.format}</span>
                  </div>
                </div>

                <div className="fl-prog-divider" />

                <ul className="fl-prog-highlights">
                  {prog.highlights.map((feat) => (
                    <li key={feat}>
                      <Check size={14} className="icon-sage" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="fl-prog-footer">
                  <div className="fl-prog-price">
                    <small>Monthly Tuition</small>
                    <strong>{prog.price}</strong>
                  </div>
                  <button
                    onClick={() => {
                      setBookingForm({
                        ...bookingForm,
                        language: prog.language,
                      });
                      setIsBookingOpen(true);
                    }}
                    className="fl-prog-enroll-btn"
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

      {/* Curriculum Roadmap Section (CEFR 6-Step Journey) */}
      <section className="fl-section soft-bg" id="curriculum">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <GraduationCap size={13} className="icon-terracotta" />
              <span>Proven CEFR Framework</span>
            </div>
            <h2 className="fl-section-title">Your 6-Stage Roadmap to Fluency</h2>
            <p className="fl-section-desc">
              Every cohort follows a structured progression designed to transform hesitation into effortless natural conversation.
            </p>
          </div>

          <div className="fl-roadmap-grid">
            {[
              {
                step: "01",
                title: "Phonetic Foundations & Core Vocabulary",
                desc: "Master native pronunciation mechanics, tone rhythms, and the top 500 essential contextual words.",
                status: "Stage 1",
              },
              {
                step: "02",
                title: "Sentence Architecture & Tense Agility",
                desc: "Internalize past, present, and subjunctive structures naturally without confusing rote conjugation tables.",
                status: "Stage 2",
              },
              {
                step: "03",
                title: "Speed Listening & Real Accents",
                desc: "Train your ear on native conversational speeds, regional dialects, and fast audio deconstruction.",
                status: "Stage 3",
              },
              {
                step: "04",
                title: "Spontaneous Dialogue & Debate",
                desc: "Engage in live roleplays, debates, and unscripted problem-solving in small peer breakout rooms.",
                status: "Stage 4",
              },
              {
                step: "05",
                title: "Professional & Cultural Nuance",
                desc: "Master executive presentations, humor, idioms, email crafting, and cultural dining etiquette.",
                status: "Stage 5",
              },
              {
                step: "06",
                title: "Fluency Project & CEFR Certification",
                desc: "Deliver a live capstone presentation in your target language and receive your verified CEFR credential.",
                status: "Final Stage",
              },
            ].map((s) => (
              <div key={s.step} className="fl-road-card">
                <span className="fl-road-num">{s.step}</span>
                <h3 className="fl-road-title">{s.title}</h3>
                <p className="fl-road-desc">{s.desc}</p>
                <div className="fl-road-tag">
                  <CheckCircle2 size={13} className="icon-sage" />
                  <span>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Schedule Timetable */}
      <section className="fl-section" id="schedule">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <Calendar size={13} className="icon-terracotta" />
              <span>Designed for Busy Adults</span>
            </div>
            <h2 className="fl-section-title">Sample Weekly Live Cohort Schedule</h2>
            <p className="fl-section-desc">
              Choose evening or weekend class slots that fit seamlessly into your professional and personal routine.
            </p>

            <div className="fl-schedule-tabs">
              <button
                className={`fl-sched-tab-btn ${scheduleTime === "evening" ? "active" : ""}`}
                onClick={() => setScheduleTime("evening")}
              >
                Weekday Evenings (6:00 – 9:00 PM EST)
              </button>
              <button
                className={`fl-sched-tab-btn ${scheduleTime === "weekend" ? "active" : ""}`}
                onClick={() => setScheduleTime("weekend")}
              >
                Weekend Intensives (Sat & Sun)
              </button>
              <button
                className={`fl-sched-tab-btn ${scheduleTime === "morning" ? "active" : ""}`}
                onClick={() => setScheduleTime("morning")}
              >
                Early Morning Boosters (7:30 – 8:45 AM)
              </button>
            </div>
          </div>

          <div className="fl-schedule-table-wrap">
            <div className="fl-schedule-table">
              <div className="fl-sched-row fl-sched-header-row">
                <div className="fl-sched-cell cell-time">Time Slot</div>
                <div className="fl-sched-cell">Monday</div>
                <div className="fl-sched-cell">Tuesday</div>
                <div className="fl-sched-cell">Wednesday</div>
                <div className="fl-sched-cell">Thursday</div>
                <div className="fl-sched-cell">Friday</div>
                <div className="fl-sched-cell highlight-weekend">Saturday</div>
                <div className="fl-sched-cell highlight-weekend">Sunday</div>
              </div>

              {scheduleTime === "evening" && (
                <>
                  <div className="fl-sched-row">
                    <div className="fl-sched-cell cell-time">6:00 – 7:15 PM</div>
                    <div className="fl-sched-cell slot-grammar">Grammar & Structure Lab</div>
                    <div className="fl-sched-cell slot-speaking">Spontaneous Speaking Club</div>
                    <div className="fl-sched-cell slot-grammar">Grammar & Structure Lab</div>
                    <div className="fl-sched-cell slot-speaking">Spontaneous Speaking Club</div>
                    <div className="fl-sched-cell slot-culture">Virtual Wine & Culture Night</div>
                    <div className="fl-sched-cell slot-rest">Rest & Self-Paced Audio</div>
                    <div className="fl-sched-cell slot-rest">Rest</div>
                  </div>
                  <div className="fl-sched-row">
                    <div className="fl-sched-cell cell-time">7:30 – 8:45 PM</div>
                    <div className="fl-sched-cell slot-listening">Listening Lab & Accents</div>
                    <div className="fl-sched-cell slot-coaching">1:1 Instructor Office Hours</div>
                    <div className="fl-sched-cell slot-listening">Listening Lab & Accents</div>
                    <div className="fl-sched-cell slot-coaching">1:1 Instructor Office Hours</div>
                    <div className="fl-sched-cell slot-rest">Free Evening</div>
                    <div className="fl-sched-cell slot-speaking">Global Coffee Conversation</div>
                    <div className="fl-sched-cell slot-rest">Rest</div>
                  </div>
                </>
              )}

              {scheduleTime === "weekend" && (
                <>
                  <div className="fl-sched-row">
                    <div className="fl-sched-cell cell-time">10:00 – 11:30 AM</div>
                    <div className="fl-sched-cell slot-rest">15m Daily Flashcards</div>
                    <div className="fl-sched-cell slot-rest">15m Daily Flashcards</div>
                    <div className="fl-sched-cell slot-rest">15m Daily Flashcards</div>
                    <div className="fl-sched-cell slot-rest">15m Daily Flashcards</div>
                    <div className="fl-sched-cell slot-rest">Prep Notes</div>
                    <div className="fl-sched-cell slot-speaking">Intensive Speaking Immersion (90m)</div>
                    <div className="fl-sched-cell slot-speaking">Intensive Speaking Immersion (90m)</div>
                  </div>
                  <div className="fl-sched-row">
                    <div className="fl-sched-cell cell-time">12:00 – 1:30 PM</div>
                    <div className="fl-sched-cell slot-rest">Self Study</div>
                    <div className="fl-sched-cell slot-rest">Self Study</div>
                    <div className="fl-sched-cell slot-rest">Self Study</div>
                    <div className="fl-sched-cell slot-rest">Self Study</div>
                    <div className="fl-sched-cell slot-rest">Rest</div>
                    <div className="fl-sched-cell slot-grammar">Grammar & Syntax Breakdown</div>
                    <div className="fl-sched-cell slot-culture">Cultural Seminar & Roleplay</div>
                  </div>
                </>
              )}

              {scheduleTime === "morning" && (
                <>
                  <div className="fl-sched-row">
                    <div className="fl-sched-cell cell-time">7:30 – 8:45 AM</div>
                    <div className="fl-sched-cell slot-speaking">Morning Coffee Conversation</div>
                    <div className="fl-sched-cell slot-grammar">Grammar Coffee Lab</div>
                    <div className="fl-sched-cell slot-speaking">Morning Coffee Conversation</div>
                    <div className="fl-sched-cell slot-grammar">Grammar Coffee Lab</div>
                    <div className="fl-sched-cell slot-listening">Weekly Review & Q&A</div>
                    <div className="fl-sched-cell slot-rest">Rest</div>
                    <div className="fl-sched-cell slot-rest">Rest</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Expert Native Instructors Showcase */}
      <section className="fl-section soft-bg" id="instructors">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <Users size={13} className="icon-terracotta" />
              <span>Passionate Native Educators</span>
            </div>
            <h2 className="fl-section-title">Learn from Master Language Coaches</h2>
            <p className="fl-section-desc">
              All FluentPath educators hold Master's degrees in Linguistics and have over a decade of experience guiding adult learners to fluency.
            </p>
          </div>

          <div className="fl-instructors-grid">
            {instructorsData.map((inst) => (
              <div key={inst.name} className="fl-instructor-card">
                <div className="fl-inst-img-wrap">
                  <img
                    src={inst.img}
                    alt={inst.name}
                    className="fl-inst-img"
                  />
                  <span className="fl-inst-badge">{inst.badge}</span>
                </div>

                <div className="fl-inst-body">
                  <h3 className="fl-inst-name">{inst.name}</h3>
                  <span className="fl-inst-role">{inst.role}</span>
                  <div className="fl-inst-alma">
                    <GraduationCap size={14} className="icon-terracotta" />
                    <span>{inst.alma}</span>
                  </div>

                  <p className="fl-inst-bio">{inst.bio}</p>

                  <div className="fl-inst-stat-pill">
                    <Sparkles size={13} className="icon-gold" />
                    <strong>{inst.students}</strong>
                  </div>

                  <button
                    onClick={() => setSelectedInstructor(inst)}
                    className="fl-inst-profile-btn"
                  >
                    <span>View Bio & Methodology</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Classroom & Immersion Studio Showcase Banner */}
      <section className="fl-classroom-banner-section">
        <div className="fl-wrap fl-classroom-grid">
          <div className="fl-classroom-image-wrap">
            <img
              src={classroomImgUrl}
              alt="FluentPath Live Online Interactive Language Immersion Session"
              className="fl-classroom-img"
            />
          </div>
          <div className="fl-classroom-copy">
            <div className="fl-pill-badge gold-badge">
              <Sparkles size={13} className="icon-gold" />
              <span>Small-Group Live Immersion</span>
            </div>
            <h2 className="fl-classroom-title">
              Dynamic Live Immersion. No Dry Drills.
            </h2>
            <p className="fl-classroom-desc">
              Forget robotic flashcard apps and crowded 30-person lecture halls. At FluentPath, you learn through lively debates, unscripted dialogues, and immediate phonetic correction in cohorts capped at 6 peers.
            </p>

            <div className="fl-classroom-perks">
              <div className="fl-perk-item">
                <CheckCircle2 size={18} className="icon-sage" />
                <div>
                  <strong>100% Target Language Immersion</strong>
                  <p>Speak, think, and laugh in your target language from day one with intuitive gestures and context.</p>
                </div>
              </div>
              <div className="fl-perk-item">
                <CheckCircle2 size={18} className="icon-sage" />
                <div>
                  <strong>AI-Powered Speech Analytics</strong>
                  <p>Receive weekly pitch and phonetics breakdown reports to pinpoint your exact accent modulation.</p>
                </div>
              </div>
              <div className="fl-perk-item">
                <CheckCircle2 size={18} className="icon-sage" />
                <div>
                  <strong>Weekly Global Social Clubs</strong>
                  <p>Join virtual tapas, wine tastings, cooking clubs, and film debates with learners worldwide.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="fl-btn-terracotta fl-classroom-btn"
            >
              <CalendarDays size={16} />
              <span>Book Your Free Placement Call</span>
            </button>
          </div>
        </div>
      </section>

      {/* Verified Outcomes & Results */}
      <section className="fl-section" id="outcomes">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <Trophy size={13} className="icon-terracotta" />
              <span>Proven Learner Results</span>
            </div>
            <h2 className="fl-section-title">Real Numbers. Real Fluency.</h2>
            <p className="fl-section-desc">
              See how our 12-week live immersion cohorts transform speaking confidence and unlock global career opportunities.
            </p>
          </div>

          <div className="fl-results-grid">
            <div className="fl-result-card">
              <span className="fl-result-label">Speaking Confidence Boost</span>
              <strong className="fl-result-val">89%</strong>
              <span className="fl-result-sub">Of learners report zero hesitation</span>
              <div className="fl-result-bar-wrapper">
                <div className="fl-result-bar-fill" style={{ width: "89%" }} />
              </div>
              <p className="fl-result-detail">
                Able to converse freely in spontaneous travel and workplace scenarios after 12 weeks.
              </p>
            </div>

            <div className="fl-result-card">
              <span className="fl-result-label">Average CEFR Progression</span>
              <strong className="fl-result-val">+1.3</strong>
              <span className="fl-result-sub">CEFR levels advanced per cohort</span>
              <div className="fl-result-bar-wrapper">
                <div className="fl-result-bar-fill sage-fill" style={{ width: "93%" }} />
              </div>
              <p className="fl-result-detail">
                93% of graduates advance at least one full CEFR proficiency tier (e.g. A2 to B2).
              </p>
            </div>

            <div className="fl-result-card">
              <span className="fl-result-label">Course Completion Rate</span>
              <strong className="fl-result-val">92%</strong>
              <span className="fl-result-sub">Highest in online adult education</span>
              <div className="fl-result-bar-wrapper">
                <div className="fl-result-bar-fill gold-fill" style={{ width: "92%" }} />
              </div>
              <p className="fl-result-detail">
                Our accountability, small cohorts, and personal feedback keep adult learners engaged.
              </p>
            </div>

            <div className="fl-result-card">
              <span className="fl-result-label">Career & Relocation Impact</span>
              <strong className="fl-result-val">76%</strong>
              <span className="fl-result-sub">Promotions, visas & expat jobs</span>
              <div className="fl-result-bar-wrapper">
                <div className="fl-result-bar-fill navy-fill" style={{ width: "76%" }} />
              </div>
              <p className="fl-result-detail">
                Learners successfully passed embassy language interviews and international job screenings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="fl-section soft-bg">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <Star size={13} className="icon-gold" />
              <span>Learner Stories</span>
            </div>
            <h2 className="fl-section-title">What Our Global Community Says</h2>
            <p className="fl-section-desc">
              Discover how adults from tech, healthcare, journalism, and creative industries reached conversational ease with FluentPath.
            </p>
          </div>

          <div className="fl-testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.name} className="fl-testimonial-card">
                <div className="fl-t-header">
                  <div className="fl-t-flag">{t.flag}</div>
                  <div>
                    <strong className="fl-t-name">{t.name}</strong>
                    <small className="fl-t-role">{t.role}</small>
                  </div>
                </div>

                <div className="fl-t-gain-pill">
                  <Trophy size={13} className="icon-gold" />
                  <span>{t.gain}</span>
                </div>

                <p className="fl-t-quote">“{t.quote}”</p>

                <div className="fl-t-footer">
                  <span className="fl-t-stars">★★★★★</span>
                  <span className="fl-t-program">{t.lang}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="fl-section" id="pricing">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <Zap size={13} className="icon-terracotta" />
              <span>Simple, Transparent Tuition</span>
            </div>
            <h2 className="fl-section-title">Choose the Plan That Fits Your Goals</h2>
            <p className="fl-section-desc">
              All plans include live certified instructor sessions, small cohorts, and our 14-day 100% money-back guarantee.
            </p>

            <div className="fl-billing-toggle">
              <button
                className={`fl-billing-btn ${billingCycle === "monthly" ? "active" : ""}`}
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly Membership
              </button>
              <button
                className={`fl-billing-btn ${billingCycle === "cohort" ? "active" : ""}`}
                onClick={() => setBillingCycle("cohort")}
              >
                Full 12-Week Cohort <span className="save-tag">Save $100</span>
              </button>
            </div>
          </div>

          <div className="fl-pricing-grid">
            {/* Essentials Plan */}
            <div className="fl-pricing-card">
              <h3 className="fl-pricing-tier">Essentials Track</h3>
              <p className="fl-pricing-subtitle">Core live foundations and conversation labs for steady progress.</p>
              <div className="fl-pricing-price">
                <strong>{billingCycle === "monthly" ? "$149" : "$399"}</strong>
                <small>{billingCycle === "monthly" ? "/ month" : " / 12-week access"}</small>
              </div>

              <ul className="fl-pricing-features">
                <li><Check size={14} className="icon-sage" /> 2x Weekly Live Cohort Sessions (60 min)</li>
                <li><Check size={14} className="icon-sage" /> Small Cohorts (Capped at 6 Students)</li>
                <li><Check size={14} className="icon-sage" /> Access to 24/7 Digital Audio Portal</li>
                <li><Check size={14} className="icon-sage" /> Weekly Instructor Homework Reviews</li>
                <li><Check size={14} className="icon-sage" /> Community Speaking Lounge Access</li>
              </ul>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="fl-pricing-btn"
              >
                Select Essentials
              </button>
            </div>

            {/* Guided Cohort Plan (Most Popular) */}
            <div className="fl-pricing-card popular">
              <div className="fl-popular-badge">Most Popular Cohort</div>
              <h3 className="fl-pricing-tier">Guided Immersion</h3>
              <p className="fl-pricing-subtitle">The optimal balance of live classes, speaking clubs, and personal feedback.</p>
              <div className="fl-pricing-price">
                <strong>{billingCycle === "monthly" ? "$249" : "$649"}</strong>
                <small>{billingCycle === "monthly" ? "/ month" : " / full 12-week cohort"}</small>
              </div>

              <ul className="fl-pricing-features">
                <li><Check size={14} className="icon-sage" /> <strong>Everything in Essentials, plus:</strong></li>
                <li><Check size={14} className="icon-sage" /> 3x Weekly Live Master Classes & Labs</li>
                <li><Check size={14} className="icon-sage" /> Weekly Wine & Coffee Conversation Clubs</li>
                <li><Check size={14} className="icon-sage" /> Bi-Weekly 1:1 Private Pronunciation Checks</li>
                <li><Check size={14} className="icon-sage" /> <strong>Official CEFR Verified Certification</strong></li>
                <li><Check size={14} className="icon-sage" /> AI Speech Analytics & Audio Recordings</li>
              </ul>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="fl-btn-terracotta fl-pricing-popular-btn"
              >
                Enroll in Guided Immersion
              </button>
            </div>

            {/* Intensive Immersion Plan */}
            <div className="fl-pricing-card">
              <h3 className="fl-pricing-tier">Intensive Mastery</h3>
              <p className="fl-pricing-subtitle">Accelerated fast-track for professional relocation, interviews, and fluency.</p>
              <div className="fl-pricing-price">
                <strong>{billingCycle === "monthly" ? "$399" : "$999"}</strong>
                <small>{billingCycle === "monthly" ? "/ month" : " / complete private cohort"}</small>
              </div>

              <ul className="fl-pricing-features">
                <li><Check size={14} className="icon-sage" /> <strong>Everything in Guided, plus:</strong></li>
                <li><Check size={14} className="icon-sage" /> 5x Weekly Live Classes + Weekend Intensives</li>
                <li><Check size={14} className="icon-sage" /> Weekly Private 1:1 45-Min Coaching Session</li>
                <li><Check size={14} className="icon-sage" /> Job Interview & Visa Presentation Simulation</li>
                <li><Check size={14} className="icon-sage" /> Direct Coach WhatsApp Voice Note Mentorship</li>
              </ul>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="fl-pricing-btn"
              >
                Apply for Intensive
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="fl-section soft-bg" id="faq">
        <div className="fl-wrap">
          <div className="fl-section-header text-center">
            <div className="fl-pill-badge">
              <HelpCircle size={13} className="icon-terracotta" />
              <span>Common Questions</span>
            </div>
            <h2 className="fl-section-title">Frequently Asked Questions</h2>
            <p className="fl-section-desc">
              Everything you need to know about our levels, methodology, schedule flexibility, and placement process.
            </p>
          </div>

          <div className="fl-faq-accordion">
            {faqs.map((faq, idx) => (
              <div
                key={faq.q}
                className={`fl-faq-item ${openFaq === idx ? "open" : ""}`}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div className="fl-faq-question">
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className="fl-faq-chevron" />
                </div>
                {openFaq === idx && (
                  <div className="fl-faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action Banner */}
      <section className="fl-cta-section">
        <div className="fl-wrap fl-cta-content">
          <div className="fl-cta-badge">
            <Globe2 size={28} />
          </div>
          <div className="fl-cta-text">
            <h2>Your Next Natural Conversation Starts Today.</h2>
            <p>
              Book your complimentary 15-minute oral placement consultation with our senior educators and receive your tailored CEFR study roadmap.
            </p>
          </div>
          <button
            onClick={() => setIsBookingOpen(true)}
            className="fl-btn-gold"
          >
            <CalendarDays size={18} />
            <span>Book Placement Call</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="fl-footer">
        <div className="fl-wrap fl-footer-content">
          <div className="fl-footer-col fl-footer-brand-col">
            <a href="#top" className="fl-brand-footer">
              <Globe2 size={24} className="icon-terracotta" />
              <span>Fluent<span className="fl-highlight">Path</span> Languages</span>
            </a>
            <p className="fl-footer-tagline">
              Empowering adults worldwide to speak new languages with natural ease, cultural depth, and unwavering confidence.
            </p>
            <div className="fl-footer-contact">
              <div><Phone size={14} className="icon-terracotta" /> +1 (415) 555-0188</div>
              <div><Mail size={14} className="icon-terracotta" /> admissions@fluentpathlanguages.com</div>
              <div><Clock size={14} className="icon-terracotta" /> Mon – Sat: 8:00 AM – 9:00 PM EST</div>
            </div>
          </div>

          <div className="fl-footer-col">
            <h4>Languages</h4>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Spanish for Real Life</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Business English & Executive</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>French for Living Abroad</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>German for Tech & Career</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Modern Standard Arabic</a>
            <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")}>Italian for Gastronomy</a>
          </div>

          <div className="fl-footer-col">
            <h4>Method & Portal</h4>
            <a href="#quiz" onClick={(e) => handleNavClick(e, "#quiz")}>Oral Placement Quiz</a>
            <a href="#curriculum" onClick={(e) => handleNavClick(e, "#curriculum")}>CEFR Curriculum Roadmap</a>
            <a href="#schedule" onClick={(e) => handleNavClick(e, "#schedule")}>Weekly Class Schedule</a>
            <a href="#instructors" onClick={(e) => handleNavClick(e, "#instructors")}>Native Educator Team</a>
            <a href="#outcomes" onClick={(e) => handleNavClick(e, "#outcomes")}>Verified Student Outcomes</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "#faq")}>Frequently Asked Questions</a>
          </div>

          <div className="fl-footer-col fl-footer-newsletter-col">
            <h4>Global Insights Newsletter</h4>
            <p>Subscribe for weekly cultural idioms, language learning hacks, and global immersion workshop invites.</p>
            <form onSubmit={handleNewsletterSubmit} className="fl-newsletter-form">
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
              <small className="fl-newsletter-success">
                ✓ Merci! You've been subscribed to FluentPath Insights.
              </small>
            )}
          </div>
        </div>

        <div className="fl-footer-bottom">
          <div className="fl-wrap fl-bottom-flex">
            <span>© 2026 FluentPath Languages LLC. All rights reserved. CEFR levels are aligned with the Council of Europe Language Framework.</span>
            <div className="fl-bottom-links">
              <a href="#top">Privacy Policy</a>
              <a href="#top">Terms of Service</a>
              <a href="#top">14-Day Guarantee</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Free Placement Call Booking Modal */}
      {isBookingOpen && (
        <div
          className="fl-modal-backdrop"
          onClick={() => setIsBookingOpen(false)}
        >
          <div
            className="fl-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="fl-modal-close-btn"
              onClick={() => setIsBookingOpen(false)}
              aria-label="Close booking modal"
            >
              <X size={20} />
            </button>

            {!bookingSubmitted ? (
              <>
                <div className="fl-modal-header">
                  <div className="fl-pill-badge">
                    <Sparkles size={13} className="icon-terracotta" />
                    <span>Complimentary Placement Session</span>
                  </div>
                  <h2>Schedule Your 15-Min Placement Call</h2>
                  <p>
                    Connect with a Senior Language Advisor to pinpoint your spoken CEFR level and match you into the ideal small cohort.
                  </p>
                </div>

                <form onSubmit={handleBookingSubmit} className="fl-modal-form">
                  <div className="fl-form-row">
                    <div className="fl-form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jessica Miller"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      />
                    </div>

                    <div className="fl-form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="jessica@example.com"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="fl-form-row">
                    <div className="fl-form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      />
                    </div>

                    <div className="fl-form-group">
                      <label>Target Language</label>
                      <select
                        value={bookingForm.language}
                        onChange={(e) => setBookingForm({ ...bookingForm, language: e.target.value })}
                      >
                        <option value="Spanish">Spanish (Castilian & Latin Am.)</option>
                        <option value="English">Business & Executive English</option>
                        <option value="French">French (Parisian & DELF)</option>
                        <option value="German">German (Work & University)</option>
                        <option value="Arabic">Modern Standard & Levantine Arabic</option>
                        <option value="Italian">Italian (Travel & Gastronomy)</option>
                      </select>
                    </div>
                  </div>

                  <div className="fl-form-row">
                    <div className="fl-form-group">
                      <label>Current Experience</label>
                      <select
                        value={bookingForm.currentLevel}
                        onChange={(e) => setBookingForm({ ...bookingForm, currentLevel: e.target.value })}
                      >
                        <option value="Complete Beginner (A1)">Complete Beginner (A1)</option>
                        <option value="Elementary / Rusty (A2)">Elementary / Rusty (A2)</option>
                        <option value="Intermediate Conversational (B1)">Intermediate Conversational (B1)</option>
                        <option value="Upper Intermediate (B2)">Upper Intermediate (B2)</option>
                        <option value="Advanced / Professional (C1)">Advanced / Professional (C1)</option>
                      </select>
                    </div>

                    <div className="fl-form-group">
                      <label>Preferred Schedule</label>
                      <select
                        value={bookingForm.preferredTime}
                        onChange={(e) => setBookingForm({ ...bookingForm, preferredTime: e.target.value })}
                      >
                        <option value="Weekday Evenings (6-9 PM)">Weekday Evenings (6:00 – 9:00 PM EST)</option>
                        <option value="Weekend Mornings (10 AM - 1 PM)">Weekend Mornings (10:00 AM – 1:00 PM)</option>
                        <option value="Early Mornings (7:30 - 8:45 AM)">Early Mornings (7:30 – 8:45 AM)</option>
                        <option value="1:1 Flexible Hours">1:1 Private Flexible Times</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="fl-btn-terracotta fl-modal-submit-btn">
                    <CalendarDays size={18} />
                    <span>Confirm Free Placement Reservation</span>
                  </button>

                  <div className="fl-modal-trust">
                    <Lock size={12} />
                    <span>100% Free • No Credit Card Required • Personalized CEFR Roadmap</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="fl-modal-success">
                <div className="fl-success-icon-wrap">
                  <CheckCircle2 size={56} className="icon-sage" />
                </div>
                <h3>Placement Call Reserved!</h3>
                <p>
                  We have sent your video room meeting invite and pre-session vocabulary warm-up to{" "}
                  <strong>{bookingForm.email}</strong>.
                </p>
                <div className="fl-success-details">
                  <div><strong>Student:</strong> {bookingForm.name}</div>
                  <div><strong>Track:</strong> {bookingForm.language} ({bookingForm.currentLevel})</div>
                  <div><strong>Assigned Team:</strong> Senior European & Global Linguistics Faculty</div>
                </div>
                <button
                  onClick={() => {
                    setBookingSubmitted(false);
                    setIsBookingOpen(false);
                  }}
                  className="fl-btn-terracotta"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Instructor Detail Modal */}
      {selectedInstructor && (
        <div
          className="fl-modal-backdrop"
          onClick={() => setSelectedInstructor(null)}
        >
          <div
            className="fl-modal-card fl-instructor-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="fl-modal-close-btn"
              onClick={() => setSelectedInstructor(null)}
              aria-label="Close instructor modal"
            >
              <X size={20} />
            </button>

            <div className="fl-instructor-modal-content">
              <div className="fl-instructor-modal-sidebar">
                <img
                  src={selectedInstructor.img}
                  alt={selectedInstructor.name}
                  className="fl-instructor-modal-img"
                />
                <span className="fl-inst-badge">{selectedInstructor.badge}</span>
                <div className="fl-instructor-sidebar-stats">
                  <div><strong>{selectedInstructor.experience}</strong><small>Teaching Experience</small></div>
                  <div><strong>{selectedInstructor.students}</strong><small>Successful Graduates</small></div>
                </div>
              </div>

              <div className="fl-instructor-modal-info">
                <h2>{selectedInstructor.name}</h2>
                <span className="fl-inst-modal-role">{selectedInstructor.role}</span>
                <div className="fl-inst-alma">
                  <GraduationCap size={15} className="icon-terracotta" />
                  <span>{selectedInstructor.alma}</span>
                </div>

                <div className="fl-inst-spec-pill">
                  <strong>Origin & Focus:</strong> {selectedInstructor.origin}
                </div>

                <p className="fl-inst-modal-bio">{selectedInstructor.bio}</p>

                <h4>Teaching Methodology:</h4>
                <ul className="fl-inst-methodology">
                  <li><Check size={14} className="icon-sage" /> 100% Target Language Immersion through natural dialogues</li>
                  <li><Check size={14} className="icon-sage" /> Phonetic rhythm and accent modulation coaching</li>
                  <li><Check size={14} className="icon-sage" /> Real-world cultural scenarios (boardroom, cuisine, literature)</li>
                </ul>

                <button
                  onClick={() => {
                    const instName = selectedInstructor.name;
                    setSelectedInstructor(null);
                    setBookingForm({
                      ...bookingForm,
                      language: instName.includes("Daniela") ? "Spanish" : instName.includes("Michael") ? "English" : instName.includes("Leila") ? "Arabic" : "French",
                    });
                    setIsBookingOpen(true);
                  }}
                  className="fl-btn-terracotta fl-instructor-modal-cta"
                >
                  <CalendarDays size={16} />
                  <span>Request Placement into {selectedInstructor.name.split(" ")[0]}'s Cohort</span>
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
/* FLUENTPATH LANGUAGES - ULTRA PREMIUM & RESPONSIVE DESIGN SYSTEM */

.fl-site,
.fl-site *,
.fl-site *::before,
.fl-site *::after {
  box-sizing: border-box;
}

.fl-site img,
.fl-site video,
.fl-site iframe {
  max-width: 100%;
  height: auto;
  display: block;
}

.fl-site {
  --fl-ink-deep: #091b2e;
  --fl-ink: #122a44;
  --fl-ink-light: #1c3b5d;
  --fl-terracotta: #d6684f;
  --fl-terracotta-hover: #bd523a;
  --fl-terracotta-light: #fef4f1;
  --fl-gold: #d4a359;
  --fl-gold-hover: #b88636;
  --fl-gold-light: #fefbf2;
  --fl-sage: #447e58;
  --fl-sage-light: #edf7f1;
  --fl-blue: #2563eb;
  --fl-blue-light: #eff6ff;
  --fl-red: #ef4444;
  --fl-accent-contrast: #ffffff;
  --fl-page-bg: #faf7f2;
  --fl-card-bg: #ffffff;
  --fl-bg-soft: #f7f4ed;
  --fl-border: #e6dfd1;
  --fl-border-gold: #edd9b4;
  --fl-border-terra: #f5cfc4;
  --fl-text-main: #18283b;
  --fl-text-muted: #536476;
  --fl-text-light: #6e8091;
  --fl-shadow-sm: 0 4px 14px rgba(18, 42, 68, 0.04);
  --fl-shadow-md: 0 8px 24px rgba(18, 42, 68, 0.07);
  --fl-shadow-lg: 0 16px 40px rgba(18, 42, 68, 0.11);
  --fl-radius: 12px;
  --fl-font-serif: "Georgia", "Playfair Display", serif;
  --fl-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  background-color: var(--fl-page-bg);
  color: var(--fl-text-main);
  font-family: var(--fl-font-sans);
  line-height: 1.6;
  min-height: 100vh;
  width: 100%;
  overflow-x: clip;
  position: relative;
  padding-top: 0;
  outline: none;
}

.fl-section .fl-pill-badge,
.fl-modal-card .fl-pill-badge {
  background: var(--fl-terracotta-light);
  border: 1px solid var(--fl-border-terra);
  color: var(--fl-terracotta);
}

.fl-pill-badge.gold-badge {
  background: rgba(212, 163, 89, 0.16);
  border: 1px solid rgba(212, 163, 89, 0.42);
  color: #f3c984;
}

.fl-wrap {
  width: min(1280px, calc(100% - 48px));
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* STICKY HEADER & ANNOUNCEMENT BANNER */
.fl-header-wrapper {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  background: var(--fl-card-bg);
  box-shadow: 0 4px 20px rgba(18, 42, 68, 0.08);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.fl-top-bar {
  background: var(--fl-ink-deep);
  color: #ffffff;
  padding: 8px 0;
  font-size: 13px;
  border-bottom: 1px solid rgba(212, 163, 89, 0.3);
  transition: max-height 0.35s ease, opacity 0.25s ease, padding 0.35s ease;
  max-height: 50px;
  overflow: hidden;
}

.fl-header-wrapper.scrolled .fl-top-bar {
  max-height: 0;
  opacity: 0;
  padding: 0;
  border-bottom-color: transparent;
  pointer-events: none;
}

.fl-top-bar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.fl-top-bar-text {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #f1ede4;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fl-top-bar-text strong {
  color: #ffffff;
  font-weight: 600;
}

.icon-sparkle {
  animation: pulseGold 2s infinite ease-in-out;
  flex-shrink: 0;
}

@keyframes pulseGold {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.18); opacity: 1; filter: drop-shadow(0 0 6px var(--fl-gold)); }
}

.fl-top-bar-btn {
  background: none;
  border: none;
  color: var(--fl-gold);
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
  padding: 3px 8px;
  border-radius: 4px;
  white-space: nowrap;
  flex-shrink: 0;
}

.fl-top-bar-btn:hover {
  color: #fef08a;
  background: rgba(212, 163, 89, 0.15);
}

.fl-top-bar-btn:hover .fl-btn-arrow {
  transform: translateX(3px);
}

.fl-btn-arrow {
  transition: transform 0.2s ease;
}

/* MAIN STICKY NAVBAR */
.fl-nav {
  background: var(--fl-card-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--fl-border);
  box-shadow: 0 4px 20px rgba(18, 42, 68, 0.04);
  transition: all 0.3s ease;
  width: 100%;
}

.fl-header-wrapper.scrolled .fl-nav {
  background: var(--fl-card-bg);
  box-shadow: 0 8px 30px rgba(18, 42, 68, 0.1);
  border-bottom-color: rgba(214, 104, 79, 0.25);
}

.fl-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  transition: height 0.3s ease;
  gap: 16px;
}

.fl-header-wrapper.scrolled .fl-nav-inner {
  height: 64px;
}

.fl-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.fl-brand-badge {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--fl-terracotta) 0%, var(--fl-gold) 100%);
  display: grid;
  place-items: center;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(214, 104, 79, 0.3);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.fl-brand:hover .fl-brand-badge {
  transform: rotate(6deg) scale(1.05);
}

.fl-brand-text {
  display: flex;
  flex-direction: column;
}

.fl-brand-title {
  color: var(--fl-ink-deep);
  font-family: var(--fl-font-serif);
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.3px;
  line-height: 1;
}

.fl-highlight {
  color: var(--fl-terracotta);
}

.fl-brand-sub {
  color: var(--fl-gold-hover);
  font-size: 8px;
  letter-spacing: 1.5px;
  font-weight: 800;
  margin-top: 2px;
}

.fl-nav-links {
  display: flex;
  align-items: center;
  gap: 18px;
}

.fl-nav-link {
  color: var(--fl-text-muted);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  position: relative;
  padding: 6px 0;
  transition: color 0.2s ease;
  white-space: nowrap;
}

.fl-nav-link:after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--fl-terracotta);
  border-radius: 2px;
  transition: width 0.25s ease;
}

.fl-nav-link:hover {
  color: var(--fl-terracotta);
}

.fl-nav-link:hover:after,
.fl-nav-link.active:after {
  width: 100%;
}

.fl-nav-link.active {
  color: var(--fl-terracotta);
  font-weight: 700;
}

.fl-nav-cta-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

/* BUTTONS */
.fl-btn-terracotta {
  background: linear-gradient(135deg, var(--fl-terracotta) 0%, #be4e37 100%);
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 14px rgba(214, 104, 79, 0.3);
  transition: all 0.25s ease;
  text-decoration: none;
  white-space: nowrap;
}

.fl-btn-terracotta:hover {
  background: linear-gradient(135deg, #e0745b 0%, var(--fl-terracotta) 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(214, 104, 79, 0.45);
}

.fl-btn-secondary {
  background: var(--fl-card-bg);
  color: var(--fl-ink);
  border: 1.5px solid var(--fl-border);
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  text-decoration: none;
  white-space: nowrap;
}

.fl-btn-secondary:hover {
  border-color: var(--fl-terracotta);
  color: var(--fl-terracotta);
  background: var(--fl-terracotta-light);
}

.fl-btn-gold {
  background: linear-gradient(135deg, var(--fl-gold) 0%, #b48030 100%);
  color: #ffffff;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 16px rgba(212, 163, 89, 0.35);
  transition: all 0.25s ease;
}

.fl-btn-gold:hover {
  background: linear-gradient(135deg, #e3b570 0%, var(--fl-gold) 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(212, 163, 89, 0.5);
}

/* MOBILE TOGGLE & DRAWER */
.fl-mobile-toggle {
  display: none;
  background: rgba(18, 42, 68, 0.05);
  border: 1.5px solid var(--fl-border);
  border-radius: 8px;
  color: var(--fl-ink);
  cursor: pointer;
  padding: 0;
  width: 42px;
  height: 42px;
  min-width: 42px;
  min-height: 42px;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 1002;
  position: relative;
  outline: none;
}

.fl-mobile-toggle svg {
  width: 22px;
  height: 22px;
  stroke: var(--fl-ink);
  display: block;
}

.fl-mobile-toggle:hover,
.fl-mobile-toggle.open {
  background: var(--fl-terracotta-light);
  border-color: var(--fl-terracotta);
  color: var(--fl-terracotta);
}

.fl-mobile-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(9, 27, 46, 0.7);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1040;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.fl-mobile-backdrop.is-visible {
  opacity: 1;
  visibility: visible;
}

.fl-mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(340px, 86vw);
  height: 100vh;
  height: 100dvh;
  background: var(--fl-card-bg);
  border-left: 1px solid var(--fl-border);
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.25);
  z-index: 1050;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.fl-mobile-drawer.is-open {
  transform: translateX(0);
}

.fl-mobile-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--fl-border);
  background: var(--fl-bg-soft);
}

.fl-brand-mini {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fl-brand-badge-mini {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--fl-terracotta);
  color: #ffffff;
  display: grid;
  place-items: center;
}

.fl-brand-title-mini {
  font-family: var(--fl-font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--fl-ink);
}

.fl-brand-sub-mini {
  display: block;
  font-size: 8px;
  letter-spacing: 1px;
  color: var(--fl-gold-hover);
  font-weight: 700;
}

.fl-mobile-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--fl-card-bg);
  border: 1px solid var(--fl-border);
  color: var(--fl-ink);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.fl-mobile-drawer-body {
  padding: 18px 16px;
  flex: 1;
  overflow-y: auto;
}

.fl-mobile-menu-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--fl-text-light);
  margin-bottom: 10px;
  padding-left: 8px;
  font-weight: 700;
}

.fl-mobile-menu-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fl-mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--fl-text-main);
  text-decoration: none;
  font-size: 14.5px;
  font-weight: 600;
  padding: 11px 14px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.fl-mobile-link:hover,
.fl-mobile-link.active {
  color: var(--fl-terracotta);
  background: var(--fl-terracotta-light);
}

.fl-mobile-drawer-footer {
  padding: 16px;
  border-top: 1px solid var(--fl-border);
  background: var(--fl-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fl-mobile-cta-btn {
  width: 100%;
  justify-content: center;
  padding: 12px;
}

.fl-mobile-callout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--fl-text-muted);
  font-weight: 600;
}

/* HERO CAROUSEL SYSTEM - HARMONIZED WITH WEBPAGE EDITORIAL DESIGN */
.fl-hero-carousel-wrap {
  position: relative;
  width: 100%;
  background: linear-gradient(180deg, #faf7f2 0%, #f5efe6 100%);
  border-bottom: 1px solid var(--fl-border);
  padding: 28px 0 44px;
  overflow: hidden;
}

/* Integrated Language Track Switcher Bar */
.fl-track-switcher-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(226, 219, 208, 0.7);
}

.fl-track-tabs {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.fl-track-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  background: var(--fl-card-bg);
  border: 1.5px solid var(--fl-border);
  color: var(--fl-text-main);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}

.fl-track-tab:hover {
  background: #fffdf9;
  border-color: var(--fl-border-terra);
  color: var(--fl-ink);
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(18, 42, 68, 0.05);
}

.fl-track-tab.active {
  background: var(--fl-card-bg);
  border-color: var(--fl-terracotta);
  color: var(--fl-terracotta);
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(214, 104, 79, 0.16);
}

.fl-tab-flag {
  font-size: 16px;
  line-height: 1;
}

.fl-tab-name {
  font-size: 13px;
  letter-spacing: 0.01em;
}

.fl-tab-progress-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2.5px;
  width: 100%;
  background: var(--fl-terracotta);
  animation: flTabProgress 6.5s linear forwards;
}

@keyframes flTabProgress {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

/* Track Navigation Controls (Arrows, Counter, Play/Pause) */
.fl-track-nav-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--fl-card-bg);
  padding: 4px 10px;
  border-radius: 999px;
  border: 1.5px solid var(--fl-border);
  box-shadow: 0 2px 8px rgba(18, 42, 68, 0.04);
  flex-shrink: 0;
}

.fl-track-arrow-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--fl-ink);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.fl-track-arrow-btn:hover {
  background: var(--fl-terracotta-light);
  color: var(--fl-terracotta);
  transform: scale(1.06);
}

.fl-track-counter {
  display: flex;
  align-items: center;
  font-size: 12px;
  font-weight: 700;
  color: var(--fl-ink);
  font-variant-numeric: tabular-nums;
  padding: 0 4px;
  letter-spacing: 0.04em;
}

.fl-counter-divider {
  margin: 0 3px;
  color: var(--fl-text-light);
  opacity: 0.6;
}

.fl-track-play-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: var(--fl-bg-soft);
  color: var(--fl-text-muted);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-left: 2px;
}

.fl-track-play-btn:hover {
  background: var(--fl-terracotta-light);
  color: var(--fl-terracotta);
}

.fl-pause-bars {
  display: flex;
  gap: 2.5px;
  align-items: center;
  justify-content: center;
  height: 10px;
}

.fl-pause-bars span {
  width: 2.5px;
  height: 10px;
  background: currentColor;
  border-radius: 1px;
}

/* Carousel Slide Stage - Stable Single Grid Cell */
.fl-carousel-stage {
  display: grid;
  grid-template-columns: 1fr;
  position: relative;
  width: 100%;
  align-items: start;
}

.fl-carousel-slide {
  grid-area: 1 / 1;
  width: 100%;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(10px);
  transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    visibility 0.45s ease;
}

.fl-carousel-slide.active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  z-index: 2;
}

/* Slide Grid Layout */
.fl-slide-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  padding: 8px 0 16px;
  width: 100%;
}

@media (max-width: 1024px) {
  .fl-slide-grid {
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 4px 0 12px;
  }
}

/* Badges */
.fl-pill-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  margin-bottom: 16px;
}

.fl-badge-terracotta {
  background: var(--fl-terracotta-light);
  border: 1px solid var(--fl-border-terra);
  color: var(--fl-terracotta);
}

.fl-badge-navy {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

.fl-badge-blue {
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #15803d;
}

.fl-badge-gold {
  background: var(--fl-gold-light);
  border: 1px solid var(--fl-border-gold);
  color: #926017;
}

/* Hero Typography */
.fl-hero-title {
  font-family: var(--fl-font-serif);
  font-size: clamp(30px, 3.8vw, 48px);
  line-height: 1.14;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--fl-ink-deep);
  margin: 0 0 16px;
}

.fl-hero-gradient-text {
  font-style: italic;
  display: inline-block;
}

.fl-grad-terracotta {
  color: var(--fl-terracotta);
}

.fl-grad-navy {
  color: #1d4ed8;
}

.fl-grad-blue {
  color: #2563eb;
}

.fl-grad-gold {
  color: var(--fl-gold-hover);
}

.fl-hero-desc {
  font-size: 15.5px;
  color: var(--fl-text-muted);
  line-height: 1.62;
  margin: 0 0 22px;
  max-width: 530px;
}

/* Feature stats row */
.fl-slide-stats-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.fl-slide-stat-chip {
  background: var(--fl-card-bg);
  border: 1px solid var(--fl-border);
  border-radius: 10px;
  padding: 8px 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-shadow: 0 2px 8px rgba(18, 42, 68, 0.04);
}

.fl-stat-chip-val {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--fl-ink-deep);
  line-height: 1;
}

.fl-stat-chip-lbl {
  font-size: 10.5px;
  color: var(--fl-text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

/* Hero Action CTAs */
.fl-hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 28px;
}

.fl-hero-btn {
  padding: 13px 26px;
  font-size: 14.5px;
}

.fl-btn-accent-terracotta {
  background: linear-gradient(135deg, var(--fl-terracotta) 0%, #be4e37 100%);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(214, 104, 79, 0.3);
}

.fl-btn-accent-navy {
  background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(29, 78, 216, 0.3);
}

.fl-btn-accent-blue {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
}

.fl-btn-accent-gold {
  background: linear-gradient(135deg, var(--fl-gold) 0%, #b88636 100%);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(212, 163, 89, 0.3);
}

/* Trust Bar */
.fl-hero-trust-bar {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  font-size: 12px;
  font-weight: 600;
  color: var(--fl-text-muted);
}

.fl-trust-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* Right Column: Visual Photo Card with Overlaid Telemetry */
.fl-hero-visual-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 470px;
  margin: 0 auto;
}

.fl-hero-image-card {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 20px 48px -10px rgba(18, 42, 68, 0.18), 0 2px 10px rgba(18, 42, 68, 0.04);
  border: 4px solid #ffffff;
  aspect-ratio: 16 / 11;
  width: 100%;
  background: #f0eae1;
}

.fl-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.fl-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(18, 42, 68, 0.02) 40%, rgba(18, 42, 68, 0.35) 100%);
  pointer-events: none;
}

.fl-floating-fluency-card {
  position: absolute;
  top: -16px;
  right: -12px;
  background: var(--fl-card-bg);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 14px 32px rgba(18, 42, 68, 0.13), 0 2px 8px rgba(18, 42, 68, 0.04);
  border: 1px solid var(--fl-border);
  width: min(250px, 86%);
  z-index: 5;
}

.fl-floating-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.fl-floating-avatar {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--fl-terracotta-light);
  color: var(--fl-terracotta);
  display: grid;
  place-items: center;
  font-size: 15px;
  flex-shrink: 0;
}

.fl-floating-header strong {
  display: block;
  font-size: 12.5px;
  color: var(--fl-ink);
  line-height: 1.25;
}

.fl-floating-header small {
  font-size: 10.5px;
  color: var(--fl-text-muted);
}

.fl-fluency-mini-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 10px;
}

.fl-fluency-badge {
  background: var(--fl-bg-soft);
  border: 1px solid var(--fl-border);
  border-radius: 8px;
  padding: 7px 8px;
  text-align: center;
}

.fl-fluency-badge span {
  display: block;
  font-size: 10px;
  color: var(--fl-text-light);
  margin-bottom: 2px;
}

.fl-fluency-badge strong {
  font-size: 15px;
  color: var(--fl-ink);
  display: block;
  line-height: 1.1;
}

.fluency-gain {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: var(--fl-sage);
  margin-top: 2px;
}

.fl-progress-label {
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  margin-bottom: 5px;
  color: var(--fl-text-muted);
}

.fl-progress-label b {
  color: var(--fl-terracotta);
  font-weight: 700;
}

.fl-progress-bar {
  height: 5px;
  background: var(--fl-border);
  border-radius: 3px;
  overflow: hidden;
}

.fl-progress-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.fl-fill-terracotta {
  background: linear-gradient(90deg, var(--fl-terracotta) 0%, var(--fl-gold) 100%);
}

.fl-fill-navy {
  background: linear-gradient(90deg, #1d4ed8 0%, #60a5fa 100%);
}

.fl-fill-blue {
  background: linear-gradient(90deg, #2563eb 0%, #38bdf8 100%);
}

.fl-fill-gold {
  background: linear-gradient(90deg, #d4a359 0%, #fde047 100%);
}

.fl-floating-session-card {
  position: absolute;
  bottom: -16px;
  left: -12px;
  background: var(--fl-ink-deep);
  color: #ffffff;
  border-radius: 12px;
  padding: 10px 14px;
  box-shadow: 0 16px 36px rgba(18, 42, 68, 0.28);
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(290px, 90%);
  z-index: 5;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.fl-session-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(214, 104, 79, 0.25);
  color: var(--fl-terracotta);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.fl-session-info {
  flex: 1;
  min-width: 0;
}

.fl-session-info span {
  display: block;
  font-size: 10px;
  color: var(--fl-gold);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.fl-session-info strong {
  display: block;
  font-size: 11.5px;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fl-session-join-btn {
  background: var(--fl-terracotta);
  color: #ffffff;
  border: none;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.fl-session-join-btn:hover {
  background: var(--fl-terracotta-hover);
  transform: scale(1.04);
}

/* Responsive Breakpoints */
@media (max-width: 1024px) {
  .fl-hero-visual-wrapper {
    margin-top: 16px;
  }
}

@media (max-width: 768px) {
  .fl-hero-carousel-wrap {
    padding: 20px 0 36px;
  }

  .fl-track-switcher-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-bottom: 20px;
    padding-bottom: 14px;
  }

  .fl-track-tabs {
    overflow-x: auto;
    flex-wrap: nowrap;
    padding-bottom: 4px;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .fl-track-tabs::-webkit-scrollbar {
    display: none;
  }

  .fl-track-tab {
    flex: 0 0 auto;
    white-space: nowrap;
  }

  .fl-track-nav-controls {
    align-self: flex-end;
  }

  .fl-hero-title {
    font-size: 28px;
  }

  .fl-hero-desc {
    font-size: 14.5px;
  }
}

@media (max-width: 540px) {
  .fl-hero-visual-wrapper {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-top: 10px;
  }

  .fl-floating-fluency-card,
  .fl-floating-session-card {
    position: static;
    width: 100%;
    max-width: 100%;
    box-shadow: 0 4px 16px rgba(18, 42, 68, 0.08);
  }

  .fl-hero-actions {
    flex-direction: column;
    width: 100%;
  }

  .fl-hero-btn,
  .fl-btn-secondary {
    width: 100%;
    justify-content: center;
  }
}

/* STATS SECTION */
.fl-stats-section {
  background: var(--fl-ink-deep);
  color: #ffffff;
  padding: 32px 0;
  border-top: 2px solid var(--fl-terracotta);
}

.fl-stats-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.fl-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 10px;
}

.fl-stat-icon-wrap {
  margin-bottom: 8px;
}

.fl-stat-number {
  font-size: 26px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.1;
  margin-bottom: 4px;
}

.fl-stat-label {
  font-size: 12px;
  color: #cbd5e1;
}

/* SECTION COMMONS */
.fl-section {
  padding: 76px 0;
  width: 100%;
}

.soft-bg {
  background: var(--fl-bg-soft);
}

.fl-section-header {
  margin-bottom: 44px;
}

.text-center {
  text-align: center;
}

.fl-section-title {
  font-family: var(--fl-font-serif);
  font-size: clamp(24px, 3.5vw, 36px);
  color: var(--fl-ink-deep);
  font-weight: 700;
  letter-spacing: -0.4px;
  margin: 10px 0 14px;
}

.fl-section-desc {
  font-size: 15.5px;
  color: var(--fl-text-muted);
  max-width: 640px;
  margin: 0 auto;
}

/* PLACEMENT QUIZ */
.fl-quiz-card {
  background: var(--fl-card-bg);
  border-radius: 16px;
  border: 1px solid var(--fl-border);
  box-shadow: var(--fl-shadow-md);
  max-width: 860px;
  margin: 0 auto;
  overflow: hidden;
}

.fl-quiz-tabs {
  display: flex;
  background: var(--fl-bg-soft);
  border-bottom: 1px solid var(--fl-border);
}

.fl-quiz-tab {
  flex: 1;
  padding: 14px 16px;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 700;
  color: var(--fl-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.fl-quiz-tab.active {
  color: var(--fl-terracotta);
  background: var(--fl-card-bg);
  border-bottom-color: var(--fl-terracotta);
}

.fl-quiz-body {
  padding: 32px;
}

.fl-quiz-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.fl-quiz-tag {
  font-size: 12px;
  font-weight: 700;
  color: var(--fl-terracotta);
  background: var(--fl-terracotta-light);
  padding: 4px 10px;
  border-radius: 6px;
}

.fl-quiz-counter {
  font-size: 12px;
  color: var(--fl-text-light);
}

.fl-quiz-prompt {
  font-size: 17px;
  font-weight: 600;
  color: var(--fl-ink-deep);
  line-height: 1.55;
  margin: 0 0 24px;
}

.fl-quiz-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.fl-quiz-opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  background: var(--fl-card-bg);
  border: 1.5px solid var(--fl-border);
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--fl-text-main);
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.fl-quiz-opt:hover {
  border-color: var(--fl-terracotta);
  background: var(--fl-terracotta-light);
}

.fl-opt-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fl-opt-cefr {
  font-size: 11px;
  color: var(--fl-text-muted);
}

.fl-quiz-opt.is-correct {
  background: var(--fl-sage-light);
  border-color: var(--fl-sage);
  color: #065f46;
}

.fl-quiz-opt.is-wrong {
  background: #fef2f2;
  border-color: var(--fl-red);
  color: #991b1b;
}

.fl-quiz-explanation {
  background: var(--fl-terracotta-light);
  border: 1px solid var(--fl-border-terra);
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 24px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.fl-exp-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--fl-ink);
  margin-bottom: 6px;
}

.fl-quiz-explanation p {
  font-size: 13px;
  color: var(--fl-text-muted);
  margin: 0 0 10px;
  line-height: 1.5;
}

.fl-exp-tip {
  font-size: 12.5px;
  color: var(--fl-terracotta);
  font-weight: 600;
}

.fl-quiz-footer-actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid var(--fl-border);
}

.fl-quiz-nav-btn {
  padding: 10px 18px;
  border-radius: 8px;
  background: var(--fl-card-bg);
  border: 1px solid var(--fl-border);
  color: var(--fl-text-main);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.fl-quiz-nav-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.fl-quiz-nav-btn.primary {
  background: var(--fl-ink);
  color: #ffffff;
  border-color: var(--fl-ink);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* PROGRAMS GRID */
.fl-filter-bar {
  display: inline-flex;
  gap: 8px;
  background: var(--fl-card-bg);
  padding: 6px;
  border-radius: 30px;
  border: 1px solid var(--fl-border);
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.fl-filter-btn {
  background: none;
  border: none;
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  color: var(--fl-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.fl-filter-btn.active {
  background: var(--fl-ink);
  color: #ffffff;
}

.fl-programs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.fl-program-card {
  background: var(--fl-card-bg);
  border-radius: var(--fl-radius);
  padding: 28px;
  border: 1px solid var(--fl-border);
  box-shadow: var(--fl-shadow-sm);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.fl-program-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--fl-shadow-lg);
  border-color: var(--fl-terracotta);
}

.fl-prog-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.fl-prog-flag-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fl-prog-flag {
  font-size: 22px;
}

.fl-prog-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
}

.badge-terracotta { background: var(--fl-terracotta-light); color: var(--fl-terracotta); }
.badge-navy { background: #e0e7ff; color: #3730a3; }
.badge-blue { background: #dbeafe; color: #1e40af; }
.badge-sage { background: var(--fl-sage-light); color: var(--fl-sage); }
.badge-gold { background: var(--fl-gold-light); color: #926017; }

.fl-prog-cefr {
  font-size: 11px;
  font-weight: 700;
  color: var(--fl-sage);
}

.fl-prog-title {
  font-family: var(--fl-font-serif);
  font-size: 18.5px;
  color: var(--fl-ink-deep);
  font-weight: 700;
  margin: 0 0 10px;
}

.fl-prog-desc {
  font-size: 13.5px;
  color: var(--fl-text-muted);
  line-height: 1.55;
  margin: 0 0 16px;
}

.fl-prog-meta-row {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: var(--fl-text-muted);
  font-weight: 600;
  margin-bottom: 16px;
}

.fl-prog-meta-row div {
  display: flex;
  align-items: center;
  gap: 5px;
}

.fl-prog-divider {
  height: 1px;
  background: var(--fl-border);
  margin-bottom: 16px;
}

.fl-prog-highlights {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fl-prog-highlights li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--fl-text-main);
}

.fl-prog-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--fl-border);
}

.fl-prog-price small {
  display: block;
  font-size: 10.5px;
  color: var(--fl-text-light);
}

.fl-prog-price strong {
  font-size: 18px;
  color: var(--fl-ink);
  font-weight: 800;
}

.fl-prog-enroll-btn {
  background: var(--fl-terracotta-light);
  color: var(--fl-terracotta);
  border: 1px solid var(--fl-border-terra);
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

.fl-prog-enroll-btn:hover {
  background: var(--fl-terracotta);
  color: #ffffff;
}

/* ROADMAP GRID */
.fl-roadmap-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.fl-road-card {
  background: var(--fl-card-bg);
  border-radius: var(--fl-radius);
  padding: 24px;
  border: 1px solid var(--fl-border);
  box-shadow: var(--fl-shadow-sm);
  position: relative;
  display: flex;
  flex-direction: column;
}

.fl-road-num {
  font-family: var(--fl-font-serif);
  font-size: 28px;
  font-weight: 700;
  color: var(--fl-gold);
  margin-bottom: 8px;
}

.fl-road-title {
  font-size: 16px;
  color: var(--fl-ink-deep);
  font-weight: 700;
  margin: 0 0 8px;
}

.fl-road-desc {
  font-size: 13px;
  color: var(--fl-text-muted);
  line-height: 1.5;
  margin: 0 0 16px;
}

.fl-road-tag {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--fl-sage);
}

/* SCHEDULE TABLE */
.fl-schedule-tabs {
  display: inline-flex;
  gap: 8px;
  background: var(--fl-bg-soft);
  padding: 6px;
  border-radius: 12px;
  border: 1px solid var(--fl-border);
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.fl-sched-tab-btn {
  background: none;
  border: none;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--fl-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.fl-sched-tab-btn.active {
  background: var(--fl-card-bg);
  color: var(--fl-terracotta);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.fl-schedule-table-wrap {
  border: 1px solid var(--fl-border);
  border-radius: 14px;
  overflow-x: auto;
  background: var(--fl-card-bg);
  box-shadow: var(--fl-shadow-sm);
}

.fl-schedule-table {
  min-width: 760px;
  display: flex;
  flex-direction: column;
}

.fl-sched-row {
  display: grid;
  grid-template-columns: 140px repeat(7, 1fr);
  border-bottom: 1px solid var(--fl-border);
}

.fl-sched-row:last-child {
  border-bottom: none;
}

.fl-sched-header-row {
  background: var(--fl-bg-soft);
  font-weight: 700;
  font-size: 13px;
  color: var(--fl-ink);
}

.fl-sched-cell {
  padding: 14px 10px;
  font-size: 12px;
  border-right: 1px solid var(--fl-border);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.fl-sched-cell:last-child {
  border-right: none;
}

.cell-time {
  font-weight: 700;
  color: var(--fl-ink);
  background: var(--fl-bg-soft);
}

.slot-grammar { background: #fef2f2; color: #991b1b; font-weight: 600; }
.slot-speaking { background: #ecfdf5; color: #065f46; font-weight: 700; }
.slot-culture { background: #fef9c3; color: #854d0e; font-weight: 700; }
.slot-listening { background: #eff6ff; color: #1e40af; font-weight: 600; }
.slot-coaching { background: #f3e8ff; color: #6b21a8; font-weight: 700; }
.slot-rest { color: var(--fl-text-light); }

/* INSTRUCTORS SHOWCASE */
.fl-instructors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.fl-instructor-card {
  background: var(--fl-card-bg);
  border-radius: var(--fl-radius);
  overflow: hidden;
  border: 1px solid var(--fl-border);
  box-shadow: var(--fl-shadow-sm);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.fl-instructor-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--fl-shadow-lg);
}

.fl-inst-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #e2e8f0;
  overflow: hidden;
}

.fl-inst-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.fl-instructor-card:hover .fl-inst-img {
  transform: scale(1.04);
}

.fl-inst-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(9, 27, 46, 0.85);
  backdrop-filter: blur(4px);
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
}

.fl-inst-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.fl-inst-name {
  font-family: var(--fl-font-serif);
  font-size: 19px;
  color: var(--fl-ink-deep);
  margin: 0 0 4px;
  font-weight: 700;
}

.fl-inst-role {
  font-size: 12px;
  font-weight: 700;
  color: var(--fl-terracotta);
  margin-bottom: 6px;
}

.fl-inst-alma {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--fl-text-muted);
  margin-bottom: 12px;
  font-weight: 600;
}

.fl-inst-bio {
  font-size: 12.5px;
  color: var(--fl-text-muted);
  line-height: 1.5;
  margin: 0 0 14px;
}

.fl-inst-stat-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--fl-gold-light);
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 11px;
  color: #926017;
  margin-bottom: 16px;
}

.fl-inst-profile-btn {
  margin-top: auto;
  background: var(--fl-bg-soft);
  border: 1px solid var(--fl-border);
  color: var(--fl-ink);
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

.fl-inst-profile-btn:hover {
  background: var(--fl-ink);
  color: #ffffff;
}

/* CLASSROOM BANNER */
.fl-classroom-banner-section {
  background: var(--fl-ink-deep);
  color: #ffffff;
  padding: 72px 0;
  overflow: hidden;
}

.fl-classroom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.fl-classroom-image-wrap {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.fl-classroom-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fl-classroom-title {
  font-family: var(--fl-font-serif);
  font-size: clamp(24px, 3.5vw, 34px);
  color: #ffffff;
  margin: 10px 0 16px;
  font-weight: 700;
  line-height: 1.2;
}

.fl-classroom-desc {
  font-size: 15px;
  color: #cbd5e1;
  line-height: 1.6;
  margin-bottom: 24px;
}

.fl-classroom-perks {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 28px;
}

.fl-perk-item {
  display: flex;
  gap: 12px;
}

.fl-perk-item strong {
  display: block;
  font-size: 14px;
  color: #ffffff;
  margin-bottom: 2px;
}

.fl-perk-item p {
  font-size: 12.5px;
  color: #94a3b8;
  margin: 0;
  line-height: 1.4;
}

.fl-classroom-btn {
  padding: 13px 26px;
}

/* OUTCOMES & RESULTS */
.fl-results-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.fl-result-card {
  background: var(--fl-card-bg);
  border-radius: var(--fl-radius);
  padding: 24px;
  border: 1px solid var(--fl-border);
  box-shadow: var(--fl-shadow-sm);
}

.fl-result-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--fl-text-light);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.fl-result-val {
  display: block;
  font-family: var(--fl-font-serif);
  font-size: 38px;
  font-weight: 700;
  color: var(--fl-ink);
  margin: 8px 0 2px;
}

.fl-result-sub {
  font-size: 12px;
  color: var(--fl-text-muted);
}

.fl-result-bar-wrapper {
  height: 6px;
  background: var(--fl-border);
  border-radius: 3px;
  overflow: hidden;
  margin: 14px 0 10px;
}

.fl-result-bar-fill {
  height: 100%;
  background: var(--fl-terracotta);
}

.sage-fill { background: var(--fl-sage); }
.gold-fill { background: var(--fl-gold); }
.navy-fill { background: var(--fl-ink); }

.fl-result-detail {
  font-size: 12.5px;
  color: var(--fl-text-muted);
  margin: 0;
  line-height: 1.45;
}

/* TESTIMONIALS */
.fl-testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.fl-testimonial-card {
  background: var(--fl-card-bg);
  border-radius: var(--fl-radius);
  padding: 28px;
  border: 1px solid var(--fl-border);
  box-shadow: var(--fl-shadow-sm);
  display: flex;
  flex-direction: column;
}

.fl-t-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.fl-t-flag {
  font-size: 32px;
}

.fl-t-name {
  display: block;
  font-size: 14.5px;
  color: var(--fl-ink);
  font-weight: 700;
}

.fl-t-role {
  font-size: 11.5px;
  color: var(--fl-text-muted);
}

.fl-t-gain-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--fl-gold-light);
  color: #854d0e;
  font-weight: 700;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  align-self: flex-start;
  margin-bottom: 14px;
}

.fl-t-quote {
  font-size: 13.5px;
  color: var(--fl-text-muted);
  line-height: 1.6;
  font-style: italic;
  margin: 0 0 20px;
  flex: 1;
}

.fl-t-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid var(--fl-border);
}

.fl-t-stars {
  color: var(--fl-gold);
  letter-spacing: 2px;
}

.fl-t-program {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fl-terracotta);
}

/* PRICING */
.fl-billing-toggle {
  display: inline-flex;
  background: var(--fl-bg-soft);
  padding: 6px;
  border-radius: 30px;
  border: 1px solid var(--fl-border);
  margin-top: 20px;
}

.fl-billing-btn {
  background: none;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  color: var(--fl-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.fl-billing-btn.active {
  background: var(--fl-ink);
  color: #ffffff;
}

.save-tag {
  background: var(--fl-sage);
  color: #ffffff;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 10px;
}

.fl-pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  align-items: stretch;
}

.fl-pricing-card {
  background: var(--fl-card-bg);
  border-radius: 16px;
  padding: 32px 28px;
  border: 1px solid var(--fl-border);
  box-shadow: var(--fl-shadow-sm);
  display: flex;
  flex-direction: column;
  position: relative;
}

.fl-pricing-card.popular {
  border: 2px solid var(--fl-terracotta);
  box-shadow: var(--fl-shadow-lg);
}

.fl-popular-badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--fl-terracotta);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 4px 14px;
  border-radius: 20px;
  white-space: nowrap;
}

.fl-pricing-tier {
  font-family: var(--fl-font-serif);
  font-size: 21px;
  color: var(--fl-ink-deep);
  margin: 0 0 6px;
  font-weight: 700;
}

.fl-pricing-subtitle {
  font-size: 13px;
  color: var(--fl-text-muted);
  min-height: 38px;
  margin: 0 0 18px;
  line-height: 1.4;
}

.fl-pricing-price {
  margin-bottom: 24px;
}

.fl-pricing-price strong {
  font-family: var(--fl-font-serif);
  font-size: 38px;
  font-weight: 700;
  color: var(--fl-ink);
}

.fl-pricing-price small {
  font-size: 13px;
  color: var(--fl-text-muted);
}

.fl-pricing-features {
  list-style: none;
  padding: 0;
  margin: 0 0 32px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.fl-pricing-features li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  color: var(--fl-text-main);
  line-height: 1.4;
}

.fl-pricing-features svg {
  flex-shrink: 0;
  margin-top: 3px;
}

.fl-pricing-btn {
  width: 100%;
  padding: 12px;
  background: var(--fl-bg-soft);
  color: var(--fl-ink);
  border: 1px solid var(--fl-border);
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.fl-pricing-btn:hover {
  background: var(--fl-ink);
  color: #ffffff;
}

.fl-pricing-popular-btn {
  width: 100%;
  padding: 12px;
}

/* FAQ ACCORDION */
.fl-faq-accordion {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fl-faq-item {
  background: var(--fl-card-bg);
  border-radius: 10px;
  border: 1px solid var(--fl-border);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
}

.fl-faq-item.open {
  border-color: var(--fl-terracotta);
  box-shadow: var(--fl-shadow-sm);
}

.fl-faq-question {
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 15px;
  color: var(--fl-ink-deep);
}

.fl-faq-chevron {
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.fl-faq-item.open .fl-faq-chevron {
  transform: rotate(180deg);
  color: var(--fl-terracotta);
}

.fl-faq-answer {
  padding: 0 22px 18px;
  font-size: 13.5px;
  color: var(--fl-text-muted);
  line-height: 1.6;
}

/* CTA BANNER */
.fl-cta-section {
  background: linear-gradient(135deg, var(--fl-ink-deep) 0%, var(--fl-ink) 100%);
  color: #ffffff;
  padding: 56px 0;
}

.fl-cta-content {
  display: flex;
  align-items: center;
  gap: 28px;
}

.fl-cta-badge {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(214, 104, 79, 0.25);
  color: var(--fl-terracotta);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.fl-cta-text {
  flex: 1;
}

.fl-cta-text h2 {
  font-family: var(--fl-font-serif);
  font-size: clamp(20px, 3vw, 28px);
  margin: 0 0 6px;
  font-weight: 700;
}

.fl-cta-text p {
  font-size: 14px;
  color: #cbd5e1;
  margin: 0;
}

/* FOOTER */
.fl-footer {
  background: #081626;
  color: #ffffff;
  padding-top: 64px;
}

.fl-footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: 40px;
  padding-bottom: 48px;
}

.fl-brand-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ffffff;
  text-decoration: none;
  font-family: var(--fl-font-serif);
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 14px;
}

.fl-footer-tagline {
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.6;
  margin-bottom: 20px;
}

.fl-footer-contact {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  color: #cbd5e1;
}

.fl-footer-contact div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fl-footer-col h4 {
  color: #ffffff;
  font-size: 14.5px;
  font-weight: 700;
  margin: 0 0 16px;
}

.fl-footer-col a {
  display: block;
  color: #94a3b8;
  text-decoration: none;
  font-size: 13px;
  margin-bottom: 10px;
  transition: color 0.2s ease;
}

.fl-footer-col a:hover {
  color: var(--fl-gold);
}

.fl-footer-newsletter-col p {
  font-size: 13px;
  color: #94a3b8;
  margin-bottom: 14px;
  line-height: 1.5;
}

.fl-newsletter-form {
  display: flex;
  gap: 8px;
  width: 100%;
}

.fl-newsletter-form input {
  flex: 1;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13px;
  min-width: 0;
}

.fl-newsletter-form button {
  background: var(--fl-terracotta);
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
}

.fl-newsletter-success {
  display: block;
  margin-top: 8px;
  color: var(--fl-sage);
  font-size: 12px;
  font-weight: 600;
}

.fl-footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 0;
  font-size: 12px;
  color: #64748b;
}

.fl-bottom-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.fl-bottom-links {
  display: flex;
  gap: 16px;
}

.fl-bottom-links a {
  color: #64748b;
  text-decoration: none;
}

/* BOOKING MODAL */
.fl-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(9, 27, 46, 0.8);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 20px;
}

.fl-modal-card {
  background: var(--fl-card-bg);
  border-radius: 16px;
  width: min(580px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 36px;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
}

.fl-modal-close-btn {
  position: absolute;
  right: 18px;
  top: 18px;
  background: var(--fl-bg-soft);
  border: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  color: var(--fl-ink);
}

.fl-modal-header h2 {
  font-family: var(--fl-font-serif);
  font-size: 24px;
  color: var(--fl-ink-deep);
  margin: 10px 0 6px;
  font-weight: 700;
}

.fl-modal-header p {
  font-size: 13.5px;
  color: var(--fl-text-muted);
  margin: 0 0 20px;
}

.fl-modal-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.fl-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.fl-form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fl-form-group label {
  font-size: 12px;
  font-weight: 700;
  color: var(--fl-ink);
}

.fl-form-group input,
.fl-form-group select {
  padding: 10px 12px;
  border: 1px solid var(--fl-border);
  border-radius: 8px;
  font-size: 13.5px;
  outline: none;
  color: var(--fl-text-main);
  background: var(--fl-card-bg);
}

.fl-form-group input:focus,
.fl-form-group select:focus {
  border-color: var(--fl-terracotta);
}

.fl-modal-submit-btn {
  margin-top: 6px;
  padding: 13px;
  font-size: 14.5px;
  width: 100%;
}

.fl-modal-trust {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  color: var(--fl-text-light);
  margin-top: 4px;
}

.fl-modal-success {
  text-align: center;
  padding: 30px 10px;
}

.fl-success-icon-wrap {
  margin-bottom: 14px;
}

.fl-modal-success h3 {
  font-family: var(--fl-font-serif);
  font-size: 22px;
  color: var(--fl-ink);
  margin: 0 0 8px;
}

.fl-modal-success p {
  font-size: 14px;
  color: var(--fl-text-muted);
  margin-bottom: 20px;
}

.fl-success-details {
  background: var(--fl-bg-soft);
  border-radius: 10px;
  padding: 14px;
  text-align: left;
  font-size: 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 20px;
}

/* INSTRUCTOR DETAIL MODAL */
.fl-instructor-modal-card {
  width: min(720px, 100%);
  padding: 32px;
}

.fl-instructor-modal-content {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 28px;
}

.fl-instructor-modal-sidebar {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.fl-instructor-modal-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  object-fit: cover;
  margin-bottom: 12px;
}

.fl-instructor-sidebar-stats {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  text-align: center;
}

.fl-instructor-sidebar-stats div {
  background: var(--fl-bg-soft);
  border-radius: 8px;
  padding: 8px;
}

.fl-instructor-sidebar-stats strong {
  display: block;
  font-size: 12px;
  color: var(--fl-terracotta);
}

.fl-instructor-sidebar-stats small {
  font-size: 10px;
  color: var(--fl-text-light);
}

.fl-instructor-modal-info h2 {
  font-family: var(--fl-font-serif);
  font-size: 24px;
  color: var(--fl-ink);
  margin: 0 0 4px;
  font-weight: 700;
}

.fl-inst-modal-role {
  font-size: 13px;
  color: var(--fl-terracotta);
  font-weight: 700;
  display: block;
  margin-bottom: 6px;
}

.fl-inst-spec-pill {
  background: var(--fl-terracotta-light);
  border: 1px solid var(--fl-border-terra);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
  color: var(--fl-ink);
  margin: 12px 0;
}

.fl-inst-modal-bio {
  font-size: 13.5px;
  color: var(--fl-text-muted);
  line-height: 1.6;
  margin: 0 0 16px;
}

.fl-instructor-modal-info h4 {
  font-size: 13px;
  color: var(--fl-ink);
  margin: 0 0 8px;
}

.fl-inst-methodology {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fl-inst-methodology li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--fl-text-main);
}

.fl-instructor-modal-cta {
  width: 100%;
}

/* UTILITY ICONS */
.icon-terracotta { color: var(--fl-terracotta); }
.icon-gold { color: var(--fl-gold); }
.icon-sage { color: var(--fl-sage); }
.icon-red { color: var(--fl-red); }

/* RESPONSIVE BREAKPOINTS */
@media (max-width: 1180px) {
  .fl-nav-links {
    display: none !important;
  }

  .fl-mobile-toggle {
    display: inline-flex !important;
  }

  .fl-hero-grid,
  .fl-classroom-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .fl-programs-grid,
  .fl-instructors-grid,
  .fl-testimonials-grid,
  .fl-pricing-grid,
  .fl-roadmap-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .fl-results-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .fl-footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .fl-stats-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .fl-stat-item:last-child {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .fl-section {
    padding: 52px 0;
  }

  .fl-nav-cta-btn {
    display: none !important;
  }

  .fl-mobile-toggle {
    display: inline-flex !important;
  }

  .fl-top-bar-sub {
    display: none;
  }

  .fl-top-bar-content {
    font-size: 12px;
  }

  .fl-top-bar-btn {
    font-size: 12px;
    padding: 2px 6px;
  }

  .fl-wrap {
    width: calc(100% - 32px);
  }

  .fl-hero-title {
    font-size: clamp(28px, 6vw, 38px);
  }

  .fl-programs-grid,
  .fl-instructors-grid,
  .fl-testimonials-grid,
  .fl-pricing-grid,
  .fl-results-grid,
  .fl-roadmap-grid,
  .fl-footer-content {
    grid-template-columns: 1fr;
  }

  .fl-cta-content {
    flex-direction: column;
    text-align: center;
  }

  .fl-cta-badge {
    margin: 0 auto;
  }

  .fl-form-row {
    grid-template-columns: 1fr;
  }

  .fl-bottom-flex {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .fl-bottom-links {
    justify-content: center;
    flex-wrap: wrap;
  }

  .fl-instructor-modal-content {
    grid-template-columns: 1fr;
  }

  .fl-instructor-modal-sidebar {
    max-width: 160px;
    margin: 0 auto;
  }
}

@media (max-width: 480px) {
  .fl-wrap {
    width: calc(100% - 24px);
  }

  .fl-section {
    padding: 40px 0;
  }

  .fl-top-bar {
    padding: 6px 0;
  }

  .fl-top-bar-text {
    font-size: 11px;
  }

  .fl-brand-title {
    font-size: 18px;
  }

  .fl-brand-sub {
    font-size: 7px;
  }

  .fl-hero-actions {
    flex-direction: column;
    width: 100%;
  }

  .fl-hero-btn,
  .fl-btn-secondary {
    width: 100%;
    justify-content: center;
  }

  .fl-stats-grid {
    grid-template-columns: 1fr;
  }

  .fl-stat-item:last-child {
    grid-column: span 1;
  }

  .fl-quiz-body,
  .fl-modal-card {
    padding: 20px 16px;
  }

  .fl-quiz-tabs {
    flex-direction: column;
  }

  .fl-quiz-tab {
    padding: 10px;
    font-size: 12px;
  }

  .fl-newsletter-form {
    flex-direction: column;
  }
}

/* ==========================================================================
   FLOATING SHOWCASE TOOLBAR CLEARANCE
   ========================================================================== */
.fl-footer-bottom {
  padding: 20px 0 92px;
}

/* ==========================================================================
   DARK MOOD SUPPORT (FULL HIGH-CONTRAST HARMONIZATION)
   ========================================================================== */
:root[data-theme-mood="dark"] .fl-site,
:root[data-theme-mood="dark"] .demo-canvas .fl-site,
html.dark .fl-site,
html.dark .demo-canvas .fl-site {
  --fl-page-bg: var(--theme-bg-base, #0b1018);
  --fl-card-bg: var(--theme-bg-surface, #111824);
  --fl-bg-soft: var(--theme-bg-card, #162030);
  --fl-border: var(--theme-border, rgba(255, 255, 255, 0.11));
  --fl-border-gold: rgba(212, 163, 89, 0.34);
  --fl-border-terra: rgba(214, 104, 79, 0.38);
  --fl-terracotta-light: rgba(214, 104, 79, 0.18);
  --fl-gold-light: rgba(212, 163, 89, 0.16);
  --fl-sage: #4ade80;
  --fl-sage-light: rgba(34, 197, 94, 0.16);
  --fl-blue-light: rgba(59, 130, 246, 0.18);
  --fl-text-main: var(--theme-text-primary, #f1f5f9);
  --fl-text-muted: var(--theme-text-secondary, #94a3b8);
  --fl-text-light: var(--theme-text-muted, #94a3b8);
  --fl-shadow-sm: 0 4px 16px rgba(0, 0, 0, 0.36);
  --fl-shadow-md: 0 10px 28px rgba(0, 0, 0, 0.44);
  --fl-shadow-lg: 0 18px 44px rgba(0, 0, 0, 0.54);
  background-color: var(--fl-page-bg);
  color: var(--fl-text-main);
  color-scheme: dark;
}

/* Dark Mood: Header & Navigation */
:root[data-theme-mood="dark"] .fl-site .fl-header-wrapper,
html.dark .fl-site .fl-header-wrapper {
  background: var(--fl-card-bg);
  box-shadow: 0 6px 28px rgba(0, 0, 0, 0.48);
}

:root[data-theme-mood="dark"] .fl-site .fl-top-bar,
html.dark .fl-site .fl-top-bar {
  background: #060a12;
  border-bottom-color: rgba(255, 255, 255, 0.08);
}

:root[data-theme-mood="dark"] .fl-site .fl-nav,
html.dark .fl-site .fl-nav {
  background: color-mix(in srgb, var(--fl-card-bg) 94%, transparent);
  border-bottom-color: var(--fl-border);
}

:root[data-theme-mood="dark"] .fl-site .fl-mobile-toggle,
html.dark .fl-site .fl-mobile-toggle {
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--fl-border);
  color: #f8fafc;
}

:root[data-theme-mood="dark"] .fl-site .fl-mobile-toggle svg,
html.dark .fl-site .fl-mobile-toggle svg {
  stroke: #f8fafc;
}

/* Dark Mood: Hero Carousel & Controls */
:root[data-theme-mood="dark"] .fl-site .fl-hero-carousel-wrap,
html.dark .fl-site .fl-hero-carousel-wrap {
  background: linear-gradient(
    180deg,
    var(--fl-page-bg) 0%,
    color-mix(in srgb, var(--fl-card-bg) 82%, var(--fl-page-bg)) 100%
  );
  border-bottom-color: var(--fl-border);
}

:root[data-theme-mood="dark"] .fl-site .fl-track-switcher-bar,
html.dark .fl-site .fl-track-switcher-bar {
  border-bottom-color: var(--fl-border);
}

:root[data-theme-mood="dark"] .fl-site .fl-track-tab:hover,
html.dark .fl-site .fl-track-tab:hover {
  background: color-mix(in srgb, var(--fl-card-bg) 82%, #ffffff 10%);
  border-color: var(--fl-border-terra);
  color: #f8fafc;
}

:root[data-theme-mood="dark"] .fl-site .fl-hero-image-card,
html.dark .fl-site .fl-hero-image-card {
  border-color: rgba(255, 255, 255, 0.14);
  background: var(--fl-card-bg);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
}

:root[data-theme-mood="dark"] .fl-site .fl-floating-fluency-card,
html.dark .fl-site .fl-floating-fluency-card {
  background: color-mix(in srgb, var(--fl-card-bg) 96%, transparent);
  border-color: var(--fl-border);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.5);
}

:root[data-theme-mood="dark"] .fl-site .fl-floating-session-card,
html.dark .fl-site .fl-floating-session-card {
  background: #070c16;
  border-color: rgba(255, 255, 255, 0.14);
}

/* Fix all dark-ink headings & labels so nothing vanishes on dark surfaces */
:root[data-theme-mood="dark"] .fl-site .fl-brand-title,
html.dark .fl-site .fl-brand-title,
:root[data-theme-mood="dark"] .fl-site .fl-brand-title-mini,
html.dark .fl-site .fl-brand-title-mini,
:root[data-theme-mood="dark"] .fl-site .fl-btn-secondary,
html.dark .fl-site .fl-btn-secondary,
:root[data-theme-mood="dark"] .fl-site .fl-track-arrow-btn,
html.dark .fl-site .fl-track-arrow-btn,
:root[data-theme-mood="dark"] .fl-site .fl-track-counter,
html.dark .fl-site .fl-track-counter,
:root[data-theme-mood="dark"] .fl-site .fl-hero-title,
html.dark .fl-site .fl-hero-title,
:root[data-theme-mood="dark"] .fl-site .fl-stat-chip-val,
html.dark .fl-site .fl-stat-chip-val,
:root[data-theme-mood="dark"] .fl-site .fl-floating-header strong,
html.dark .fl-site .fl-floating-header strong,
:root[data-theme-mood="dark"] .fl-site .fl-fluency-badge strong,
html.dark .fl-site .fl-fluency-badge strong,
:root[data-theme-mood="dark"] .fl-site .fl-section-title,
html.dark .fl-site .fl-section-title,
:root[data-theme-mood="dark"] .fl-site .fl-quiz-prompt,
html.dark .fl-site .fl-quiz-prompt,
:root[data-theme-mood="dark"] .fl-site .fl-exp-header,
html.dark .fl-site .fl-exp-header,
:root[data-theme-mood="dark"] .fl-site .fl-prog-title,
html.dark .fl-site .fl-prog-title,
:root[data-theme-mood="dark"] .fl-site .fl-prog-price strong,
html.dark .fl-site .fl-prog-price strong,
:root[data-theme-mood="dark"] .fl-site .fl-road-title,
html.dark .fl-site .fl-road-title,
:root[data-theme-mood="dark"] .fl-site .fl-sched-header-row,
html.dark .fl-site .fl-sched-header-row,
:root[data-theme-mood="dark"] .fl-site .cell-time,
html.dark .fl-site .cell-time,
:root[data-theme-mood="dark"] .fl-site .fl-inst-name,
html.dark .fl-site .fl-inst-name,
:root[data-theme-mood="dark"] .fl-site .fl-result-val,
html.dark .fl-site .fl-result-val,
:root[data-theme-mood="dark"] .fl-site .fl-t-name,
html.dark .fl-site .fl-t-name,
:root[data-theme-mood="dark"] .fl-site .fl-pricing-tier,
html.dark .fl-site .fl-pricing-tier,
:root[data-theme-mood="dark"] .fl-site .fl-pricing-price strong,
html.dark .fl-site .fl-pricing-price strong,
:root[data-theme-mood="dark"] .fl-site .fl-faq-question,
html.dark .fl-site .fl-faq-question,
:root[data-theme-mood="dark"] .fl-site .fl-modal-header h2,
html.dark .fl-site .fl-modal-header h2,
:root[data-theme-mood="dark"] .fl-site .fl-form-group label,
html.dark .fl-site .fl-form-group label,
:root[data-theme-mood="dark"] .fl-site .fl-modal-success h3,
html.dark .fl-site .fl-modal-success h3,
:root[data-theme-mood="dark"] .fl-site .fl-instructor-modal-info h2,
html.dark .fl-site .fl-instructor-modal-info h2,
:root[data-theme-mood="dark"] .fl-site .fl-instructor-modal-info h4,
html.dark .fl-site .fl-instructor-modal-info h4,
:root[data-theme-mood="dark"] .fl-site .fl-inst-spec-pill,
html.dark .fl-site .fl-inst-spec-pill {
  color: #f8fafc;
}

/* Dark Mood: Hero Badges & Gradient Text Legibility */
:root[data-theme-mood="dark"] .fl-site .fl-badge-navy,
html.dark .fl-site .fl-badge-navy {
  background: rgba(59, 130, 246, 0.18);
  border-color: rgba(96, 165, 250, 0.36);
  color: #93c5fd;
}

:root[data-theme-mood="dark"] .fl-site .fl-badge-blue,
html.dark .fl-site .fl-badge-blue {
  background: rgba(34, 197, 94, 0.16);
  border-color: rgba(74, 222, 128, 0.34);
  color: #86efac;
}

:root[data-theme-mood="dark"] .fl-site .fl-badge-gold,
html.dark .fl-site .fl-badge-gold {
  background: rgba(212, 163, 89, 0.18);
  border-color: rgba(212, 163, 89, 0.4);
  color: #fcd34d;
}

:root[data-theme-mood="dark"] .fl-site .fl-grad-navy,
html.dark .fl-site .fl-grad-navy {
  color: #60a5fa;
}

:root[data-theme-mood="dark"] .fl-site .fl-grad-blue,
html.dark .fl-site .fl-grad-blue {
  color: #38bdf8;
}

:root[data-theme-mood="dark"] .fl-site .fl-grad-gold,
html.dark .fl-site .fl-grad-gold {
  color: #fbbf24;
}

:root[data-theme-mood="dark"] .fl-site .fl-brand-sub,
html.dark .fl-site .fl-brand-sub,
:root[data-theme-mood="dark"] .fl-site .fl-brand-sub-mini,
html.dark .fl-site .fl-brand-sub-mini {
  color: var(--fl-gold);
}

/* Dark Mood: Quiz Feedback & Active Buttons */
:root[data-theme-mood="dark"] .fl-site .fl-quiz-opt:hover,
html.dark .fl-site .fl-quiz-opt:hover {
  background: var(--fl-terracotta-light);
  border-color: var(--fl-terracotta);
}

:root[data-theme-mood="dark"] .fl-site .fl-quiz-opt.is-correct,
html.dark .fl-site .fl-quiz-opt.is-correct {
  background: rgba(16, 185, 129, 0.18);
  border-color: #10b981;
  color: #6ee7b7;
}

:root[data-theme-mood="dark"] .fl-site .fl-quiz-opt.is-wrong,
html.dark .fl-site .fl-quiz-opt.is-wrong {
  background: rgba(239, 68, 68, 0.18);
  border-color: #f87171;
  color: #fca5a5;
}

:root[data-theme-mood="dark"] .fl-site .fl-quiz-opt.is-correct .fl-opt-cefr,
html.dark .fl-site .fl-quiz-opt.is-correct .fl-opt-cefr {
  color: #a7f3d0;
}

:root[data-theme-mood="dark"] .fl-site .fl-quiz-opt.is-wrong .fl-opt-cefr,
html.dark .fl-site .fl-quiz-opt.is-wrong .fl-opt-cefr {
  color: #fecaca;
}

:root[data-theme-mood="dark"] .fl-site .fl-quiz-explanation p,
html.dark .fl-site .fl-quiz-explanation p {
  color: #cbd5e1;
}

:root[data-theme-mood="dark"] .fl-site .fl-quiz-nav-btn.primary,
html.dark .fl-site .fl-quiz-nav-btn.primary,
:root[data-theme-mood="dark"] .fl-site .fl-filter-btn.active,
html.dark .fl-site .fl-filter-btn.active,
:root[data-theme-mood="dark"] .fl-site .fl-billing-btn.active,
html.dark .fl-site .fl-billing-btn.active {
  background: var(--fl-terracotta);
  color: var(--fl-accent-contrast, #ffffff);
  border-color: var(--fl-terracotta);
}

/* Dark Mood: Program Badges */
:root[data-theme-mood="dark"] .fl-site .badge-navy,
html.dark .fl-site .badge-navy {
  background: rgba(99, 102, 241, 0.24);
  color: #c7d2fe;
}

:root[data-theme-mood="dark"] .fl-site .badge-blue,
html.dark .fl-site .badge-blue {
  background: rgba(59, 130, 246, 0.24);
  color: #93c5fd;
}

:root[data-theme-mood="dark"] .fl-site .badge-gold,
html.dark .fl-site .badge-gold {
  background: rgba(212, 163, 89, 0.22);
  color: #fcd34d;
}

/* Dark Mood: Schedule Table Slots */
:root[data-theme-mood="dark"] .fl-site .slot-grammar,
html.dark .fl-site .slot-grammar {
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
}

:root[data-theme-mood="dark"] .fl-site .slot-speaking,
html.dark .fl-site .slot-speaking {
  background: rgba(16, 185, 129, 0.2);
  color: #6ee7b7;
}

:root[data-theme-mood="dark"] .fl-site .slot-culture,
html.dark .fl-site .slot-culture {
  background: rgba(234, 179, 8, 0.2);
  color: #fde047;
}

:root[data-theme-mood="dark"] .fl-site .slot-listening,
html.dark .fl-site .slot-listening {
  background: rgba(59, 130, 246, 0.22);
  color: #93c5fd;
}

:root[data-theme-mood="dark"] .fl-site .slot-coaching,
html.dark .fl-site .slot-coaching {
  background: rgba(168, 85, 247, 0.22);
  color: #d8b4fe;
}

:root[data-theme-mood="dark"] .fl-site .slot-rest,
html.dark .fl-site .slot-rest {
  background: rgba(15, 23, 42, 0.5);
  color: #64748b;
}

/* Dark Mood: Instructors, Outcomes, Testimonials, Pricing, Modals */
:root[data-theme-mood="dark"] .fl-site .fl-inst-img-wrap,
html.dark .fl-site .fl-inst-img-wrap {
  background: #1e293b;
}

:root[data-theme-mood="dark"] .fl-site .fl-inst-stat-pill,
html.dark .fl-site .fl-inst-stat-pill,
:root[data-theme-mood="dark"] .fl-site .fl-t-gain-pill,
html.dark .fl-site .fl-t-gain-pill {
  background: rgba(212, 163, 89, 0.18);
  color: #fcd34d;
}

:root[data-theme-mood="dark"] .fl-site .fl-inst-profile-btn,
html.dark .fl-site .fl-inst-profile-btn,
:root[data-theme-mood="dark"] .fl-site .fl-pricing-btn,
html.dark .fl-site .fl-pricing-btn {
  background: color-mix(in srgb, var(--fl-card-bg) 70%, #ffffff 6%);
  border-color: var(--fl-border);
  color: #f1f5f9;
}

:root[data-theme-mood="dark"] .fl-site .fl-inst-profile-btn:hover,
html.dark .fl-site .fl-inst-profile-btn:hover,
:root[data-theme-mood="dark"] .fl-site .fl-pricing-btn:hover,
html.dark .fl-site .fl-pricing-btn:hover {
  background: var(--fl-terracotta);
  border-color: var(--fl-terracotta);
  color: var(--fl-accent-contrast, #ffffff);
}

:root[data-theme-mood="dark"] .fl-site .navy-fill,
html.dark .fl-site .navy-fill {
  background: #60a5fa;
}

:root[data-theme-mood="dark"] .fl-site .fl-modal-card,
html.dark .fl-site .fl-modal-card {
  background: var(--fl-card-bg);
  border: 1px solid var(--fl-border);
  color: var(--fl-text-main);
}

:root[data-theme-mood="dark"] .fl-site .fl-modal-close-btn,
html.dark .fl-site .fl-modal-close-btn,
:root[data-theme-mood="dark"] .fl-site .fl-mobile-close-btn,
html.dark .fl-site .fl-mobile-close-btn {
  background: var(--fl-bg-soft);
  border: 1px solid var(--fl-border);
  color: #f8fafc;
}

:root[data-theme-mood="dark"] .fl-site .fl-form-group input,
html.dark .fl-site .fl-form-group input,
:root[data-theme-mood="dark"] .fl-site .fl-form-group select,
html.dark .fl-site .fl-form-group select {
  background: var(--fl-page-bg);
  border-color: var(--fl-border);
  color: #f8fafc;
}

:root[data-theme-mood="dark"] .fl-site .fl-success-details,
html.dark .fl-site .fl-success-details {
  background: var(--fl-bg-soft);
  border: 1px solid var(--fl-border);
  color: #e2e8f0;
}

:root[data-theme-mood="dark"] .fl-site .fl-stats-section,
html.dark .fl-site .fl-stats-section,
:root[data-theme-mood="dark"] .fl-site .fl-classroom-banner-section,
html.dark .fl-site .fl-classroom-banner-section {
  background: color-mix(in srgb, var(--fl-page-bg) 88%, #000000 12%);
  border-bottom: 1px solid var(--fl-border);
}

:root[data-theme-mood="dark"] .fl-site .fl-cta-section,
html.dark .fl-site .fl-cta-section {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--fl-card-bg) 90%, var(--fl-terracotta) 10%) 0%,
    var(--fl-page-bg) 100%
  );
  border-top: 1px solid var(--fl-border);
  border-bottom: 1px solid var(--fl-border);
}

:root[data-theme-mood="dark"] .fl-site .fl-footer,
html.dark .fl-site .fl-footer {
  background: color-mix(in srgb, var(--fl-page-bg) 80%, #000000 20%);
}

/* ==========================================================================
   LIGHT MOOD SUPPORT (HARMONIZED WARM EDITORIAL DAYLIGHT)
   ========================================================================== */
:root[data-theme-mood="light"] .fl-site,
:root[data-theme-mood="light"] .demo-canvas .fl-site,
html.light .fl-site,
html.light .demo-canvas .fl-site {
  color-scheme: light;
}

/* Light Mood: Top Announcement Bar */
:root[data-theme-mood="light"] .fl-site .fl-top-bar,
html.light .fl-site .fl-top-bar {
  background: #f3ece0;
  color: #18283b;
  border-bottom: 1px solid #e6dfd1;
}

:root[data-theme-mood="light"] .fl-site .fl-top-bar-text,
html.light .fl-site .fl-top-bar-text {
  color: #475569;
}

:root[data-theme-mood="light"] .fl-site .fl-top-bar-text strong,
html.light .fl-site .fl-top-bar-text strong {
  color: #091b2e;
}

:root[data-theme-mood="light"] .fl-site .fl-top-bar-btn,
html.light .fl-site .fl-top-bar-btn {
  color: var(--fl-terracotta);
}

:root[data-theme-mood="light"] .fl-site .fl-top-bar-btn:hover,
html.light .fl-site .fl-top-bar-btn:hover {
  color: var(--fl-terracotta-hover);
  background: var(--fl-terracotta-light);
}

/* Light Mood: Hero Floating Session Card */
:root[data-theme-mood="light"] .fl-site .fl-floating-session-card,
html.light .fl-site .fl-floating-session-card {
  background: #ffffff;
  color: #091b2e;
  border: 1px solid var(--fl-border);
  box-shadow: 0 14px 32px rgba(18, 42, 68, 0.12);
}

:root[data-theme-mood="light"] .fl-site .fl-session-icon,
html.light .fl-site .fl-session-icon {
  background: var(--fl-terracotta-light);
  color: var(--fl-terracotta);
}

:root[data-theme-mood="light"] .fl-site .fl-session-info span,
html.light .fl-site .fl-session-info span {
  color: var(--fl-terracotta);
}

:root[data-theme-mood="light"] .fl-site .fl-session-info strong,
html.light .fl-site .fl-session-info strong {
  color: #091b2e;
}

/* Light Mood: Proof Stats Ribbon */
:root[data-theme-mood="light"] .fl-site .fl-stats-section,
html.light .fl-site .fl-stats-section {
  background: #f3ece0;
  color: #091b2e;
  border-top: 2px solid var(--fl-terracotta);
  border-bottom: 1px solid #e6dfd1;
}

:root[data-theme-mood="light"] .fl-site .fl-stat-number,
html.light .fl-site .fl-stat-number {
  color: #091b2e;
}

:root[data-theme-mood="light"] .fl-site .fl-stat-label,
html.light .fl-site .fl-stat-label {
  color: #536476;
}

/* Light Mood: Live Classroom Immersion Banner */
:root[data-theme-mood="light"] .fl-site .fl-classroom-banner-section,
html.light .fl-site .fl-classroom-banner-section {
  background: linear-gradient(135deg, #f7f1e6 0%, #faf7f2 100%);
  color: #18283b;
  border-top: 1px solid #e6dfd1;
  border-bottom: 1px solid #e6dfd1;
}

:root[data-theme-mood="light"] .fl-site .fl-classroom-image-wrap,
html.light .fl-site .fl-classroom-image-wrap {
  border-color: #ffffff;
  box-shadow: 0 18px 40px rgba(18, 42, 68, 0.12);
}

:root[data-theme-mood="light"] .fl-site .fl-pill-badge.gold-badge,
html.light .fl-site .fl-pill-badge.gold-badge {
  background: var(--fl-gold-light);
  border-color: var(--fl-border-gold);
  color: #926017;
}

:root[data-theme-mood="light"] .fl-site .fl-classroom-title,
html.light .fl-site .fl-classroom-title,
:root[data-theme-mood="light"] .fl-site .fl-perk-item strong,
html.light .fl-site .fl-perk-item strong {
  color: #091b2e;
}

:root[data-theme-mood="light"] .fl-site .fl-classroom-desc,
html.light .fl-site .fl-classroom-desc,
:root[data-theme-mood="light"] .fl-site .fl-perk-item p,
html.light .fl-site .fl-perk-item p {
  color: #536476;
}

/* Light Mood: Final CTA Banner */
:root[data-theme-mood="light"] .fl-site .fl-cta-section,
html.light .fl-site .fl-cta-section {
  background: linear-gradient(135deg, #f5ede0 0%, #fef4f1 100%);
  color: #091b2e;
  border-top: 1px solid #e6dfd1;
  border-bottom: 1px solid #e6dfd1;
}

:root[data-theme-mood="light"] .fl-site .fl-cta-badge,
html.light .fl-site .fl-cta-badge {
  background: #ffffff;
  color: var(--fl-terracotta);
  border: 1px solid var(--fl-border-terra);
  box-shadow: 0 6px 18px rgba(18, 42, 68, 0.08);
}

:root[data-theme-mood="light"] .fl-site .fl-cta-text h2,
html.light .fl-site .fl-cta-text h2 {
  color: #091b2e;
}

:root[data-theme-mood="light"] .fl-site .fl-cta-text p,
html.light .fl-site .fl-cta-text p {
  color: #475569;
}

/* Light Mood: Editorial Footer */
:root[data-theme-mood="light"] .fl-site .fl-footer,
html.light .fl-site .fl-footer {
  background: #f4efe6;
  color: #18283b;
  border-top: 1px solid #e6dfd1;
}

:root[data-theme-mood="light"] .fl-site .fl-brand-footer,
html.light .fl-site .fl-brand-footer,
:root[data-theme-mood="light"] .fl-site .fl-footer-col h4,
html.light .fl-site .fl-footer-col h4 {
  color: #091b2e;
}

:root[data-theme-mood="light"] .fl-site .fl-footer-tagline,
html.light .fl-site .fl-footer-tagline,
:root[data-theme-mood="light"] .fl-site .fl-footer-contact,
html.light .fl-site .fl-footer-contact,
:root[data-theme-mood="light"] .fl-site .fl-footer-col a,
html.light .fl-site .fl-footer-col a,
:root[data-theme-mood="light"] .fl-site .fl-footer-newsletter-col p,
html.light .fl-site .fl-footer-newsletter-col p {
  color: #536476;
}

:root[data-theme-mood="light"] .fl-site .fl-footer-col a:hover,
html.light .fl-site .fl-footer-col a:hover {
  color: var(--fl-terracotta);
}

:root[data-theme-mood="light"] .fl-site .fl-newsletter-form input,
html.light .fl-site .fl-newsletter-form input {
  background: #ffffff;
  border-color: #d8cfc0;
  color: #091b2e;
}

:root[data-theme-mood="light"] .fl-site .fl-newsletter-form input::placeholder,
html.light .fl-site .fl-newsletter-form input::placeholder {
  color: #8e9ea9;
}

:root[data-theme-mood="light"] .fl-site .fl-footer-bottom,
html.light .fl-site .fl-footer-bottom {
  border-top-color: #e2dacb;
  color: #64748b;
}

:root[data-theme-mood="light"] .fl-site .fl-bottom-links a,
html.light .fl-site .fl-bottom-links a {
  color: #536476;
}

:root[data-theme-mood="light"] .fl-site .fl-bottom-links a:hover,
html.light .fl-site .fl-bottom-links a:hover {
  color: var(--fl-terracotta);
}

/* ==========================================================================
   THEME SELECTOR INTEGRATION (PRESETS, BRAND COLORS, CUSTOM THEMES & BG MODES)
   ========================================================================== */
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site,
:root[data-theme-preset]:not([data-theme-preset="original"]) .demo-canvas .fl-site {
  --fl-terracotta: var(--theme-accent-primary, #d6684f);
  --fl-terracotta-hover: var(--theme-accent-primary-hover, #bd523a);
  --fl-terracotta-light: var(--theme-accent-primary-light, rgba(214, 104, 79, 0.14));
  --fl-gold: var(--theme-accent-secondary, #d4a359);
  --fl-gold-hover: var(--theme-accent-secondary-hover, var(--theme-accent-secondary, #b88636));
  --fl-gold-light: color-mix(in srgb, var(--theme-accent-secondary, #d4a359) 14%, transparent);
  --fl-border-terra: color-mix(in srgb, var(--theme-accent-primary, #d6684f) 38%, transparent);
  --fl-border-gold: color-mix(in srgb, var(--theme-accent-secondary, #d4a359) 38%, transparent);
  --fl-accent-contrast: var(--theme-accent-contrast, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-brand-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-brand-badge-mini {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
  color: var(--theme-accent-contrast, #ffffff);
  box-shadow: 0 4px 14px var(--theme-accent-glow, rgba(0, 0, 0, 0.25));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-terracotta,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-accent-terracotta,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-accent-navy,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-accent-blue,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-accent-gold,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-gold {
  background: var(--theme-accent-gradient, var(--theme-accent-primary)) !important;
  color: var(--theme-accent-contrast, #ffffff) !important;
  box-shadow: 0 6px 20px var(--theme-accent-glow, rgba(0, 0, 0, 0.25)) !important;
  border-color: transparent !important;
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-terracotta:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-btn-gold:hover {
  filter: brightness(1.06);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-grad-terracotta,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-grad-navy,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-grad-blue,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-grad-gold {
  color: var(--theme-accent-primary);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-badge-terracotta,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-badge-navy,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-badge-blue,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-badge-gold,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-section .fl-pill-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-modal-card .fl-pill-badge {
  background: var(--theme-accent-primary-light, rgba(6, 182, 212, 0.14));
  border-color: color-mix(in srgb, var(--theme-accent-primary) 38%, transparent);
  color: var(--theme-accent-primary);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-fill-terracotta,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-fill-navy,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-fill-blue,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-fill-gold,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-result-bar-fill {
  background: var(--theme-accent-gradient, var(--theme-accent-primary));
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-session-join-btn,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-popular-badge,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-newsletter-form button,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-prog-enroll-btn:hover,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-filter-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-billing-btn.active,
:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-quiz-nav-btn.primary {
  background: var(--theme-accent-primary);
  color: var(--theme-accent-contrast, #ffffff);
  border-color: var(--theme-accent-primary);
}

:root[data-theme-preset]:not([data-theme-preset="original"]) .fl-site .fl-pricing-card.popular {
  border-color: var(--theme-accent-primary);
}

/* Preset + Dark Mood: ensure dark presets (e.g. Obsidian) stay readable as text */
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site,
:root[data-theme-preset]:not([data-theme-preset="original"]).dark .fl-site {
  --fl-terracotta: color-mix(in srgb, var(--theme-accent-primary, #60a5fa) 82%, #ffffff);
  --fl-terracotta-light: color-mix(in srgb, var(--theme-accent-primary, #60a5fa) 20%, transparent);
  --fl-gold: color-mix(in srgb, var(--theme-accent-secondary, #fbbf24) 84%, #ffffff);
}

:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-grad-terracotta,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-grad-navy,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-grad-blue,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-grad-gold,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-badge-terracotta,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-badge-navy,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-badge-blue,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-badge-gold,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-section .fl-pill-badge,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-mood="dark"] .fl-site .fl-modal-card .fl-pill-badge {
  color: var(--fl-terracotta);
}

/* Immersive Preset Background & Custom Background Mode */
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"] .fl-site,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"] .demo-canvas .fl-site,
:root[data-theme-bg-mode="custom"] .fl-site,
:root[data-theme-bg-mode="custom"] .demo-canvas .fl-site {
  --fl-page-bg: var(--theme-bg-base, #faf7f2);
  --fl-card-bg: var(--theme-bg-surface, #ffffff);
  --fl-bg-soft: var(--theme-bg-card, #f7f4ed);
  --fl-border: var(--theme-border, #e6dfd1);
  --fl-text-main: var(--theme-text-primary, #18283b);
  --fl-text-muted: var(--theme-text-secondary, #536476);
  --fl-text-light: var(--theme-text-muted, #6e8091);
  background-color: var(--theme-bg-base, var(--fl-page-bg));
  color: var(--theme-text-primary, var(--fl-text-main));
}

:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .fl-site .fl-hero-carousel-wrap,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .fl-site .fl-stats-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .fl-site .fl-classroom-banner-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .fl-site .fl-cta-section,
:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .fl-site .fl-footer,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .fl-site .fl-hero-carousel-wrap,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .fl-site .fl-stats-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .fl-site .fl-classroom-banner-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .fl-site .fl-cta-section,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .fl-site .fl-footer {
  background: var(--theme-bg-base, #faf7f2);
}

:root[data-theme-preset]:not([data-theme-preset="original"])[data-theme-bg-mode="immersive"][data-theme-mood="light"] .fl-site .fl-top-bar,
:root[data-theme-bg-mode="custom"][data-theme-mood="light"] .fl-site .fl-top-bar {
  background: var(--theme-bg-card, #f1f5f9);
  border-bottom-color: var(--theme-border, rgba(0, 0, 0, 0.08));
}
`;
