import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { imageUrl } from "../../assets/optimized";

const emberImages = {
  hero: imageUrl("restaurent/ember/hero.webp"),
  interior: imageUrl("restaurent/ember/interior.webp"),
  ribeye: imageUrl("restaurent/ember/eyerib.webp"),
  tomahawk: imageUrl("restaurent/ember/stake.webp"),
  filet: imageUrl("restaurent/ember/filete.webp"),
  strip: imageUrl("restaurent/ember/stake-vegetables.webp"),
};

const steaks = [
  {
    name: "Ember Ribeye",
    detail: "Charred ribeye, rosemary butter, smoked sea salt.",
    price: "$42",
    image: emberImages.ribeye,
    alt: "Ember ribeye sliced and served with rosemary butter",
  },
  {
    name: "Tomahawk Prime",
    detail: "Bone-in tomahawk steak, roasted garlic, house jus.",
    price: "$78",
    image: emberImages.tomahawk,
    alt: "Bone-in tomahawk steak seared over live fire",
  },
  {
    name: "Filet Mignon",
    detail: "Tender center cut, herb butter, seasonal vegetables.",
    price: "$48",
    image: emberImages.filet,
    alt: "Tender filet mignon with herb butter and vegetables",
  },
  {
    name: "New York Strip",
    detail: "Bold sear, cracked pepper, ember-roasted potatoes.",
    price: "$46",
    image: emberImages.strip,
    alt: "New York strip steak with ember-roasted vegetables",
  },
];

const navigation = [
  { label: "Home", href: "#home", id: "home", icon: "flame", desc: "Live-fire dining & lounge" },
  { label: "Menu", href: "#menu", id: "menu", icon: "menu", desc: "Prime USDA steaks & chops" },
  { label: "Specials", href: "#specials", id: "specials", icon: "spark", desc: "Dry-aged reserve cuts" },
  { label: "Wine", href: "#wine", id: "wine", icon: "wine", desc: "Curated cellar vintages" },
  { label: "Reviews", href: "#reviews", id: "reviews", icon: "star", desc: "Critiques & guest words" },
  { label: "Reserve", href: "#reserve", id: "reserve", icon: "profile", desc: "Private dining & tables" },
];

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    flame: (
      <path d="M13.5 2.8c.6 4.3-3.4 5.3-2 9 1-1.7 2.4-2.5 3.7-3.4 2.1 2.4 3.8 4.8 3.8 8A6.9 6.9 0 0 1 12 23a6.9 6.9 0 0 1-7-6.7c0-4.7 3.2-8 8.5-13.5Z" />
    ),
    menu: (
      <>
        <path d="M5 4v16M9 4v16M15 4h4v16h-4z" />
        <path d="M5 8h4M5 16h4" />
      </>
    ),
    spark: (
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    ),
    wine: (
      <>
        <path d="M7 3h10l-1 6.5a4 4 0 0 1-8 0L7 3Z" />
        <path d="M12 14v7M8.5 21h7" />
      </>
    ),
    star: (
      <path d="m12 3 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3Z" />
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5.5 21c.4-4.1 2.6-6.2 6.5-6.2s6.1 2.1 6.5 6.2h-13Z" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 2v6M17 2v6M3 10h18" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="10" r="2" />
        <path d="M3 21c.3-5 2.4-7 6-7s5.7 2 6 7M15 15c3.7-.2 5.5 1.6 6 5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6l4 2" />
      </>
    ),
    occasion: (
      <>
        <path d="M4 8h16v13H4zM3 8h18" />
        <path d="M12 8v13M12 8H8.5a2.5 2.5 0 1 1 2.6-3.8L12 8Zm0 0h3.5a2.5 2.5 0 1 0-2.6-3.8L12 8Z" />
      </>
    ),
    arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
    plus: <path d="M12 5v14M5 12h14" />,
    quote: (
      <path d="M5 7h6v6H7c0 2.5 1.2 4 3.5 4.7M14 7h6v6h-4c0 2.5 1.2 4 3.5 4.7" />
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[0.62rem] font-bold uppercase tracking-[0.26em] text-[var(--theme-accent-primary,#d88932)]">
      <span className="h-px w-10 bg-gradient-to-r from-[var(--theme-accent-secondary,#b87333)] to-[var(--theme-accent-primary,#f0b35a)]" />
      {children}
    </p>
  );
}

const emberLightStyles = `
html.light .motion-ember,
:root[data-theme-mood="light"] .motion-ember {
  --theme-bg-base: #faf6f0;
  --theme-bg-surface: #f4ede3;
  --theme-bg-card: #ffffff;
  --theme-text-primary: #1c1510;
  --theme-text-secondary: #584b41;
  --theme-text-muted: #7a6c60;
  --theme-border: var(--theme-accent-primary, #b87333);
  background-color: var(--theme-bg-base) !important;
  color: var(--theme-text-primary) !important;
}

:root[data-theme-mood="light"][data-theme-preset="original"] .motion-ember,
html.light[data-theme-preset="original"] .motion-ember {
  --theme-accent-primary: #b86220;
  --theme-accent-secondary: #8a4314;
  --theme-accent-contrast: #ffffff;
  --theme-border: #b87333;
}

/* Desktop vertical rail */
html.light .motion-ember .ember-rail,
:root[data-theme-mood="light"] .motion-ember .ember-rail {
  background-color: rgba(255, 255, 255, 0.96) !important;
  border-right-color: rgba(184, 115, 51, 0.22) !important;
  box-shadow: 4px 0 24px rgba(28, 21, 16, 0.05);
}

html.light .motion-ember .ember-brand-tile,
:root[data-theme-mood="light"] .motion-ember .ember-brand-tile {
  background: linear-gradient(135deg, color-mix(in srgb, var(--theme-accent-primary) 16%, transparent), color-mix(in srgb, var(--theme-accent-primary) 5%, transparent)) !important;
  border-color: color-mix(in srgb, var(--theme-accent-primary) 35%, transparent) !important;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--theme-accent-primary) 16%, transparent) !important;
}

html.light .motion-ember .ember-rail-brand:hover,
:root[data-theme-mood="light"] .motion-ember .ember-rail-brand:hover {
  color: var(--theme-accent-secondary) !important;
}

html.light .motion-ember .ember-rail-link[data-active="true"],
:root[data-theme-mood="light"] .motion-ember .ember-rail-link[data-active="true"] {
  background: linear-gradient(90deg, color-mix(in srgb, var(--theme-accent-primary) 16%, transparent), color-mix(in srgb, var(--theme-accent-primary) 5%, transparent)) !important;
  border-color: color-mix(in srgb, var(--theme-accent-primary) 22%, transparent) !important;
  color: var(--theme-accent-primary) !important;
}

html.light .motion-ember .ember-rail-link[data-active="false"]:hover,
:root[data-theme-mood="light"] .motion-ember .ember-rail-link[data-active="false"]:hover {
  background-color: color-mix(in srgb, var(--theme-accent-primary) 8%, transparent) !important;
  border-color: color-mix(in srgb, var(--theme-accent-primary) 16%, transparent) !important;
  color: var(--theme-accent-primary) !important;
}

/* Top header bar */
html.light .motion-ember .ember-header,
:root[data-theme-mood="light"] .motion-ember .ember-header {
  background-color: rgba(255, 255, 255, 0.92) !important;
  border-bottom-color: rgba(184, 115, 51, 0.22) !important;
  box-shadow: 0 4px 24px rgba(28, 21, 16, 0.05);
}

html.light .motion-ember .ember-tablet-nav,
:root[data-theme-mood="light"] .motion-ember .ember-tablet-nav {
  background-color: rgba(244, 237, 227, 0.92) !important;
  border-color: rgba(184, 115, 51, 0.25) !important;
}

html.light .motion-ember .ember-tablet-nav a[data-active="true"],
:root[data-theme-mood="light"] .motion-ember .ember-tablet-nav a[data-active="true"] {
  color: var(--theme-accent-contrast, #ffffff) !important;
}

html.light .motion-ember .ember-hours-pill,
:root[data-theme-mood="light"] .motion-ember .ember-hours-pill {
  background-color: #faf6f0 !important;
  border-color: rgba(184, 115, 51, 0.28) !important;
  color: #4a3e35 !important;
}

html.light .motion-ember .ember-mobile-toggle,
:root[data-theme-mood="light"] .motion-ember .ember-mobile-toggle {
  background-color: #ffffff !important;
  border-color: rgba(184, 115, 51, 0.35) !important;
  color: var(--theme-accent-primary) !important;
}

html.light .motion-ember .ember-mobile-toggle:hover,
:root[data-theme-mood="light"] .motion-ember .ember-mobile-toggle:hover {
  background-color: #f4ede3 !important;
}

/* Mobile drawer */
html.light .motion-ember .ember-mobile-drawer,
:root[data-theme-mood="light"] .motion-ember .ember-mobile-drawer {
  background-color: rgba(255, 255, 255, 0.98) !important;
  border-bottom-color: rgba(184, 115, 51, 0.25) !important;
  box-shadow: 0 24px 48px rgba(28, 21, 16, 0.14);
}

html.light .motion-ember .ember-drawer-pill,
:root[data-theme-mood="light"] .motion-ember .ember-drawer-pill {
  background-color: #faf6f0 !important;
  border-color: rgba(184, 115, 51, 0.24) !important;
}

html.light .motion-ember .ember-drawer-link[data-active="true"],
:root[data-theme-mood="light"] .motion-ember .ember-drawer-link[data-active="true"] {
  background: linear-gradient(90deg, color-mix(in srgb, var(--theme-accent-primary) 16%, transparent), color-mix(in srgb, var(--theme-accent-primary) 5%, transparent)) !important;
  border-color: color-mix(in srgb, var(--theme-accent-primary) 42%, transparent) !important;
  box-shadow: 0 6px 16px rgba(28, 21, 16, 0.06) !important;
}

html.light .motion-ember .ember-drawer-link[data-active="false"],
:root[data-theme-mood="light"] .motion-ember .ember-drawer-link[data-active="false"] {
  background-color: #faf6f0 !important;
  color: #4a3e35 !important;
}

html.light .motion-ember .ember-drawer-link[data-active="false"]:hover,
:root[data-theme-mood="light"] .motion-ember .ember-drawer-link[data-active="false"]:hover {
  background-color: #f1e7da !important;
  border-color: rgba(184, 115, 51, 0.24) !important;
}

html.light .motion-ember .ember-drawer-icon[data-active="true"],
:root[data-theme-mood="light"] .motion-ember .ember-drawer-icon[data-active="true"] {
  background-color: color-mix(in srgb, var(--theme-accent-primary) 14%, #ffffff) !important;
  border-color: color-mix(in srgb, var(--theme-accent-primary) 42%, transparent) !important;
  color: var(--theme-accent-primary) !important;
}

html.light .motion-ember .ember-drawer-icon[data-active="false"],
:root[data-theme-mood="light"] .motion-ember .ember-drawer-icon[data-active="false"] {
  background-color: #ffffff !important;
  border-color: rgba(184, 115, 51, 0.25) !important;
  color: #7a6c60 !important;
}

html.light .motion-ember .ember-drawer-info,
:root[data-theme-mood="light"] .motion-ember .ember-drawer-info {
  background-color: #faf6f0 !important;
  border-color: rgba(184, 115, 51, 0.24) !important;
}

html.light .motion-ember .ember-drawer-call,
:root[data-theme-mood="light"] .motion-ember .ember-drawer-call {
  background-color: #ffffff !important;
  border-color: rgba(184, 115, 51, 0.3) !important;
}

html.light .motion-ember .ember-drawer-call:hover,
:root[data-theme-mood="light"] .motion-ember .ember-drawer-call:hover {
  background-color: #f4ede3 !important;
}

/* Hero editorial warm alabaster scrim */
html.light .motion-ember .ember-hero-scrim-x,
:root[data-theme-mood="light"] .motion-ember .ember-hero-scrim-x {
  background: linear-gradient(
    90deg,
    rgba(250, 246, 240, 0.98) 0%,
    rgba(250, 246, 240, 0.93) 34%,
    rgba(250, 246, 240, 0.66) 56%,
    rgba(250, 246, 240, 0.16) 80%,
    rgba(250, 246, 240, 0.24) 100%
  ) !important;
}

html.light .motion-ember .ember-hero-scrim-y,
:root[data-theme-mood="light"] .motion-ember .ember-hero-scrim-y {
  background: linear-gradient(
    0deg,
    #faf6f0 0%,
    rgba(250, 246, 240, 0.85) 22%,
    rgba(250, 246, 240, 0.12) 60%,
    rgba(250, 246, 240, 0.2) 100%
  ) !important;
}

@media (max-width: 1023px) {
  html.light .motion-ember .ember-hero-scrim-y,
  :root[data-theme-mood="light"] .motion-ember .ember-hero-scrim-y {
    background: linear-gradient(
      0deg,
      #faf6f0 0%,
      rgba(250, 246, 240, 0.95) 44%,
      rgba(250, 246, 240, 0.68) 72%,
      rgba(250, 246, 240, 0.28) 100%
    ) !important;
  }
}

html.light .motion-ember .ember-hero-secondary-btn,
:root[data-theme-mood="light"] .motion-ember .ember-hero-secondary-btn {
  background-color: rgba(255, 255, 255, 0.88) !important;
  border-color: rgba(184, 115, 51, 0.42) !important;
  color: #1c1510 !important;
  box-shadow: 0 8px 24px rgba(28, 21, 16, 0.08);
}

html.light .motion-ember .ember-hero-secondary-btn:hover,
:root[data-theme-mood="light"] .motion-ember .ember-hero-secondary-btn:hover {
  background-color: #ffffff !important;
  border-color: var(--theme-accent-primary) !important;
  color: var(--theme-accent-primary) !important;
}

html.light .motion-ember .ember-chefs-fire,
:root[data-theme-mood="light"] .motion-ember .ember-chefs-fire {
  background-color: rgba(255, 255, 255, 0.92) !important;
  border-color: rgba(184, 115, 51, 0.34) !important;
  box-shadow: 0 18px 40px rgba(28, 21, 16, 0.14);
}

/* Reservation bar */
html.light .motion-ember .ember-reserve-form,
:root[data-theme-mood="light"] .motion-ember .ember-reserve-form {
  background-color: rgba(255, 255, 255, 0.97) !important;
  border-color: rgba(184, 115, 51, 0.3) !important;
  box-shadow: 0 24px 60px rgba(28, 21, 16, 0.12) !important;
}

html.light .motion-ember .ember-reserve-form label,
:root[data-theme-mood="light"] .motion-ember .ember-reserve-form label {
  background-color: #faf6f0 !important;
  border-color: rgba(184, 115, 51, 0.22) !important;
}

html.light .motion-ember .ember-reserve-form label:focus-within,
:root[data-theme-mood="light"] .motion-ember .ember-reserve-form label:focus-within {
  background-color: #ffffff !important;
  border-color: var(--theme-accent-primary) !important;
}

html.light .motion-ember .ember-date,
:root[data-theme-mood="light"] .motion-ember .ember-date {
  color-scheme: light !important;
  color: #1c1510 !important;
}

html.light .motion-ember .ember-reserve-form select,
:root[data-theme-mood="light"] .motion-ember .ember-reserve-form select {
  background-color: transparent !important;
  color: #1c1510 !important;
}

html.light .motion-ember .ember-reserve-form option,
:root[data-theme-mood="light"] .motion-ember .ember-reserve-form option {
  background-color: #ffffff !important;
  color: #1c1510 !important;
}

/* Signature cuts cards */
html.light .motion-ember #menu article,
:root[data-theme-mood="light"] .motion-ember #menu article {
  box-shadow: 0 12px 32px rgba(28, 21, 16, 0.06);
}

html.light .motion-ember #menu article:hover,
:root[data-theme-mood="light"] .motion-ember #menu article:hover {
  box-shadow: 0 22px 48px rgba(184, 98, 32, 0.14) !important;
}

html.light .motion-ember .ember-cut-fade,
:root[data-theme-mood="light"] .motion-ember .ember-cut-fade {
  background: linear-gradient(to top, rgba(28, 21, 16, 0.26), transparent 45%) !important;
}

html.light .motion-ember .ember-cut-badge,
:root[data-theme-mood="light"] .motion-ember .ember-cut-badge {
  background-color: rgba(20, 15, 11, 0.74) !important;
  border-color: rgba(240, 179, 90, 0.42) !important;
  color: #f5c678 !important;
}

/* The Ember experience section */
html.light .motion-ember #specials img,
:root[data-theme-mood="light"] .motion-ember #specials img {
  box-shadow: 0 24px 60px rgba(28, 21, 16, 0.16) !important;
}

html.light .motion-ember .ember-flame-room-badge,
:root[data-theme-mood="light"] .motion-ember .ember-flame-room-badge {
  background-color: rgba(255, 255, 255, 0.94) !important;
  border-color: rgba(184, 115, 51, 0.34) !important;
  box-shadow: 0 14px 32px rgba(28, 21, 16, 0.16);
}

/* The Cellar & Private Dining */
html.light .motion-ember #wine article,
:root[data-theme-mood="light"] .motion-ember #wine article {
  box-shadow: 0 14px 36px rgba(28, 21, 16, 0.06);
}

html.light .motion-ember .ember-private-dining-card,
:root[data-theme-mood="light"] .motion-ember .ember-private-dining-card {
  background: linear-gradient(135deg, #f7ead8 0%, #fffdf9 100%) !important;
  border-color: rgba(184, 115, 51, 0.34) !important;
}

/* Reviews cards */
html.light .motion-ember #reviews blockquote,
:root[data-theme-mood="light"] .motion-ember #reviews blockquote {
  box-shadow: 0 12px 30px rgba(28, 21, 16, 0.06);
}

/* Final CTA banner */
html.light .motion-ember .ember-cta-scrim,
:root[data-theme-mood="light"] .motion-ember .ember-cta-scrim {
  background-color: rgba(250, 246, 240, 0.86) !important;
}

/* Footer */
html.light .motion-ember > footer,
:root[data-theme-mood="light"] .motion-ember > footer {
  background-color: #ffffff !important;
}
`;

export function EmberSteakhouse() {
  const [reserved, setReserved] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dynamic scroll spy for section highlighting
  useEffect(() => {
    const handleScroll = () => {
      // 1. Bottom of page -> activate reserve
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 90
      ) {
        setActiveSection("reserve");
        return;
      }

      // 2. Top of page (hero section)
      if (window.scrollY < 200) {
        setActiveSection("home");
        return;
      }

      // Sections in physical DOM order from top to bottom
      const sections = [
        { id: "home", navId: "home" },
        { id: "reserve", navId: "reserve" },
        { id: "menu", navId: "menu" },
        { id: "specials", navId: "specials" },
        { id: "wine", navId: "wine" },
        { id: "reviews", navId: "reviews" },
      ];

      const marker = Math.min(260, Math.max(120, window.innerHeight * 0.32));

      // Find the last section whose top has reached or passed the marker
      let current = "home";
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= marker) {
            current = section.navId;
          }
        }
      }

      setActiveSection(current);
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && ["home", "menu", "specials", "wine", "reviews", "reserve"].includes(hash)) {
        setActiveSection(hash);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      "[data-ember-reveal]",
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const submitReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReserved(true);
    window.setTimeout(() => setReserved(false), 4500);
  };

  return (
    <main className="motion-ember min-h-screen overflow-x-hidden bg-[var(--theme-bg-base,#070606)] text-[var(--theme-text-primary,#f8f3eb)] transition-colors duration-300 lg:pl-[5.5rem]">
      <style>{emberLightStyles}</style>
      {/* Desktop Vertical Rail Navigation */}
      <aside className="ember-rail fixed inset-y-0 left-0 z-50 hidden w-[5.5rem] flex-col border-r border-[var(--theme-border,#c67c2f)]/25 bg-[var(--theme-bg-surface,#0b0a09)] transition-colors duration-300 lg:flex">
        <a
          href="#home"
          aria-label="Ember Steakhouse home"
          className="ember-rail-brand grid h-[5.5rem] place-items-center border-b border-[var(--theme-border,#c67c2f)]/20 text-[var(--theme-accent-primary,#f0b35a)] transition hover:text-white"
        >
          <div className="ember-brand-tile grid h-11 w-11 place-items-center rounded-xl border border-[var(--theme-border,#c67c2f)]/40 bg-gradient-to-br from-[#7e451f]/40 to-[#b87333]/10 text-[var(--theme-accent-primary,#f0b35a)] shadow-[0_0_15px_rgba(216,137,50,0.25)]">
            <Icon name="flame" className="h-6 w-6" />
          </div>
        </a>
        <nav
          aria-label="Steakhouse navigation"
          className="flex flex-1 flex-col justify-center"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                data-active={isActive ? "true" : "false"}
                onClick={() => setActiveSection(item.id)}
                className={`ember-rail-link group relative grid h-[4.4rem] place-items-center border-y border-transparent transition duration-300 ${
                  isActive
                    ? "border-[var(--theme-border,#c67c2f)]/25 bg-gradient-to-r from-[#7e451f]/65 to-[#b87333]/25 text-[var(--theme-accent-primary,#f0b35a)]"
                    : "text-[var(--theme-text-muted,#80776e)] hover:border-[var(--theme-border,#c67c2f)]/20 hover:bg-[#17130f] hover:text-[var(--theme-accent-primary,#f0b35a)]"
                }`}
              >
                {isActive && (
                  <span className="absolute right-0 h-full w-[2px] bg-[var(--theme-accent-primary,#d88932)] shadow-[0_0_14px_currentColor]" />
                )}
                <Icon name={item.icon} className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
                <span className="sr-only">{item.label}</span>
              </a>
            );
          })}
        </nav>
        <Link
          to="/restaurant"
          aria-label="Back to restaurant collection"
          className="grid h-[5.5rem] place-items-center border-t border-[var(--theme-border,#c67c2f)]/20 text-xs font-black text-[var(--theme-text-muted,#80776e)] transition hover:text-[var(--theme-accent-primary,#f0b35a)]"
        >
          100
        </Link>
      </aside>

      {/* Top Header Bar */}
      <header className="ember-header fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-[var(--theme-border,#c67c2f)]/25 bg-[var(--theme-bg-surface,#070606)]/95 px-4 backdrop-blur-xl transition-all duration-300 sm:px-6 lg:left-[5.5rem] lg:h-[5.5rem] lg:px-10">
        <a
          href="#home"
          onClick={() => setActiveSection("home")}
          className="group flex items-center gap-2.5 sm:gap-3 select-none"
        >
          <span className="ember-brand-tile grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl border border-[var(--theme-border,#c67c2f)]/50 bg-gradient-to-br from-[#7e451f]/50 to-[#b87333]/15 text-[var(--theme-accent-primary,#f0b35a)] shadow-[0_0_18px_rgba(216,137,50,0.3)] transition-transform duration-300 group-hover:scale-105">
            <Icon name="flame" className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm sm:text-base font-black uppercase tracking-[0.24em] text-[var(--theme-text-primary,#f8f3eb)]">
              Ember
            </span>
            <span className="block text-[0.5rem] sm:text-[0.52rem] font-bold uppercase tracking-[0.28em] text-[var(--theme-accent-primary,#d88932)]">
              Prime Steakhouse
            </span>
          </span>
        </a>

        {/* Center Nav Links for tablet / medium screens */}
        <nav
          aria-label="Tablet steakhouse navigation"
          className="ember-tablet-nav hidden md:flex lg:hidden items-center gap-1 rounded-full border border-[var(--theme-border,#c67c2f)]/30 bg-[var(--theme-bg-surface,#12100e)]/90 p-1 backdrop-blur-md"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                data-active={isActive ? "true" : "false"}
                onClick={() => setActiveSection(item.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition ${
                  isActive
                    ? "bg-[var(--theme-accent-primary,#d88932)] text-[var(--theme-bg-base,#070606)] font-black shadow-sm"
                    : "text-[var(--theme-text-secondary,#8f8479)] hover:bg-[var(--theme-border,#c67c2f)]/15 hover:text-[var(--theme-accent-primary,#f0b35a)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Dinner Hours Tag (Desktop) */}
          <div className="ember-hours-pill hidden items-center gap-2 rounded-full border border-[var(--theme-border,#c67c2f)]/30 bg-[var(--theme-bg-card,#14100c)]/80 px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[var(--theme-text-secondary,#c9b29b)] xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent-primary,#d88932)] shadow-[0_0_8px_currentColor] animate-pulse" />
            <span>Dinner nightly · 5 PM–12 AM</span>
          </div>

          {/* Reserve Table CTA button - accessible on all screens */}
          <a
            href="#reserve"
            onClick={() => setActiveSection("reserve")}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-sm bg-gradient-to-r from-[var(--theme-accent-secondary,#a85f29)] via-[var(--theme-accent-primary,#c4772b)] to-[var(--theme-accent-primary,#d88932)] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[0.6rem] sm:text-[0.65rem] font-black uppercase tracking-[0.16em] text-[var(--theme-accent-contrast,#f8f3eb)] shadow-[0_8px_30px_rgba(184,115,51,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(216,137,50,0.38)] active:translate-y-0"
          >
            <span>Reserve</span>
            <Icon name="arrow" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </a>

          {/* Mobile Menu Hamburger Button (visible on screens < lg) */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="ember-mobile-toggle grid h-10 w-10 place-items-center rounded-lg border border-[var(--theme-border,#c67c2f)]/40 bg-[var(--theme-bg-surface,#12100e)] text-[var(--theme-accent-primary,#f0b35a)] transition hover:border-[var(--theme-accent-primary,#d88932)] hover:bg-[#1a1511] lg:hidden active:scale-95 shadow-sm"
          >
            <span className="sr-only">Toggle navigation</span>
            <div className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "top-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "top-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation (screens < lg) */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop Dimmer */}
          <div
            className="fixed inset-0 top-16 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-down Sheet */}
          <div
            className="ember-mobile-drawer fixed inset-x-0 top-16 z-50 border-b border-[var(--theme-border,#c67c2f)]/30 bg-[var(--theme-bg-surface,#0a0807)]/98 px-4 pt-3 pb-6 shadow-2xl backdrop-blur-2xl lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto"
          >
            {/* Live Hearth Status */}
            <div className="ember-drawer-pill mb-3 flex items-center justify-between rounded-xl border border-[var(--theme-border,#c67c2f)]/25 bg-[var(--theme-bg-card,#14100c)] px-3.5 py-2 text-xs">
              <span className="flex items-center gap-2 font-bold text-[var(--theme-accent-primary,#f0b35a)]">
                <span className="h-2 w-2 rounded-full bg-[var(--theme-accent-primary,#d88932)] animate-pulse shadow-[0_0_8px_currentColor]" />
                Live Fire Hearth Open
              </span>
              <span className="text-[11px] font-medium text-[var(--theme-text-secondary,#8f8479)]">
                5 PM – 12 AM
              </span>
            </div>

            {/* Navigation Rows */}
            <nav className="space-y-1.5" aria-label="Mobile Navigation Drawer">
              {navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    data-active={isActive ? "true" : "false"}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`ember-drawer-link flex items-center justify-between rounded-xl p-3 transition-all ${
                      isActive
                        ? "border border-[var(--theme-accent-primary,#d88932)]/50 bg-gradient-to-r from-[#7e451f]/70 to-[#b87333]/30 text-[var(--theme-text-primary,#f8f3eb)] shadow-md"
                        : "border border-transparent bg-[var(--theme-bg-card,#14100c)]/70 text-[var(--theme-text-secondary,#c9b29b)] hover:border-[var(--theme-border,#c67c2f)]/20 hover:bg-[#1a1511] active:bg-[#201914]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        data-active={isActive ? "true" : "false"}
                        className={`ember-drawer-icon grid h-9 w-9 shrink-0 place-items-center rounded-lg border ${
                          isActive
                            ? "border-[var(--theme-accent-primary,#d88932)]/60 bg-[#7e451f]/50 text-[var(--theme-accent-primary,#f0b35a)]"
                            : "border-[var(--theme-border,#c67c2f)]/30 bg-[#0d0c0b] text-[var(--theme-text-muted,#80776e)]"
                        }`}
                      >
                        <Icon name={item.icon} className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="text-sm font-black uppercase tracking-wider text-[var(--theme-text-primary,#f8f3eb)]">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-[var(--theme-text-secondary,#8f8479)]">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[var(--theme-accent-primary,#d88932)]">→</span>
                  </a>
                );
              })}
            </nav>

            {/* Steakhouse Info Card */}
            <div className="ember-drawer-info mt-4 rounded-2xl border border-[var(--theme-border,#c67c2f)]/25 bg-[var(--theme-bg-card,#120e0b)] p-4 shadow-sm">
              <div className="grid grid-cols-2 gap-3 text-xs text-[var(--theme-text-secondary,#8f8479)] border-b border-[var(--theme-border,#c67c2f)]/20 pb-3 mb-3">
                <div>
                  <span className="font-bold uppercase tracking-wider text-[var(--theme-accent-primary,#d88932)] block">Hours</span>
                  <span>Sun–Thu 5–11 PM</span>
                  <span className="block">Fri–Sat 5 PM–12 AM</span>
                </div>
                <div>
                  <span className="font-bold uppercase tracking-wider text-[var(--theme-accent-primary,#d88932)] block">Location</span>
                  <span>19 Ashford Lane</span>
                  <span className="block">New York, NY</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href="#reserve"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--theme-accent-secondary,#a85f29)] to-[var(--theme-accent-primary,#d88932)] py-3 text-center text-xs font-black uppercase tracking-wider text-[var(--theme-accent-contrast,#ffffff)] shadow-lg shadow-[#b87333]/20 hover:brightness-110 transition active:scale-[0.99]"
                >
                  <Icon name="profile" className="h-4 w-4" />
                  <span>Reserve a Table</span>
                </a>
                <a
                  href="tel:555-017-7700"
                  className="ember-drawer-call flex items-center justify-center gap-2 rounded-xl border border-[var(--theme-border,#c67c2f)]/30 bg-[var(--theme-bg-card,#17120e)] py-2.5 text-xs font-bold text-[var(--theme-accent-primary,#d88932)] hover:bg-[#201812] transition"
                >
                  <span>Call: (555) 017-7700</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}

      <section
        id="home"
        className="relative isolate min-h-[820px] overflow-hidden border-b border-[var(--theme-border,#c67c2f)]/20 pt-16 lg:min-h-[900px] lg:pt-[5.5rem]"
      >
        <img
          src={emberImages.hero}
          alt="Prime steak seared over live embers with rosemary and wine"
          className="absolute inset-0 -z-30 h-full w-full object-cover object-[64%_center]"
        />
        <div className="ember-hero-scrim-x absolute inset-0 -z-20 bg-[linear-gradient(90deg,var(--theme-bg-base,#070606)_0%,rgba(7,6,6,0.95)_30%,rgba(7,6,6,0.52)_57%,rgba(7,6,6,0.16)_82%,rgba(7,6,6,0.34)_100%)]" />
        <div className="ember-hero-scrim-y absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--theme-bg-base,#070606)_0%,transparent_28%,rgba(0,0,0,0.12)_100%)]" />
        <div className="absolute left-[8%] top-[22%] -z-10 h-72 w-72 rounded-full bg-[var(--theme-accent-primary,#b87333)]/10 blur-[100px]" />

        <div className="mx-auto flex min-h-[755px] max-w-[1440px] items-end px-5 pb-36 sm:px-8 lg:min-h-[812px] lg:items-center lg:px-14 lg:pb-36 xl:px-20">
          <div className="max-w-2xl" data-ember-reveal>
            <Eyebrow>Live fire · prime cuts</Eyebrow>
            <h1 className="mt-7 text-[clamp(3.5rem,7.4vw,7.4rem)] font-black uppercase leading-[0.84] tracking-[-0.065em]">
              Prime cuts.
              <br />
              <span className="bg-gradient-to-r from-[var(--theme-accent-secondary,#b87333)] via-[var(--theme-accent-primary,#f0b35a)] to-[var(--theme-accent-primary,#d88932)] bg-clip-text text-transparent">
                Ember fire.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--theme-text-secondary,#a59b8f)] sm:text-lg">
              A luxury steakhouse experience built around fire, flavor, and
              unforgettable nights.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reserve"
                className="inline-flex items-center justify-center gap-3 rounded-sm bg-gradient-to-r from-[var(--theme-accent-secondary,#a85f29)] to-[var(--theme-accent-primary,#d88932)] px-7 py-4 text-xs font-black uppercase tracking-[0.16em] text-[var(--theme-accent-contrast,#f8f3eb)] shadow-[0_14px_40px_rgba(184,115,51,0.2)] transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(216,137,50,0.3)]"
              >
                Reserve table <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a
                href="#menu"
                className="ember-hero-secondary-btn inline-flex items-center justify-center rounded-sm border border-[var(--theme-border,#c67c2f)]/40 bg-black/15 px-7 py-4 text-xs font-black uppercase tracking-[0.16em] text-[var(--theme-text-primary,#f8f3eb)] backdrop-blur transition hover:-translate-y-1 hover:border-[var(--theme-accent-primary,#f0b35a)]/60 hover:bg-[#171512]"
              >
                Explore cuts
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--theme-border,#c67c2f)]/20 pt-5 text-[0.57rem] font-bold uppercase tracking-[0.22em] text-[var(--theme-text-muted,#746b62)]">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent-primary,#d88932)] shadow-[0_0_10px_currentColor]" />
                Open tonight
              </span>
              <span>Dry-aged in house</span>
              <span>19 Ashford Lane</span>
            </div>
          </div>
        </div>

        <div
          className="ember-chefs-fire absolute bottom-28 right-8 hidden border border-[var(--theme-border,#c67c2f)]/30 bg-[var(--theme-bg-card,#0c0b0a)]/70 p-5 backdrop-blur-md xl:block"
          data-ember-reveal
        >
          <p className="text-[0.56rem] font-bold uppercase tracking-[0.2em] text-[var(--theme-accent-primary,#d88932)]">
            Chef's fire
          </p>
          <p className="mt-2 text-lg font-bold text-[var(--theme-text-primary,#f8f3eb)]">Oak · Hickory · 900°F</p>
        </div>
      </section>

      <section
        id="reserve"
        className="relative z-20 -mt-24 px-4 sm:px-8 lg:px-12"
      >
        <form
          onSubmit={submitReservation}
          className="ember-reserve-form mx-auto grid max-w-[1320px] gap-2 border border-[var(--theme-border,#c67c2f)]/35 bg-[var(--theme-bg-surface,#0d0c0b)]/95 p-3 shadow-[0_25px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_1.05fr] transition-colors duration-300"
          data-ember-reveal
        >
          <label className="flex min-w-0 items-center gap-3 border border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-card,#171512)] px-4 py-3 text-[var(--theme-accent-primary,#d88932)]">
            <Icon name="calendar" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.5rem] font-bold uppercase tracking-[0.18em] text-[var(--theme-text-muted,#746b62)]">
                Date
              </span>
              <input
                required
                type="date"
                aria-label="Reservation date"
                className="ember-date mt-1 w-full bg-transparent text-xs font-bold text-[var(--theme-text-primary,#f8f3eb)] outline-none"
              />
            </span>
          </label>
          <label className="flex min-w-0 items-center gap-3 border border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-card,#171512)] px-4 py-3 text-[var(--theme-accent-primary,#d88932)]">
            <Icon name="users" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.5rem] font-bold uppercase tracking-[0.18em] text-[var(--theme-text-muted,#746b62)]">
                Guests
              </span>
              <select
                aria-label="Number of guests"
                defaultValue="2 Guests"
                className="mt-1 w-full bg-[var(--theme-bg-card,#171512)] text-xs font-bold text-[var(--theme-text-primary,#f8f3eb)] outline-none"
              >
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5 Guests</option>
                <option>6 Guests</option>
                <option>7+ Guests</option>
              </select>
            </span>
          </label>
          <label className="flex min-w-0 items-center gap-3 border border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-card,#171512)] px-4 py-3 text-[var(--theme-accent-primary,#d88932)]">
            <Icon name="clock" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.5rem] font-bold uppercase tracking-[0.18em] text-[var(--theme-text-muted,#746b62)]">
                Time
              </span>
              <select
                aria-label="Reservation time"
                defaultValue="7:30 PM"
                className="mt-1 w-full bg-[var(--theme-bg-card,#171512)] text-xs font-bold text-[var(--theme-text-primary,#f8f3eb)] outline-none"
              >
                <option>5:30 PM</option>
                <option>6:30 PM</option>
                <option>7:30 PM</option>
                <option>8:30 PM</option>
                <option>9:30 PM</option>
              </select>
            </span>
          </label>
          <label className="flex min-w-0 items-center gap-3 border border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-card,#171512)] px-4 py-3 text-[var(--theme-accent-primary,#d88932)]">
            <Icon name="occasion" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.5rem] font-bold uppercase tracking-[0.18em] text-[var(--theme-text-muted,#746b62)]">
                Occasion
              </span>
              <select
                aria-label="Reservation occasion"
                defaultValue="Dinner"
                className="mt-1 w-full bg-[var(--theme-bg-card,#171512)] text-xs font-bold text-[var(--theme-text-primary,#f8f3eb)] outline-none"
              >
                <option>Dinner</option>
                <option>Anniversary</option>
                <option>Birthday</option>
                <option>Business</option>
                <option>Private dining</option>
              </select>
            </span>
          </label>
          <button
            type="submit"
            className="inline-flex min-h-16 items-center justify-center gap-3 bg-gradient-to-r from-[var(--theme-accent-secondary,#a85f29)] to-[var(--theme-accent-primary,#d88932)] px-6 text-[0.62rem] font-black uppercase tracking-[0.17em] text-[var(--theme-accent-contrast,#ffffff)] shadow-[0_0_30px_rgba(216,137,50,0.1)] transition hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(216,137,50,0.3)]"
          >
            Reserve table <Icon name="arrow" className="h-4 w-4" />
          </button>
        </form>
        <p
          aria-live="polite"
          className={`mx-auto mt-3 max-w-[1320px] text-center text-xs font-bold text-[var(--theme-accent-primary,#f0b35a)] transition ${reserved ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
        >
          Your table request has been received. Our host will confirm shortly.
        </p>
      </section>

      <section
        id="menu"
        className="bg-[var(--theme-bg-base,#070606)] pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
            data-ember-reveal
          >
            <div>
              <Eyebrow>Signature cuts</Eyebrow>
              <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-[-0.045em] sm:text-6xl text-[var(--theme-text-primary,#f8f3eb)]">
                From the ember.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--theme-text-secondary,#8f8479)]">
              Prime beef, patient aging and a hard sear over open flame. Sauces
              are offered, never required.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {steaks.map((steak, index) => (
              <article
                key={steak.name}
                data-ember-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
                className="group overflow-hidden border border-[var(--theme-border,#c67c2f)]/25 bg-[var(--theme-bg-card,#11100e)] transition duration-500 hover:-translate-y-2 hover:border-[var(--theme-accent-primary,#d88932)]/60 hover:shadow-[0_22px_60px_rgba(184,115,51,0.12)]"
              >
                <div className="relative aspect-[1.18] overflow-hidden bg-[var(--theme-bg-base,#171512)]">
                  <img
                    src={steak.image}
                    alt={steak.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.08]"
                  />
                  <div className="ember-cut-fade absolute inset-0 bg-gradient-to-t from-[var(--theme-bg-card,#11100e)]/75 via-transparent to-transparent" />
                  <span className="ember-cut-badge absolute left-4 top-4 border border-[var(--theme-border,#c67c2f)]/30 bg-black/55 px-3 py-2 text-[0.52rem] font-bold uppercase tracking-[0.18em] text-[var(--theme-accent-primary,#f0b35a)] backdrop-blur">
                    Prime selection
                  </span>
                </div>
                <div className="relative min-h-48 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-black uppercase tracking-[-0.02em] text-[var(--theme-text-primary,#f8f3eb)]">
                      {steak.name}
                    </h3>
                    <span className="font-black text-[var(--theme-accent-primary,#f0b35a)]">
                      {steak.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[var(--theme-text-secondary,#8f8479)]">
                    {steak.detail}
                  </p>
                  <span className="absolute bottom-6 left-5 h-px w-9 bg-gradient-to-r from-[var(--theme-accent-secondary,#b87333)] to-[var(--theme-accent-primary,#f0b35a)]" />
                  <button
                    type="button"
                    aria-label={`View ${steak.name} details`}
                    className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-[var(--theme-border,#c67c2f)]/40 text-[var(--theme-accent-primary,#d88932)] transition group-hover:rotate-90 group-hover:border-[var(--theme-accent-primary,#f0b35a)] group-hover:bg-[var(--theme-accent-primary,#b87333)] group-hover:text-white"
                  >
                    <Icon name="plus" className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="specials"
        className="border-y border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-surface,#11100e)] py-24 sm:py-28 transition-colors duration-300"
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-20 lg:px-14 xl:px-20">
          <div className="relative" data-ember-reveal>
            <img
              src={emberImages.interior}
              alt="Ember Steakhouse dining room in warm amber light"
              loading="lazy"
              className="aspect-[1.22] w-full object-cover shadow-[0_28px_80px_rgba(0,0,0,0.45)]"
            />
            <div className="absolute inset-0 border border-[var(--theme-border,#c67c2f)]/25 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="ember-flame-room-badge absolute bottom-5 left-5 border border-[var(--theme-border,#c67c2f)]/35 bg-black/65 px-5 py-4 backdrop-blur">
              <p className="text-[0.55rem] font-bold uppercase tracking-[0.2em] text-[var(--theme-accent-primary,#d88932)]">
                The flame room
              </p>
              <p className="mt-1 font-bold text-[var(--theme-text-primary,#f8f3eb)]">Intimate seating · 42 guests</p>
            </div>
          </div>
          <div data-ember-reveal>
            <Eyebrow>The Ember experience</Eyebrow>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-[-0.045em] sm:text-6xl text-[var(--theme-text-primary,#f8f3eb)]">
              Dinner, wrapped in firelight.
            </h2>
            <p className="mt-6 text-base leading-8 text-[var(--theme-text-secondary,#a59b8f)]">
              An intimate dining room wrapped in warm amber light, dark
              textures, and the quiet drama of open-fire cooking.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Private dining",
                "Wine pairings",
                "Flame-grilled cuts",
                "Online reservations",
              ].map((feature) => (
                <span
                  key={feature}
                  className="border border-[var(--theme-border,#c67c2f)]/30 bg-[var(--theme-bg-card,#171512)] px-4 py-3 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-[var(--theme-text-secondary,#c2b6a9)]"
                >
                  {feature}
                </span>
              ))}
            </div>
            <a
              href="#reserve"
              className="mt-9 inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.16em] text-[var(--theme-accent-primary,#f0b35a)] transition hover:gap-5"
            >
              Plan your evening <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="wine" className="bg-[var(--theme-bg-base,#070606)] py-24 sm:py-28 transition-colors duration-300">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-5 sm:px-8 lg:grid-cols-2 lg:px-14 xl:px-20">
          <article
            data-ember-reveal
            className="relative overflow-hidden border border-[var(--theme-border,#c67c2f)]/25 bg-[var(--theme-bg-card,#171512)] p-7 sm:p-10"
          >
            <span className="absolute -right-10 -top-10 text-[var(--theme-accent-primary,#b87333)]/10">
              <Icon name="wine" className="h-52 w-52" />
            </span>
            <Eyebrow>The cellar</Eyebrow>
            <h2 className="relative mt-5 max-w-xl text-3xl font-black uppercase leading-tight sm:text-5xl text-[var(--theme-text-primary,#f8f3eb)]">
              Bold reds. Old-world bottles. A pairing for every cut.
            </h2>
            <p className="relative mt-5 max-w-lg text-sm leading-7 text-[var(--theme-text-secondary,#8f8479)]">
              Explore a cellar led by Cabernet, Barolo and Rhône reds, with
              thoughtful bottles by the glass.
            </p>
          </article>
          <article
            data-ember-reveal
            className="ember-private-dining-card relative overflow-hidden border border-[var(--theme-border,#c67c2f)]/25 bg-gradient-to-br from-[#2a160e] to-[var(--theme-bg-card,#11100e)] p-7 sm:p-10"
          >
            <Eyebrow>Private dining</Eyebrow>
            <h2 className="mt-5 max-w-xl text-3xl font-black uppercase leading-tight sm:text-5xl text-[var(--theme-text-primary,#f8f3eb)]">
              Your room. Your menu. Our fire.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--theme-text-secondary,#8f8479)]">
              A twelve-seat private room with dedicated service, custom tasting
              menus and curated pairings.
            </p>
            <a
              href="#reserve"
              className="mt-8 inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.15em] text-[var(--theme-accent-primary,#f0b35a)]"
            >
              Make an inquiry <Icon name="arrow" className="h-4 w-4" />
            </a>
          </article>
        </div>
      </section>

      <section
        id="reviews"
        className="border-y border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-surface,#11100e)] py-24 sm:py-28 transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="text-center" data-ember-reveal>
            <Eyebrow>Guest notes</Eyebrow>
            <h2 className="mt-5 text-4xl font-black uppercase tracking-[-0.04em] sm:text-6xl text-[var(--theme-text-primary,#f8f3eb)]">
              After the last course.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              [
                "The lighting, the steak, the service—every detail felt considered.",
                "Mara L.",
              ],
              [
                "A proper anniversary dinner. The ribeye and Barolo were flawless.",
                "Daniel R.",
              ],
              [
                "The best steakhouse room in the city, without any of the noise.",
                "Alex C.",
              ],
            ].map(([quote, name]) => (
              <blockquote
                key={name}
                data-ember-reveal
                className="border border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-card,#171512)] p-7 transition hover:border-[var(--theme-accent-primary,#d88932)]/50"
              >
                <Icon name="quote" className="h-7 w-7 text-[var(--theme-accent-secondary,#b87333)]" />
                <p className="mt-6 text-lg font-bold leading-8 text-[var(--theme-text-primary,#d8cfc5)]">
                  “{quote}”
                </p>
                <footer className="mt-7 border-t border-[var(--theme-border,#c67c2f)]/15 pt-4 text-[0.6rem] font-black uppercase tracking-[0.18em] text-[var(--theme-accent-primary,#d88932)]">
                  {name} · Ember guest
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-24 text-center sm:py-28">
        <img
          src={emberImages.hero}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-35"
        />
        <div className="ember-cta-scrim absolute inset-0 -z-10 bg-[var(--theme-bg-base,#070606)]/78" />
        <div className="mx-auto max-w-3xl px-5" data-ember-reveal>
          <p className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[var(--theme-border,#c67c2f)]/40 text-[var(--theme-accent-primary,#f0b35a)]">
            <Icon name="flame" />
          </p>
          <h2 className="mt-7 text-4xl font-black uppercase leading-[0.95] tracking-[-0.045em] sm:text-6xl text-[var(--theme-text-primary,#f8f3eb)]">
            Your evening begins at the ember.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[var(--theme-text-secondary,#a59b8f)]">
            Dinner nightly from 5 PM. Private dining and celebration menus
            available.
          </p>
          <a
            href="#reserve"
            className="mt-8 inline-flex items-center gap-3 bg-gradient-to-r from-[var(--theme-accent-secondary,#a85f29)] to-[var(--theme-accent-primary,#d88932)] px-8 py-4 text-xs font-black uppercase tracking-[0.16em] text-[var(--theme-accent-contrast,#ffffff)] transition hover:-translate-y-1"
          >
            Reserve table <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="border-t border-[var(--theme-border,#c67c2f)]/20 bg-[var(--theme-bg-base,#070606)] pb-28 pt-12 md:pb-12 transition-colors duration-300">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 text-sm sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] lg:px-14 xl:px-20">
          <div>
            <p className="text-xl font-black uppercase tracking-[0.16em] text-[var(--theme-text-primary,#f8f3eb)]">
              Ember
            </p>
            <p className="mt-3 max-w-sm leading-7 text-[var(--theme-text-muted,#746b62)]">
              Prime cuts, open fire and an intimate room made for unhurried
              evenings.
            </p>
          </div>
          <div>
            <p className="text-[0.6rem] font-black uppercase tracking-[0.18em] text-[var(--theme-accent-primary,#d88932)]">
              Visit
            </p>
            <p className="mt-3 leading-7 text-[var(--theme-text-secondary,#8f8479)]">
              19 Ashford Lane
              <br />
              New York, NY 10013
            </p>
          </div>
          <div>
            <p className="text-[0.6rem] font-black uppercase tracking-[0.18em] text-[var(--theme-accent-primary,#d88932)]">
              Hours
            </p>
            <p className="mt-3 leading-7 text-[var(--theme-text-secondary,#8f8479)]">
              Sun–Thu · 5–11 PM
              <br />
              Fri–Sat · 5 PM–12 AM
            </p>
          </div>
          <div>
            <p className="text-[0.6rem] font-black uppercase tracking-[0.18em] text-[var(--theme-accent-primary,#d88932)]">
              Connect
            </p>
            <p className="mt-3 leading-7 text-[var(--theme-text-secondary,#8f8479)]">
              (555) 017-7700
              <br />
              Instagram · Facebook
            </p>
            <Link
              to="/restaurant"
              className="mt-3 inline-block font-bold text-[var(--theme-accent-primary,#f0b35a)]"
            >
              ← Restaurant collection
            </Link>
          </div>
        </div>
      </footer>

    </main>
  );
}
