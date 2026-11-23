import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  Circle,
  Droplets,
  Leaf,
  Menu,
  Moon,
  TimerReset,
  Waves,
  Wind,
  X,
} from "lucide-react";
import { imageUrl } from "../../assets/optimized";

const navLinks = [
  ["Services", "#services"],
  ["Club", "#club"],
  ["Method", "#method"],
  ["Membership", "#membership"],
  ["Journal", "#journal"],
  ["Contact", "#contact"],
];

const observedSectionIds = [
  "home",
  ...navLinks.map(([, href]) => href.slice(1)),
];

const images = {
  hero: imageUrl("fitness/resetRecoveryClub/hero.webp"),
  lounge: imageUrl("fitness/resetRecoveryClub/recovery-lounge.webp"),
  mobility: imageUrl("fitness/resetRecoveryClub/mobility-studio.webp"),
  compression: imageUrl("fitness/resetRecoveryClub/compression-recovery.webp"),
  journal: imageUrl("fitness/resetRecoveryClub/journal.webp"),
  results: imageUrl("fitness/resetRecoveryClub/calm-results.webp"),
  cta: imageUrl("fitness/resetRecoveryClub/cta.webp"),
};

const services = [
  {
    title: "Mobility Reset",
    length: "45 min",
    text: "Guided movement and joint-focused mobility designed to restore range and improve control.",
    image: imageUrl("fitness/resetRecoveryClub/mobility-reset.webp"),
  },
  {
    title: "Assisted Stretch",
    length: "50 min",
    text: "Coach-supported stretching sessions for tight hips, shoulders, back, and daily tension.",
    image: imageUrl("fitness/resetRecoveryClub/assisted-stretch.webp"),
  },
  {
    title: "Compression Lounge",
    length: "30 min",
    text: "Relax with pneumatic compression designed to support recovery after training or long workdays.",
    image: imageUrl("fitness/resetRecoveryClub/compression-lounge.webp"),
  },
  {
    title: "Restoration Flow",
    length: "40 min",
    text: "Breath-led recovery, gentle movement, and downshift routines for calmer nervous system support.",
    image: imageUrl("fitness/resetRecoveryClub/restoration-flow.webp"),
  },
];

const methodSteps = [
  [
    "Scan",
    "Understand tightness, movement limits, routine stress, and training load.",
  ],
  [
    "Release",
    "Use mobility work, assisted stretching, and guided breathing to reduce unnecessary tension.",
  ],
  [
    "Restore",
    "Support circulation, downtime, and body awareness through recovery-focused sessions.",
  ],
  ["Return", "Leave with simple reset routines you can use between visits."],
];

const memberships = [
  {
    name: "First Reset",
    text: "For new members trying recovery support.",
    features: ["1 recovery session", "Movement check-in", "Reset guidance"],
  },
  {
    name: "Recovery Rhythm",
    text: "For people building a weekly recovery habit.",
    features: ["4 sessions/month", "Compression access", "Mobility routine"],
    popular: true,
  },
  {
    name: "Full Restore",
    text: "For consistent recovery and deeper support.",
    features: [
      "Unlimited lounge access",
      "Weekly assisted stretch",
      "Priority booking",
      "Monthly reset review",
    ],
  },
];

const journal = [
  [
    "How Mobility Supports Training Consistency",
    "Small mobility sessions can make your weekly movement feel more available and repeatable.",
  ],
  [
    "Building A Better Recovery Routine",
    "A calm plan for recovery days, compression, hydration, breathing, and simple reset habits.",
  ],
  [
    "Why Rest Days Need Structure",
    "Rest can feel more useful when it has gentle movement, quiet space, and clear intention.",
  ],
];

const results = [
  "More movement awareness",
  "Better recovery habits",
  "Less daily stiffness",
  "More consistency between workouts",
  "Calmer transition from stress to rest",
];

const testimonials = [
  [
    "“I finally have a mobility rhythm I can keep between workouts.”",
    "Nadia R.",
  ],
  [
    "“The compression lounge became my favorite post-training reset.”",
    "Marcus T.",
  ],
  [
    "“It feels quiet, premium, and genuinely easy to slow down here.”",
    "Leah S.",
  ],
];

function ResetButton({
  href,
  children,
  outline = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  outline?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-xs font-bold uppercase tracking-[0.16em] transition duration-300 hover:-translate-y-0.5 ${
        outline
          ? "reset-btn-outline border border-[#23313B]/14 bg-white/55 text-[#23313B] hover:border-[#75B7A6] hover:bg-white"
          : "reset-btn-solid bg-[#23313B] text-white shadow-[0_18px_44px_rgba(35,49,59,.18)] hover:bg-[#324552]"
      } ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function SectionHeading({
  label,
  title,
  text,
  light = false,
}: {
  label: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-4xl">
      <p
        className={`reset-heading-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.64rem] font-bold uppercase tracking-[0.2em] ${
          light ? "border-white/18 bg-white/10 text-white/75" : "border-[#C9D3D6] bg-white/70 text-[#536368]"
        }`}
      >
        <Waves className="reset-accent-icon h-3.5 w-3.5 text-[#5FA392]" />
        {label}
      </p>
      <h2
        className={`reset-heading-title mt-5 text-[clamp(2.15rem,4.4vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] ${
          light ? "reset-title-light text-white" : "reset-title-dark text-[#1C2830]"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`reset-heading-text mt-5 max-w-2xl text-base leading-8 md:text-lg ${
            light ? "reset-body-light text-white/68" : "reset-body-dark text-[#536368]"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

function TimerRing({ value }: { value: number }) {
  return (
    <div
      className="reset-timer-ring grid h-24 w-24 shrink-0 place-items-center rounded-full p-1"
      style={{
        background: `conic-gradient(var(--reset-accent, #75B7A6) ${value}%, var(--reset-ring-track, #DDE7EA) ${value}% 100%)`,
      }}
    >
      <div className="reset-timer-inner grid h-full w-full place-items-center rounded-full bg-white text-sm font-bold text-[#1C2830]">
        {value}%
      </div>
    </div>
  );
}

export function ResetRecoveryClub() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Lock body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMenuOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
    document.body.style.overflow = "";
  }, [menuOpen]);

  // Frame-debounced scroll spy
  useEffect(() => {
    const sectionIds = ["home", "services", "club", "method", "membership", "journal", "contact"];
    let rafId: number;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + 160;
        const windowHeight = window.innerHeight;
        const fullHeight = document.documentElement.scrollHeight;

        if (window.scrollY + windowHeight >= fullHeight - 80) {
          setActiveSection("contact");
          return;
        }

        for (let i = sectionIds.length - 1; i >= 0; i--) {
          const id = sectionIds[i];
          const el = document.getElementById(id);
          if (el) {
            const top = el.offsetTop;
            if (scrollPosition >= top) {
              setActiveSection(id);
              return;
            }
          }
        }
        if (window.scrollY < 200) {
          setActiveSection("home");
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main className="reset-recovery-site w-full max-w-full overflow-x-hidden bg-[#F4F7F6] text-[#1C2830]">
      <style>{`
        .reset-recovery-site {
          font-family: var(--site-font-body, "Inter", system-ui, sans-serif);
          text-rendering: optimizeLegibility;
          /* Core Brand Theme Tokens */
          --reset-accent: #5FA392;
          --reset-accent-hover: #4E9180;
          --reset-accent-sec: #2B665A;
          --reset-accent-soft: #E1EFEA;
          --reset-accent-glow: rgba(95, 163, 146, 0.24);
          --reset-contrast: #FFFFFF;
          --reset-cyan: #7DC3D2;
          --reset-ring-track: #DDE7EA;

          /* Surfaces - Nordic Spa-Tech Light Default */
          --reset-bg-base: #F4F7F6;
          --reset-bg-card: rgba(255, 255, 255, 0.84);
          --reset-bg-card-solid: #FFFFFF;
          --reset-bg-card-alt: #E9F0F0;
          --reset-bg-glass: rgba(255, 255, 255, 0.88);
          --reset-bg-frame: rgba(255, 255, 255, 0.72);
          --reset-bg-dark: #1E2C35;
          --reset-bg-dark-hover: #2C3E4A;

          /* Text & Line Tokens */
          --reset-text-primary: #1C2830;
          --reset-text-muted: #516268;
          --reset-text-faint: #74858B;
          --reset-border: rgba(28, 40, 48, 0.13);
          --reset-border-subtle: rgba(255, 255, 255, 0.82);

          /* Header */
          --reset-header-bg: rgba(255, 255, 255, 0.82);
          --reset-header-border: rgba(28, 40, 48, 0.10);
          --reset-header-text: #1C2830;
          --reset-header-link: #56686E;
          --reset-header-hover: #1C2830;
        }

        .reset-recovery-site h1,
        .reset-recovery-site h2,
        .reset-recovery-site h3 {
          font-family: var(--site-font-display, "Manrope", system-ui, sans-serif);
        }

        /* ------------------------------------------------------------ */
        /* DYNAMIC THEME PRESET ADAPTATION                              */
        /* ------------------------------------------------------------ */
        [data-theme-preset]:not([data-theme-preset="original"]) .reset-recovery-site,
        [data-theme-active="true"]:not([data-theme-preset="original"]) .reset-recovery-site {
          --reset-accent: var(--theme-accent-primary, #5FA392) !important;
          --reset-accent-hover: var(--theme-accent-primary-hover, #4E9180) !important;
          --reset-accent-sec: var(--theme-accent-secondary, #2B665A) !important;
          --reset-accent-soft: color-mix(in srgb, var(--theme-accent-primary, #5FA392) 15%, transparent) !important;
          --reset-accent-glow: var(--theme-accent-glow, rgba(95, 163, 146, 0.24)) !important;
          --reset-contrast: var(--theme-accent-contrast, #FFFFFF) !important;
        }

        /* ------------------------------------------------------------ */
        /* LIGHT MOOD - SERENE SPA RECOVERY SANCTUARY                   */
        /* ------------------------------------------------------------ */
        [data-theme-mood="light"] .reset-recovery-site,
        :root.light .reset-recovery-site,
        html.light .reset-recovery-site {
          --reset-bg-base: #F4F7F6 !important;
          --reset-bg-card: rgba(255, 255, 255, 0.88) !important;
          --reset-bg-card-solid: #FFFFFF !important;
          --reset-bg-card-alt: #E8EFEF !important;
          --reset-bg-glass: rgba(255, 255, 255, 0.90) !important;
          --reset-bg-frame: rgba(255, 255, 255, 0.78) !important;
          --reset-bg-dark: #1E2C35 !important;
          --reset-bg-dark-hover: #2C3E4A !important;
          --reset-accent-soft: #E1EFEA !important;
          --reset-ring-track: #DDE7EA !important;

          --reset-text-primary: #1C2830 !important;
          --reset-text-muted: #516268 !important;
          --reset-text-faint: #74858B !important;
          --reset-border: rgba(28, 40, 48, 0.13) !important;
          --reset-border-subtle: rgba(255, 255, 255, 0.88) !important;

          --reset-header-bg: rgba(255, 255, 255, 0.88) !important;
          --reset-header-border: rgba(28, 40, 48, 0.10) !important;
          --reset-header-text: #1C2830 !important;
          --reset-header-link: #516268 !important;
          --reset-header-hover: #1C2830 !important;

          background-color: var(--reset-bg-base) !important;
          color: var(--reset-text-primary) !important;
        }

        /* ------------------------------------------------------------ */
        /* DARK MOOD - DEEP NOCTURNAL RESTORATION SPA                   */
        /* ------------------------------------------------------------ */
        html.dark .reset-recovery-site,
        body.dark .reset-recovery-site,
        [data-theme-mood="dark"] .reset-recovery-site,
        :root[data-theme-mood="dark"] .reset-recovery-site,
        :root[data-theme-active="true"][data-theme-mood="dark"] .reset-recovery-site,
        :root.dark .reset-recovery-site {
          --reset-accent: #7CC2B0;
          --reset-accent-hover: #90D1C1;
          --reset-accent-sec: #94D4C3;
          --reset-accent-soft: rgba(124, 194, 176, 0.16) !important;
          --reset-ring-track: rgba(255, 255, 255, 0.12) !important;

          --reset-bg-base: #0A1115 !important;
          --reset-bg-card: rgba(17, 27, 34, 0.86) !important;
          --reset-bg-card-solid: #111B22 !important;
          --reset-bg-card-alt: #0E171D !important;
          --reset-bg-glass: rgba(13, 22, 28, 0.86) !important;
          --reset-bg-frame: rgba(20, 32, 40, 0.72) !important;
          --reset-bg-dark: #16252F !important;
          --reset-bg-dark-hover: #1E3240 !important;

          --reset-text-primary: #EDF4F5 !important;
          --reset-text-muted: #9AB0B7 !important;
          --reset-text-faint: #6F868E !important;
          --reset-border: rgba(255, 255, 255, 0.12) !important;
          --reset-border-subtle: rgba(255, 255, 255, 0.10) !important;

          --reset-header-bg: rgba(11, 18, 23, 0.88) !important;
          --reset-header-border: rgba(255, 255, 255, 0.11) !important;
          --reset-header-text: #EDF4F5 !important;
          --reset-header-link: #9AB0B7 !important;
          --reset-header-hover: #FFFFFF !important;

          background-color: var(--reset-bg-base) !important;
          color: var(--reset-text-primary) !important;
        }

        /* Ambient dark backdrop gradient */
        html.dark .reset-recovery-site .reset-ambient-bg,
        [data-theme-mood="dark"] .reset-recovery-site .reset-ambient-bg,
        :root.dark .reset-recovery-site .reset-ambient-bg {
          background: radial-gradient(circle at 18% 12%, rgba(124, 194, 176, 0.14), transparent 36%),
                      radial-gradient(circle at 86% 18%, rgba(125, 195, 210, 0.11), transparent 34%),
                      linear-gradient(180deg, #0A1115, #070C0F) !important;
        }

        /* ------------------------------------------------------------ */
        /* CUSTOM BACKGROUND MODE                                       */
        /* ------------------------------------------------------------ */
        [data-theme-bg-mode="custom"] .reset-recovery-site {
          --reset-bg-base: var(--theme-bg-base, #0A1115) !important;
          --reset-bg-card: var(--theme-bg-card, rgba(17, 27, 34, 0.86)) !important;
          --reset-bg-card-solid: var(--theme-bg-card, #111B22) !important;
          --reset-bg-card-alt: var(--theme-bg-surface, #0E171D) !important;
          --reset-bg-glass: var(--theme-bg-card, rgba(13, 22, 28, 0.86)) !important;
          --reset-bg-frame: var(--theme-bg-surface, rgba(20, 32, 40, 0.72)) !important;
          --reset-bg-dark: var(--theme-bg-surface, #16252F) !important;
          --reset-text-primary: var(--theme-text-primary, #EDF4F5) !important;
          --reset-text-muted: var(--theme-text-secondary, #9AB0B7) !important;
          --reset-border: var(--theme-border, rgba(255, 255, 255, 0.12)) !important;
          --reset-border-subtle: var(--theme-border, rgba(255, 255, 255, 0.10)) !important;
          background-color: var(--reset-bg-base) !important;
          color: var(--reset-text-primary) !important;
        }

        /* ------------------------------------------------------------ */
        /* SECTION & COMPONENT THEME HOOKS                              */
        /* ------------------------------------------------------------ */

        /* Buttons */
        .reset-recovery-site .reset-btn-solid {
          background-color: var(--reset-bg-dark) !important;
          color: #FFFFFF !important;
          box-shadow: 0 16px 36px rgba(28, 40, 48, 0.16) !important;
        }
        [data-theme-mood="dark"] .reset-recovery-site .reset-btn-solid,
        :root.dark .reset-recovery-site .reset-btn-solid,
        html.dark .reset-recovery-site .reset-btn-solid {
          background-color: var(--reset-accent) !important;
          color: #091115 !important;
          box-shadow: 0 16px 36px var(--reset-accent-glow) !important;
        }
        .reset-recovery-site .reset-btn-solid:hover {
          background-color: var(--reset-bg-dark-hover) !important;
        }
        [data-theme-mood="dark"] .reset-recovery-site .reset-btn-solid:hover,
        :root.dark .reset-recovery-site .reset-btn-solid:hover,
        html.dark .reset-recovery-site .reset-btn-solid:hover {
          background-color: var(--reset-accent-hover) !important;
        }
        .reset-recovery-site .reset-btn-outline {
          border-color: var(--reset-border) !important;
          color: var(--reset-text-primary) !important;
          background-color: var(--reset-bg-card) !important;
        }
        .reset-recovery-site .reset-btn-outline:hover {
          border-color: var(--reset-accent) !important;
          color: var(--reset-accent-sec) !important;
          background-color: var(--reset-bg-card-solid) !important;
        }

        /* Popular plan button contrast in both light & dark */
        .reset-recovery-site .reset-plan-popular .reset-btn-outline,
        .reset-recovery-site .reset-plan-popular .reset-btn-solid {
          background-color: var(--reset-accent) !important;
          border-color: transparent !important;
          color: #091115 !important;
        }
        .reset-recovery-site .reset-plan-popular .reset-btn-outline:hover,
        .reset-recovery-site .reset-plan-popular .reset-btn-solid:hover {
          background-color: var(--reset-accent-hover) !important;
          color: #091115 !important;
        }

        /* Header & Nav */
        .reset-recovery-site .reset-header-wrap {
          background-color: var(--reset-header-bg) !important;
          border-color: var(--reset-header-border) !important;
          --tw-ring-color: var(--reset-border) !important;
        }
        .reset-recovery-site .reset-logo-wrap:hover {
          background-color: var(--reset-accent-soft) !important;
        }
        .reset-recovery-site .reset-nav-box {
          background-color: var(--reset-bg-card-alt) !important;
          border-color: var(--reset-border) !important;
        }
        .reset-recovery-site .reset-logo-brand {
          color: var(--reset-header-text) !important;
        }
        .reset-recovery-site .reset-logo-sub {
          color: var(--reset-header-link) !important;
        }
        .reset-recovery-site .reset-logo-icon {
          background-color: var(--reset-accent-soft) !important;
          color: var(--reset-accent-sec) !important;
        }
        .reset-recovery-site .reset-nav-link {
          color: var(--reset-header-link) !important;
        }
        .reset-recovery-site .reset-nav-link:hover {
          color: var(--reset-header-hover) !important;
          background-color: var(--reset-bg-card-solid) !important;
        }
        .reset-recovery-site .reset-nav-active {
          background-color: var(--reset-bg-dark) !important;
          color: #FFFFFF !important;
        }
        [data-theme-mood="dark"] .reset-recovery-site .reset-nav-active,
        :root.dark .reset-recovery-site .reset-nav-active,
        html.dark .reset-recovery-site .reset-nav-active {
          background-color: var(--reset-accent) !important;
          color: #091115 !important;
        }
        .reset-recovery-site .reset-header-cta {
          background-color: var(--reset-accent) !important;
          color: #FFFFFF !important;
        }
        [data-theme-mood="dark"] .reset-recovery-site .reset-header-cta,
        :root.dark .reset-recovery-site .reset-header-cta,
        html.dark .reset-recovery-site .reset-header-cta {
          color: #091115 !important;
        }
        .reset-recovery-site .reset-header-cta:hover {
          background-color: var(--reset-accent-hover) !important;
        }
        .reset-recovery-site .reset-menu-btn {
          border-color: var(--reset-border) !important;
          background-color: var(--reset-bg-card) !important;
          color: var(--reset-header-text) !important;
        }
        .reset-recovery-site .reset-mobile-menu {
          background-color: var(--reset-bg-card-solid) !important;
          border-color: var(--reset-border) !important;
          --tw-ring-color: var(--reset-border) !important;
        }

        /* Global semantic tokens inside Reset Recovery */
        .reset-recovery-site .reset-heading-pill {
          background-color: var(--reset-bg-card) !important;
          border-color: var(--reset-border) !important;
          color: var(--reset-text-muted) !important;
        }
        .reset-recovery-site .reset-accent-icon {
          color: var(--reset-accent) !important;
        }
        .reset-recovery-site .reset-accent-pill {
          background-color: var(--reset-accent-soft) !important;
          color: var(--reset-accent-sec) !important;
        }
        .reset-recovery-site .reset-accent-text {
          color: var(--reset-accent-sec) !important;
        }
        .reset-recovery-site .reset-title-dark,
        .reset-recovery-site .reset-ink {
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-body-dark,
        .reset-recovery-site .reset-muted {
          color: var(--reset-text-muted) !important;
        }
        .reset-recovery-site .reset-faint {
          color: var(--reset-text-faint) !important;
        }
        .reset-recovery-site .reset-surface-card {
          background-color: var(--reset-bg-card) !important;
          border-color: var(--reset-border) !important;
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-glass-panel {
          background-color: var(--reset-bg-glass) !important;
          border-color: var(--reset-border) !important;
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-photo-frame {
          background-color: var(--reset-bg-frame) !important;
          border-color: var(--reset-border) !important;
        }
        .reset-recovery-site .reset-chip {
          background-color: var(--reset-bg-glass) !important;
          border-color: var(--reset-border) !important;
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-step-badge {
          background-color: var(--reset-accent-soft) !important;
          color: var(--reset-accent-sec) !important;
        }
        .reset-recovery-site .reset-timer-inner {
          background-color: var(--reset-bg-card-solid) !important;
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-bar-track {
          background-color: var(--reset-ring-track) !important;
        }
        .reset-recovery-site .reset-bar-fill {
          background-color: var(--reset-accent) !important;
        }
        .reset-recovery-site .reset-divider {
          border-color: var(--reset-border) !important;
        }

        /* Hero */
        .reset-recovery-site .reset-hero-card {
          background-color: var(--reset-bg-card) !important;
          border-color: var(--reset-border) !important;
        }
        .reset-recovery-site .reset-hero-title {
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-hero-emphasis {
          color: var(--reset-accent-sec) !important;
        }
        .reset-recovery-site .reset-hero-desc {
          color: var(--reset-text-muted) !important;
        }
        .reset-recovery-site .reset-hero-stat {
          background-color: var(--reset-bg-card) !important;
          border-color: var(--reset-border) !important;
        }

        /* Sections */
        .reset-recovery-site .reset-section-services {
          background-color: transparent !important;
        }
        .reset-recovery-site .reset-service-card,
        .reset-recovery-site .reset-method-box,
        .reset-recovery-site .reset-mobility-card,
        .reset-recovery-site .reset-journal-card,
        .reset-recovery-site .reset-plan-card,
        .reset-recovery-site .reset-testi-card,
        .reset-recovery-site .reset-contact-card {
          background-color: var(--reset-bg-card) !important;
          border-color: var(--reset-border) !important;
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-service-title,
        .reset-recovery-site .reset-method-title,
        .reset-recovery-site .reset-journal-title {
          color: var(--reset-text-primary) !important;
        }
        .reset-recovery-site .reset-service-desc,
        .reset-recovery-site .reset-method-desc,
        .reset-recovery-site .reset-journal-desc {
          color: var(--reset-text-muted) !important;
        }
        .reset-recovery-site .reset-section-club,
        .reset-recovery-site .reset-section-mobility,
        .reset-recovery-site .reset-section-journal,
        .reset-recovery-site .reset-section-results {
          background-color: var(--reset-bg-card-alt) !important;
        }
        .reset-recovery-site .reset-method-step {
          background-color: var(--reset-bg-card-alt) !important;
          border-color: var(--reset-border) !important;
        }
        .reset-recovery-site .reset-plan-popular {
          border-color: var(--reset-accent) !important;
          background-color: var(--reset-bg-dark) !important;
          color: #FFFFFF !important;
        }
        .reset-recovery-site .reset-footer {
          border-color: var(--reset-border) !important;
        }
        .reset-recovery-site .reset-footer-link {
          color: var(--reset-text-muted) !important;
        }
        .reset-recovery-site .reset-footer-link:hover {
          color: var(--reset-accent-sec) !important;
        }
        .reset-recovery-site .reset-social-btn {
          border-color: var(--reset-border) !important;
          color: var(--reset-text-muted) !important;
        }
        .reset-recovery-site .reset-social-btn:hover {
          border-color: var(--reset-accent) !important;
          color: var(--reset-accent-sec) !important;
        }
      `}</style>
      <div className="reset-ambient-bg pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_18%_14%,rgba(117,183,166,.22),transparent_30%),radial-gradient(circle_at_85%_18%,rgba(125,195,210,.2),transparent_30%),linear-gradient(180deg,#F6F8F7,#EAF1F2)] opacity-85" />

      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="reset-header-wrap mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/82 px-4 py-2.5 shadow-[0_20px_60px_rgba(28,40,48,.10)] ring-1 ring-[#C9D3D6]/50 backdrop-blur-2xl">
          <a
            href="#home"
            className="reset-logo-wrap flex items-center gap-3 rounded-full py-1 pr-3 transition"
            aria-label="Reset Recovery Club home"
          >
            <span className="reset-logo-icon grid h-10 w-10 place-items-center rounded-full bg-[#E1EFEA] text-[#2B665A]">
              <Leaf className="h-5 w-5" />
            </span>
            <span>
              <span className="reset-logo-brand block text-sm font-semibold tracking-[-0.015em]">
                Reset Recovery Club
              </span>
              <span className="reset-logo-sub mt-0.5 hidden text-[0.56rem] font-bold uppercase tracking-[0.2em] text-[#74858B] sm:block">
                Spa-tech recovery
              </span>
            </span>
          </a>

          <nav
            className="reset-nav-box hidden rounded-full border border-[#C9D3D6]/70 bg-[#E9F0F0] p-1 lg:flex"
            aria-label="Reset navigation"
          >
            {navLinks.map(([label, href]) => {
              const active = activeSection === href.slice(1);
              return (
                <a
                  key={label}
                  href={href}
                  aria-current={active ? "location" : undefined}
                  className={`reset-nav-link rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${active ? "reset-nav-active active bg-[#1E2C35] text-white shadow-sm" : "text-[#56686E] hover:bg-white hover:text-[#1C2830]"}`}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="reset-header-cta rounded-full bg-[#5FA392] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.13em] text-white shadow-[0_14px_32px_rgba(95,163,146,.28)] transition hover:-translate-y-0.5 hover:bg-[#4E9180]"
            >
              Book A Reset
            </a>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="reset-menu-btn grid h-10 w-10 place-items-center rounded-full border border-[#C9D3D6] bg-white/75 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Backdrop & Sheet */}
        {menuOpen && (
          <>
            <div
              className="fixed inset-0 top-[4.75rem] z-40 bg-black/50 backdrop-blur-xs lg:hidden"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <nav
              id="mobile-navigation"
              className="reset-mobile-menu fixed inset-x-4 top-[4.75rem] z-50 max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-[2rem] border border-white/70 bg-white/98 p-4 shadow-2xl ring-1 ring-[#C9D3D6]/60 backdrop-blur-2xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map(([label, href]) => {
                  const active = activeSection === href.slice(1);
                  return (
                    <a
                      key={label}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "location" : undefined}
                      className={`reset-nav-link flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold uppercase tracking-[0.11em] transition ${
                        active
                          ? "reset-nav-active active bg-[#1E2C35] text-white shadow-sm"
                          : "text-[#56686E] hover:bg-[#EDF4F3] hover:text-[#1C2830]"
                      }`}
                    >
                      <span>{label}</span>
                      <span className="text-xs opacity-60">→</span>
                    </a>
                  );
                })}
              </div>
            </nav>
          </>
        )}
      </header>

      <section
        id="home"
        className="relative z-10 scroll-mt-28 px-5 pb-20 pt-28 lg:px-10 lg:pb-24 lg:pt-36"
      >
        <div className="mx-auto grid max-w-[94rem] gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="reset-heading-pill inline-flex items-center gap-2.5 rounded-full border border-[#C9D3D6] bg-white/80 px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#516268] backdrop-blur">
                <Wind className="reset-accent-icon h-3.5 w-3.5 text-[#5FA392]" />
                Mobility · Recovery · Restoration
              </p>
              <span className="reset-accent-pill inline-flex items-center gap-2 rounded-full bg-[#E1EFEA] px-3.5 py-2 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#2B665A]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                Low-sensory club
              </span>
            </div>

            <h1 className="reset-hero-title mt-7 max-w-2xl text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#1C2830]">
              Recovery that feels{" "}
              <span className="reset-hero-emphasis text-[#2B665A]">quiet, guided,</span>{" "}
              and easy to repeat.
            </h1>

            <p className="reset-hero-desc mt-6 max-w-xl text-base leading-8 text-[#516268] sm:text-lg">
              Reset Recovery Club blends assisted stretching, mobility work,
              pneumatic compression, and breath-led restoration inside a calm
              Nordic sanctuary built for better daily movement.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ResetButton href="#contact">Book Your First Reset</ResetButton>
              <ResetButton href="#services" outline>
                Explore Services
              </ResetButton>
            </div>

            {/* Minimal Architectural Telemetry Strip */}
            <div className="reset-divider mt-10 grid grid-cols-3 gap-4 border-t border-[#C9D3D6]/70 pt-7">
              {[
                ["30–50m", "Guided sessions"],
                ["04", "Private suites"],
                ["Low", "Light & sound"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="reset-ink text-2xl font-semibold tracking-[-0.02em] text-[#1C2830] sm:text-3xl">
                    {value}
                  </p>
                  <p className="reset-faint mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#74858B]">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Subtle Dual Ritual Highlights */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                [Waves, "Arrive quietly", "A softer transition from training, travel, or work."],
                [Moon, "Downshift tension", "Breath-led pacing settles your body before deeper work."],
              ].map(([Icon, title, text]) => {
                const CardIcon = Icon as typeof Waves;
                return (
                  <div
                    key={title as string}
                    className="reset-surface-card flex items-start gap-3.5 rounded-[1.4rem] border border-white/80 bg-white/75 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-0.5"
                  >
                    <span className="reset-step-badge grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E1EFEA] text-[#2B665A]">
                      <CardIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="reset-ink text-sm font-semibold text-[#1C2830]">
                        {title as string}
                      </p>
                      <p className="reset-muted mt-1 text-xs leading-5 text-[#516268]">
                        {text as string}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Architectural Showcase Frame */}
          <div className="reset-photo-frame relative min-h-[34rem] overflow-hidden rounded-[2.6rem] border border-white/80 bg-white/60 p-3 shadow-[0_32px_90px_rgba(28,40,48,.14)] backdrop-blur sm:min-h-[42rem]">
            <div className="relative h-full min-h-[32.5rem] w-full overflow-hidden rounded-[2.1rem] sm:min-h-[40.5rem]">
              <img
                src={images.hero}
                alt="Reset Recovery Club serene recovery room"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1419]/82 via-[#0B1419]/16 to-[#0B1419]/12" />

              {/* Top Minimal Status Pills */}
              <div className="absolute left-5 right-5 top-5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0C151B]/60 px-3.5 py-2 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#7CC2B0]" />
                  Quiet Lounge Active
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["Stretch", "Compression", "Mobility"].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/25 bg-[#0C151B]/48 px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Unified Floating Bottom Dock */}
              <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-[1.15fr_0.85fr] sm:items-stretch">
                <div className="reset-glass-panel rounded-[1.6rem] border border-white/30 bg-white/88 p-5 shadow-xl backdrop-blur-xl">
                  <p className="reset-accent-text text-[0.6rem] font-bold uppercase tracking-[0.18em] text-[#2B665A]">
                    First reset path
                  </p>
                  <div className="mt-3.5 grid gap-2.5">
                    {[
                      ["01", "Movement check-in"],
                      ["02", "Mobility or stretch"],
                      ["03", "At-home reset cue"],
                    ].map(([number, label]) => (
                      <div key={label} className="flex items-center gap-3">
                        <span className="reset-step-badge grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#E1EFEA] text-[0.65rem] font-bold text-[#2B665A]">
                          {number}
                        </span>
                        <span className="reset-ink text-sm font-semibold text-[#1C2830]">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[1.6rem] border border-white/20 bg-[#132028]/88 p-5 text-white shadow-xl backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#94D4C3]">
                        Lounge mode
                      </p>
                      <p className="mt-1.5 text-2xl font-semibold leading-none tracking-[-0.02em]">
                        04:00
                      </p>
                      <p className="mt-1 text-xs text-white/65">arrival buffer</p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#7CC2B0]/20 text-[#94D4C3] ring-4 ring-white/10">
                      <TimerReset className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                      <span className="block h-full w-2/3 rounded-full bg-[#7CC2B0]" />
                    </div>
                    <p className="mt-2 text-[0.62rem] font-medium text-white/55">
                      Warm tea · Quiet breathwork
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Protocol Strip */}
        <div className="mx-auto mt-8 grid max-w-[94rem] gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Arrive quietly",
            "Assess movement",
            "Downshift tension",
            "Return with ease",
          ].map((step, index) => (
            <div
              key={step}
              className="reset-surface-card flex items-center justify-between rounded-[1.4rem] border border-white/75 bg-white/72 px-5 py-4 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5"
            >
              <div>
                <p className="reset-accent-text text-[0.58rem] font-bold uppercase tracking-[0.18em] text-[#2B665A]">
                  Protocol 0{index + 1}
                </p>
                <p className="reset-ink mt-1.5 text-base font-semibold tracking-[-0.01em] text-[#1C2830]">
                  {step}
                </p>
              </div>
              <span className="reset-step-badge grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </section>
      <section
        id="services"
        className="reset-section-services relative z-10 scroll-mt-28 px-5 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto grid max-w-[94rem] gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
          <div className="sticky top-28">
            <SectionHeading
              label="Recovery services"
              title="Choose Your Reset"
              text="A treatment menu for different kinds of tension, fatigue, and downtime needs."
            />
          </div>
          <div className="grid gap-5">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="reset-service-card group grid overflow-hidden rounded-[2.2rem] border border-white/70 bg-white/58 p-3 shadow-sm backdrop-blur transition duration-500 hover:-translate-y-1 hover:shadow-2xl sm:grid-cols-[14rem_1fr]"
              >
                <div className="relative min-h-64 overflow-hidden rounded-[1.7rem] sm:min-h-0">
                  <img
                    src={service.image}
                    alt={`${service.title} service`}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#23313B]/68 via-transparent to-transparent" />
                  <span className="reset-glass-panel absolute left-4 top-4 rounded-full border px-4 py-2 text-[0.58rem] font-bold uppercase tracking-[0.13em] backdrop-blur">
                    {service.length}
                  </span>
                </div>
                <div className="flex flex-col justify-between p-5 sm:p-7">
                  <div>
                    <p className="reset-accent-text text-[0.58rem] font-bold uppercase tracking-[0.18em] text-[#5FA392]">
                      Treatment {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="reset-service-title mt-4 text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="reset-service-desc mt-3 text-sm leading-7 text-[#516268]">
                      {service.text}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="reset-accent-text mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#2B665A]"
                  >
                    View Service <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="club"
        className="reset-section-club relative z-10 scroll-mt-28 bg-[#EAF1F2] px-5 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto grid max-w-[94rem] gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div className="reset-photo-frame relative min-h-[42rem] overflow-hidden rounded-[3rem] border border-white bg-white/45 p-3 shadow-xl">
            <img
              src={images.lounge}
              alt="Reset Recovery Club lounge"
              className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-[2.5rem] object-cover"
            />
            <div className="absolute inset-3 rounded-[2.5rem] bg-gradient-to-t from-[#0B1419]/72 via-transparent to-transparent" />
            <div className="reset-glass-panel absolute bottom-8 left-8 right-8 max-w-lg rounded-[1.8rem] border p-6 backdrop-blur-xl sm:right-auto">
              <p className="reset-accent-text text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#2B665A]">
                Club experience
              </p>
              <p className="reset-ink mt-3 text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">
                A quiet space before your comeback.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading
              label="Club Experience"
              title="A Quiet Space Built For Your Comeback"
              text="Calm recovery rooms, soft lighting, premium recovery equipment, guided support, and space to slow down before returning to training or daily life."
            />
            <div className="mt-9 flex flex-wrap gap-3">
              {[
                "Recovery Lounge",
                "Stretch Tables",
                "Compression Chairs",
                "Calm Reset Rooms",
              ].map((chip) => (
                <span
                  key={chip}
                  className="reset-chip rounded-full border border-[#C9D3D6] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="method"
        className="reset-section-method relative z-10 scroll-mt-28 px-5 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-[94rem]">
          <SectionHeading label="Treatment pathway" title="The Reset Method" />
          <div className="reset-method-box mt-12 rounded-[2.5rem] border border-white/70 bg-white/48 p-4 shadow-sm backdrop-blur">
            <div className="grid gap-4 lg:grid-cols-4">
              {methodSteps.map(([title, text], index) => (
                <article
                  key={title}
                  className="reset-method-step relative rounded-[2rem] border border-[#C9D3D6]/70 bg-[#F8FAF9] p-6"
                >
                  {index < methodSteps.length - 1 && (
                    <span className="absolute right-[-1.2rem] top-1/2 hidden h-px w-8 bg-[#AFC5C4] lg:block" />
                  )}
                  <span className="reset-step-badge grid h-14 w-14 place-items-center rounded-full bg-[#E1EFEA] text-sm font-bold text-[#2B665A]">
                    0{index + 1}
                  </span>
                  <h3 className="reset-method-title mt-9 text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">
                    {title}
                  </h3>
                  <p className="reset-method-desc mt-3 text-sm leading-7 text-[#516268]">
                    {text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="reset-section-mobility relative z-10 bg-[#EAF1F2] px-5 py-16 sm:py-20 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[94rem] gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-12">
          <div>
            <SectionHeading
              label="Mobility Studio"
              title="Move Better Without Forcing It"
              text="Mobility sessions focus on controlled range, joint comfort, posture awareness, and movement quality. The goal is not intensity. The goal is better access, better control, and smoother movement."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                {
                  title: "Joint Range",
                  desc: "Active, gentle mobility routines to open hips, shoulders, and spine without forced strain.",
                },
                {
                  title: "Movement Control",
                  desc: "Neuromuscular cues that build smooth joint stability, coordination, and alignment.",
                },
                {
                  title: "Everyday Ease",
                  desc: "Downshift chronic tightness so daily work, lifting, and training feel effortless.",
                },
              ].map(({ title, desc }, index) => (
                <div
                  key={title}
                  className="reset-mobility-card rounded-[1.6rem] border border-white/80 bg-white/70 p-5 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:bg-white sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="reset-step-badge grid h-10 w-10 place-items-center rounded-full bg-[#E1EFEA] text-[#2B665A]">
                      <Circle className="reset-accent-icon h-4 w-4 fill-current" />
                    </span>
                    <span className="reset-faint text-[0.58rem] font-bold uppercase tracking-[0.16em]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="reset-ink mt-4 text-lg font-semibold tracking-[-0.015em]">
                    {title}
                  </p>
                  <p className="reset-muted mt-2 text-xs leading-5">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="reset-photo-frame relative min-h-[22rem] overflow-hidden rounded-[2.4rem] border border-white bg-white/45 p-2.5 shadow-xl sm:min-h-[28rem] sm:rounded-[2.8rem] sm:p-3 lg:min-h-[40rem]">
            <img
              src={images.mobility}
              alt="Mobility studio session"
              className="absolute inset-2.5 h-[calc(100%-1.25rem)] w-[calc(100%-1.25rem)] rounded-[2rem] object-cover sm:inset-3 sm:h-[calc(100%-1.5rem)] sm:w-[calc(100%-1.5rem)] sm:rounded-[2.4rem]"
            />
            <div className="absolute inset-2.5 rounded-[2rem] bg-gradient-to-t from-[#0B1419]/75 via-[#0B1419]/20 to-transparent sm:inset-3 sm:rounded-[2.4rem]" />

            <div className="absolute left-5 right-5 top-5 flex flex-wrap gap-2 sm:left-6 sm:right-6 sm:top-6">
              <span className="reset-glass-panel rounded-full border px-3.5 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] shadow-sm backdrop-blur">
                Low impact
              </span>
              <span className="reset-glass-panel rounded-full border px-3.5 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] shadow-sm backdrop-blur">
                Breath-synchronized
              </span>
            </div>

            <div className="reset-glass-panel absolute bottom-5 left-5 right-5 rounded-[1.6rem] border p-4 shadow-xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="reset-accent-text text-[0.6rem] font-bold uppercase tracking-[0.18em]">
                    Movement focus
                  </p>
                  <p className="reset-ink mt-1 text-lg font-semibold tracking-[-0.015em] sm:text-2xl">
                    Controlled Range & Joint Flow
                  </p>
                </div>
                <span className="reset-step-badge grid h-10 w-10 shrink-0 place-items-center rounded-full">
                  <Leaf className="h-5 w-5" />
                </span>
              </div>
              <div className="reset-divider reset-muted mt-3 flex items-center gap-2 border-t pt-3 text-xs sm:mt-4">
                <span className="reset-bar-fill h-2 w-2 rounded-full" />
                <span>Zero forced stretches • Guided tempo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[94rem] gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div className="reset-photo-frame relative min-h-[40rem] overflow-hidden rounded-[2.7rem] border p-3">
            <img
              src={images.compression}
              alt="Compression recovery tech lounge"
              className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-[2.3rem] object-cover"
            />
            <div className="absolute inset-3 rounded-[2.3rem] bg-gradient-to-t from-[#0B1419]/68 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 grid gap-3 sm:grid-cols-2">
              <div className="reset-glass-panel rounded-[1.5rem] border p-5 backdrop-blur-xl">
                <p className="reset-accent-text text-xs font-bold uppercase tracking-[0.17em]">
                  Session timer
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <TimerRing value={72} />
                  <div>
                    <p className="reset-ink text-3xl font-semibold tracking-[-0.02em]">
                      18:00
                    </p>
                    <p className="reset-muted text-sm">remaining</p>
                  </div>
                </div>
              </div>
              <div className="reset-glass-panel rounded-[1.5rem] border p-5 backdrop-blur-xl">
                <p className="reset-accent-text text-xs font-bold uppercase tracking-[0.17em]">
                  Recovery level
                </p>
                {[68, 84, 52].map((bar, index) => (
                  <span
                    key={index}
                    className="reset-bar-track mt-4 block h-2 rounded-full"
                  >
                    <span
                      className="reset-bar-fill block h-full rounded-full"
                      style={{ width: `${bar}%` }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div>
            <SectionHeading
              label="Compression + Recovery Tech"
              title="Recovery Tech In A Calm Setting"
              text="Compression sessions, quiet lounge seating, hydration support, and warm/cool inspired recovery cues inside a space that still feels peaceful."
            />
            <div className="mt-9 grid gap-3">
              {[
                "Compression sessions",
                "Quiet lounge seating",
                "Hydration station",
                "Recovery timer UI",
              ].map((item) => (
                <div
                  key={item}
                  className="reset-surface-card flex items-center gap-3 rounded-2xl border p-4"
                >
                  <Droplets className="reset-accent-icon h-5 w-5" />
                  <span className="reset-ink font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="journal"
        className="reset-section-journal relative z-10 scroll-mt-28 bg-[#EAF1F2] px-5 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-[94rem]">
          <SectionHeading
            label="Restoration Journal"
            title="Small Resets That Add Up"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
            <div className="relative min-h-[36rem] overflow-hidden rounded-[2.5rem]">
              <img
                src={images.journal}
                alt="Reset Recovery editorial journal"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="grid gap-4">
              {journal.map(([title, text], index) => (
                <article
                  key={title}
                  className="reset-journal-card rounded-[2rem] border border-white/80 bg-white/62 p-6 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <p className="reset-accent-text text-[0.6rem] font-bold uppercase tracking-[0.18em]">
                    Journal 0{index + 1}
                  </p>
                  <h3 className="reset-journal-title mt-4 text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">
                    {title}
                  </h3>
                  <p className="reset-journal-desc mt-3 text-sm leading-7">
                    {text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="membership"
        className="relative z-10 scroll-mt-28 px-5 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-[94rem]">
          <SectionHeading
            label="Membership"
            title="Build Recovery Into Your Rhythm"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {memberships.map((plan) => (
              <article
                key={plan.name}
                className={`reset-plan-card rounded-[2.2rem] border p-7 ${plan.popular ? "reset-plan-popular border-[#75B7A6] bg-[#23313B] text-white shadow-[0_26px_80px_rgba(35,49,59,.2)] lg:-translate-y-4" : "border-white/80 bg-white/58"}`}
              >
                {plan.popular && (
                  <span className="rounded-full bg-[#75B7A6] px-4 py-2 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                  {plan.name}
                </h3>
                <p
                  className={`mt-4 text-sm leading-7 ${plan.popular ? "text-white/75" : "reset-muted"}`}
                >
                  {plan.text}
                </p>
                <div
                  className={`mt-8 grid gap-3 border-t pt-7 ${plan.popular ? "border-white/15" : "reset-divider"}`}
                >
                  {plan.features.map((feature) => (
                    <span
                      key={feature}
                      className="flex items-center gap-3 text-sm font-semibold"
                    >
                      <Check
                        className={`h-4 w-4 ${plan.popular ? "text-[#94D4C3]" : "reset-accent-icon"}`}
                      />
                      {feature}
                    </span>
                  ))}
                </div>
                <ResetButton
                  href="#contact"
                  outline={plan.popular}
                  className="mt-8 w-full"
                >
                  Choose {plan.name}
                </ResetButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reset-section-results relative z-10 bg-[#EAF1F2] px-5 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[94rem] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              label="Calm Results"
              title="Feel The Difference In Your Routine"
            />
            <div className="mt-10 grid gap-4">
              {results.map((item, index) => (
                <div
                  key={item}
                  className="reset-surface-card flex items-center gap-4 rounded-[1.5rem] border p-5"
                >
                  <span className="reset-step-badge grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold">
                    0{index + 1}
                  </span>
                  <p className="reset-ink font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[38rem] overflow-hidden rounded-[2.7rem]">
            <img
              src={images.results}
              alt="Calm recovery results"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[94rem]">
          <SectionHeading
            label="Member Notes"
            title="A Quiet Place To Return To"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map(([quote, name]) => (
              <blockquote
                key={name}
                className="reset-testi-card rounded-[2rem] border p-7"
              >
                <Moon className="reset-accent-icon h-6 w-6" />
                <p className="reset-ink mt-8 text-lg leading-8">{quote}</p>
                <footer className="reset-divider reset-accent-text mt-8 border-t pt-5 text-sm font-bold">
                  {name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 scroll-mt-28 px-5 py-24 lg:px-10 lg:py-32"
      >
        <div className="reset-contact-card mx-auto overflow-hidden rounded-[3rem] border border-white bg-white/50 shadow-[0_28px_90px_rgba(35,49,59,.13)] lg:grid lg:max-w-[94rem] lg:grid-cols-[1fr_.85fr]">
          <div className="p-8 sm:p-12 lg:p-16">
            <p className="reset-accent-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.2em]">
              <TimerReset className="h-4 w-4" />
              Begin again
            </p>
            <h2 className="reset-ink mt-7 text-[clamp(2.35rem,5.2vw,5.2rem)] font-semibold leading-[1.04] tracking-[-0.025em]">
              Give Your Body A Place To Reset.
            </h2>
            <p className="reset-muted mt-6 max-w-xl text-lg leading-8">
              Book a calm recovery session designed to help you slow down, move
              better, and return with more ease.
            </p>
            <ResetButton
              href="mailto:book@resetrecovery.example"
              className="mt-9"
            >
              Book A Reset
            </ResetButton>
          </div>
          <div className="relative min-h-[32rem]">
            <img
              src={images.cta}
              alt="Reset Recovery Club calming treatment room"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#23313B]/38 to-transparent" />
          </div>
        </div>
      </section>

      <footer className="reset-footer relative z-10 border-t border-[#C9D3D6] px-5 py-12 lg:px-10">
        <div className="mx-auto flex max-w-[94rem] flex-col justify-between gap-8 lg:flex-row lg:items-start">
          <div>
            <a
              href="#home"
              className="reset-ink text-lg font-semibold tracking-[-0.015em]"
            >
              Reset Recovery Club
            </a>
            <p className="reset-muted mt-4 max-w-sm text-sm leading-7">
              Mobility, recovery, and restoration for better daily movement.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="reset-footer-link text-xs font-bold uppercase tracking-[0.15em]"
              >
                {label}
              </a>
            ))}
          </div>
          <div>
            <p className="reset-faint text-[0.58rem] font-bold uppercase tracking-[0.18em]">
              Social
            </p>
            <div className="mt-3 flex gap-2">
              {["IG", "LI", "YT"].map((social) => (
                <a
                  key={social}
                  href="#contact"
                  aria-label={`${social} social placeholder`}
                  className="reset-social-btn grid h-10 w-10 place-items-center rounded-full border text-[0.6rem] font-bold transition"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="reset-faint mx-auto mt-10 max-w-[94rem] text-xs">
          © 2026 Reset Recovery Club. Sessions support wellness routines and do
          not replace medical care.
        </p>
      </footer>
    </main>
  );
}
