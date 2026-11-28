import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FlowPilotLogo } from './FlowPilotIcons'

interface LayoutProps {
  children: React.ReactNode
}

export function FlowPilotLayout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu and scroll to top on route change
  useEffect(() => {
    setMobileMenuOpen(false)
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])

  const basePath = location.pathname.startsWith('/flowpilot') ? '/flowpilot' : '/saas/flowpilot-crm'

  const navLinks = [
    { label: 'Features', href: `${basePath}/features`, sectionId: 'features' },
    { label: 'Benefits', href: `${basePath}/benefits`, sectionId: 'benefits' },
    { label: 'Integrations', href: `${basePath}/integrations`, sectionId: 'integrations' },
    { label: 'Pricing', href: `${basePath}/pricing`, sectionId: 'pricing' },
  ]

  const isHome = location.pathname === basePath || location.pathname === `${basePath}/`

  const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
    if (!isHome) return
    const target = document.getElementById(sectionId)
    if (target) {
      e.preventDefault()
      setMobileMenuOpen(false)
      const y = target.getBoundingClientRect().top + window.pageYOffset - 88
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <div className="flowpilot-theme min-h-screen font-sans flex flex-col">
      <style>{`
        /* ===================================================================== */
        /* FLOWPILOT DESIGN SYSTEM — LIGHT, DARK & THEME SELECTOR INTEGRATION    */
        /* ===================================================================== */
        .flowpilot-theme {
          --fp-bg: #f8fcfd;
          --fp-surface: #ffffff;
          --fp-surface-alt: #f1f8fa;
          --fp-card: #ffffff;
          --fp-card-muted: #f4fafc;
          --fp-border: rgba(14, 116, 144, 0.14);
          --fp-border-subtle: rgba(15, 23, 42, 0.08);

          --fp-text: #0f172a;
          --fp-text-secondary: #334155;
          --fp-text-muted: #64748b;

          --fp-accent: #0d9488;
          --fp-accent-hover: #0f766e;
          --fp-accent-light: #2dd4bf;
          --fp-accent-secondary: #0284c7;
          --fp-accent-fg: #ffffff;
          --fp-accent-soft: color-mix(in srgb, var(--fp-accent) 11%, transparent);
          --fp-accent-border: color-mix(in srgb, var(--fp-accent) 30%, transparent);
          --fp-accent-glow: color-mix(in srgb, var(--fp-accent) 26%, transparent);

          color-scheme: light;
          background-color: var(--fp-bg);
          color: var(--fp-text);
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        /* ThemeSelector Non-Original Accent Presets */
        :root[data-theme-preset]:not([data-theme-preset="original"]) .flowpilot-theme {
          --fp-accent: var(--theme-accent-primary, #0d9488);
          --fp-accent-hover: var(--theme-accent-primary-hover, #0f766e);
          --fp-accent-light: var(--theme-accent-secondary, #2dd4bf);
          --fp-accent-secondary: var(--theme-accent-secondary, #0284c7);
          --fp-accent-glow: var(--theme-accent-glow, rgba(13, 148, 136, 0.28));
        }

        /* ThemeSelector Custom / Immersive Background Modes (Light) */
        :root[data-theme-bg-mode="custom"] .flowpilot-theme,
        :root[data-theme-bg-immersive="true"] .flowpilot-theme {
          --fp-bg: var(--theme-bg-base, #f8fcfd);
          --fp-surface: var(--theme-bg-surface, #ffffff);
          --fp-surface-alt: var(--theme-bg-card, #f1f8fa);
          --fp-card: var(--theme-bg-surface, #ffffff);
          --fp-card-muted: var(--theme-bg-card, #f4fafc);
          --fp-border: var(--theme-border, rgba(14, 116, 144, 0.14));
          --fp-text: var(--theme-text-primary, #0f172a);
          --fp-text-secondary: var(--theme-text-primary, #334155);
          --fp-text-muted: var(--theme-text-muted, #64748b);
        }

        /* DARK MODE */
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme {
          --fp-bg: #070e14;
          --fp-surface: #0d1822;
          --fp-surface-alt: #10202d;
          --fp-card: #11212e;
          --fp-card-muted: #152838;
          --fp-border: rgba(148, 163, 184, 0.16);
          --fp-border-subtle: rgba(255, 255, 255, 0.08);

          --fp-text: #f1f5f9;
          --fp-text-secondary: #cbd5e1;
          --fp-text-muted: #94a3b8;

          --fp-accent: #14b8a6;
          --fp-accent-hover: #2dd4bf;
          --fp-accent-light: #5eead4;
          --fp-accent-secondary: #38bdf8;
          --fp-accent-fg: #041318;
          --fp-accent-soft: color-mix(in srgb, var(--fp-accent) 16%, transparent);
          --fp-accent-border: color-mix(in srgb, var(--fp-accent) 38%, transparent);
          --fp-accent-glow: color-mix(in srgb, var(--fp-accent) 32%, transparent);

          color-scheme: dark;
        }

        :root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .flowpilot-theme {
          --fp-accent: var(--theme-accent-primary, #14b8a6);
          --fp-accent-hover: var(--theme-accent-primary-hover, #2dd4bf);
          --fp-accent-light: var(--theme-accent-secondary, #5eead4);
          --fp-accent-secondary: var(--theme-accent-secondary, #38bdf8);
          --fp-accent-fg: #ffffff;
        }

        :root[data-theme-mood="dark"][data-theme-bg-mode="custom"] .flowpilot-theme,
        :root[data-theme-mood="dark"][data-theme-bg-immersive="true"] .flowpilot-theme {
          --fp-bg: var(--theme-bg-base, #070e14);
          --fp-surface: var(--theme-bg-surface, #0d1822);
          --fp-surface-alt: var(--theme-bg-card, #10202d);
          --fp-card: var(--theme-bg-card, #11212e);
          --fp-card-muted: var(--theme-bg-surface, #152838);
          --fp-border: var(--theme-border, rgba(148, 163, 184, 0.16));
        }

        /* Hero, Page Header & CTA Adaptive Gradients */
        .flowpilot-theme .fp-hero-bg {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--fp-accent) 10%, var(--fp-bg)) 0%,
            color-mix(in srgb, var(--fp-accent-secondary) 7%, var(--fp-bg)) 52%,
            var(--fp-bg) 100%
          );
        }

        .flowpilot-theme .fp-page-header {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--fp-accent) 11%, var(--fp-bg)) 0%,
            var(--fp-surface) 100%
          );
          border-bottom: 1px solid var(--fp-border);
        }

        .flowpilot-theme .fp-cta-bg {
          background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--fp-accent-secondary) 14%, var(--fp-surface)) 0%,
            color-mix(in srgb, var(--fp-accent) 16%, var(--fp-surface)) 50%,
            color-mix(in srgb, var(--fp-accent-secondary) 14%, var(--fp-surface)) 100%
          );
          border-bottom: 1px solid var(--fp-border);
        }

        .flowpilot-theme .fp-announcement {
          background: linear-gradient(90deg, var(--fp-accent-hover) 0%, var(--fp-accent) 50%, var(--fp-accent-secondary) 100%);
          color: #ffffff;
        }

        /* ThemeSelector-Aware Primary Accent Overrides across all FlowPilot pages */
        .flowpilot-theme .bg-\\[\\#0D9488\\] {
          background-color: var(--fp-accent) !important;
          color: var(--fp-accent-fg) !important;
        }
        .flowpilot-theme .hover\\:bg-\\[\\#0F766E\\]:hover {
          background-color: var(--fp-accent-hover) !important;
        }
        .flowpilot-theme .text-\\[\\#0D9488\\],
        .flowpilot-theme .text-teal-600,
        .flowpilot-theme .text-teal-700 {
          color: var(--fp-accent) !important;
        }
        .flowpilot-theme .hover\\:text-\\[\\#0D9488\\]:hover,
        .flowpilot-theme .hover\\:text-\\[\\#0F766E\\]:hover {
          color: var(--fp-accent-hover) !important;
        }
        .flowpilot-theme .border-\\[\\#0D9488\\],
        .flowpilot-theme .focus\\:border-\\[\\#0D9488\\]:focus {
          border-color: var(--fp-accent) !important;
        }
        .flowpilot-theme .accent-\\[\\#0D9488\\] {
          accent-color: var(--fp-accent) !important;
        }

        /* Soft accent badges & containers */
        .flowpilot-theme .bg-teal-50,
        .flowpilot-theme .bg-teal-50\\/70,
        .flowpilot-theme .bg-teal-50\\/50,
        .flowpilot-theme .bg-teal-50\\/20,
        .flowpilot-theme .bg-\\[\\#F0FDFA\\] {
          background-color: var(--fp-accent-soft) !important;
        }
        .flowpilot-theme .border-teal-100,
        .flowpilot-theme .border-teal-200,
        .flowpilot-theme .border-teal-200\\/60,
        .flowpilot-theme .border-teal-200\\/70,
        .flowpilot-theme .border-teal-300\\/80 {
          border-color: var(--fp-accent-border) !important;
        }

        /* Dark Mode Surface, Card, Border & Text Cascade for Subpages */
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-white,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-white\\/95,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-white\\/90,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-white\\/70 {
          background-color: var(--fp-surface) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-\\[\\#FAFDFF\\],
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-\\[\\#F8FDFF\\],
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-\\[\\#F8FAFC\\],
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-slate-50,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-slate-50\\/70,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-slate-50\\/50 {
          background-color: var(--fp-card-muted) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-slate-200 {
          background-color: rgba(255, 255, 255, 0.08) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .hover\\:bg-slate-50:hover,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .hover\\:bg-slate-100:hover,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .hover\\:bg-sky-50:hover {
          background-color: rgba(255, 255, 255, 0.07) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-gradient-to-b.from-\\[\\#F0FDFA\\],
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-gradient-to-br.from-\\[\\#FAFDFF\\] {
          background: linear-gradient(160deg, color-mix(in srgb, var(--fp-accent) 14%, var(--fp-card)) 0%, var(--fp-surface) 100%) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-gradient-to-r.from-\\[\\#E0F2FE\\] {
          background: linear-gradient(135deg, color-mix(in srgb, var(--fp-accent-secondary) 16%, var(--fp-card)) 0%, color-mix(in srgb, var(--fp-accent) 18%, var(--fp-card)) 100%) !important;
        }

        /* Dark Mode Typography */
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-slate-900,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-slate-800,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-\\[\\#0F172A\\],
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-teal-900,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-teal-800 {
          color: var(--fp-text) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-slate-700,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-slate-600 {
          color: var(--fp-text-secondary) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-slate-500,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-slate-400 {
          color: var(--fp-text-muted) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .hover\\:text-slate-900:hover {
          color: var(--fp-text) !important;
        }

        /* Dark Mode Borders & Status Tints */
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-sky-100,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-slate-200,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-slate-300,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .divide-slate-100 > * + * {
          border-color: var(--fp-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-amber-50,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-amber-50\\/70 {
          background-color: rgba(245, 158, 11, 0.14) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-amber-900,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-amber-800,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-amber-700 {
          color: #fcd34d !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-amber-100,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-amber-200,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-amber-300 {
          border-color: rgba(245, 158, 11, 0.32) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-sky-50,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-indigo-50 {
          background-color: rgba(56, 189, 248, 0.14) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-rose-50,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-rose-100 {
          background-color: rgba(244, 63, 94, 0.15) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-rose-700,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-rose-600 {
          color: #fda4af !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .border-rose-100 {
          border-color: rgba(244, 63, 94, 0.3) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-emerald-50,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-emerald-100,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .bg-teal-100 {
          background-color: rgba(20, 184, 166, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-emerald-800,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme .text-emerald-700 {
          color: #6ee7b7 !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme input,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme select,
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme textarea {
          background-color: var(--fp-bg) !important;
          color: var(--fp-text) !important;
          border-color: var(--fp-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .flowpilot-theme select option {
          background-color: #0d1822;
          color: #f1f5f9;
        }

        /* Animations */
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes fpFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .flowpilot-theme .animate-fade-in {
          animation: fpFadeIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Top Dismissible Announcement Bar */}
      {bannerVisible && (
        <div className="fp-announcement text-xs py-2 px-4 text-center font-medium tracking-wide relative">
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mr-2">
            New
          </span>
          <span>Introducing Context-Aware Automations — Cut 5+ hours of CRM admin weekly.</span>
          <Link to={`${basePath}/features`} className="ml-2 font-bold underline hover:opacity-85 transition">
            Explore Features →
          </Link>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white px-1.5 py-0.5 text-sm leading-none cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Header / Navigation (z-40 clears ShowcaseToolbar) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl shadow-md border-b'
            : 'backdrop-blur-sm border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled
            ? 'color-mix(in srgb, var(--fp-surface) 90%, transparent)'
            : 'color-mix(in srgb, var(--fp-bg) 80%, transparent)',
          borderColor: scrolled ? 'var(--fp-border)' : 'transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to={basePath} className="flex items-center gap-2 group">
            <FlowPilotLogo className="w-8 h-8 transition transform group-hover:scale-105" textClass="text-2xl" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="FlowPilot Navigation" className="hidden md:flex items-center space-x-8 text-sm font-medium text-[var(--fp-text-secondary)]">
            {navLinks.map((item) => {
              const active = location.pathname === item.href
              return (
                <Link
                  key={item.label}
                  to={isHome ? `#${item.sectionId}` : item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`transition-colors duration-200 hover:text-[var(--fp-accent)] relative py-1 ${
                    active ? 'text-[var(--fp-accent)] font-semibold' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--fp-accent)] rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to={`${basePath}/trial`}
              className="text-sm font-medium text-[var(--fp-text-secondary)] hover:text-[var(--fp-accent)] transition px-3 py-2"
            >
              Sign In
            </Link>
            <Link
              to={`${basePath}/trial`}
              id="header-get-started-btn"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-[var(--fp-accent-fg)] bg-[var(--fp-accent)] hover:bg-[var(--fp-accent-hover)] shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-[var(--fp-text)] hover:bg-[var(--fp-accent-soft)] focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-b shadow-xl px-4 pt-3 pb-6 space-y-2 animate-fade-in"
            style={{ backgroundColor: 'var(--fp-surface)', borderColor: 'var(--fp-border)' }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={isHome ? `#${item.sectionId}` : item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-[var(--fp-text)] hover:text-[var(--fp-accent)] hover:bg-[var(--fp-accent-soft)] transition"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-[var(--fp-border)] flex flex-col gap-2">
              <Link
                to={`${basePath}/trial`}
                className="w-full text-center py-2.5 text-sm font-medium text-[var(--fp-text)] border border-[var(--fp-border)] rounded-xl hover:bg-[var(--fp-accent-soft)] transition"
              >
                Sign In
              </Link>
              <Link
                to={`${basePath}/trial`}
                className="w-full text-center py-2.5 text-sm font-bold text-[var(--fp-accent-fg)] bg-[var(--fp-accent)] rounded-xl hover:bg-[var(--fp-accent-hover)] shadow-sm transition"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Site Footer (with bottom clearance for floating 100Web hub button) */}
      <footer
        className="border-t pt-16 pb-24 text-sm"
        style={{
          backgroundColor: 'var(--fp-surface)',
          borderColor: 'var(--fp-border)',
          color: 'var(--fp-text-secondary)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[var(--fp-border)]">
            {/* Brand column */}
            <div className="md:col-span-2 space-y-4">
              <Link to={basePath} className="inline-block">
                <FlowPilotLogo className="w-8 h-8" textClass="text-2xl" />
              </Link>
              <p className="text-[var(--fp-text-muted)] max-w-sm text-sm leading-relaxed">
                The Calmer CRM for sales teams. Turn scattered deal activity into prioritized actions,
                health signals, and smart automations without dashboard fatigue.
              </p>
              <div className="pt-2 text-xs text-[var(--fp-text-muted)] font-medium">
                140 Hudson Street, Suite 400, New York, NY 10014
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-bold text-[var(--fp-text)] text-xs uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-2.5">
                <li>
                  <Link to={`${basePath}/features`} className="hover:text-[var(--fp-accent)] transition">Features &amp; Flow</Link>
                </li>
                <li>
                  <Link to={`${basePath}/benefits`} className="hover:text-[var(--fp-accent)] transition">Benefits &amp; ROI</Link>
                </li>
                <li>
                  <Link to={`${basePath}/integrations`} className="hover:text-[var(--fp-accent)] transition">Integrations</Link>
                </li>
                <li>
                  <Link to={`${basePath}/pricing`} className="hover:text-[var(--fp-accent)] transition">Pricing Plans</Link>
                </li>
                <li>
                  <Link to={`${basePath}/trial`} className="hover:text-[var(--fp-accent)] transition">Interactive Sandbox</Link>
                </li>
              </ul>
            </div>

            {/* Resources & Security */}
            <div>
              <h4 className="font-bold text-[var(--fp-text)] text-xs uppercase tracking-wider mb-4">Resources &amp; Trust</h4>
              <ul className="space-y-2.5">
                <li>
                  <Link to={`${basePath}/benefits`} className="hover:text-[var(--fp-accent)] transition">ROI Calculator</Link>
                </li>
                <li>
                  <Link to={`${basePath}/integrations`} className="hover:text-[var(--fp-accent)] transition">CRM Overlay Guide</Link>
                </li>
                <li>
                  <Link to={`${basePath}/pricing`} className="hover:text-[var(--fp-accent)] transition">SOC-2 Type II Security</Link>
                </li>
                <li>
                  <Link to={`${basePath}/trial`} className="hover:text-[var(--fp-accent)] transition">Start 14-Day Trial</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--fp-text-muted)]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6">
              <Link to={basePath} className="hover:text-[var(--fp-text)] transition font-medium">Overview</Link>
              <Link to={`${basePath}/features`} className="hover:text-[var(--fp-text)] transition font-medium">Capabilities</Link>
              <Link to={`${basePath}/pricing`} className="hover:text-[var(--fp-text)] transition font-medium">Pricing</Link>
              <Link to={`${basePath}/trial`} className="hover:text-[var(--fp-text)] transition font-medium">Sandbox</Link>
            </div>

            {/* Social Icons & Top */}
            <div className="flex items-center gap-4 text-[var(--fp-text-muted)]">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[var(--fp-accent)] transition p-1" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[var(--fp-accent)] transition p-1" aria-label="X">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-2.5 py-1 rounded-full border border-[var(--fp-border)] hover:border-[var(--fp-accent)] hover:text-[var(--fp-text)] text-[11px] font-semibold transition cursor-pointer"
              >
                Top ↑
              </button>
              <span>© {new Date().getFullYear()} FlowPilot</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
