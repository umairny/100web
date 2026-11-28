import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SecureLayerLogo, Soc2Badge, Iso27001Badge, HipaaBadge } from './SecureLayerIcons'

interface SecureLayerLayoutProps {
  children: React.ReactNode
}

export function SecureLayerLayout({ children }: SecureLayerLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productDropdownOpen, setProductDropdownOpen] = useState(false)
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(true)
  const location = useLocation()

  useEffect(() => {
    setMobileMenuOpen(false)
    setProductDropdownOpen(false)
    setSolutionsDropdownOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  // Base path helper to support both /saas/securelayer and /securelayer
  const isShortPath = location.pathname.startsWith('/securelayer')
  const basePath = isShortPath ? '/securelayer' : '/saas/securelayer'

  return (
    <div className="securelayer-theme min-h-screen font-sans antialiased flex flex-col">
      <style>{`
        /* ===================================================================== */
        /* SECURELAYER THEME ENGINE — LIGHT, DARK & THEME SELECTOR SUPPORT       */
        /* ===================================================================== */
        .securelayer-theme {
          --sl-bg: #f8fafc;
          --sl-surface: #ffffff;
          --sl-surface-alt: #f1f5f9;
          --sl-card: #ffffff;
          --sl-border: rgba(15, 23, 42, 0.1);

          --sl-text: #0f172a;
          --sl-text-secondary: #334155;
          --sl-text-muted: #64748b;

          --sl-accent: #0284c7;
          --sl-accent-hover: #0369a1;
          --sl-accent-light: #38bdf8;
          --sl-accent-fg: #ffffff;
          --sl-accent-soft: color-mix(in srgb, var(--sl-accent) 11%, transparent);
          --sl-accent-border: color-mix(in srgb, var(--sl-accent) 30%, transparent);

          --sl-success: #10b981;
          --sl-success-hover: #059669;

          color-scheme: light;
          background-color: var(--sl-bg);
          color: var(--sl-text);
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        /* ThemeSelector Non-Original Accent Presets */
        :root[data-theme-preset]:not([data-theme-preset="original"]) .securelayer-theme {
          --sl-accent: var(--theme-accent-primary, #0284c7);
          --sl-accent-hover: var(--theme-accent-primary-hover, #0369a1);
          --sl-accent-light: var(--theme-accent-secondary, #38bdf8);
        }

        /* ThemeSelector Custom / Immersive Background Modes (Light) */
        :root[data-theme-bg-mode="custom"] .securelayer-theme,
        :root[data-theme-bg-immersive="true"] .securelayer-theme {
          --sl-bg: var(--theme-bg-base, #f8fafc);
          --sl-surface: var(--theme-bg-surface, #ffffff);
          --sl-surface-alt: var(--theme-bg-card, #f1f5f9);
          --sl-card: var(--theme-bg-surface, #ffffff);
          --sl-border: var(--theme-border, rgba(15, 23, 42, 0.1));
          --sl-text: var(--theme-text-primary, #0f172a);
          --sl-text-secondary: var(--theme-text-primary, #334155);
          --sl-text-muted: var(--theme-text-muted, #64748b);
        }

        /* DARK MODE */
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme {
          --sl-bg: #060c18;
          --sl-surface: #0c1526;
          --sl-surface-alt: #101c33;
          --sl-card: #111e36;
          --sl-border: rgba(148, 163, 184, 0.16);

          --sl-text: #f1f5f9;
          --sl-text-secondary: #cbd5e1;
          --sl-text-muted: #94a3b8;

          --sl-accent: #38bdf8;
          --sl-accent-hover: #0ea5e9;
          --sl-accent-light: #7dd3fc;
          --sl-accent-fg: #04131e;
          --sl-accent-soft: color-mix(in srgb, var(--sl-accent) 15%, transparent);
          --sl-accent-border: color-mix(in srgb, var(--sl-accent) 36%, transparent);

          color-scheme: dark;
        }

        :root[data-theme-mood="dark"][data-theme-preset]:not([data-theme-preset="original"]) .securelayer-theme {
          --sl-accent: var(--theme-accent-primary, #38bdf8);
          --sl-accent-hover: var(--theme-accent-primary-hover, #0ea5e9);
          --sl-accent-light: var(--theme-accent-secondary, #7dd3fc);
          --sl-accent-fg: #ffffff;
        }

        :root[data-theme-mood="dark"][data-theme-bg-mode="custom"] .securelayer-theme,
        :root[data-theme-mood="dark"][data-theme-bg-immersive="true"] .securelayer-theme {
          --sl-bg: var(--theme-bg-base, #060c18);
          --sl-surface: var(--theme-bg-surface, #0c1526);
          --sl-surface-alt: var(--theme-bg-card, #101c33);
          --sl-card: var(--theme-bg-card, #111e36);
          --sl-border: var(--theme-border, rgba(148, 163, 184, 0.16));
        }

        /* ThemeSelector-Aware Primary Accent Overrides across all SecureLayer pages */
        .securelayer-theme .bg-\\[\\#0284C7\\] {
          background-color: var(--sl-accent) !important;
          color: var(--sl-accent-fg) !important;
        }
        .securelayer-theme .hover\\:bg-\\[\\#0369A1\\]:hover {
          background-color: var(--sl-accent-hover) !important;
        }
        .securelayer-theme .text-\\[\\#0284C7\\] {
          color: var(--sl-accent) !important;
        }
        .securelayer-theme .hover\\:text-\\[\\#0284C7\\]:hover,
        .securelayer-theme .hover\\:text-\\[\\#0369A1\\]:hover {
          color: var(--sl-accent-hover) !important;
        }
        .securelayer-theme .border-\\[\\#0284C7\\],
        .securelayer-theme .hover\\:border-\\[\\#0284C7\\]:hover {
          border-color: var(--sl-accent) !important;
        }
        .securelayer-theme .bg-blue-50,
        .securelayer-theme .bg-blue-100,
        .securelayer-theme .bg-blue-100\\/80 {
          background-color: var(--sl-accent-soft) !important;
        }
        .securelayer-theme .border-blue-100,
        .securelayer-theme .border-blue-200 {
          border-color: var(--sl-accent-border) !important;
        }

        /* Adaptive Hero & Subpage Header Gradients */
        .securelayer-theme .bg-gradient-to-b.from-\\[\\#F0F9FF\\] {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--sl-accent) 11%, var(--sl-bg)) 0%,
            var(--sl-surface) 100%
          ) !important;
        }
        .securelayer-theme .bg-\\[\\#F0F9FF\\]\\/60 {
          background-color: var(--sl-surface-alt) !important;
        }

        /* Custom Background Surface Overrides (Light) */
        :root[data-theme-bg-mode="custom"] .securelayer-theme .bg-white,
        :root[data-theme-bg-immersive="true"] .securelayer-theme .bg-white {
          background-color: var(--sl-surface) !important;
        }
        :root[data-theme-bg-mode="custom"] .securelayer-theme .bg-\\[\\#F8FAFC\\],
        :root[data-theme-bg-immersive="true"] .securelayer-theme .bg-\\[\\#F8FAFC\\] {
          background-color: var(--sl-bg) !important;
        }

        /* Dark Mode Surface, Card, Text & Border Cascade */
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-white {
          background-color: var(--sl-surface) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-\\[\\#F8FAFC\\],
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-slate-50 {
          background-color: var(--sl-surface-alt) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-slate-200 {
          background-color: rgba(255, 255, 255, 0.08) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .hover\\:bg-slate-50:hover,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .hover\\:bg-slate-100:hover,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .hover\\:bg-blue-50:hover {
          background-color: rgba(255, 255, 255, 0.07) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-gradient-to-br.from-blue-50\\/70,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-gradient-to-br.from-purple-50\\/70,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-gradient-to-br.from-emerald-50\\/70 {
          background: linear-gradient(155deg, color-mix(in srgb, var(--sl-accent) 14%, var(--sl-card)) 0%, var(--sl-surface) 100%) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-\\[\\#0F172A\\],
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-slate-900,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-slate-800,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-blue-900 {
          color: var(--sl-text) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-slate-700,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-slate-600 {
          color: var(--sl-text-secondary) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-slate-500,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-slate-400 {
          color: var(--sl-text-muted) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .border-slate-100,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .border-slate-200,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .border-slate-200\\/70,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .border-slate-200\\/80,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .border-slate-300 {
          border-color: var(--sl-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-emerald-50,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-emerald-100 {
          background-color: rgba(16, 185, 129, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-emerald-800,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-emerald-700,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-\\[\\#059669\\] {
          color: #6ee7b7 !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-sky-50,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-cyan-50 {
          background-color: rgba(56, 189, 248, 0.16) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-purple-50,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .bg-purple-100 {
          background-color: rgba(139, 92, 246, 0.18) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-purple-800,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .text-\\[\\#7C3AED\\] {
          color: #c4b5fd !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme .border-purple-100 {
          border-color: rgba(139, 92, 246, 0.3) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme input,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme select,
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme textarea {
          background-color: var(--sl-bg) !important;
          color: var(--sl-text) !important;
          border-color: var(--sl-border) !important;
        }
        :is(html.dark, [data-theme-mood="dark"]) .securelayer-theme select option {
          background-color: #0c1526;
          color: #f1f5f9;
        }
      `}</style>

      {/* Top Dismissible Banner */}
      {bannerVisible && (
        <div
          className="text-xs font-semibold py-2 px-4 text-center relative"
          style={{ backgroundColor: 'var(--sl-accent)', color: 'var(--sl-accent-fg)' }}
        >
          <span>⚡ Accelerate SOC 2 Type II audit readiness by 70% with automated evidence collection.</span>{' '}
          <Link to={`${basePath}/trial`} className="underline hover:opacity-85 ml-1 font-bold">
            Start Free Trial &rarr;
          </Link>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 opacity-80 hover:opacity-100 px-1.5 py-0.5 text-sm leading-none cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Navbar (z-40 clears ShowcaseToolbar) */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b shadow-sm"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--sl-surface) 92%, transparent)',
          borderColor: 'var(--sl-border)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to={basePath} className="flex items-center gap-3 group">
            <SecureLayerLogo className="w-9 h-9 transition-transform group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-[var(--sl-text)]">
                Secure<span className="text-[var(--sl-accent)]">Layer</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-[var(--sl-text-muted)] -mt-1">
                Continuous Compliance
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="SecureLayer Navigation" className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[var(--sl-text-secondary)]">
            {/* Product Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductDropdownOpen(true)}
              onMouseLeave={() => setProductDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductDropdownOpen(!productDropdownOpen)}
                className="flex items-center gap-1 hover:text-[var(--sl-accent)] py-2 transition-colors cursor-pointer"
              >
                Product
                <svg className="w-4 h-4 text-[var(--sl-text-muted)]" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {productDropdownOpen && (
                <div
                  className="absolute top-full -left-4 w-72 rounded-2xl shadow-xl border p-3 grid gap-1"
                  style={{ backgroundColor: 'var(--sl-surface)', borderColor: 'var(--sl-border)' }}
                >
                  <Link
                    to={`${basePath}/features`}
                    className="p-3 rounded-xl hover:bg-[var(--sl-accent-soft)] transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--sl-accent-soft)] text-[var(--sl-accent)] flex items-center justify-center font-bold">
                      📡
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--sl-text)]">Continuous Monitoring</div>
                      <div className="text-xs text-[var(--sl-text-muted)]">Real-time cloud &amp; asset scanner</div>
                    </div>
                  </Link>

                  <Link
                    to={`${basePath}/features`}
                    className="p-3 rounded-xl hover:bg-[var(--sl-accent-soft)] transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 text-[#06B6D4] flex items-center justify-center font-bold">
                      📑
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--sl-text)]">Automated Evidence</div>
                      <div className="text-xs text-[var(--sl-text-muted)]">1-click collector for 100+ tools</div>
                    </div>
                  </Link>

                  <Link
                    to={`${basePath}/integrations`}
                    className="p-3 rounded-xl hover:bg-[var(--sl-accent-soft)] transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#10B981] flex items-center justify-center font-bold">
                      ⚡
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--sl-text)]">Integrations Ecosystem</div>
                      <div className="text-xs text-[var(--sl-text-muted)]">AWS, Azure, GCP, Okta, Jira</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setSolutionsDropdownOpen(true)}
              onMouseLeave={() => setSolutionsDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setSolutionsDropdownOpen(!solutionsDropdownOpen)}
                className="flex items-center gap-1 hover:text-[var(--sl-accent)] py-2 transition-colors cursor-pointer"
              >
                Solutions
                <svg className="w-4 h-4 text-[var(--sl-text-muted)]" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {solutionsDropdownOpen && (
                <div
                  className="absolute top-full -left-4 w-72 rounded-2xl shadow-xl border p-3 grid gap-1"
                  style={{ backgroundColor: 'var(--sl-surface)', borderColor: 'var(--sl-border)' }}
                >
                  <Link
                    to={`${basePath}/solutions`}
                    className="p-3 rounded-xl hover:bg-[var(--sl-accent-soft)] transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--sl-accent-soft)] text-[var(--sl-accent)] flex items-center justify-center font-bold text-xs">
                      SOC2
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--sl-text)]">SOC 2 Type I &amp; II</div>
                      <div className="text-xs text-[var(--sl-text-muted)]">Fast-track audit in under 3 weeks</div>
                    </div>
                  </Link>

                  <Link
                    to={`${basePath}/solutions`}
                    className="p-3 rounded-xl hover:bg-[var(--sl-accent-soft)] transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-100 text-[#7C3AED] flex items-center justify-center font-bold text-xs">
                      ISO
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--sl-text)]">ISO 27001:2022</div>
                      <div className="text-xs text-[var(--sl-text-muted)]">ISMS policy governance suite</div>
                    </div>
                  </Link>

                  <Link
                    to={`${basePath}/solutions`}
                    className="p-3 rounded-xl hover:bg-[var(--sl-accent-soft)] transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#059669] flex items-center justify-center font-bold text-xs">
                      HIPAA
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--sl-text)]">HIPAA Security Rule</div>
                      <div className="text-xs text-[var(--sl-text-muted)]">Safeguard PHI &amp; health data</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to={`${basePath}/features`}
              className={`hover:text-[var(--sl-accent)] transition-colors ${
                location.pathname.includes('/features') ? 'text-[var(--sl-accent)] font-bold' : ''
              }`}
            >
              Features
            </Link>

            <Link
              to={`${basePath}/trust`}
              className={`hover:text-[var(--sl-accent)] transition-colors ${
                location.pathname.includes('/trust') ? 'text-[var(--sl-accent)] font-bold' : ''
              }`}
            >
              Trust &amp; Security
            </Link>

            <Link
              to={`${basePath}/pricing`}
              className={`hover:text-[var(--sl-accent)] transition-colors ${
                location.pathname.includes('/pricing') ? 'text-[var(--sl-accent)] font-bold' : ''
              }`}
            >
              Pricing
            </Link>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to={`${basePath}/trial`}
              className="px-5 py-2.5 rounded-full text-sm font-bold border border-[var(--sl-border)] text-[var(--sl-text)] hover:border-[var(--sl-accent)] hover:text-[var(--sl-accent)] transition-all duration-200 shadow-sm"
            >
              Request Demo
            </Link>

            <Link
              to={`${basePath}/trial`}
              className="px-6 py-2.5 rounded-full text-sm font-bold bg-[#10B981] hover:bg-[#059669] text-white shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35 transition-all duration-200"
            >
              Get Started for Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[var(--sl-text)] hover:bg-[var(--sl-accent-soft)] transition cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden border-t px-6 py-6 space-y-3 shadow-xl"
            style={{ backgroundColor: 'var(--sl-surface)', borderColor: 'var(--sl-border)' }}
          >
            <Link to={basePath} onClick={() => setMobileMenuOpen(false)} className="block font-bold text-[var(--sl-text)] hover:text-[var(--sl-accent)] py-2">
              Home
            </Link>
            <Link to={`${basePath}/features`} onClick={() => setMobileMenuOpen(false)} className="block font-bold text-[var(--sl-text)] hover:text-[var(--sl-accent)] py-2">
              Features
            </Link>
            <Link to={`${basePath}/solutions`} onClick={() => setMobileMenuOpen(false)} className="block font-bold text-[var(--sl-text)] hover:text-[var(--sl-accent)] py-2">
              Solutions
            </Link>
            <Link to={`${basePath}/integrations`} onClick={() => setMobileMenuOpen(false)} className="block font-bold text-[var(--sl-text)] hover:text-[var(--sl-accent)] py-2">
              Integrations
            </Link>
            <Link to={`${basePath}/trust`} onClick={() => setMobileMenuOpen(false)} className="block font-bold text-[var(--sl-text)] hover:text-[var(--sl-accent)] py-2">
              Trust &amp; Security
            </Link>
            <Link to={`${basePath}/pricing`} onClick={() => setMobileMenuOpen(false)} className="block font-bold text-[var(--sl-text)] hover:text-[var(--sl-accent)] py-2">
              Pricing
            </Link>

            <div className="pt-4 border-t border-[var(--sl-border)] grid gap-3">
              <Link
                to={`${basePath}/trial`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-full font-bold border border-[var(--sl-border)] text-[var(--sl-text)]"
              >
                Request Demo
              </Link>
              <Link
                to={`${basePath}/trial`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-full font-bold bg-[#10B981] text-white shadow-md"
              >
                Get Started for Free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Global Footer (with bottom clearance for floating 100Web hub button) */}
      <footer className="bg-[#0F172A] text-slate-400 pt-20 pb-24 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-slate-800">
            {/* Brand column */}
            <div className="lg:col-span-2 space-y-5">
              <Link to={basePath} className="flex items-center gap-3">
                <SecureLayerLogo className="w-8 h-8" />
                <span className="text-2xl font-black text-white tracking-tight">
                  Secure<span className="text-[#38BDF8]">Layer</span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
                The continuous compliance platform that automates evidence collection, streamlines security audits like SOC 2 and ISO 27001, and builds unshakable customer trust.
              </p>
              {/* Compliance Badges in footer */}
              <div className="flex items-center gap-4 pt-2">
                <Soc2Badge className="w-11 h-11" />
                <Iso27001Badge className="w-11 h-11" />
                <HipaaBadge className="w-11 h-11" />
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">Product</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to={`${basePath}/features`} className="hover:text-white transition">Continuous Monitoring</Link></li>
                <li><Link to={`${basePath}/features`} className="hover:text-white transition">Automated Evidence</Link></li>
                <li><Link to={`${basePath}/features`} className="hover:text-white transition">Risk Assessment</Link></li>
                <li><Link to={`${basePath}/integrations`} className="hover:text-white transition">Ecosystem Integrations</Link></li>
                <li><Link to={`${basePath}/trust`} className="hover:text-white transition">Public Trust Center</Link></li>
              </ul>
            </div>

            {/* Solutions Links */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">Solutions</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to={`${basePath}/solutions`} className="hover:text-white transition">SOC 2 Type I &amp; II</Link></li>
                <li><Link to={`${basePath}/solutions`} className="hover:text-white transition">ISO 27001:2022</Link></li>
                <li><Link to={`${basePath}/solutions`} className="hover:text-white transition">HIPAA Compliance</Link></li>
                <li><Link to={`${basePath}/solutions`} className="hover:text-white transition">GDPR &amp; CCPA</Link></li>
                <li><Link to={`${basePath}/pricing`} className="hover:text-white transition">Startup vs Enterprise</Link></li>
              </ul>
            </div>

            {/* Company & Support */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to={`${basePath}/trust`} className="hover:text-white transition">Trust &amp; Security</Link></li>
                <li><Link to={`${basePath}/pricing`} className="hover:text-white transition">Pricing Plans</Link></li>
                <li><Link to={`${basePath}/integrations`} className="hover:text-white transition">100+ Connectors</Link></li>
                <li><Link to={`${basePath}/trial`} className="hover:text-white transition">Request Demo</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              &copy; {new Date().getFullYear()} SecureLayer Inc. All rights reserved. Automated Compliance &amp; Trust.
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link to={`${basePath}/trust`} className="hover:text-white transition">Security Disclosure</Link>
              <Link to={`${basePath}/pricing`} className="hover:text-white transition">Plans</Link>
              <Link to="/saas" className="text-[#38BDF8] hover:underline">
                &larr; Back to SaaS Hub
              </Link>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-2.5 py-1 rounded-full border border-slate-700 hover:border-[#38BDF8] hover:text-white font-semibold transition cursor-pointer"
              >
                Top &uarr;
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
