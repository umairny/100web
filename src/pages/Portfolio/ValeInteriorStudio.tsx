import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Clock,
  Feather,
  Hammer,
  Search,
  Key,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  X,
  Menu,
  Sparkles,
  MapPin,
  Calendar,
  Check,
  Copy,
} from "lucide-react";

interface ProjectCaseStudy {
  id: string;
  title: string;
  location: string;
  image: string;
  category: string;
  description: string;
  scope: string[];
  materials: string[];
  completionTime: string;
  dimensions: string;
  clientReview: string;
}

const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "mendocino-residence",
    title: "THE MENDOCINO RESIDENCE",
    location: "Mendocino Coast, California",
    image: "/images/vale/mendocino-residence.webp",
    category: "Coastal Sanctuary",
    description:
      "The Mendocino residence embraces ocean mist, weathered cedar, and relaxed comfort. A warm coastal sanctuary crafted for quiet reflection and generational family gatherings.",
    scope: [
      "Full Interior Architecture & Spatial Reconfiguration",
      "Custom White Oak & Cast Bronze Joinery",
      "Linen & Natural Wool Furnishing Curation",
      "Indoor-Outdoor Panoramic Glass Integration",
    ],
    materials: ["Hand-Scraped White Oak", "Belgian Linen", "Tadelakt Plaster", "Honed Basalt"],
    completionTime: "14 Months",
    dimensions: "5,400 sq. ft",
    clientReview: "Vale took a rugged coastal view and turned the interior into the most peaceful place on earth.",
  },
  {
    id: "pacific-heights-1",
    title: "PACIFIC HEIGHTS TOWNHOUSE",
    location: "Pacific Heights, San Francisco",
    image: "/images/vale/pacific-heights-1.webp",
    category: "Historic Modernization",
    description:
      "A multi-level Pacific Heights residence tailored for modern urban living, balancing historic molding details with calm, contemporary stone and organic textiles.",
    scope: [
      "Historic Architectural Preservation & Millwork",
      "Custom Italian Travertine Fireplace Mantel",
      "Curated Lighting Plan with Artisan Glass Pendants",
      "Primary Suite & Spa Bathroom Sanctuary",
    ],
    materials: ["Roman Travertine", "Brushed Brass", "Bouclé Wool", "Smoked Walnut"],
    completionTime: "10 Months",
    dimensions: "4,200 sq. ft",
    clientReview: "They honored the building's soul while giving our family a serene, functional oasis.",
  },
  {
    id: "pacific-heights-2",
    title: "NOE VALLEY RESIDENCE",
    location: "Noe Valley, San Francisco",
    image: "/images/vale/pacific-heights-2.webp",
    category: "Biophilic Urban Home",
    description:
      "Warm natural light, custom white oak millwork, and peaceful indoor-outdoor flow define this multi-generational sanctuary nestled in the hills.",
    scope: [
      "Open-Concept Living & Culinary Architecture",
      "Bespoke Fluted Cabinetry & Hidden Pantry",
      "Acoustic Wall Paneling with Organic Felt",
      "Courtyard Garden Transition Decking",
    ],
    materials: ["Rift Sawn Oak", "Calacatta Marble", "Organic Jute", "Limonite Limewash"],
    completionTime: "8 Months",
    dimensions: "3,850 sq. ft",
    clientReview: "The natural light and acoustics in our living pavilion have transformed our daily routines.",
  },
  {
    id: "pacific-heights-3",
    title: "MARIN HILLSIDE VILLA",
    location: "Belvedere, Marin County",
    image: "/images/vale/pacific-heights-3.webp",
    category: "Restorative Estate",
    description:
      "A private hillside sanctuary with panoramic bay views, restorative textures, and deep earth-toned palettes that foster peace and emotional balance.",
    scope: [
      "Whole-Home Interior Furnishing & Styling",
      "Custom Low-Profile Modular Sectionals",
      "Art Procurement & Sculptural Placement",
      "Restorative Bedroom Acoustic Draping",
    ],
    materials: ["Charcoal Wool Flannel", "Olive Ash Wood", "Patinated Iron", "Raw Silk"],
    completionTime: "12 Months",
    dimensions: "6,100 sq. ft",
    clientReview: "Four years later, walking through our front door still brings an immediate sense of relief.",
  },
];

const GALLERY_PHOTOS = [
  {
    id: "g1",
    src: "/images/vale/gallery-1.webp",
    title: "Lounge & Organic Living",
    subtitle: "Custom linen sectional with handcrafted solid oak cocktail table and natural wool rugs",
  },
  {
    id: "g2",
    src: "/images/vale/gallery-2.webp",
    title: "Artisan Entryway & Ceramics",
    subtitle: "Arched monolithic mirror with hand-thrown ceramic vessel and patinated bronze sconces",
  },
  {
    id: "g3",
    src: "/images/vale/gallery-3.webp",
    title: "Curated Reading Library",
    subtitle: "Built-in limewash shelving and low-voltage warm directional illumination",
  },
  {
    id: "g4",
    src: "/images/vale/gallery-4.webp",
    title: "Culinary & Dining Suite",
    subtitle: "Fluted travertine dining surface with woven paper cord armchairs and linen drapery",
  },
];

const CLIENT_TESTIMONIALS = [
  {
    quote: "Working with Vale was a dream. They captured our essence perfectly.",
    author: "Sarah & James",
    project: "The Mendocino Residence",
    imageSarah: "/images/vale/client-sarah.webp",
    imageJames: "/images/vale/client-james.webp",
  },
  {
    quote: "Vale didn't just redesign our townhouse; they brought calm and light into our daily family rhythm.",
    author: "David & Elena M.",
    project: "Pacific Heights Townhouse",
    imageSarah: "/images/vale/client-sarah.webp",
    imageJames: "/images/vale/client-james.webp",
  },
  {
    quote: "The White Oak millwork and stone selections are timeless. Four years later, it still feels like walking into a sanctuary.",
    author: "Marcus & Chloe T.",
    project: "Marin Hillside Villa",
    imageSarah: "/images/vale/client-sarah.webp",
    imageJames: "/images/vale/client-james.webp",
  },
];

export function ValeInteriorStudio() {
  // Mobile nav state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active project modal
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);

  // Active gallery lightbox index
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number | null>(null);
  const activeGalleryPhoto =
    activeGalleryIdx !== null ? GALLERY_PHOTOS[activeGalleryIdx] : null;

  // Consultation booking modal
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Testimonial selector
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Budget slider state ($50k - $350k+)
  const [budgetSliderValue, setBudgetSliderValue] = useState(150);

  // Selected project type chip
  const [selectedProjectType, setSelectedProjectType] = useState<string>("Full Home Sanctuary");

  // Copy state for contact details
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Inquiry Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submittedName, setSubmittedName] = useState("");
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Carousel refs
  const positioningCarouselRef = useRef<HTMLDivElement>(null);
  const galleryCarouselRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // Keyboard navigation & body scroll lock for modals
  useEffect(() => {
    const anyModalOpen =
      Boolean(activeProject) || activeGalleryIdx !== null || consultationModalOpen;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
        setActiveGalleryIdx(null);
        setConsultationModalOpen(false);
        setBookedSlot(null);
        setMobileMenuOpen(false);
      } else if (activeGalleryIdx !== null && e.key === "ArrowRight") {
        setActiveGalleryIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (activeGalleryIdx !== null && e.key === "ArrowLeft") {
        setActiveGalleryIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    if (anyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProject, activeGalleryIdx, consultationModalOpen]);

  const scrollCarousel = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right"
  ) => {
    if (ref.current) {
      const scrollAmount = 300;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const formattedBudget = () => {
    if (budgetSliderValue >= 300) return "$300,000+ (Master Estate Sanctuary)";
    if (budgetSliderValue >= 200) return `$${budgetSliderValue},000 - $300,000`;
    if (budgetSliderValue >= 100) return `$${budgetSliderValue},000 - $200,000`;
    return `$${budgetSliderValue},000 - $100,000`;
  };

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText("415-551-0199").catch(() => {});
    setCopiedPhone(true);
    showToast("Studio phone copied: 415-551-0199");
    setTimeout(() => setCopiedPhone(false), 3000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("studio@valeinteriors.com").catch(() => {});
    setCopiedEmail(true);
    showToast("Studio email copied: studio@valeinteriors.com");
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    const clientName = formData.name.trim();
    setFormSubmitting(true);
    setTimeout(() => {
      setSubmittedName(clientName);
      setFormSubmitting(false);
      setFormSubmitted(true);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }, 900);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="vale-container min-h-screen bg-[#fcfbf9] text-[#292524] selection:bg-[var(--vale-accent)]/20 selection:text-[var(--vale-accent)]">
      {/* ======================================================================= */}
      {/* THEME & DESIGN SYSTEM STYLES                                            */}
      {/* Automatically binds to ThemeSelector & light/dark mode variables        */}
      {/* ======================================================================= */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        /* ============================================================ */
        /* VALE INTERIOR STUDIO TOKENS & THEME SELECTOR ENGINE          */
        /* Default: Warm Luxury Organic Sanctuary                       */
        /* ============================================================ */
        .vale-container {
          --vale-bg:             #fcfbf9;
          --vale-bg-band:        #f5f1e8;
          --vale-surface:        #ffffff;
          --vale-card:           #ffffff;
          --vale-card-hover:     #f8f5ef;
          --vale-surface-subtle: #f4efe4;
          --vale-sage-bg:        #e4eadf;
          --vale-sage-border:    #c5cdbc;
          --vale-glass:          rgba(255, 255, 255, 0.92);

          --vale-text:           #1c1917;
          --vale-text-muted:     #57534e;
          --vale-text-dim:       #6b645c;

          --vale-border:         #e7e1d6;
          --vale-border-subtle:  #d5cec2;

          --vale-accent:         #525b44;
          --vale-accent-hover:   #414935;
          --vale-accent-glow:    rgba(82, 91, 68, 0.24);
          --vale-accent-sec:     #856b54;
          --vale-contrast:       #ffffff;

          --vale-nav-bg:         rgba(252, 251, 249, 0.94);
          --vale-shadow-sm:      0 10px 30px -10px rgba(68, 57, 45, 0.08), 0 4px 12px -4px rgba(68, 57, 45, 0.04);
          --vale-shadow-lg:      0 24px 48px -12px rgba(68, 57, 45, 0.13), 0 8px 20px -6px rgba(68, 57, 45, 0.06);
          --vale-shadow-xl:      0 32px 64px -16px rgba(56, 45, 32, 0.18), 0 12px 28px -8px rgba(56, 45, 32, 0.08);

          background-color: var(--vale-bg);
          color: var(--vale-text);
          color-scheme: light;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          overflow-x: clip;
          position: relative;
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        /* ===== DARK MOOD OVERRIDES (WARM OBSIDIAN & BOTANICAL MOSS) ===== */
        :is(html.dark, body.dark, [data-theme-mood="dark"], :root[data-theme-mood="dark"], :root.dark) .vale-container {
          --vale-bg:             var(--theme-bg-base,    #141210);
          --vale-bg-band:        #1b1815;
          --vale-surface:        var(--theme-bg-surface, #1e1b18);
          --vale-card:           var(--theme-bg-surface, #211e1a);
          --vale-card-hover:     var(--theme-bg-card-hover, #2c2722);
          --vale-surface-subtle: var(--theme-bg-card,    #28231e);
          --vale-sage-bg:        #1e251c;
          --vale-sage-border:    rgba(163, 181, 138, 0.24);
          --vale-glass:          rgba(33, 30, 26, 0.88);

          --vale-text:           var(--theme-text-primary,   #f5f1e8);
          --vale-text-muted:     var(--theme-text-secondary, #d4cdc2);
          --vale-text-dim:       var(--theme-text-muted,     #a89f92);

          --vale-border:         var(--theme-border, rgba(255, 255, 255, 0.11));
          --vale-border-subtle:  rgba(255, 255, 255, 0.16);

          --vale-accent:         #96a87c;
          --vale-accent-hover:   #a9bc8f;
          --vale-accent-glow:    rgba(150, 168, 124, 0.32);
          --vale-accent-sec:     #d8b589;
          --vale-contrast:       #141210;

          --vale-nav-bg:         rgba(20, 18, 16, 0.92);
          --vale-shadow-sm:      0 10px 28px -8px rgba(0, 0, 0, 0.45), 0 4px 12px -4px rgba(0, 0, 0, 0.3);
          --vale-shadow-lg:      0 24px 52px -12px rgba(0, 0, 0, 0.62), 0 8px 20px -6px rgba(0, 0, 0, 0.4);
          --vale-shadow-xl:      0 32px 68px -16px rgba(0, 0, 0, 0.72), 0 12px 28px -8px rgba(0, 0, 0, 0.45);
          color-scheme: dark;
          background-color: var(--vale-bg);
          color: var(--vale-text);
        }

        /* ===== LIGHT MOOD OVERRIDES (WARM IVORY & BOTANICAL OLIVE) ===== */
        :is(html.light, body.light, [data-theme-mood="light"], :root[data-theme-mood="light"], :root.light) .vale-container {
          --vale-bg:             #fcfbf9;
          --vale-bg-band:        #f5f1e8;
          --vale-surface:        #ffffff;
          --vale-card:           #ffffff;
          --vale-card-hover:     #f8f5ef;
          --vale-surface-subtle: #f4efe4;
          --vale-sage-bg:        #e4eadf;
          --vale-sage-border:    #c5cdbc;
          --vale-glass:          rgba(255, 255, 255, 0.92);

          --vale-text:           #1c1917;
          --vale-text-muted:     #57534e;
          --vale-text-dim:       #6b645c;

          --vale-border:         #e7e1d6;
          --vale-border-subtle:  #d5cec2;

          --vale-accent:         #525b44;
          --vale-accent-hover:   #414935;
          --vale-accent-glow:    rgba(82, 91, 68, 0.24);
          --vale-accent-sec:     #856b54;
          --vale-contrast:       #ffffff;

          --vale-nav-bg:         rgba(252, 251, 249, 0.94);
          color-scheme: light;
          background-color: var(--vale-bg);
          color: var(--vale-text);
        }

        /* Custom / Immersive Background Support */
        :is(:root[data-theme-bg-mode="custom"], :root[data-theme-bg-immersive="true"]) .vale-container {
          --vale-bg:             var(--theme-bg-base, var(--vale-bg));
          --vale-surface:        var(--theme-bg-surface, var(--vale-surface));
          --vale-card:           var(--theme-bg-surface, var(--vale-card));
          --vale-surface-subtle: var(--theme-bg-card, var(--vale-surface-subtle));
          --vale-border:         var(--theme-border, var(--vale-border));
        }

        /* ===== DYNAMIC RECOLORING: THEME PRESETS (THEME SELECTOR) ===== */
        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container,
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container {
          --vale-accent:       var(--theme-accent-primary) !important;
          --vale-accent-hover: var(--theme-accent-primary-hover) !important;
          --vale-accent-glow:  var(--theme-accent-glow) !important;
          --vale-accent-sec:   var(--theme-accent-secondary) !important;
          --vale-contrast:     var(--theme-accent-contrast, #ffffff) !important;
        }

        /* Dynamic Preset Re-coloring for hardcoded Tailwind elements */
        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="bg-[#525b44]"],
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="bg-[#525b44]"],
        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="bg-[#444c37]"],
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="bg-[#444c37]"],
        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="bg-[#475138]"],
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="bg-[#475138]"] {
          background-color: var(--vale-accent) !important;
          color: var(--vale-contrast, #ffffff) !important;
        }

        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="hover:bg-[#434b37]"]:hover,
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="hover:bg-[#434b37]"]:hover,
        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="hover:bg-[#373e2d]"]:hover,
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="hover:bg-[#373e2d]"]:hover {
          background-color: var(--vale-accent-hover) !important;
        }

        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="text-[#525b44]"],
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="text-[#525b44]"],
        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="hover:text-[#525b44]"]:hover,
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="hover:text-[#525b44]"]:hover {
          color: var(--vale-accent) !important;
        }

        [data-theme-preset]:not([data-theme-preset="original"]) .vale-container [class*="border-[#525b44]"],
        [data-theme-active="true"]:not([data-theme-preset="original"]) .vale-container [class*="border-[#525b44]"] {
          border-color: var(--vale-accent) !important;
        }

        /* Semantic surface helpers */
        .vale-header-bar {
          background-color: var(--vale-nav-bg);
          border-color: var(--vale-border);
        }

        .vale-band-section {
          background-color: var(--vale-bg-band);
          border-color: var(--vale-border);
        }

        .vale-positioning-section {
          background: linear-gradient(180deg, var(--vale-bg) 0%, var(--vale-bg-band) 50%, var(--vale-bg) 100%);
        }

        .vale-inquiry-panel {
          background-color: var(--vale-sage-bg);
          border-color: var(--vale-sage-border);
        }

        /* ===== BUTTON & INTERACTIVE ELEMENTS GEOMETRY PROTECTION ===== */
        .vale-container button.rounded-full,
        .vale-container a.rounded-full,
        .vale-container .rounded-full {
          border-radius: 9999px !important;
        }
        .vale-container button.rounded-lg,
        .vale-container .rounded-lg {
          border-radius: 0.5rem !important;
        }
        .vale-container button.rounded-xl,
        .vale-container .rounded-xl {
          border-radius: 0.75rem !important;
        }
        .vale-container button.rounded-2xl,
        .vale-container .rounded-2xl {
          border-radius: 1rem !important;
        }

        /* Primary Action Buttons */
        .vale-container .vale-btn-primary {
          background-color: var(--vale-accent) !important;
          color: var(--vale-contrast, #ffffff) !important;
          border-radius: 9999px !important;
          border: none !important;
          box-shadow: 0 4px 14px var(--vale-accent-glow) !important;
          transition: all 0.2s ease !important;
        }
        .vale-container .vale-btn-primary:hover {
          background-color: var(--vale-accent-hover) !important;
          color: var(--vale-contrast, #ffffff) !important;
        }

        /* Form Submit Button */
        .vale-container .vale-btn-submit {
          background-color: var(--vale-accent) !important;
          color: var(--vale-contrast, #ffffff) !important;
          border-radius: 0.5rem !important;
          border: none !important;
          box-shadow: 0 4px 14px var(--vale-accent-glow) !important;
          transition: all 0.2s ease !important;
        }
        .vale-container .vale-btn-submit:hover:not(:disabled) {
          background-color: var(--vale-accent-hover) !important;
          color: var(--vale-contrast, #ffffff) !important;
        }

        /* Hero Light Button - Always High-Contrast White Pill */
        .vale-container .vale-btn-hero-light {
          background-color: #ffffff !important;
          color: #1c1917 !important;
          border-radius: 9999px !important;
          border: none !important;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.35) !important;
        }
        .vale-container .vale-btn-hero-light:hover {
          background-color: #f5f5f4 !important;
          color: #0c0a09 !important;
        }

        /* Navigation Buttons - Never solid background blocks */
        .vale-container nav button,
        .vale-container .vale-nav-btn {
          background: transparent !important;
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        .vale-container nav button:hover,
        .vale-container .vale-nav-btn:hover {
          background: transparent !important;
          background-color: transparent !important;
          color: var(--vale-accent) !important;
        }

        /* Text Buttons (Case Study, Phone, Email, Brief) - Never background blocks */
        .vale-container button.vale-text-btn,
        .vale-container .vale-text-btn {
          background: transparent !important;
          background-color: transparent !important;
          box-shadow: none !important;
        }

        /* Carousel Navigation Buttons */
        .vale-container .vale-carousel-btn {
          background-color: var(--vale-surface) !important;
          color: var(--vale-text-muted) !important;
          border: 1px solid var(--vale-border) !important;
          border-radius: 9999px !important;
          transition: all 0.2s ease !important;
        }
        .vale-container .vale-carousel-btn:hover {
          color: var(--vale-text) !important;
          border-color: var(--vale-accent) !important;
          background-color: var(--vale-card-hover) !important;
        }

        /* Inquiry Form Project Type Chips */
        .vale-container .vale-chip-selected {
          border: 1.5px solid var(--vale-accent) !important;
          background-color: var(--vale-surface) !important;
          color: var(--vale-text) !important;
          border-radius: 0.5rem !important;
          box-shadow: 0 2px 8px var(--vale-accent-glow) !important;
        }
        .vale-container .vale-chip-unselected {
          border: 1px solid var(--vale-border-subtle) !important;
          background-color: rgba(255, 255, 255, 0.58) !important;
          color: var(--vale-text-muted) !important;
          border-radius: 0.5rem !important;
        }
        :is(html.dark, [data-theme-mood="dark"], :root.dark) .vale-container .vale-chip-unselected {
          background-color: rgba(255, 255, 255, 0.04) !important;
          border-color: var(--vale-border) !important;
          color: var(--vale-text-muted) !important;
        }
        .vale-container .vale-chip-unselected:hover {
          background-color: var(--vale-surface) !important;
          border-color: var(--vale-accent) !important;
          color: var(--vale-text) !important;
        }

        /* Testimonial Active / Inactive Dots */
        .vale-container .vale-dot-active {
          background-color: var(--vale-accent) !important;
          border-radius: 9999px !important;
        }
        .vale-container .vale-dot-inactive {
          background-color: var(--vale-border-subtle) !important;
          border-radius: 9999px !important;
        }
        .vale-container .vale-dot-inactive:hover {
          background-color: var(--vale-text-dim) !important;
        }

        /* Consultation Modal Slot Buttons */
        .vale-container .vale-slot-btn {
          background-color: var(--vale-surface) !important;
          border: 1px solid var(--vale-border) !important;
          color: var(--vale-text) !important;
          border-radius: 0.75rem !important;
          transition: all 0.15s ease !important;
        }
        .vale-container .vale-slot-btn:hover {
          border-color: var(--vale-accent) !important;
          background-color: var(--vale-card-hover) !important;
        }

        /* ===== DARK MOOD HARDCODED CLASS OVERRIDES ===== */
        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container [class*="bg-[#fcfbf9]"]:not(.vale-header-bar) {
          background-color: var(--vale-bg) !important;
        }

        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container [class*="bg-white"]:not(.vale-btn-hero-light):not(.vale-chip-selected):not(.vale-chip-unselected) {
          background-color: var(--vale-card) !important;
        }

        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container :is(
          [class*="bg-[#f4efe4]"],
          [class*="bg-[#f0ebd9]"],
          [class*="bg-[#eef1e6]"],
          [class*="bg-[#f2ede4]"],
          [class*="bg-[#e5dfd5]"],
          [class*="bg-[#e8e4dc]"],
          [class*="bg-[#eae4d8]"]
        ) {
          background-color: var(--vale-surface-subtle) !important;
          color: var(--vale-text) !important;
        }

        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container [class*="bg-[#c5beaf]"] {
          background-color: var(--vale-border-subtle) !important;
        }

        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container :is(
          [class*="text-[#1c1917]"],
          [class*="text-[#292524]"],
          [class*="text-[#44403c]"]
        ):not(.vale-btn-hero-light) {
          color: var(--vale-text) !important;
        }

        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container :is(
          [class*="text-[#525b44]"],
          [class*="text-[#746651]"],
          [class*="text-[#856b54]"]
        ) {
          color: var(--vale-accent) !important;
        }

        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container :is(
          [class*="text-[#78716c]"],
          [class*="text-[#57534e]"],
          [class*="text-[#a89f91]"],
          [class*="text-[#a8a29e]"]
        ) {
          color: var(--vale-text-dim) !important;
        }

        :is(html.dark, body.dark, [data-theme-mood="dark"], :root.dark) .vale-container :is(
          [class*="border-[#e9e4d9]"],
          [class*="border-[#eae4d8]"],
          [class*="border-[#d5cec2]"],
          [class*="border-[#c5beaf]"],
          [class*="border-[#ede8df]"],
          [class*="border-[#d6cebe]"],
          [class*="border-[#c5cdbc]"]
        ) {
          border-color: var(--vale-border) !important;
        }

        /* ===== TYPOGRAPHY & CARDS ===== */
        .vale-serif {
          font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
        }

        .vale-card-shadow {
          box-shadow: var(--vale-shadow-sm);
        }

        .vale-card-shadow-lg {
          box-shadow: var(--vale-shadow-lg);
        }

        .vale-card-shadow-xl {
          box-shadow: var(--vale-shadow-xl);
        }

        .vale-glass-card {
          background: var(--vale-glass);
          backdrop-filter: blur(14px);
          border: 1px solid var(--vale-border);
        }

        /* Custom Scrollbars */
        .vale-carousel-track::-webkit-scrollbar {
          height: 4px;
        }

        .vale-carousel-track::-webkit-scrollbar-track {
          background: var(--vale-border);
          border-radius: 9999px;
        }

        .vale-carousel-track::-webkit-scrollbar-thumb {
          background: var(--vale-text-dim);
          border-radius: 9999px;
        }

        .vale-carousel-track::-webkit-scrollbar-thumb:hover {
          background: var(--vale-accent);
        }

        /* Form input styling */
        .vale-input {
          background: var(--vale-card);
          border: 1px solid var(--vale-border);
          color: var(--vale-text);
          transition: all 0.2s ease;
        }

        .vale-input::placeholder {
          color: var(--vale-text-dim);
          opacity: 0.7;
        }

        .vale-input:focus {
          background: var(--vale-surface);
          border-color: var(--vale-accent);
          box-shadow: 0 0 0 3px var(--vale-accent-glow);
          outline: none;
        }

        /* Range slider styling */
        .vale-range-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          background: var(--vale-border);
          border-radius: 9999px;
          outline: none;
        }

        .vale-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--vale-accent);
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
          transition: transform 0.15s ease;
        }

        .vale-range-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .vale-range-slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--vale-accent);
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
        }

        /* Animations */
        @keyframes vale-fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .vale-animate-in {
          animation: vale-fade-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes vale-dash {
          to {
            stroke-dashoffset: -32;
          }
        }

        .vale-animated-arc {
          stroke-dasharray: 6 6;
          animation: vale-dash 2s linear infinite;
        }

        /* Smooth Image Scale on Hover */
        .vale-zoom-image {
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .group:hover .vale-zoom-image {
          transform: scale(1.05);
        }
      `}</style>
      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-[90] flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-semibold shadow-xl backdrop-blur-md vale-animate-in"
          style={{
            backgroundColor: "var(--vale-surface)",
            borderColor: "var(--vale-border)",
            color: "var(--vale-text)",
          }}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--vale-accent)" }} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* HEADER / NAVIGATION BAR                                                  */}
      {/* ========================================================================= */}
      <header className="vale-header-bar sticky top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/portfolio/vale-interior-studio"
            className="flex flex-col items-start leading-none group text-[#1c1917]"
          >
            <span className="vale-serif text-2xl sm:text-3xl font-normal tracking-[0.22em] uppercase">
              VALE
            </span>
            <span className="text-[8px] sm:text-[9px] font-semibold tracking-[0.38em] uppercase text-[#78716c] mt-0.5">
              INTERIOR STUDIO
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center space-x-8 md:flex text-xs font-semibold tracking-[0.2em] uppercase text-[#44403c]">
            <button
              onClick={() => scrollToSection("work")}
              className="vale-nav-btn transition-colors hover:text-[#525b44]"
            >
              WORK
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="vale-nav-btn transition-colors hover:text-[#525b44]"
            >
              PROCESS
            </button>
            <button
              onClick={() => scrollToSection("outcomes")}
              className="vale-nav-btn transition-colors hover:text-[#525b44]"
            >
              OUTCOMES
            </button>
            <button
              onClick={() => scrollToSection("inquire")}
              className="vale-nav-btn transition-colors hover:text-[#525b44]"
            >
              INQUIRE
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setConsultationModalOpen(true)}
              className="vale-btn-primary rounded-full bg-[#525b44] hover:bg-[#434b37] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-white shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
            >
              FREE CONSULTATION
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setConsultationModalOpen(true)}
              className="vale-btn-primary rounded-full bg-[#525b44] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white"
            >
              CONSULT
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#44403c] hover:text-[#1c1917]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-[#e9e4d9] bg-[#fcfbf9] px-6 py-6 md:hidden">
            <div className="flex flex-col space-y-4 text-sm font-semibold tracking-[0.2em] uppercase text-[#44403c]">
              <button
                onClick={() => scrollToSection("work")}
                className="vale-nav-btn text-left hover:text-[#525b44]"
              >
                WORK
              </button>
              <button
                onClick={() => scrollToSection("process")}
                className="vale-nav-btn text-left hover:text-[#525b44]"
              >
                PROCESS
              </button>
              <button
                onClick={() => scrollToSection("outcomes")}
                className="vale-nav-btn text-left hover:text-[#525b44]"
              >
                OUTCOMES
              </button>
              <button
                onClick={() => scrollToSection("inquire")}
                className="vale-nav-btn text-left hover:text-[#525b44]"
              >
                INQUIRE
              </button>
              <div className="pt-2">
                <Link
                  to="/portfolio"
                  className="text-xs text-[#78716c] hover:text-[#1c1917] flex items-center gap-1 normal-case tracking-normal"
                >
                  <ArrowRight className="h-3 w-3 rotate-180" /> Back to Portfolio Index
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        {/* ========================================================================= */}
        {/* HERO SECTION                                                             */}
        {/* ========================================================================= */}
        <section className="relative w-full overflow-hidden">
          {/* Master Architectural Living Room Hero Image */}
          <div className="relative min-h-[480px] sm:min-h-[580px] lg:min-h-[660px] w-full bg-[#e8e4dc]">
            <img
              src="/images/vale/hero-living-room.webp"
              alt="Vale Interior Studio residential sanctuary"
              className="absolute inset-0 h-full w-full object-cover object-center vale-zoom-image"
            />
            {/* Natural warm luxury scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-black/25" />

            {/* Centered Hero Typography */}
            <div className="relative z-10 mx-auto flex min-h-[480px] sm:min-h-[580px] lg:min-h-[660px] max-w-4xl flex-col items-center justify-center px-4 text-center text-white">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-4 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-stone-200 backdrop-blur-sm mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d6cebe]" />
                Residential Sanctuaries • Est. 2018
              </span>

              <h1 className="vale-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[0.06em] uppercase leading-[1.12] drop-shadow-sm max-w-3xl">
                VALE INTERIOR STUDIO:
                <span className="block mt-1 sm:mt-2">CRAFTING SANCTUARIES,</span>
                <span className="block mt-1 sm:mt-2">NOT JUST SPACES.</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm sm:text-base lg:text-lg font-light tracking-wide text-stone-200 drop-shadow-sm leading-relaxed">
                Timeless, comfortable, and consciously designed residential interiors.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => scrollToSection("work")}
                  className="vale-btn-hero-light rounded-full bg-white text-[#1c1917] px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase shadow-lg transition-all hover:bg-stone-200"
                >
                  Explore Selected Work &darr;
                </button>
                <button
                  onClick={() => setConsultationModalOpen(true)}
                  className="rounded-full border border-white/50 bg-black/25 px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* POSITIONING SECTION                                                      */}
        {/* ========================================================================= */}
        <section className="vale-positioning-section py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="vale-serif text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#78716c]">
                POSITIONING
              </h2>
              <p className="mt-2 text-base sm:text-lg text-[#44403c] font-light max-w-lg mx-auto">
                Devoted to crafted sanctuaries, consciously designed residential interiors.
              </p>
            </div>

            {/* 3 Value Proposition Cards */}
            <div className="relative">
              <div
                ref={positioningCarouselRef}
                className="vale-carousel-track flex gap-5 overflow-x-auto pb-4 sm:pb-0 sm:grid sm:grid-cols-3 scroll-smooth px-1"
              >
                {/* Card 1: TIMELESS AESTHETIC */}
                <div className="flex-none w-[280px] sm:w-auto vale-glass-card rounded-2xl p-6 sm:p-8 text-center vale-card-shadow transition-all duration-300 hover:-translate-y-1 hover:vale-card-shadow-lg">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f0ebd9] text-[#746651] mb-5">
                    <Clock className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <h3 className="vale-serif text-lg font-semibold tracking-[0.14em] uppercase text-[#1c1917]">
                    TIMELESS AESTHETIC
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#78716c] leading-relaxed">
                    Design built to endure trends through authentic materials and structural quietude.
                  </p>
                </div>

                {/* Card 2: CONSCIOUS COMFORT */}
                <div className="flex-none w-[280px] sm:w-auto vale-glass-card rounded-2xl p-6 sm:p-8 text-center vale-card-shadow transition-all duration-300 hover:-translate-y-1 hover:vale-card-shadow-lg">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eef1e6] text-[#525b44] mb-5">
                    <Feather className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <h3 className="vale-serif text-lg font-semibold tracking-[0.14em] uppercase text-[#1c1917]">
                    CONSCIOUS COMFORT
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#78716c] leading-relaxed">
                    Spaces that feel as good as they look with organic textiles and acoustic warmth.
                  </p>
                </div>

                {/* Card 3: INTENTIONAL LIVING */}
                <div className="flex-none w-[280px] sm:w-auto vale-glass-card rounded-2xl p-6 sm:p-8 text-center vale-card-shadow transition-all duration-300 hover:-translate-y-1 hover:vale-card-shadow-lg">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f2ede4] text-[#856b54] mb-5">
                    <Hammer className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <h3 className="vale-serif text-lg font-semibold tracking-[0.14em] uppercase text-[#1c1917]">
                    INTENTIONAL LIVING
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#78716c] leading-relaxed">
                    Design focused on well-being, circadian lighting, and daily ease.
                  </p>
                </div>
              </div>

              {/* Mobile Carousel Arrow Controls */}
              <div className="flex sm:hidden justify-center items-center gap-3 mt-4">
                <button
                  onClick={() => scrollCarousel(positioningCarouselRef, "left")}
                  className="vale-carousel-btn flex h-8 w-8 items-center justify-center rounded-full border border-[#d6cebe] bg-white text-[#78716c]"
                  aria-label="Previous card"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => scrollCarousel(positioningCarouselRef, "right")}
                  className="vale-carousel-btn flex h-8 w-8 items-center justify-center rounded-full border border-[#d6cebe] bg-white text-[#78716c]"
                  aria-label="Next card"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SELECTED WORK SECTION                                                     */}
        {/* ========================================================================= */}
        <section id="work" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="vale-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[0.2em] uppercase text-[#1c1917]">
                SELECTED WORK
              </h2>
              <div className="mx-auto mt-3 h-px w-16 bg-[#c5beaf]" />
            </div>

            {/* 4 High-Resolution Project Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="group cursor-pointer flex flex-col transition-all duration-300"
                >
                  {/* Image Card with Typography Overlay */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#e5dfd5] vale-card-shadow group-hover:vale-card-shadow-lg transition-all">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-center vale-zoom-image"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Headline Text Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                      <h3 className="vale-serif text-xl sm:text-2xl lg:text-3xl font-normal tracking-[0.14em] uppercase text-white drop-shadow">
                        {project.title}
                      </h3>
                    </div>

                    {/* Scope Pill Badge on Card */}
                    <div className="absolute top-3.5 right-3.5 rounded-full border border-white/25 bg-black/50 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white transition-all group-hover:bg-black/70 flex items-center gap-1.5 shadow-sm">
                      <Sparkles className="h-2.5 w-2.5" /> View Story
                    </div>
                  </div>

                  {/* Caption Details Underneath */}
                  <div className="pt-4 pb-2 px-1">
                    <div className="mb-1.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#525b44]">
                      <span>{project.category}</span>
                      <span className="opacity-40">•</span>
                      <span className="text-[#78716c]">{project.location}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#78716c] leading-relaxed">
                      {project.description}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(project);
                      }}
                      className="vale-text-btn mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#1c1917] underline decoration-[#a89f91] underline-offset-4 hover:text-[#525b44] hover:decoration-[#525b44] transition-colors"
                    >
                      VIEW CASE STUDY
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* DETAILS & COLLECTIONS (GALLERY STRIP)                                    */}
        {/* ========================================================================= */}
        <section className="vale-band-section py-14 sm:py-20 border-y">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="vale-serif text-sm sm:text-base font-semibold tracking-[0.25em] uppercase text-[#78716c]">
                DETAILS & COLLECTIONS
              </h2>
            </div>

            {/* 4 High-Res Thumbnails Carousel Strip (4-col grid on md+, smooth carousel on mobile) */}
            <div className="relative group/gallery">
              <div
                ref={galleryCarouselRef}
                className="vale-carousel-track flex gap-4 overflow-x-auto pb-4 md:pb-0 md:grid md:grid-cols-4 md:overflow-visible scroll-smooth px-1"
              >
                {GALLERY_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveGalleryIdx(idx)}
                    className="flex-none w-[230px] sm:w-[260px] md:w-auto text-left cursor-pointer group/item overflow-hidden rounded-xl border border-[#e9e4d9] bg-white p-2 vale-card-shadow hover:vale-card-shadow-lg transition-all hover:-translate-y-0.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#eae4d8]">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="pt-2.5 pb-1 px-1 text-center">
                      <p className="vale-serif text-sm font-semibold tracking-wider text-[#1c1917]">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Mobile Carousel Navigation Arrows */}
              <button
                onClick={() => scrollCarousel(galleryCarouselRef, "left")}
                aria-label="Previous photos"
                className="vale-carousel-btn md:hidden absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#d6cebe] bg-white text-[#78716c] shadow-md hover:text-[#1c1917] transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollCarousel(galleryCarouselRef, "right")}
                aria-label="Next photos"
                className="vale-carousel-btn md:hidden absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#d6cebe] bg-white text-[#78716c] shadow-md hover:text-[#1c1917] transition-all"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* PROCESS SECTION: THE VALE JOURNEY                                         */}
        {/* ========================================================================= */}
        <section id="process" className="py-20 sm:py-28 bg-[#fcfbf9]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 sm:mb-20">
              <span className="vale-serif text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#78716c]">
                PROCESS
              </span>
              <h2 className="vale-serif mt-2 text-2xl sm:text-4xl font-normal tracking-[0.14em] uppercase text-[#1c1917]">
                THE VALE JOURNEY: FROM VISION TO REALITY
              </h2>
            </div>

            {/* Curving 4-Stage Process Flow Diagram */}
            <div className="relative">
              {/* Connecting Curved Arc (SVG) for desktop */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
                viewBox="0 0 900 240"
                fill="none"
              >
                <path
                  d="M 120 70 C 230 40, 310 110, 420 70 C 530 30, 620 110, 780 70"
                  stroke="var(--vale-border-subtle)"
                  strokeWidth="1.5"
                  className="vale-animated-arc"
                />
              </svg>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
                {/* Step 1: DISCOVERY & VISION */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#d5cec2] bg-[#fcfbf9] p-2 shadow-sm transition-transform group-hover:scale-105 group-hover:border-[#525b44]">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#f4efe4] text-[#525b44]">
                      <Search className="h-8 w-8 stroke-[1.5]" />
                    </div>
                  </div>
                  <h3 className="vale-serif mt-5 text-sm font-bold tracking-[0.18em] uppercase text-[#1c1917]">
                    DISCOVERY & VISION
                  </h3>
                  <p className="mt-2 text-xs text-[#78716c] leading-relaxed max-w-[200px]">
                    Discovery & vision to get complete overview and determine ambition.
                  </p>
                </div>

                {/* Step 2: CONCEPT & CURATION */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#d5cec2] bg-[#fcfbf9] p-2 shadow-sm transition-transform group-hover:scale-105 group-hover:border-[#525b44]">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#f4efe4] text-[#525b44]">
                      <Compass className="h-8 w-8 stroke-[1.5]" />
                    </div>
                  </div>
                  <h3 className="vale-serif mt-5 text-sm font-bold tracking-[0.18em] uppercase text-[#1c1917]">
                    CONCEPT & CURATION
                  </h3>
                  <p className="mt-2 text-xs text-[#78716c] leading-relaxed max-w-[200px]">
                    Complete curation with creative, fine artisan palettes, materials and styling themes.
                  </p>
                </div>

                {/* Step 3: EXECUTION & INSTALL */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#d5cec2] bg-[#fcfbf9] p-2 shadow-sm transition-transform group-hover:scale-105 group-hover:border-[#525b44]">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#f4efe4] text-[#525b44]">
                      <Hammer className="h-8 w-8 stroke-[1.5]" />
                    </div>
                  </div>
                  <h3 className="vale-serif mt-5 text-sm font-bold tracking-[0.18em] uppercase text-[#1c1917]">
                    EXECUTION & INSTALL
                  </h3>
                  <p className="mt-2 text-xs text-[#78716c] leading-relaxed max-w-[200px]">
                    Hands-on installation, sourcing, and on-site client orchestration.
                  </p>
                </div>

                {/* Step 4: REVEAL & REFRESH */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#d5cec2] bg-[#fcfbf9] p-2 shadow-sm transition-transform group-hover:scale-105 group-hover:border-[#525b44]">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#f4efe4] text-[#525b44]">
                      <Key className="h-8 w-8 stroke-[1.5]" />
                    </div>
                  </div>
                  <h3 className="vale-serif mt-5 text-sm font-bold tracking-[0.18em] uppercase text-[#1c1917]">
                    REVEAL & REFRESH
                  </h3>
                  <p className="mt-2 text-xs text-[#78716c] leading-relaxed max-w-[200px]">
                    Unveil & celebrate your sanctuary. Prepare your space for lived-in comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* CREDIBLE OUTCOMES: IMPACT & LEGACY                                        */}
        {/* ========================================================================= */}
        <section id="outcomes" className="vale-band-section py-20 sm:py-28 border-t">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <span className="vale-serif text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-[#78716c]">
                CREDIBLE OUTCOMES
              </span>
              <h2 className="vale-serif mt-2 text-2xl sm:text-4xl font-normal tracking-[0.14em] uppercase text-[#1c1917]">
                IMPACT & LEGACY
              </h2>
            </div>

            {/* Testimonial Quote & Client Portraits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
              {/* Left: Quote */}
              <div className="text-left">
                <blockquote className="vale-serif text-2xl sm:text-3xl font-normal text-[#1c1917] leading-tight italic">
                  “{CLIENT_TESTIMONIALS[testimonialIdx].quote}”
                </blockquote>
                <div className="mt-6 text-sm font-semibold tracking-wider text-[#78716c]">
                  — {CLIENT_TESTIMONIALS[testimonialIdx].author}
                </div>
                <div className="text-xs text-[#a89f91] mt-0.5">
                  {CLIENT_TESTIMONIALS[testimonialIdx].project}
                </div>

                {/* Quote Switcher Dots */}
                <div className="mt-6 flex items-center gap-2">
                  {CLIENT_TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setTestimonialIdx(i)}
                      aria-label={`Testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        testimonialIdx === i
                          ? "w-8 vale-dot-active bg-[#525b44]"
                          : "w-2 vale-dot-inactive bg-[#d6cebe] hover:bg-[#a89f91]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Right: Client Portraits */}
              <div className="flex items-center justify-center md:justify-end gap-4">
                <div className="w-32 sm:w-36 overflow-hidden rounded-2xl bg-[#e5dfd5] vale-card-shadow">
                  <img
                    src={CLIENT_TESTIMONIALS[testimonialIdx].imageSarah}
                    alt="Sarah - Client of Vale Interior Studio"
                    className="h-44 w-full object-cover object-top"
                  />
                </div>
                <div className="w-32 sm:w-36 overflow-hidden rounded-2xl bg-[#e5dfd5] vale-card-shadow">
                  <img
                    src={CLIENT_TESTIMONIALS[testimonialIdx].imageJames}
                    alt="James - Client of Vale Interior Studio"
                    className="h-44 w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Proof Metrics Strip */}
            <div className="mt-16 rounded-2xl border border-[#d6cebe] bg-[#fcfbf9] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center items-center">
              <div className="border-b sm:border-b-0 sm:border-r border-[#e9e4d9] pb-4 sm:pb-0 sm:pr-4">
                <div className="vale-serif text-3xl sm:text-4xl font-normal text-[#1c1917]">
                  98%
                </div>
                <div className="text-xs text-[#78716c] font-medium tracking-wider uppercase mt-1">
                  Client Satisfaction
                </div>
              </div>

              <div className="border-b sm:border-b-0 sm:border-r border-[#e9e4d9] pb-4 sm:pb-0 sm:pr-4">
                <div className="vale-serif text-3xl sm:text-4xl font-normal text-[#1c1917]">
                  45+
                </div>
                <div className="text-xs text-[#78716c] font-medium tracking-wider uppercase mt-1">
                  Sanctuaries Completed
                </div>
              </div>

              <div>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#78716c]">
                  FEATURED IN
                </div>
                <div className="vale-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1c1917] mt-0.5">
                  Architectural Digest
                </div>
                <div className="text-[9px] text-[#a89f91] italic">
                  (conceptually represented)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* CONFIDENT INQUIRY PATH: START YOUR VALE JOURNEY                            */}
        {/* ========================================================================= */}
        <section id="inquire" className="py-20 sm:py-28 bg-[#fcfbf9]">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            {/* Sage Green Tinted Container */}
            <div className="vale-inquiry-panel rounded-3xl border p-8 sm:p-12 lg:p-14 vale-card-shadow-lg text-center">
              <span className="vale-serif text-xs font-semibold tracking-[0.3em] uppercase text-[#525b44]">
                CONFIDENT INQUIRY PATH
              </span>
              <h2 className="vale-serif mt-2 text-2xl sm:text-4xl font-normal tracking-[0.12em] uppercase text-[#1c1917]">
                START YOUR VALE JOURNEY
              </h2>
              <p className="mt-2 text-sm text-[#525b44]">
                Tell us about your project.
              </p>

              {/* Working Form */}
              {formSubmitted ? (
                <div className="mt-8 rounded-2xl border border-[#e9e4d9] bg-white p-8 text-center vale-animate-in">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef1e6] text-[#525b44]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="vale-serif mt-4 text-xl font-semibold text-[#1c1917]">
                    Sanctuary Inquiry Received
                  </h3>
                  <p className="mt-2 text-xs text-[#78716c] max-w-md mx-auto leading-relaxed">
                    Thank you, {submittedName || "friend"}. Our principal design team will review your{" "}
                    <span className="font-semibold text-[#1c1917]">{selectedProjectType}</span> inquiry ({formattedBudget()}) and connect with you within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="vale-text-btn mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#525b44] underline underline-offset-4 hover:opacity-80"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="mt-8 space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="vale-name"
                        className="block text-[11px] font-semibold text-[#525b44] uppercase tracking-wider mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="vale-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Clara Vance"
                        className="vale-input w-full rounded-lg px-4 py-3 text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="vale-email"
                        className="block text-[11px] font-semibold text-[#525b44] uppercase tracking-wider mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="vale-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="clara@residence.com"
                        className="vale-input w-full rounded-lg px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  {/* Project Type Select Chips */}
                  <div>
                    <span className="block text-[11px] font-semibold text-[#525b44] uppercase tracking-wider mb-2">
                      Project Type:
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        "Full Home Sanctuary",
                        "New Architecture",
                        "Living Suite Retreat",
                        "Art & Furnishing Curation",
                      ].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedProjectType(t)}
                          className={`p-2.5 rounded-lg border text-left font-medium transition-all ${
                            selectedProjectType === t
                              ? "vale-chip-selected border-[#444c37] bg-white text-[#1c1917] font-bold shadow-sm"
                              : "vale-chip-unselected border-[#c5cdbc] bg-white/60 text-[#525b44] hover:bg-white"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Range Slider */}
                  <div className="pt-2">
                    <div className="flex justify-between text-xs text-[#525b44] font-semibold mb-2">
                      <span>Budget Range:</span>
                      <span className="font-bold text-[#1c1917]">{formattedBudget()}</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="350"
                      step="25"
                      value={budgetSliderValue}
                      onChange={(e) => setBudgetSliderValue(Number(e.target.value))}
                      className="vale-range-slider w-full"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="vale-message"
                      className="block text-[11px] font-semibold text-[#525b44] uppercase tracking-wider mb-1.5"
                    >
                      Project Vision & Timeline
                    </label>
                    <textarea
                      id="vale-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share residence location, desired atmosphere, or target timeline..."
                      className="vale-input w-full rounded-lg px-4 py-3 text-sm"
                    />
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="vale-btn-submit w-full rounded-lg bg-[#444c37] hover:bg-[#373e2d] py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-white shadow-md transition-all duration-200 hover:shadow-lg disabled:opacity-50"
                    >
                      {formSubmitting ? "PREPARING CONSULTATION..." : "LET'S CREATE YOUR SANCTUARY"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ========================================================================= */}
      {/* FOOTER                                                                    */}
      {/* ========================================================================= */}
      <footer className="border-t border-[#eae4d8] bg-[#fcfbf9] pt-12 pb-24 text-[#78716c]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left: Brand & Copyright */}
            <div className="text-center md:text-left">
              <Link to="/portfolio/vale-interior-studio" className="inline-block text-[#1c1917]">
                <span className="vale-serif text-2xl font-normal tracking-[0.2em] uppercase">
                  VALE
                </span>
                <span className="block text-[8px] font-semibold tracking-[0.35em] uppercase text-[#78716c] mt-0.5">
                  INTERIOR STUDIO
                </span>
              </Link>
              <p className="mt-3 text-[11px] text-[#78716c]">
                Copyright © 2026 Vale Interior Studio. All Rights Reserved.
              </p>
            </div>

            {/* Center: Contact Info */}
            <div className="text-center text-xs text-[#78716c] space-y-1">
              <div className="font-semibold text-[#1c1917] tracking-wider uppercase text-[11px]">
                Contact Us:
              </div>
              <div>Vale Interior Studio</div>
              <div>420 Belvedere Suite 300</div>
              <div>San Francisco, CA 94109</div>
              <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleCopyPhone}
                  className="vale-text-btn font-mono text-[#525b44] font-medium hover:underline flex items-center gap-1.5"
                >
                  <span>Tel: 415-551-0199</span>
                  {copiedPhone ? (
                    <Check className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <Copy className="h-3 w-3 opacity-60" />
                  )}
                </button>
                <span>•</span>
                <button
                  onClick={handleCopyEmail}
                  className="vale-text-btn font-mono text-[#525b44] font-medium hover:underline flex items-center gap-1.5"
                >
                  <span>studio@valeinteriors.com</span>
                  {copiedEmail ? (
                    <Check className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <Copy className="h-3 w-3 opacity-60" />
                  )}
                </button>
              </div>
            </div>

            {/* Right: Social Icons */}
            <div className="flex items-center gap-3 text-[#78716c]">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Follow @valeinteriors on Instagram");
                }}
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6cebe] bg-white text-[#78716c] hover:text-[#525b44] hover:border-[#525b44] transition-colors"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="#pinterest"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Explore Vale moodboards on Pinterest");
                }}
                aria-label="Pinterest"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6cebe] bg-white text-[#78716c] hover:text-[#525b44] hover:border-[#525b44] transition-colors"
              >
                <span className="font-serif font-bold text-xs">P</span>
              </a>
              <a
                href="#linkedin"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Connect with Vale Interior Studio on LinkedIn");
                }}
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6cebe] bg-white text-[#78716c] hover:text-[#525b44] hover:border-[#525b44] transition-colors"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66 1.66 1.66 0 0 0-1.66-1.66Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ========================================================================= */}
      {/* CASE STUDY DETAIL MODAL                                                   */}
      {/* ========================================================================= */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm vale-animate-in"
          onClick={() => setActiveProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#e9e4d9] bg-[#fcfbf9] p-6 sm:p-8 vale-card-shadow-lg text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 z-10 rounded-full border border-[#d6cebe] bg-white p-2 text-[#78716c] hover:text-[#1c1917] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Project Header Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#e5dfd5]">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Project Header Info */}
            <div className="mt-5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#525b44]">
                <MapPin className="h-3 w-3" />
                {activeProject.location} • {activeProject.category}
              </span>
              <h3 className="vale-serif text-2xl sm:text-3xl font-normal tracking-wide text-[#1c1917] mt-1">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-[#78716c] leading-relaxed">
                {activeProject.description}
              </p>
            </div>

            {/* Client Reflection Quote */}
            <blockquote className="mt-5 rounded-2xl border border-[#e9e4d9] bg-[#f4efe4] px-5 py-4">
              <p className="vale-serif text-base sm:text-lg italic text-[#1c1917] leading-snug">
                “{activeProject.clientReview}”
              </p>
            </blockquote>

            {/* Project Deliverables & Materials */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#e9e4d9] pt-4">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#1c1917] mb-2">
                  Scope & Architecture
                </h4>
                <div className="space-y-1.5">
                  {activeProject.scope.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#78716c]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#525b44] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#1c1917] mb-2">
                  Material Palette
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.materials.map((mat, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-[#f4efe4] border border-[#d6cebe] px-2.5 py-1 text-[11px] text-[#44403c]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
                <div className="mt-4 text-xs text-[#78716c]">
                  <span className="font-semibold text-[#1c1917]">Project Duration: </span>
                  {activeProject.completionTime} • {activeProject.dimensions}
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="mt-6 pt-4 border-t border-[#e9e4d9] flex justify-end gap-3">
              <button
                onClick={() => {
                  setActiveProject(null);
                  scrollToSection("inquire");
                }}
                className="vale-btn-primary rounded-full bg-[#525b44] hover:bg-[#434b37] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-white transition-all"
              >
                Inquire About Similar Architecture
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* GALLERY PHOTO LIGHTBOX                                                    */}
      {/* ========================================================================= */}
      {activeGalleryPhoto && activeGalleryIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm vale-animate-in"
          onClick={() => setActiveGalleryIdx(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeGalleryPhoto.title}
            className="relative max-w-xl w-full border border-[#e9e4d9] bg-[#fcfbf9] rounded-3xl p-5 sm:p-6 text-center vale-card-shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveGalleryIdx(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 z-10 rounded-full border border-[#d6cebe] bg-white p-1.5 text-[#78716c] hover:text-[#1c1917] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative">
              <img
                src={activeGalleryPhoto.src}
                alt={activeGalleryPhoto.title}
                className="w-full aspect-[4/3] object-cover rounded-2xl"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveGalleryIdx(
                    (activeGalleryIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                className="vale-carousel-btn absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full shadow-md"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setActiveGalleryIdx((activeGalleryIdx + 1) % GALLERY_PHOTOS.length)
                }
                className="vale-carousel-btn absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full shadow-md"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 px-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78716c]">
                Collection Detail
              </span>
              <span className="text-[11px] font-mono text-[#78716c]">
                {activeGalleryIdx + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
            <h4 className="vale-serif text-xl font-semibold text-[#1c1917] mt-1">
              {activeGalleryPhoto.title}
            </h4>
            <p className="text-xs text-[#78716c] mt-1 leading-relaxed">
              {activeGalleryPhoto.subtitle}
            </p>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CONSULTATION BOOKING MODAL                                                */}
      {/* ========================================================================= */}
      {consultationModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm vale-animate-in"
          onClick={() => {
            setConsultationModalOpen(false);
            setBookedSlot(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Book a Discovery Session"
            className="relative max-w-md w-full bg-[#fcfbf9] rounded-3xl p-6 sm:p-8 text-left border border-[#d6cebe] vale-card-shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setConsultationModalOpen(false);
                setBookedSlot(null);
              }}
              aria-label="Close consultation modal"
              className="absolute top-5 right-5 rounded-full border border-[#d6cebe] bg-white p-1.5 text-[#78716c] hover:text-[#1c1917] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {bookedSlot ? (
              <div className="py-4 text-center vale-animate-in">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef1e6] text-[#525b44]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="vale-serif text-2xl font-normal text-[#1c1917] mt-4">
                  Session Reserved
                </h3>
                <p className="text-xs font-semibold text-[#525b44] mt-1.5">
                  {bookedSlot}
                </p>
                <p className="text-xs text-[#78716c] mt-2 leading-relaxed max-w-xs mx-auto">
                  Our studio coordinator will send your private calendar invitation and pre-call sanctuary brief shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConsultationModalOpen(false);
                    setBookedSlot(null);
                  }}
                  className="vale-btn-primary mt-6 px-7 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 text-[#525b44]">
                  <Calendar className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Private Consultation
                  </span>
                </div>

                <h3 className="vale-serif text-2xl font-normal text-[#1c1917] mt-2">
                  Book a Discovery Session
                </h3>
                <p className="text-xs text-[#78716c] mt-1.5 leading-relaxed">
                  Reserve an exclusive 20-minute conceptual discovery call with our principal design studio.
                </p>

                <div className="mt-5 space-y-2">
                  {[
                    "Tuesday • 11:00 AM (PST)",
                    "Wednesday • 02:00 PM (PST)",
                    "Thursday • 10:30 AM (PST)",
                    "Friday • 01:30 PM (PST)",
                  ].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setBookedSlot(slot);
                        showToast(`Discovery call reserved: ${slot}`);
                      }}
                      className="vale-slot-btn w-full p-3 rounded-xl border border-[#d6cebe] bg-white hover:border-[#525b44] hover:bg-[#f4efe4] text-xs font-semibold text-[#44403c] flex items-center justify-between transition-all"
                    >
                      <span>{slot}</span>
                      <ArrowRight className="h-4 w-4 text-[#525b44]" />
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-[#e9e4d9] text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setConsultationModalOpen(false);
                      scrollToSection("inquire");
                    }}
                    className="vale-text-btn text-xs text-[#525b44] font-semibold hover:underline"
                  >
                    Or submit a detailed written brief &rarr;
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ValeInteriorStudio;
