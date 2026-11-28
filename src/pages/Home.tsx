import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Search,
  X,
  Sparkles,
  ArrowRight,
  Zap,
  LayoutGrid,
  ExternalLink,
  TrendingUp,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Rocket,
  Code2,
  Users,
  XCircle,
  MessageSquare,
  ArrowUpDown,
} from "lucide-react";
import { useState, useMemo, useEffect, type ReactNode } from "react";
import { AnimatedSection, Container } from "../components";
import { imageUrl } from "../assets/optimized";
import { useFavorites } from "../utils/favorites";
import { useSafeInterval } from "../hooks/useSafeInterval";
import { prefetchRoute } from "../utils/routePrefetch";
import { useThemeAccent } from "../utils/themeAccent";
import {
  allWebsites,
  beautyWebsites,
  categories,
  constructionWebsites,
  ecommerceWebsites,
  educationWebsites,
  fitnessWebsites,
  medicalWebsites,
  portfolioWebsites,
  realEstateWebsites,
  restaurantWebsites,
  saasWebsites,
} from "../data/websites";

const homeImages = {
  heroShowcase: {
    src: imageUrl("home/hero-showcase.webp"),
    alt: "100 website design showcase by Umair Ahmad",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_20%_20%,rgba(139,111,82,0.25),transparent_28%),radial-gradient(circle_at_82%_24%,rgba(239,59,45,0.2),transparent_24%),linear-gradient(135deg,#f7f2e8,#ffffff_48%,#111827)]",
  },
  restaurantCollection: {
    src: imageUrl("home/restaurant-collection-collage.webp"),
    alt: "Restaurant website design collection preview collage",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(239,59,45,0.22),transparent_24%),radial-gradient(circle_at_80%_78%,rgba(244,161,26,0.22),transparent_26%),linear-gradient(135deg,#fff7e8,#ffffff)]",
  },
  beautyCollection: {
    src: imageUrl("home/beauty-collection-collage.webp"),
    alt: "Beauty and salon website design collection preview collage",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_20%_24%,rgba(236,72,153,0.22),transparent_24%),radial-gradient(circle_at_78%_72%,rgba(215,181,109,0.2),transparent_24%),linear-gradient(135deg,#fff0f6,#ffffff)]",
  },
  realEstatePreview: {
    src: imageUrl("home/real-estate-preview.webp"),
    alt: "Real estate website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(21,62,117,0.2),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(251,191,36,0.2),transparent_24%),linear-gradient(135deg,#eef6ff,#ffffff)]",
  },
  fitnessPreview: {
    src: imageUrl("home/fitness-preview.webp"),
    alt: "Fitness website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(20,83,45,0.22),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(132,204,22,0.2),transparent_24%),linear-gradient(135deg,#ecfdf5,#ffffff)]",
  },
  medicalPreview: {
    src: imageUrl("home/medical-preview.webp"),
    alt: "Medical website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(15,118,110,0.2),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(14,165,233,0.16),transparent_24%),linear-gradient(135deg,#ecfeff,#ffffff)]",
  },
  constructionPreview: {
    src: imageUrl("home/construction-preview.webp"),
    alt: "Construction website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(146,64,14,0.22),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(63,63,70,0.18),transparent_24%),linear-gradient(135deg,#fff7ed,#ffffff)]",
  },
  educationPreview: {
    src: imageUrl("home/education-preview.webp"),
    alt: "Education website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(55,48,163,0.2),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(34,197,94,0.16),transparent_24%),linear-gradient(135deg,#eef2ff,#ffffff)]",
  },
  ecommercePreview: {
    src: imageUrl("home/ecommerce-preview.webp"),
    alt: "E-commerce website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(124,58,237,0.2),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(236,72,153,0.16),transparent_24%),linear-gradient(135deg,#faf5ff,#ffffff)]",
  },
  portfolioPreview: {
    src: imageUrl("home/portfolio-preview.webp"),
    alt: "Portfolio website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(3,105,161,0.2),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(56,189,248,0.16),transparent_24%),linear-gradient(135deg,#f0f9ff,#ffffff)]",
  },
  saasPreview: {
    src: imageUrl("home/saas-preview.webp"),
    alt: "SaaS website collection preview",
    fallbackStyle:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(7,89,133,0.2),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(20,184,166,0.16),transparent_24%),linear-gradient(135deg,#e0f2fe,#ffffff)]",
  },
};

function HomeImage({
  src,
  alt,
  fallbackStyle,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  fallbackStyle: string;
  className?: string;
  children?: ReactNode;
}) {
  const [isLoaded, setIsLoaded] = useState(true);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`absolute inset-0 ${fallbackStyle}`} />
      {isLoaded && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setIsLoaded(false)}
        />
      )}
      {children}
    </div>
  );
}

function SectionPill({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <div className="home-section-pill inline-flex items-center gap-2 rounded-full border border-[#1e8b79]/25 bg-[#1e8b79]/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.22em] text-[#0d7d6e]">
      {icon ?? <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </div>
  );
}

export function Home() {
  const { effectiveMood } = useThemeAccent("/");
  const isDark = effectiveMood === "dark";
  const liveRestaurants = restaurantWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveBeauty = beautyWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveRealEstate = realEstateWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveFitness = fitnessWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveMedical = medicalWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveConstruction = constructionWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveEducation = educationWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveEcommerce = ecommerceWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const livePortfolio = portfolioWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );
  const liveSaaS = saasWebsites.filter(
    (w) => w.status === "completed" || w.status === "live",
  );

  const completedDesignCount =
    liveRestaurants.length +
    liveBeauty.length +
    liveRealEstate.length +
    liveFitness.length +
    liveMedical.length +
    liveConstruction.length +
    liveEducation.length +
    liveEcommerce.length +
    livePortfolio.length +
    liveSaaS.length;
  const plannedCount = 100;
  const remainingCount = plannedCount - completedDesignCount;
  const completionPercent = Math.round((completedDesignCount / plannedCount) * 100);

  const liveCollections = [
    {
      title: "Restaurant",
      text: "Dining concepts with menu flow, atmosphere, reservations, and visual appetite.",
      href: "/restaurant",
      image: homeImages.restaurantCollection,
      count: liveRestaurants.length,
      icon: "🍽️",
      accentColor: "#c2400a",
      darkAccentColor: "#fb923c",
      bgGradient: "from-orange-600 to-red-500",
      button: "Open restaurants",
    },
    {
      title: "Beauty",
      text: "Salon, spa, bridal, nails, skin, and wellness pages with booking-first UX.",
      href: "/beauty",
      image: homeImages.beautyCollection,
      count: liveBeauty.length,
      icon: "💄",
      accentColor: "#be185d",
      darkAccentColor: "#f472b6",
      bgGradient: "from-pink-600 to-rose-500",
      button: "Open beauty",
    },
    {
      title: "Real Estate",
      text: "Listings, neighborhoods, agent trust, market positioning, and lead capture.",
      href: "/real-estate",
      image: homeImages.realEstatePreview,
      count: liveRealEstate.length,
      icon: "🏠",
      accentColor: "#1d4ed8",
      darkAccentColor: "#60a5fa",
      bgGradient: "from-blue-600 to-cyan-500",
      button: "Open real estate",
    },
    {
      title: "Fitness",
      text: "Gyms, studios, coaching, recovery, membership, and trial conversion pages.",
      href: "/fitness",
      image: homeImages.fitnessPreview,
      count: liveFitness.length,
      icon: "💪",
      accentColor: "#15803d",
      darkAccentColor: "#4ade80",
      bgGradient: "from-green-600 to-emerald-500",
      button: "Open fitness",
    },
    {
      title: "Medical",
      text: "Clinic pages built around trust, services, patient pathways, and appointments.",
      href: "/medical",
      image: homeImages.medicalPreview,
      count: liveMedical.length,
      icon: "⚕️",
      accentColor: "#0e7490",
      darkAccentColor: "#22d3ee",
      bgGradient: "from-cyan-600 to-teal-500",
      button: "Open medical",
    },
    {
      title: "Construction",
      text: "Builder and contractor concepts focused on proof, services, and estimates.",
      href: "/construction",
      image: homeImages.constructionPreview,
      count: liveConstruction.length,
      icon: "🏗️",
      accentColor: "#b45309",
      darkAccentColor: "#fbbf24",
      bgGradient: "from-amber-600 to-yellow-500",
      button: "Open construction",
    },
    {
      title: "Education",
      text: "Learning pages with programs, outcomes, faculty trust, and enrollment paths.",
      href: "/education",
      image: homeImages.educationPreview,
      count: liveEducation.length,
      icon: "📚",
      accentColor: "#4338ca",
      darkAccentColor: "#818cf8",
      bgGradient: "from-indigo-600 to-purple-500",
      button: "Open education",
    },
    {
      title: "E-commerce",
      text: "Retail homepages shaped around discovery, offers, trust, and cart momentum.",
      href: "/e-commerce",
      image: homeImages.ecommercePreview,
      count: liveEcommerce.length,
      icon: "🛍️",
      accentColor: "#7c3aed",
      darkAccentColor: "#c084fc",
      bgGradient: "from-violet-600 to-fuchsia-500",
      button: "Open e-commerce",
    },
    {
      title: "Portfolio",
      text: "Creator and studio pages for positioning, selected work, services, and inquiry.",
      href: "/portfolio",
      image: homeImages.portfolioPreview,
      count: livePortfolio.length,
      icon: "✨",
      accentColor: "#0369a1",
      darkAccentColor: "#38bdf8",
      bgGradient: "from-sky-600 to-blue-500",
      button: "Open portfolio",
    },
    {
      title: "SaaS",
      text: "Software pages with product value, workflows, integrations, pricing, and trials.",
      href: "/saas",
      image: homeImages.saasPreview,
      count: liveSaaS.length,
      icon: "💻",
      accentColor: "#0d7d6e",
      darkAccentColor: "#34d399",
      bgGradient: "from-teal-600 to-emerald-500",
      button: "Open SaaS",
    },
  ];

  const featuredWebsites = [
    ...liveRestaurants.slice(0, 1),
    ...liveBeauty.slice(0, 1),
    ...liveRealEstate.slice(0, 1),
    ...liveFitness.slice(0, 1),
    ...liveMedical.slice(0, 1),
    ...liveConstruction.slice(0, 1),
    ...liveEducation.slice(0, 1),
    ...liveEcommerce.slice(0, 1),
    ...livePortfolio.slice(0, 1),
    ...liveSaaS.slice(0, 1),
  ];

  const heroSlides = [
    {
      label: "Portfolio preview",
      kicker: `${completedDesignCount} live homepages`,
      title: `Browse ${categories.length} business categories from one focused portfolio hub.`,
      image: homeImages.heroShowcase,
      href: "#collections",
      cta: "Browse collections",
      accent: "#f0c76a",
      categoryKey: "portfolio",
    },
    {
      label: "Restaurant systems",
      kicker: `${liveRestaurants.length} dining concepts`,
      title: "Menu-first restaurant pages with distinct atmospheres and conversion sections.",
      image: homeImages.restaurantCollection,
      href: "/restaurant",
      cta: "View restaurants",
      accent: "#ee765c",
      categoryKey: "restaurant",
    },
    {
      label: "Beauty brands",
      kicker: `${liveBeauty.length} beauty concepts`,
      title: "Salon, spa, skin, and wellness pages with soft visuals and clear booking flows.",
      image: homeImages.beautyCollection,
      href: "/beauty",
      cta: "View beauty",
      accent: "#f2a7bb",
      categoryKey: "beauty",
    },
    {
      label: "SaaS platforms",
      kicker: `${liveSaaS.length} software suites`,
      title: "Multi-page SaaS products with interactive simulators, pricing calculators, and trials.",
      image: homeImages.saasPreview,
      href: "/saas",
      cta: "View SaaS",
      accent: "#5eead4",
      categoryKey: "saas",
    },
    {
      label: "E-commerce stores",
      kicker: `${liveEcommerce.length} retail flagships`,
      title: "Storefronts built around product discovery, lookbooks, quick cart, and brand story.",
      image: homeImages.ecommercePreview,
      href: "/e-commerce",
      cta: "View e-commerce",
      accent: "#c4b5fd",
      categoryKey: "e-commerce",
    },
    {
      label: "Real estate",
      kicker: `${liveRealEstate.length} property portals`,
      title: "Architectural listings, neighborhood guides, and high-trust buyer lead capture.",
      image: homeImages.realEstatePreview,
      href: "/real-estate",
      cta: "View real estate",
      accent: "#93c5fd",
      categoryKey: "real estate",
    },
  ];

  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const activeHeroSlide = heroSlides[activeHeroIndex];

  const { favoriteIds, toggle } = useFavorites();
  const [featuredTab, setFeaturedTab] = useState<"featured" | "all" | "shortlist">("featured");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "az" | "category">("default");
  const [visibleCount, setVisibleCount] = useState(20);

  // Project Inquiry Modal state
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    projectType: "Adapt a 100Web Template",
    notes: "",
  });

  useEffect(() => {
    const handleOpenInquiry = () => {
      setInquirySubmitted(false);
      setInquiryOpen(true);
    };
    window.addEventListener("open-home-inquiry", handleOpenInquiry);
    return () => window.removeEventListener("open-home-inquiry", handleOpenInquiry);
  }, []);

  useEffect(() => {
    if (!inquiryOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInquiryOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [inquiryOpen]);

  const allLiveWebsites = useMemo(
    () => allWebsites.filter((s) => s.status === "completed" || s.status === "live"),
    [],
  );

  const shortlistedWebsites = useMemo(
    () => allWebsites.filter((site) => favoriteIds.includes(site.id)),
    [favoriteIds],
  );

  const categoryFilters = useMemo(
    () => [
      { id: "all", label: "All", icon: "✦", count: allLiveWebsites.length },
      { id: "restaurant", label: "Restaurant", icon: "🍽️", count: liveRestaurants.length },
      { id: "beauty", label: "Beauty", icon: "💄", count: liveBeauty.length },
      { id: "real estate", label: "Real Estate", icon: "🏠", count: liveRealEstate.length },
      { id: "fitness", label: "Fitness", icon: "💪", count: liveFitness.length },
      { id: "medical", label: "Medical", icon: "⚕️", count: liveMedical.length },
      { id: "construction", label: "Construction", icon: "🏗️", count: liveConstruction.length },
      { id: "education", label: "Education", icon: "📚", count: liveEducation.length },
      { id: "e-commerce", label: "E-Commerce", icon: "🛍️", count: liveEcommerce.length },
      { id: "portfolio", label: "Portfolio", icon: "✨", count: livePortfolio.length },
      { id: "saas", label: "SaaS", icon: "💻", count: liveSaaS.length },
    ],
    [
      allLiveWebsites.length,
      liveRestaurants.length,
      liveBeauty.length,
      liveRealEstate.length,
      liveFitness.length,
      liveMedical.length,
      liveConstruction.length,
      liveEducation.length,
      liveEcommerce.length,
      livePortfolio.length,
      liveSaaS.length,
    ],
  );

  const displayedWebsites = useMemo(() => {
    let list =
      featuredTab === "shortlist"
        ? shortlistedWebsites
        : featuredTab === "featured"
          ? featuredWebsites
          : allLiveWebsites;

    if (selectedCategory !== "all") {
      list = list.filter((site) =>
        site.category.toLowerCase().includes(selectedCategory.toLowerCase()),
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (site) =>
          site.title.toLowerCase().includes(q) ||
          site.shortDescription.toLowerCase().includes(q) ||
          site.category.toLowerCase().includes(q),
      );
    }

    if (sortBy === "az") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "category") {
      list = [...list].sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
    }

    return list;
  }, [featuredTab, selectedCategory, searchQuery, sortBy, featuredWebsites, shortlistedWebsites, allLiveWebsites]);

  const paginatedWebsites =
    featuredTab === "all" && !searchQuery.trim() && selectedCategory === "all"
      ? displayedWebsites.slice(0, visibleCount)
      : displayedWebsites;

  useSafeInterval(() => {
    if (isHeroPaused || heroSlides.length < 2) return;
    setActiveHeroIndex((c) => (c + 1) % heroSlides.length);
  }, 5500);

  const moveHeroSlide = (direction: -1 | 1) => {
    setActiveHeroIndex((c) => (c + direction + heroSlides.length) % heroSlides.length);
  };

  return (
    <main
      data-home-mood={isDark ? "dark" : "light"}
      className={`home-hub-theme transition-colors duration-300 ${
        isDark ? "bg-[#07110d] text-[#eef4f1]" : "bg-white text-[#17211d]"
      }`}
    >
      <style>{`
        .home-hub-theme[data-home-mood="light"] {
          color-scheme: light;
        }
        /* Main Hub Dark Mood Support */
        .home-hub-theme[data-home-mood="dark"] {
          color-scheme: dark;
          background-color: #07110d !important;
          color: #eef4f1 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-section-pill {
          border-color: rgba(110, 231, 183, 0.25) !important;
          background-color: rgba(30, 139, 121, 0.16) !important;
          color: #6ee7b7 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-surface-alt {
          background-color: #091611 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-surface-white {
          background-color: #0c1c16 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-card {
          background-color: #0f211a !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
          color: #eef4f1 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-card:hover {
          border-color: rgba(110, 231, 183, 0.42) !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-text-primary {
          color: #f3f7f5 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-text-muted {
          color: #9ab0a6 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-pill-inactive {
          background-color: rgba(255, 255, 255, 0.07) !important;
          color: #cbd5d0 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-pill-inactive:hover {
          background-color: rgba(255, 255, 255, 0.14) !important;
          color: #ffffff !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-input,
        .home-hub-theme[data-home-mood="dark"] .home-input:focus {
          background-color: #07110d !important;
          border-color: rgba(255, 255, 255, 0.16) !important;
          color: #f3f7f5 !important;
        }
        .home-hub-theme[data-home-mood="dark"] .home-divider {
          border-color: rgba(255, 255, 255, 0.08) !important;
        }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className={`relative -mt-[4.25rem] overflow-hidden pb-20 pt-36 transition-colors duration-300 md:pb-28 md:pt-44 ${
          isDark
            ? "bg-[#060f0b] text-white"
            : "bg-gradient-to-b from-[#f3f8f5] via-[#f8fbf9] to-[#edf4f0] text-[#0d1f1a]"
        }`}
      >
        {/* Multi-layer background */}
        <div className="absolute inset-0 pointer-events-none">
          {isDark ? (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_-15%_5%,rgba(30,139,121,0.55),transparent)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_110%_-8%,rgba(238,118,92,0.18),transparent)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_75%_at_50%_115%,rgba(15,60,45,0.6),transparent)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_30%_30%_at_80%_60%,rgba(240,199,106,0.07),transparent)]" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_-10%_0%,rgba(30,139,121,0.16),transparent)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_108%_-5%,rgba(240,199,106,0.22),transparent)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_70%_at_50%_110%,rgba(30,139,121,0.08),transparent)]" />
            </>
          )}
        </div>
        {/* Dot grid */}
        <div
          className={`absolute inset-0 pointer-events-none [background-size:28px_28px] ${
            isDark
              ? "opacity-[0.045] [background-image:radial-gradient(circle,rgba(255,255,255,0.5)_1px,transparent_1px)]"
              : "opacity-[0.08] [background-image:radial-gradient(circle,rgba(13,31,26,0.35)_1px,transparent_1px)]"
          }`}
        />
        {/* Seamless bottom fade into marquee */}
        <div
          className={`absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t to-transparent pointer-events-none ${
            isDark ? "from-[#0a1a14]" : "from-[#e6f0eb]"
          }`}
        />

        {/* Floating orbs */}
        <div className="absolute left-[8%] top-[22%] h-72 w-72 rounded-full bg-[#1e8b79]/12 blur-3xl pointer-events-none" />
        <div className="absolute right-[5%] top-[15%] h-56 w-56 rounded-full bg-[#f0c76a]/12 blur-3xl pointer-events-none" />

        <Container>
          <div className="relative grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
            {/* Left: text */}
            <AnimatedSection animation="slide-left">
              {/* Eyebrow */}
              <div
                className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] ${
                  isDark
                    ? "border-[#f0c76a]/22 bg-[#f0c76a]/9 text-[#f0c76a]"
                    : "border-[#1e8b79]/25 bg-white/80 text-[#0d7d6e] shadow-xs"
                }`}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span
                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                      isDark ? "bg-[#f0c76a]" : "bg-[#1e8b79]"
                    }`}
                  />
                  <span
                    className={`relative h-2 w-2 rounded-full ${
                      isDark ? "bg-[#f0c76a]" : "bg-[#1e8b79]"
                    }`}
                  />
                </span>
                Umair · 100 Website Designs
              </div>

              <h1 className="mt-7 text-[2.75rem] font-black leading-[1.02] tracking-tight md:text-[3.25rem] lg:text-[2.9rem] xl:text-[3.6rem]">
                100 production‑ready{" "}
                <span
                  className={`bg-gradient-to-r bg-clip-text text-transparent ${
                    isDark
                      ? "from-[#6ee7b7] via-[#a7f3d0] to-[#f0c76a]"
                      : "from-[#0d7d6e] via-[#15803d] to-[#b45309]"
                  }`}
                >
                  web design
                </span>
                <br />
                <span className="relative">
                  templates.
                  <span className="absolute -bottom-1.5 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-[#1e8b79] via-[#1e8b79]/60 to-transparent" />
                </span>
              </h1>

              <p
                className={`mt-6 max-w-lg text-base leading-8 md:text-lg md:leading-8 ${
                  isDark ? "text-white/75" : "text-[#3c4d46]"
                }`}
              >
                Every homepage built with a distinct brand direction — real business categories,
                real visual systems, no repeated color swaps.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="#collections"
                  className={`inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-black shadow-xl transition duration-200 hover:-translate-y-0.5 active:scale-95 ${
                    isDark
                      ? "bg-[#f0c76a] text-[#0a1a15] shadow-[#f0c76a]/25 hover:bg-white hover:shadow-white/30"
                      : "bg-[#0d1f1a] text-white shadow-[#0d1f1a]/15 hover:bg-[#1e8b79]"
                  }`}
                >
                  Browse All Categories
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="#featured"
                  className={`inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-black backdrop-blur transition duration-200 ${
                    isDark
                      ? "border-white/18 bg-white/8 text-white/90 hover:border-white/32 hover:bg-white/14 hover:text-white"
                      : "border-emerald-950/15 bg-white/90 text-[#0d1f1a] shadow-xs hover:border-[#1e8b79]/40 hover:bg-white"
                  }`}
                >
                  <Sparkles className={`h-4 w-4 ${isDark ? "text-[#f0c76a]" : "text-[#1e8b79]"}`} />
                  View Templates
                </Link>
              </div>

              {/* Stats row */}
              <div
                className={`mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t pt-8 ${
                  isDark ? "border-white/10" : "border-emerald-950/10"
                }`}
              >
                {[
                  {
                    value: completedDesignCount,
                    label: "Live now",
                    color: isDark ? "#6ee7b7" : "#0d7d6e",
                  },
                  {
                    value: categories.length,
                    label: "Categories",
                    color: isDark ? "#93c5fd" : "#1d4ed8",
                  },
                  {
                    value: plannedCount,
                    label: "Planned",
                    color: isDark ? "#f0c76a" : "#b45309",
                  },
                ].map(({ value, label, color }) => (
                  <div key={label} className="flex items-baseline gap-2">
                    <p className="text-3xl font-black" style={{ color }}>
                      {value}
                    </p>
                    <p
                      className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                        isDark ? "text-white/60" : "text-[#4d5e57]"
                      }`}
                    >
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Progress */}
              <div className="mt-6 max-w-xs">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.16em]">
                  <span className={isDark ? "text-white/50" : "text-[#5f6f68]"}>Progress</span>
                  <span className={isDark ? "text-[#f0c76a]" : "text-[#0d7d6e]"}>
                    {completionPercent}% · {remainingCount} remaining
                  </span>
                </div>
                <div
                  className={`mt-2 h-1.5 overflow-hidden rounded-full ${
                    isDark ? "bg-white/10" : "bg-emerald-950/10"
                  }`}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1e8b79] via-[#34d399] to-[#f0c76a] shadow-[0_0_10px_rgba(240,199,106,0.35)]"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </div>

              {/* Category quick-links (hover syncs with hero carousel) */}
              <div className="mt-6 flex flex-wrap gap-1.5">
                {liveCollections.slice(0, 6).map((c) => {
                  const slideIdx = heroSlides.findIndex(
                    (s) => s.categoryKey === c.title.toLowerCase(),
                  );
                  return (
                    <Link
                      key={c.title}
                      to={c.href}
                      onMouseEnter={() => {
                        if (slideIdx >= 0) {
                          setActiveHeroIndex(slideIdx);
                          setIsHeroPaused(true);
                        }
                      }}
                      onMouseLeave={() => setIsHeroPaused(false)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                        slideIdx === activeHeroIndex
                          ? isDark
                            ? "border-[#f0c76a]/50 bg-[#f0c76a]/15 text-[#f0c76a]"
                            : "border-[#1e8b79]/40 bg-[#1e8b79]/12 text-[#0d7d6e]"
                          : isDark
                            ? "border-white/12 text-white/65 hover:border-white/30 hover:text-white"
                            : "border-emerald-950/12 bg-white/75 text-[#3a4d45] hover:border-[#1e8b79]/40 hover:text-[#0d1f1a]"
                      }`}
                    >
                      <span className="text-xs">{c.icon}</span>
                      {c.title}
                    </Link>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Right: carousel */}
            <AnimatedSection animation="scale-in" delay="delay-200">
              <div
                className={`relative overflow-hidden rounded-[1.5rem] border backdrop-blur-sm ${
                  isDark
                    ? "border-white/10 bg-white/5 shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
                    : "border-emerald-950/12 bg-white shadow-[0_30px_70px_rgba(13,31,26,0.14)]"
                }`}
                onMouseEnter={() => setIsHeroPaused(true)}
                onMouseLeave={() => setIsHeroPaused(false)}
                onFocusCapture={() => setIsHeroPaused(true)}
                onBlurCapture={() => setIsHeroPaused(false)}
              >
                {/* Carousel header */}
                <div
                  className={`flex items-center justify-between border-b px-4 py-3 ${
                    isDark ? "border-white/8" : "border-gray-100 bg-gray-50/70"
                  }`}
                >
                  <div className="flex gap-1.5">
                    {["bg-[#ff5f56]", "bg-[#ffbe2d]", "bg-[#27c840]"].map((c) => (
                      <span key={c} className={`h-2.5 w-2.5 rounded-full ${c} opacity-80`} />
                    ))}
                  </div>
                  <span
                    className={`text-[10px] font-black uppercase tracking-[0.18em] ${
                      isDark ? "text-white/40" : "text-[#4d5e57]"
                    }`}
                  >
                    {activeHeroSlide.label}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveHeroSlide(-1)}
                      className={`grid h-7 w-7 place-items-center rounded-full transition focus:outline-none cursor-pointer ${
                        isDark
                          ? "bg-white/8 text-white/60 hover:bg-white/18 hover:text-white"
                          : "bg-white text-[#3a4d45] ring-1 ring-gray-200 hover:bg-gray-100 hover:text-[#0d1f1a]"
                      }`}
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveHeroSlide(1)}
                      className={`grid h-7 w-7 place-items-center rounded-full transition focus:outline-none cursor-pointer ${
                        isDark
                          ? "bg-white/8 text-white/60 hover:bg-white/18 hover:text-white"
                          : "bg-white text-[#3a4d45] ring-1 ring-gray-200 hover:bg-gray-100 hover:text-[#0d1f1a]"
                      }`}
                      aria-label="Next slide"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <HomeImage
                  key={activeHeroSlide.label}
                  src={activeHeroSlide.image.src}
                  alt={activeHeroSlide.image.alt}
                  fallbackStyle={activeHeroSlide.image.fallbackStyle}
                  className="min-h-[440px]"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="rounded-2xl border border-white/10 bg-black/52 p-4 backdrop-blur-md">
                      <p
                        className="text-[10px] font-black uppercase tracking-[0.2em]"
                        style={{ color: activeHeroSlide.accent }}
                      >
                        {activeHeroSlide.kicker}
                      </p>
                      <p className="mt-1.5 text-sm font-black leading-snug text-white">
                        {activeHeroSlide.title}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <Link
                          to={activeHeroSlide.href}
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-black transition hover:-translate-y-px"
                          style={{
                            background: activeHeroSlide.accent + "22",
                            border: `1px solid ${activeHeroSlide.accent}40`,
                          }}
                        >
                          <span style={{ color: activeHeroSlide.accent }}>
                            {activeHeroSlide.cta}
                          </span>
                          <ArrowRight
                            className="h-3 w-3"
                            style={{ color: activeHeroSlide.accent }}
                          />
                        </Link>
                        <div className="flex gap-1.5">
                          {heroSlides.map((_, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setActiveHeroIndex(i)}
                              className={`rounded-full transition-all duration-300 ${
                                i === activeHeroIndex
                                  ? "h-1.5 w-6 bg-white"
                                  : "h-1.5 w-1.5 bg-white/28 hover:bg-white/52"
                              }`}
                              aria-label={`Slide ${i + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </HomeImage>

                {/* Progress bar */}
                <div className="h-0.5 bg-white/6">
                  <span
                    key={`${activeHeroIndex}-${isHeroPaused}`}
                    className="home-hero-carousel-progress block h-full"
                    style={{
                      backgroundColor: activeHeroSlide.accent,
                      animationPlayState: isHeroPaused ? "paused" : "running",
                    }}
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────────────────── */}
      <div
        className={`home-marquee-wrap overflow-hidden border-y py-3.5 cursor-default select-none transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[#0a1a14]"
            : "border-emerald-950/10 bg-[#e6f0eb]"
        }`}
      >
        <div className="home-marquee-track">
          {[...liveCollections, ...liveCollections].map((c, i) => (
            <span key={`${c.title}-${i}`} className="flex shrink-0 items-center">
              <span
                className={`px-6 text-[10px] font-black uppercase tracking-[0.28em] transition-colors ${
                  isDark
                    ? "text-white/55 hover:text-[#f0c76a]"
                    : "text-[#17211d]/70 hover:text-[#0d7d6e]"
                }`}
              >
                <span className="mr-2 text-sm">{c.icon}</span>
                {c.title}
              </span>
              <span className={isDark ? "text-[#f0c76a]/30 text-sm" : "text-[#0d7d6e]/35 text-sm"}>
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ── COLLECTIONS GRID ─────────────────────────────────────────── */}
      <section id="collections" className="home-surface-alt bg-[#f7f8fa] py-20 md:py-28">
        <Container>
          <AnimatedSection className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionPill icon={<LayoutGrid className="h-3 w-3" />}>
                {categories.length} Categories
              </SectionPill>
              <h2 className="home-text-primary mt-5 text-4xl font-black leading-[1.06] tracking-tight md:text-5xl">
                Every business type,
                <br />
                <span className="home-text-muted text-[#5f6963]">one focused hub.</span>
              </h2>
            </div>
            <div className="max-w-xs">
              <p className="home-text-muted text-sm leading-7 text-[#5f6963]">
                Pick a category to open its full collection of live homepage demos — each one
                completely distinct.
              </p>
              <Link
                to="#featured"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-black text-[#1e8b79] transition hover:opacity-80"
              >
                Browse all templates <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            {liveCollections.map((collection, i) => (
              <Link
                key={collection.title}
                to={collection.href}
                className="home-card group relative overflow-hidden rounded-2xl border border-gray-200/50 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
                style={{ animationDelay: `${i * 35}ms` }}
              >
                {/* Thumbnail */}
                <HomeImage
                  src={collection.image.src}
                  alt={collection.image.alt}
                  fallbackStyle={collection.image.fallbackStyle}
                  className="h-40"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-95" />
                  {/* Hover color wash */}
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-400 group-hover:opacity-20"
                    style={{ background: collection.accentColor }}
                  />
                  {/* Live badge */}
                  <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[9px] font-black text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {collection.count} live
                  </div>
                  {/* Icon */}
                  <div className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-black/45 text-sm backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    {collection.icon}
                  </div>
                  {/* Title overlay */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <p className="text-base font-black leading-tight text-white">
                      {collection.title}
                    </p>
                    <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-white/95 opacity-0 transition-all duration-300 group-hover:opacity-100">
                      {collection.button} →
                    </p>
                  </div>
                </HomeImage>

                {/* Card body */}
                <div className="p-3.5">
                  <p
                    className="text-[10px] font-black uppercase tracking-[0.18em]"
                    style={{ color: isDark ? collection.darkAccentColor : collection.accentColor }}
                  >
                    {collection.count} demos
                  </p>
                  <p className="home-text-muted mt-1.5 text-[11px] leading-5 text-[#5f6963] line-clamp-2">
                    {collection.text}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  className="absolute inset-x-0 bottom-0 h-0.5 scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${collection.accentColor}, transparent)` }}
                />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── FEATURE HIGHLIGHTS STRIP ─────────────────────────────────── */}
      <section className="home-surface-white border-y border-gray-100 bg-white py-14">
        <Container>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              {
                icon: <Zap className="h-5 w-5" />,
                title: "React + TypeScript",
                text: "Every template is a real, runnable component with clean code.",
                color: "#d97706",
                bg: "bg-amber-500/12",
              },
              {
                icon: <Sparkles className="h-5 w-5" />,
                title: "Distinct brand systems",
                text: "Each design has its own visual language, palette, and feel.",
                color: "#1e8b79",
                bg: "bg-emerald-500/12",
              },
              {
                icon: <TrendingUp className="h-5 w-5" />,
                title: "Conversion-focused",
                text: "Layouts built around real business goals and user intent.",
                color: "#6366f1",
                bg: "bg-indigo-500/12",
              },
              {
                icon: <Heart className="h-5 w-5" />,
                title: "Shortlist & compare",
                text: "Save favorites, share with a link, and compare side-by-side.",
                color: "#e11d48",
                bg: "bg-rose-500/12",
              },
            ].map(({ icon, title, text, color, bg }) => (
              <div key={title} className="flex flex-col gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${bg}`}
                  style={{ color }}
                >
                  {icon}
                </div>
                <p className="home-text-primary text-sm font-black text-[#17211d]">{title}</p>
                <p className="home-text-muted text-xs leading-5 text-[#5f6963]">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── FEATURED / BROWSE SECTION ────────────────────────────────── */}
      <section id="featured" className="home-surface-alt bg-[#f7f8fa] py-20 md:py-28">
        <Container>
          <AnimatedSection className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionPill icon={<Sparkles className="h-3 w-3" />}>Template browser</SectionPill>
              <h2 className="home-text-primary mt-5 text-4xl font-black leading-[1.06] tracking-tight md:text-5xl">
                Browse the full library.
                <span
                  className={`ml-3 inline-block align-middle rounded-xl px-3 py-1.5 text-xl ${
                    isDark
                      ? "border border-[#f0c76a]/30 bg-[#132a21] text-[#f0c76a]"
                      : "bg-[#0d1f1a] text-[#f0c76a]"
                  }`}
                >
                  {allLiveWebsites.length}
                </span>
              </h2>
            </div>
            <p className="home-text-muted max-w-xs text-sm leading-7 text-[#5f6963]">
              Filter by category, search all {allLiveWebsites.length} live sites, or save favorites to compare side-by-side.
            </p>
          </AnimatedSection>

          {/* Controls bar */}
          <div className="home-card mb-6 overflow-hidden rounded-2xl border border-gray-200/60 bg-white shadow-sm">
            <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Mode tabs */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "featured", label: `Featured (${featuredWebsites.length})`, icon: "✦" },
                  { id: "all", label: `All Live (${allLiveWebsites.length})`, icon: "🔥" },
                  { id: "shortlist", label: `Saved (${shortlistedWebsites.length})`, icon: "♥" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFeaturedTab(tab.id as typeof featuredTab);
                      if (tab.id === "featured") setSelectedCategory("all");
                      if (tab.id === "all") setVisibleCount(20);
                    }}
                    className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition-all duration-200 cursor-pointer ${
                      featuredTab === tab.id
                        ? tab.id === "shortlist"
                          ? "bg-rose-500 text-white shadow-sm shadow-rose-500/20"
                          : "bg-[#1e8b79] text-white shadow-sm"
                        : tab.id === "shortlist"
                          ? "home-pill-inactive text-gray-500 hover:bg-rose-50 hover:text-rose-600"
                          : "home-pill-inactive text-gray-500 hover:bg-gray-100 hover:text-[#17211d]"
                    }`}
                  >
                    <span>{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Right controls: Sort + Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative flex items-center">
                  <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-gray-400" />
                  <select
                    aria-label="Sort templates"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="home-input rounded-xl border border-gray-200 bg-gray-50 py-2 pl-8 pr-7 text-xs font-bold text-[#17211d] focus:border-[#1e8b79] focus:outline-none cursor-pointer"
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="az">Sort: A – Z</option>
                    <option value="category">Sort: Category</option>
                  </select>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSearchQuery(val);
                      if (val.trim() && featuredTab === "featured") {
                        setFeaturedTab("all");
                      }
                    }}
                    placeholder="Search all 100 templates..."
                    className="home-input w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-8 text-xs font-semibold text-[#17211d] placeholder-gray-400 focus:border-[#1e8b79] focus:outline-none focus:ring-2 focus:ring-[#1e8b79]/15"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-200 hover:text-gray-700 cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Category filter pills (selecting any category switches to All Live automatically) */}
            {featuredTab !== "shortlist" && (
              <div className="home-divider flex flex-wrap gap-1.5 border-t border-gray-100 px-4 py-3">
                {categoryFilters.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      if (cat.id !== "all" && featuredTab === "featured") {
                        setFeaturedTab("all");
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all duration-150 cursor-pointer ${
                      selectedCategory === cat.id
                        ? "bg-[#1e8b79] text-white shadow-sm"
                        : "home-pill-inactive bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-[#17211d]"
                    }`}
                  >
                    <span className="text-xs">{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span className={`text-[10px] ${selectedCategory === cat.id ? "text-white/80" : "opacity-60"}`}>
                      ({cat.count})
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cards grid */}
          {featuredTab === "shortlist" && shortlistedWebsites.length === 0 ? (
            <div className="home-card flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-24 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/12 text-rose-400">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="home-text-primary mt-5 text-lg font-black text-[#17211d]">Your shortlist is empty</h3>
              <p className="home-text-muted mx-auto mt-2 max-w-xs text-sm leading-6 text-[#5f6963]">
                Click the <span className="font-bold text-rose-500">♥ heart</span> on any card to
                save it here.
              </p>
            </div>
          ) : displayedWebsites.length === 0 ? (
            <div className="home-card flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
              <h3 className="home-text-primary text-base font-black text-[#17211d]">No templates match</h3>
              <p className="home-text-muted mx-auto mt-2 max-w-xs text-xs text-[#5f6963]">
                Try a different search or category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-5 rounded-full bg-[#1e8b79] px-5 py-2 text-xs font-black text-white transition hover:opacity-90 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {paginatedWebsites.map((website) => {
                  const categoryPath = website.category.toLowerCase().replace(/\s+/g, "-");
                  const routePath = `/${categoryPath}/${website.slug}`;
                  const favorited = favoriteIds.includes(website.id);

                  return (
                    <Link
                      key={website.id}
                      to={routePath}
                      onMouseEnter={() => prefetchRoute(routePath)}
                      onTouchStart={() => prefetchRoute(routePath)}
                      className="home-card group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gray-200 hover:shadow-xl"
                    >
                      {/* Thumbnail */}
                      <div
                        className="relative h-44 overflow-hidden"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${website.colors.secondary} 0%, ${website.colors.primary} 60%, ${website.colors.accent} 100%)`,
                        }}
                      >
                        {website.image && (
                          <img
                            src={website.image}
                            alt={`${website.title} preview`}
                            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        <div
                          className={`absolute inset-0 ${
                            website.image
                              ? "bg-gradient-to-t from-black/55 via-black/5 to-transparent"
                              : "bg-[radial-gradient(circle_at_24%_24%,rgba(255,255,255,0.5),transparent_25%)]"
                          }`}
                        />

                        {/* Heart button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggle(website.id);
                          }}
                          aria-label={favorited ? "Remove from shortlist" : "Save to shortlist"}
                          className={`absolute right-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-sm transition hover:scale-110 active:scale-95 cursor-pointer ${
                            favorited
                              ? "bg-rose-500 text-white shadow-md"
                              : "bg-black/35 text-white/80 hover:bg-black/55"
                          }`}
                        >
                          <Heart className={`h-3.5 w-3.5 ${favorited ? "fill-white" : ""}`} />
                        </button>

                        {/* External link indicator on hover */}
                        <div className="absolute left-2.5 bottom-2.5 flex gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <span className="flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[9px] font-black text-white backdrop-blur-sm">
                            <ExternalLink className="h-2.5 w-2.5" />
                            Open
                          </span>
                        </div>

                        {/* Color palette */}
                        <div className="absolute bottom-2.5 right-2.5 flex gap-1">
                          {[website.colors.primary, website.colors.secondary, website.colors.accent].map(
                            (color, idx) => (
                              <span
                                key={`${color}-${idx}`}
                                className="h-3.5 w-3.5 rounded-full border border-white/60 shadow-sm"
                                style={{ backgroundColor: color }}
                              />
                            ),
                          )}
                        </div>
                      </div>

                      {/* Card body */}
                      <div className="p-3.5">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1e8b79]">
                          {website.category}
                        </p>
                        <h3 className="home-text-primary mt-1.5 text-sm font-black leading-snug transition duration-200 group-hover:text-[#1e8b79]">
                          {website.title}
                        </h3>
                        <p className="home-text-muted mt-1.5 text-xs leading-5 text-[#5f6963] line-clamp-2">
                          {website.shortDescription}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="home-text-muted text-[10px] font-black uppercase tracking-[0.14em] transition group-hover:text-[#1e8b79]">
                            View design →
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Pagination Load More controls when browsing All Live */}
              {paginatedWebsites.length < displayedWebsites.length && (
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 20)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1e8b79] px-7 py-3 text-xs font-black text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-95 cursor-pointer"
                  >
                    <span>
                      Load 20 More (Showing {paginatedWebsites.length} of {displayedWebsites.length})
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(displayedWebsites.length)}
                    className="home-card rounded-full border border-gray-200 bg-white px-5 py-3 text-xs font-bold text-[#17211d] transition hover:border-[#1e8b79] cursor-pointer"
                  >
                    Show All {displayedWebsites.length}
                  </button>
                </div>
              )}
            </>
          )}
        </Container>
      </section>

      {/* ── ABOUT / STORY / CLIENT VALUE SECTION ────────────────────────────── */}
      <section
        id="about-project"
        className={`relative overflow-hidden py-24 transition-colors duration-300 md:py-32 ${
          isDark
            ? "bg-[#060f0b] text-white"
            : "border-t border-emerald-950/8 bg-white text-[#17211d]"
        }`}
      >
        {/* Ambient atmospheric glows */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className={`absolute left-1/2 top-0 -translate-x-1/2 h-[32rem] w-full max-w-7xl ${
              isDark
                ? "bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(30,139,121,0.22),transparent)]"
                : "bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(30,139,121,0.1),transparent)]"
            }`}
          />
          <div
            className={`absolute right-0 top-1/3 h-96 w-96 rounded-full blur-3xl ${
              isDark ? "bg-[#f0c76a]/6" : "bg-[#f0c76a]/15"
            }`}
          />
          <div
            className={`absolute left-0 bottom-1/4 h-80 w-80 rounded-full blur-3xl ${
              isDark ? "bg-[#1e8b79]/10" : "bg-[#1e8b79]/10"
            }`}
          />
        </div>

        <Container>
          <AnimatedSection>
            {/* Header */}
            <div className="relative mx-auto max-w-3xl text-center">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.22em] ${
                  isDark
                    ? "border-[#f0c76a]/25 bg-[#f0c76a]/10 text-[#f0c76a]"
                    : "border-[#1e8b79]/25 bg-[#1e8b79]/10 text-[#0d7d6e]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                The Origin Story &amp; Client Advantage
              </div>

              <h2 className="mt-6 text-3xl font-black leading-[1.1] tracking-tight md:text-5xl lg:text-5xl">
                Most website templates are dead prototypes.
                <br />
                <span
                  className={`text-transparent bg-clip-text bg-gradient-to-r ${
                    isDark
                      ? "from-[#1e8b79] via-[#6ee7b7] to-[#f0c76a]"
                      : "from-[#0d7d6e] via-[#15803d] to-[#b45309]"
                  }`}
                >
                  100Web is built for clients who refuse to look average.
                </span>
              </h2>

              <p
                className={`mt-5 text-base leading-8 md:text-lg ${
                  isDark ? "text-white/65" : "text-[#4d5e57]"
                }`}
              >
                Traditional agencies charge $8,000–$20,000 to deliver static Figma mockups that lose their
                soul during development. 100Web gives founders and businesses live, testable digital realities
                before writing a single line of project scope.
              </p>
            </div>

            {/* Story & Client Pillars Bento Grid */}
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {/* Chapter 1 */}
              <div
                className={`group relative rounded-3xl border p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-white/10 bg-white/[0.03] hover:border-[#1e8b79]/50 hover:bg-white/[0.06]"
                    : "border-emerald-950/10 bg-[#f7faf8] hover:border-rose-300 hover:shadow-lg"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                    isDark
                      ? "bg-rose-500/15 text-rose-400 ring-rose-500/30"
                      : "bg-rose-50 text-rose-600 ring-rose-200"
                  }`}
                >
                  <XCircle className="h-6 w-6" />
                </div>
                <div
                  className={`mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ${
                    isDark ? "text-rose-400" : "text-rose-600"
                  }`}
                >
                  <span>Chapter 01</span>
                  <span className="h-1 w-1 rounded-full bg-current" />
                  <span>The Problem</span>
                </div>
                <h3 className={`mt-2 text-xl font-black ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                  The &quot;Recycled Theme&quot; Trap
                </h3>
                <p className={`mt-3 text-sm leading-6 ${isDark ? "text-white/60" : "text-[#4d5e57]"}`}>
                  Clients are repeatedly promised &quot;bespoke web craft,&quot; only to receive bloated WordPress themes
                  with 35 plugins that load in 6 seconds, break on mobile, and look virtually identical to their
                  competitors.
                </p>
                <div
                  className={`mt-6 flex flex-wrap items-center gap-2 text-xs font-bold ${
                    isDark ? "text-rose-300/90" : "text-rose-700"
                  }`}
                >
                  <span className={`rounded-full px-2.5 py-1 ${isDark ? "bg-rose-500/12" : "bg-rose-100/80"}`}>
                    Endless Wireframe Fatigue
                  </span>
                  <span className={`rounded-full px-2.5 py-1 ${isDark ? "bg-rose-500/12" : "bg-rose-100/80"}`}>
                    Slow 3s+ Load
                  </span>
                </div>
              </div>

              {/* Chapter 2 */}
              <div
                className={`group relative rounded-3xl border p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-[#1e8b79]/40 bg-gradient-to-b from-[#1e8b79]/15 to-transparent hover:border-[#1e8b79]/70 hover:shadow-2xl hover:shadow-[#1e8b79]/15"
                    : "border-[#1e8b79]/30 bg-gradient-to-b from-emerald-50/80 to-white hover:border-[#1e8b79]/60 hover:shadow-xl hover:shadow-emerald-950/10"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                    isDark
                      ? "bg-[#1e8b79]/20 text-[#6ee7b7] ring-[#1e8b79]/40"
                      : "bg-[#1e8b79]/12 text-[#0d7d6e] ring-[#1e8b79]/25"
                  }`}
                >
                  <Code2 className="h-6 w-6" />
                </div>
                <div
                  className={`mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ${
                    isDark ? "text-[#6ee7b7]" : "text-[#0d7d6e]"
                  }`}
                >
                  <span>Chapter 02</span>
                  <span className="h-1 w-1 rounded-full bg-current" />
                  <span>The Craft</span>
                </div>
                <h3 className={`mt-2 text-xl font-black ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                  The 100-System Odyssey
                </h3>
                <p className={`mt-3 text-sm leading-6 ${isDark ? "text-white/70" : "text-[#3c4d46]"}`}>
                  Umair set out to prove what true digital craftsmanship looks like: engineering 100 autonomous brand
                  systems across 10 commercial industries. Every layout is hand-coded from scratch with distinct color
                  theories and niche conversion psychology.
                </p>
                <div
                  className={`mt-6 flex flex-wrap items-center gap-2 text-xs font-bold ${
                    isDark ? "text-[#6ee7b7]" : "text-[#0d7d6e]"
                  }`}
                >
                  <span className={`rounded-full px-2.5 py-1 ${isDark ? "bg-[#1e8b79]/20" : "bg-[#1e8b79]/12"}`}>
                    Pure React 19 + TS
                  </span>
                  <span className={`rounded-full px-2.5 py-1 ${isDark ? "bg-[#1e8b79]/20" : "bg-[#1e8b79]/12"}`}>
                    Tailwind CSS
                  </span>
                </div>
              </div>

              {/* Chapter 3 */}
              <div
                className={`group relative rounded-3xl border p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-white/10 bg-white/[0.03] hover:border-[#f0c76a]/50 hover:bg-white/[0.06]"
                    : "border-emerald-950/10 bg-[#f7faf8] hover:border-amber-300 hover:shadow-lg"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                    isDark
                      ? "bg-[#f0c76a]/15 text-[#f0c76a] ring-[#f0c76a]/30"
                      : "bg-amber-50 text-amber-700 ring-amber-200"
                  }`}
                >
                  <Rocket className="h-6 w-6" />
                </div>
                <div
                  className={`mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ${
                    isDark ? "text-[#f0c76a]" : "text-amber-700"
                  }`}
                >
                  <span>Chapter 03</span>
                  <span className="h-1 w-1 rounded-full bg-current" />
                  <span>The Client ROI</span>
                </div>
                <h3 className={`mt-2 text-xl font-black ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                  Zero Guesswork, 10x Speed
                </h3>
                <p className={`mt-3 text-sm leading-6 ${isDark ? "text-white/60" : "text-[#4d5e57]"}`}>
                  Instead of staring at abstract Figma rectangles for 2 months, clients test-drive live conversion
                  flows on their phone, pick their dream foundation, and launch a world-class production experience in
                  days.
                </p>
                <div
                  className={`mt-6 flex flex-wrap items-center gap-2 text-xs font-bold ${
                    isDark ? "text-[#f0c76a]/95" : "text-amber-800"
                  }`}
                >
                  <span className={`rounded-full px-2.5 py-1 ${isDark ? "bg-[#f0c76a]/12" : "bg-amber-100/80"}`}>
                    Launch in 5–7 Days
                  </span>
                  <span className={`rounded-full px-2.5 py-1 ${isDark ? "bg-[#f0c76a]/12" : "bg-amber-100/80"}`}>
                    100% Code Ownership
                  </span>
                </div>
              </div>
            </div>

            {/* Why Clients Choose 100Web Comparison Matrix */}
            <div
              className={`mt-14 overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-xl ${
                isDark
                  ? "border-white/12 bg-white/[0.02]"
                  : "border-emerald-950/10 bg-white shadow-emerald-950/8"
              }`}
            >
              <div
                className={`border-b px-6 py-5 sm:px-8 ${
                  isDark ? "border-white/10" : "border-emerald-950/8 bg-[#f7faf8]"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <span
                      className={`text-[10px] font-black uppercase tracking-[0.2em] ${
                        isDark ? "text-[#6ee7b7]" : "text-[#0d7d6e]"
                      }`}
                    >
                      Direct Head-to-Head Proof
                    </span>
                    <h3 className={`text-xl font-black ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                      How 100Web Compares to the Status Quo
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-bold">
                    <span className={`flex items-center gap-1.5 ${isDark ? "text-white/55" : "text-[#5f6f68]"}`}>
                      <span className="h-2 w-2 rounded-full bg-rose-500" /> Traditional Agency
                    </span>
                    <span className={`flex items-center gap-1.5 ${isDark ? "text-[#6ee7b7]" : "text-[#0d7d6e]"}`}>
                      <span className="h-2 w-2 rounded-full bg-[#1e8b79]" /> 100Web Approach
                    </span>
                  </div>
                </div>
              </div>

              <div className={`divide-y ${isDark ? "divide-white/8" : "divide-emerald-950/8"}`}>
                {[
                  {
                    feature: "Initial Experience",
                    traditional: "Static PDF or Figma mockups with placeholder text",
                    modern: "Fully interactive, runnable web applications in browser",
                    badge: "Live Interactive",
                  },
                  {
                    feature: "Turnaround Time",
                    traditional: "8 to 14 weeks of back-and-forth wireframing meetings",
                    modern: "Ready for content adaptation & launch in 3 to 7 business days",
                    badge: "92% Faster",
                  },
                  {
                    feature: "Performance & SEO",
                    traditional: "Bloated themes, 35+ plugins, 3–6s load times",
                    modern: "Handwritten React, zero bloat, sub-second 99+ Lighthouse",
                    badge: "< 0.8s Load",
                  },
                  {
                    feature: "Design Psychology",
                    traditional: "Generic one-size-fits-all layout with swapped colors",
                    modern: "Purpose-built conversion flows tailored to each industry niche",
                    badge: "Bespoke UX",
                  },
                  {
                    feature: "Code Ownership",
                    traditional: "Proprietary builder lock-in & monthly subscription fees",
                    modern: "100% clean TypeScript/React codebase owned by your business",
                    badge: "Zero Lock-in",
                  },
                ].map((row, idx) => (
                  <div
                    key={row.feature}
                    className={`grid gap-4 px-6 py-4.5 sm:grid-cols-[1.2fr_1.8fr_2fr] sm:items-center sm:px-8 transition-colors ${
                      idx % 2 === 0
                        ? isDark
                          ? "bg-white/[0.015]"
                          : "bg-emerald-950/[0.015]"
                        : "bg-transparent"
                    }`}
                  >
                    <div>
                      <span
                        className={`text-xs font-black uppercase tracking-wider ${
                          isDark ? "text-white/90" : "text-[#0d1f1a]"
                        }`}
                      >
                        {row.feature}
                      </span>
                    </div>
                    <div
                      className={`flex items-start gap-2.5 text-xs ${
                        isDark ? "text-white/50" : "text-[#5f6f68]"
                      }`}
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500/80" />
                      <span>{row.traditional}</span>
                    </div>
                    <div
                      className={`flex items-start justify-between gap-3 text-xs font-bold ${
                        isDark ? "text-white" : "text-[#0d1f1a]"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isDark ? "text-emerald-400" : "text-[#0d7d6e]"
                          }`}
                        />
                        <span className={isDark ? "text-white/95" : "text-[#0d1f1a]"}>{row.modern}</span>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-black ${
                          isDark
                            ? "border-[#1e8b79]/40 bg-[#1e8b79]/15 text-[#6ee7b7]"
                            : "border-[#1e8b79]/25 bg-[#1e8b79]/10 text-[#0d7d6e]"
                        }`}
                      >
                        {row.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder Note & Direct Client Collaboration Card */}
            <div
              className={`mt-14 relative overflow-hidden rounded-3xl border p-8 sm:p-12 shadow-2xl ${
                isDark
                  ? "border-white/12 bg-gradient-to-br from-[#0a1a14] via-[#0d221b] to-[#07130e]"
                  : "border-emerald-950/10 bg-gradient-to-br from-[#f2f8f5] via-white to-[#faf6ee] shadow-emerald-950/8"
              }`}
            >
              <div className="absolute right-0 top-0 h-64 w-64 bg-[radial-gradient(circle_at_80%_20%,rgba(240,199,106,0.16),transparent_70%)] pointer-events-none" />

              <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1e8b79] text-base font-black text-white shadow-lg shadow-[#1e8b79]/30">
                      U
                    </div>
                    <div>
                      <h4 className={`text-lg font-black ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                        Umair Ahmad
                      </h4>
                      <p
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isDark ? "text-[#f0c76a]" : "text-[#0d7d6e]"
                        }`}
                      >
                        Creator · Lead UI/UX Engineer &amp; Frontend Architect
                      </p>
                    </div>
                  </div>

                  <blockquote
                    className={`mt-6 border-l-2 border-[#1e8b79] pl-4 text-base italic leading-7 ${
                      isDark ? "text-white/80" : "text-[#2c3d36]"
                    }`}
                  >
                    &quot;I built 100Web because I believe digital credibility starts the moment a customer lands on your
                    page. When you work with one of these systems, you aren&apos;t buying a template — you&apos;re adopting a
                    production-tested foundation that I personally engineered to help businesses convert visitors into
                    loyal clients.&quot;
                  </blockquote>

                  <div
                    className={`mt-6 flex flex-wrap items-center gap-6 text-xs ${
                      isDark ? "text-white/70" : "text-[#3a4d45]"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-semibold">
                      <ShieldCheck className={`h-4 w-4 ${isDark ? "text-emerald-400" : "text-[#0d7d6e]"}`} />
                      Production Tested
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Clock className={`h-4 w-4 ${isDark ? "text-[#f0c76a]" : "text-amber-600"}`} />
                      5–7 Day Custom Launch
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Users className={`h-4 w-4 ${isDark ? "text-sky-400" : "text-sky-600"}`} />
                      Direct Creator Collaboration
                    </span>
                  </div>
                </div>

                {/* Direct Action Hub */}
                <div
                  className={`flex flex-col gap-3 rounded-2xl border p-6 backdrop-blur-md ${
                    isDark
                      ? "border-white/10 bg-white/[0.04]"
                      : "border-emerald-950/10 bg-white/90 shadow-sm"
                  }`}
                >
                  <p
                    className={`text-xs font-black uppercase tracking-[0.18em] ${
                      isDark ? "text-[#f0c76a]" : "text-[#0d7d6e]"
                    }`}
                  >
                    Have a vision for your brand?
                  </p>
                  <p className={`text-sm font-bold ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                    Need one of these templates adapted for your business, or a custom build from scratch?
                  </p>
                  <p className={`text-xs leading-5 ${isDark ? "text-white/55" : "text-[#4d5e57]"}`}>
                    Collaborate directly with Umair to adapt layouts, connect custom backends (Stripe, Supabase, CMS),
                    and deploy your new digital flag.
                  </p>

                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => {
                        setInquirySubmitted(false);
                        setInquiryOpen(true);
                      }}
                      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black shadow-md transition active:scale-95 cursor-pointer ${
                        isDark
                          ? "bg-[#f0c76a] text-[#07130e] shadow-[#f0c76a]/20 hover:bg-white"
                          : "bg-[#0d1f1a] text-white shadow-[#0d1f1a]/15 hover:bg-[#1e8b79]"
                      }`}
                    >
                      <MessageSquare className="h-4 w-4" />
                      Contact &amp; Connect
                    </button>
                    <Link
                      to="#collections"
                      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-black transition active:scale-95 ${
                        isDark
                          ? "border-white/15 bg-white/[0.08] text-white hover:border-white/30 hover:bg-white/15"
                          : "border-emerald-950/15 bg-[#f7faf8] text-[#0d1f1a] hover:border-[#1e8b79]/40 hover:bg-emerald-50/60"
                      }`}
                    >
                      Browse Collections
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* ── PROJECT INQUIRY MODAL ───────────────────────────────────── */}
      {inquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project Inquiry"
          onClick={() => setInquiryOpen(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl border p-6 sm:p-8 shadow-2xl ${
              isDark
                ? "border-white/15 bg-[#081510] text-white"
                : "border-emerald-950/12 bg-white text-[#17211d]"
            }`}
          >
            <div
              className={`flex items-start justify-between border-b pb-4 ${
                isDark ? "border-white/10" : "border-gray-100"
              }`}
            >
              <div>
                <p
                  className={`text-[10px] font-black uppercase tracking-[0.22em] ${
                    isDark ? "text-[#f0c76a]" : "text-[#0d7d6e]"
                  }`}
                >
                  Direct Creator Collaboration
                </p>
                <h3 className={`mt-1 text-xl font-black ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                  Start a Project Inquiry
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close inquiry modal"
                className={`rounded-full p-2 cursor-pointer ${
                  isDark
                    ? "text-white/60 hover:bg-white/10 hover:text-white"
                    : "text-gray-500 hover:bg-gray-100 hover:text-[#0d1f1a]"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {inquirySubmitted ? (
              <div className="py-8 text-center space-y-4">
                <div
                  className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${
                    isDark ? "bg-emerald-500/20 text-emerald-400" : "bg-emerald-50 text-[#0d7d6e]"
                  }`}
                >
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className={`text-lg font-black ${isDark ? "text-white" : "text-[#0d1f1a]"}`}>
                  Brief Ready for Umair!
                </h4>
                <p className={`mx-auto max-w-sm text-xs leading-6 ${isDark ? "text-white/65" : "text-[#4d5e57]"}`}>
                  Thanks, <strong className={isDark ? "text-white" : "text-[#0d1f1a]"}>{inquiryForm.name}</strong>. Your inquiry for{" "}
                  <strong className={isDark ? "text-[#f0c76a]" : "text-[#0d7d6e]"}>{inquiryForm.projectType}</strong> has been logged.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  <a
                    href="https://github.com/umairny"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-black transition ${
                      isDark
                        ? "bg-[#f0c76a] text-[#07130e] hover:bg-white"
                        : "bg-[#0d1f1a] text-white hover:bg-[#1e8b79]"
                    }`}
                  >
                    Connect on GitHub <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(false)}
                    className={`rounded-full border px-5 py-2.5 text-xs font-bold cursor-pointer ${
                      isDark
                        ? "border-white/15 text-white/80 hover:bg-white/10"
                        : "border-gray-200 text-[#3a4d45] hover:bg-gray-100"
                    }`}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySubmitted(true);
                }}
                className="mt-5 space-y-4"
              >
                {shortlistedWebsites.length > 0 && (
                  <div
                    className={`rounded-xl border p-3 text-xs ${
                      isDark
                        ? "border-[#1e8b79]/35 bg-[#1e8b79]/12"
                        : "border-[#1e8b79]/25 bg-emerald-50/70"
                    }`}
                  >
                    <p
                      className={`font-black text-[10px] uppercase tracking-wider ${
                        isDark ? "text-[#6ee7b7]" : "text-[#0d7d6e]"
                      }`}
                    >
                      Auto-Attached Shortlist ({shortlistedWebsites.length})
                    </p>
                    <p className={`mt-1 truncate ${isDark ? "text-white/80" : "text-[#2c3d36]"}`}>
                      {shortlistedWebsites.map((s) => s.title).join(", ")}
                    </p>
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className={`mb-1 block text-[11px] font-bold ${isDark ? "text-white/75" : "text-[#3a4d45]"}`}
                    >
                      Your Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${
                        isDark
                          ? "border-white/15 bg-white/[0.06] text-white placeholder-white/40 focus:border-[#f0c76a]"
                          : "border-gray-200 bg-gray-50 text-[#0d1f1a] placeholder-gray-400 focus:border-[#1e8b79]"
                      }`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-email"
                      className={`mb-1 block text-[11px] font-bold ${isDark ? "text-white/75" : "text-[#3a4d45]"}`}
                    >
                      Work Email *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      placeholder="alex@company.com"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${
                        isDark
                          ? "border-white/15 bg-white/[0.06] text-white placeholder-white/40 focus:border-[#f0c76a]"
                          : "border-gray-200 bg-gray-50 text-[#0d1f1a] placeholder-gray-400 focus:border-[#1e8b79]"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-type"
                    className={`mb-1 block text-[11px] font-bold ${isDark ? "text-white/75" : "text-[#3a4d45]"}`}
                  >
                    Project Scope
                  </label>
                  <select
                    id="inq-type"
                    value={inquiryForm.projectType}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, projectType: e.target.value })}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${
                      isDark
                        ? "border-white/15 bg-[#0c1e17] text-white focus:border-[#f0c76a]"
                        : "border-gray-200 bg-gray-50 text-[#0d1f1a] focus:border-[#1e8b79]"
                    }`}
                  >
                    <option value="Adapt a 100Web Template">Adapt a 100Web Template (5–7 Days)</option>
                    <option value="Custom Brand Flagship">Custom Brand Flagship from Scratch</option>
                    <option value="Full-Stack SaaS / E-Commerce Build">Full-Stack SaaS / E-Commerce Build</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-notes"
                    className={`mb-1 block text-[11px] font-bold ${isDark ? "text-white/75" : "text-[#3a4d45]"}`}
                  >
                    Project Goals &amp; Timeline
                  </label>
                  <textarea
                    id="inq-notes"
                    rows={3}
                    required
                    value={inquiryForm.notes}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, notes: e.target.value })}
                    placeholder="Tell Umair about your business, favorite templates, and target launch date..."
                    className={`w-full resize-none rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${
                      isDark
                        ? "border-white/15 bg-white/[0.06] text-white placeholder-white/40 focus:border-[#f0c76a]"
                        : "border-gray-200 bg-gray-50 text-[#0d1f1a] placeholder-gray-400 focus:border-[#1e8b79]"
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <a
                    href="https://github.com/umairny"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-bold transition ${
                      isDark ? "text-white/60 hover:text-white" : "text-[#4d5e57] hover:text-[#0d7d6e]"
                    }`}
                  >
                    Or view GitHub →
                  </a>
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-black shadow-lg transition cursor-pointer ${
                      isDark
                        ? "bg-[#f0c76a] text-[#07130e] hover:bg-white"
                        : "bg-[#0d1f1a] text-white hover:bg-[#1e8b79]"
                    }`}
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}