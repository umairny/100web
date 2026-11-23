import { useEffect } from 'react'
import { resolveSiteByPathname } from './siteResolver'

export interface SiteFontPairing {
  display: string
  body: string
  mono?: string
  script?: string
  /** Extra font families used explicitly inside a site's custom CSS so none ever go unloaded */
  extra?: string[]
  /** Fallback generic family for display font */
  displayGeneric?: 'serif' | 'sans-serif' | 'cursive'
}

/**
 * Google Fonts CSS2 weight/axis specs for every curated font in the showcase.
 * Keeps requests compact by loading only the weights actually used in UI & headings.
 */
const GOOGLE_FONT_SPECS: Record<string, string> = {
  // High-fashion, Luxury & Editorial Serifs
  'Bodoni Moda': 'Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..600',
  'Cormorant Garamond': 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600',
  'Playfair Display': 'Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600',
  Cinzel: 'Cinzel:wght@500;600;700;800',
  Prata: 'Prata',
  Italiana: 'Italiana',
  'Instrument Serif': 'Instrument+Serif:ital@0;1',
  'DM Serif Display': 'DM+Serif+Display:ital@0;1',
  Fraunces: 'Fraunces:ital,opsz,wght@0,9..144,400..800;1,9..144,400..600',
  'Yeseva One': 'Yeseva+One',
  'Abril Fatface': 'Abril+Fatface',
  Marcellus: 'Marcellus',
  'Libre Baskerville': 'Libre+Baskerville:ital,wght@0,400;0,700;1,400',
  Newsreader: 'Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..600',
  Lora: 'Lora:ital,wght@0,400;0,500;0,600;0,700;1,400',
  Merriweather: 'Merriweather:ital,wght@0,400;0,700;0,900;1,400',
  Spectral: 'Spectral:ital,wght@0,400;0,500;0,600;0,700;1,400',
  Bitter: 'Bitter:wght@400;500;600;700;800',

  // Expressive, Athletic, Industrial & Modern Display Sans
  'Bebas Neue': 'Bebas+Neue',
  Anton: 'Anton',
  Oswald: 'Oswald:wght@400;500;600;700',
  Antonio: 'Antonio:wght@400;600;700',
  'Barlow Condensed': 'Barlow+Condensed:wght@500;600;700;800',
  'Big Shoulders Display': 'Big+Shoulders+Display:wght@600;700;800;900',
  'Chakra Petch': 'Chakra+Petch:wght@500;600;700',
  Archivo: 'Archivo:wght@400;500;600;700;800;900',
  Montserrat: 'Montserrat:wght@500;600;700;800;900',
  'Archivo Black': 'Archivo+Black',
  Syne: 'Syne:wght@500;600;700;800',
  Unbounded: 'Unbounded:wght@500;600;700;800',
  'Space Grotesk': 'Space+Grotesk:wght@400;500;600;700',
  'Bricolage Grotesque': 'Bricolage+Grotesque:wght@400;500;600;700;800',
  Outfit: 'Outfit:wght@400;500;600;700;800;900',
  Sora: 'Sora:wght@400;500;600;700;800',
  Fredoka: 'Fredoka:wght@400;500;600;700',
  Rubik: 'Rubik:wght@400;500;600;700;800;900',
  Lexend: 'Lexend:wght@400;500;600;700;800',
  'Tenor Sans': 'Tenor+Sans',

  // Clean UI & Body Sans
  'Plus Jakarta Sans': 'Plus+Jakarta+Sans:wght@400;500;600;700;800',
  'DM Sans': 'DM+Sans:ital,opsz,wght@0,9..40,400..800;1,9..40,400',
  Inter: 'Inter:wght@400;500;600;700;800',
  Manrope: 'Manrope:wght@400;500;600;700;800',
  Jost: 'Jost:wght@400;500;600;700',
  Figtree: 'Figtree:wght@400;500;600;700;800',
  'Work Sans': 'Work+Sans:wght@400;500;600;700;800',
  Nunito: 'Nunito:wght@400;500;600;700;800',
  'Nunito Sans': 'Nunito+Sans:wght@400;500;600;700;800',
  'Source Sans 3': 'Source+Sans+3:wght@400;500;600;700',
  'IBM Plex Sans': 'IBM+Plex+Sans:wght@400;500;600;700',
  Barlow: 'Barlow:wght@400;500;600;700;800;900',
  Mulish: 'Mulish:wght@400;500;600;700;800',
  Urbanist: 'Urbanist:wght@400;500;600;700;800',
  Quicksand: 'Quicksand:wght@400;500;600;700',
  'Albert Sans': 'Albert+Sans:wght@400;500;600;700;800',
  'Public Sans': 'Public+Sans:wght@400;500;600;700;800',

  // Scripts & Signatures
  'Alex Brush': 'Alex+Brush',
  'Pinyon Script': 'Pinyon+Script',
  Lobster: 'Lobster',
  'Great Vibes': 'Great+Vibes',
  Sacramento: 'Sacramento',

  // Monospace
  'JetBrains Mono': 'JetBrains+Mono:wght@400;500;600;700',
  'Space Mono': 'Space+Mono:wght@400;700',
  'IBM Plex Mono': 'IBM+Plex+Mono:wght@400;500;600;700',
  'Fira Code': 'Fira+Code:wght@400;500;600;700',
}

const SERIF_FONTS = new Set([
  'Bodoni Moda',
  'Cormorant Garamond',
  'Playfair Display',
  'Cinzel',
  'Prata',
  'Italiana',
  'Instrument Serif',
  'DM Serif Display',
  'Fraunces',
  'Yeseva One',
  'Abril Fatface',
  'Marcellus',
  'Libre Baskerville',
  'Newsreader',
  'Lora',
  'Merriweather',
  'Spectral',
  'Bitter',
])

/**
 * Curated bespoke typography pairing for EVERY SINGLE ONE of the 100 websites.
 */
export const SITE_FONT_PAIRINGS: Record<string, SiteFontPairing> = {
  // ── BEAUTY (10) ───────────────────────────────────────────────────────────
  'glowhaus-salon': { display: 'Cormorant Garamond', body: 'Jost' },
  'luxe-nail-studio': { display: 'Prata', body: 'DM Sans' },
  'serenity-spa': { display: 'Marcellus', body: 'Mulish' },
  'blush-beauty-bar': { display: 'Bodoni Moda', body: 'Plus Jakarta Sans', script: 'Great Vibes' },
  'velvet-skin-clinic': { display: 'Instrument Serif', body: 'Inter' },
  'crown-comb-barber': { display: 'Cinzel', body: 'Barlow', extra: ['Barlow Condensed'] },
  'pureglow-aesthetics': { display: 'Tenor Sans', body: 'Manrope' },
  'bloom-bridal-studio': {
    display: 'Playfair Display',
    body: 'Plus Jakarta Sans',
    script: 'Pinyon Script',
    extra: ['Cormorant Garamond', 'Alex Brush'],
  },
  'silk-style-hair': { display: 'Italiana', body: 'Urbanist' },
  'aura-wellness-spa': { display: 'Cormorant Garamond', body: 'Plus Jakarta Sans', extra: ['Cinzel'] },

  // ── CONSTRUCTION (10) ─────────────────────────────────────────────────────
  'forgepoint-builders': {
    display: 'Barlow Condensed',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
    extra: ['Outfit'],
  },
  'summit-roof-co': { display: 'Oswald', body: 'Outfit', mono: 'JetBrains Mono', extra: ['Plus Jakarta Sans'] },
  'clearline-remodeling': { display: 'Fraunces', body: 'DM Sans' },
  'irongate-commercial': { display: 'Antonio', body: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  'primedeck-builders': { display: 'Bitter', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono', extra: ['Outfit'] },
  'stonefield-landscapes': {
    display: 'Cormorant Garamond',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
    extra: ['Outfit'],
  },
  'civicworks-contractors': {
    display: 'Space Grotesk',
    body: 'Inter',
    mono: 'JetBrains Mono',
    extra: ['Barlow Condensed', 'Outfit'],
  },
  'forgeline-electric': {
    display: 'Chakra Petch',
    body: 'Inter',
    mono: 'JetBrains Mono',
    extra: ['Plus Jakarta Sans', 'Outfit'],
  },
  'terraform-concrete': {
    display: 'Syne',
    body: 'Outfit',
    mono: 'JetBrains Mono',
    extra: ['Space Grotesk', 'Barlow Condensed', 'Inter'],
  },
  'bluepeak-plumbing': { display: 'Outfit', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono' },

  // ── E-COMMERCE (10) ───────────────────────────────────────────────────────
  'cartbloom-market': { display: 'Fraunces', body: 'DM Sans' },
  'cyclebox-gear': { display: 'Chakra Petch', body: 'Barlow', mono: 'JetBrains Mono' },
  'desknest-supply': { display: 'Instrument Serif', body: 'Plus Jakarta Sans' },
  'fieldnote-skincare': { display: 'Cormorant Garamond', body: 'Jost' },
  'glowcart-beauty': { display: 'Bodoni Moda', body: 'Urbanist' },
  'hearth-linen': { display: 'Newsreader', body: 'Work Sans' },
  'little-sprout': { display: 'Fredoka', body: 'Nunito' },
  'north-kind': { display: 'Barlow Condensed', body: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  'pantry-pilot': { display: 'DM Serif Display', body: 'Manrope' },
  'paw-parcel': { display: 'Outfit', body: 'Quicksand' },

  // ── EDUCATION (10) ────────────────────────────────────────────────────────
  'learnsphere-academy': { display: 'Sora', body: 'Plus Jakarta Sans' },
  'codenest-kids': { display: 'Outfit', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono', extra: ['Fredoka'] },
  'brightbridge-academy': {
    display: 'Playfair Display',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
    extra: ['Outfit'],
  },
  'atlas-college-counseling': { display: 'Libre Baskerville', body: 'Source Sans 3' },
  'exam-edge-prep': { display: 'Merriweather', body: 'Inter', mono: 'JetBrains Mono' },
  'fluentpath-languages': { display: 'Bricolage Grotesque', body: 'Nunito Sans' },
  tutorloop: { display: 'Lexend', body: 'DM Sans', extra: ['Inter'] },
  skillforge: { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono' },
  scholarspring: { display: 'Lora', body: 'Nunito' },
  protrack: { display: 'Oswald', body: 'IBM Plex Sans', mono: 'JetBrains Mono' },

  // ── FITNESS (10) ──────────────────────────────────────────────────────────
  'pulseforge-fitness': { display: 'Barlow', body: 'Inter', mono: 'JetBrains Mono' },
  'corelab-pilates': { display: 'Cormorant Garamond', body: 'Jost' },
  'irondistrict-gym': { display: 'Archivo', body: 'IBM Plex Sans', mono: 'Space Mono' },
  'peakrun-coaching': { display: 'Outfit', body: 'Work Sans', mono: 'JetBrains Mono' },
  'flowstate-yoga': { display: 'Spectral', body: 'Mulish' },
  'boxhouse-training': { display: 'Montserrat', body: 'Barlow', mono: 'JetBrains Mono' },
  'vitalform-wellness': { display: 'Fraunces', body: 'Plus Jakarta Sans' },
  'ridehaus-cycling': { display: 'Sora', body: 'Inter', mono: 'JetBrains Mono' },
  'elevate-climbing': { display: 'Rubik', body: 'Nunito Sans', mono: 'Space Mono' },
  'reset-recovery-club': { display: 'Manrope', body: 'Inter', mono: 'IBM Plex Mono' },

  // ── MEDICAL (10) ──────────────────────────────────────────────────────────
  'harbor-health-clinic': { display: 'Merriweather', body: 'Source Sans 3' },
  'brightpath-pediatrics': { display: 'Fredoka', body: 'Nunito' },
  'northstar-dental': { display: 'Instrument Serif', body: 'Plus Jakarta Sans' },
  'clearview-optometry': { display: 'Bodoni Moda', body: 'DM Sans' },
  'renew-physical-therapy': { display: 'Outfit', body: 'Work Sans' },
  'mindwell-counseling': { display: 'Lora', body: 'Mulish' },
  'harbor-urgent-care': { display: 'Lexend', body: 'Inter' },
  'willow-womens-health': { display: 'Cormorant Garamond', body: 'Nunito Sans' },
  'pulseheart-cardiology': { display: 'Newsreader', body: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  'clearskin-dermatology': { display: 'Prata', body: 'Jost' },

  // ── PORTFOLIO (10) ────────────────────────────────────────────────────────
  'studio-vale-creative': { display: 'Playfair Display', body: 'Inter', mono: 'JetBrains Mono' },
  'axiom-labs': { display: 'Unbounded', body: 'Space Grotesk', mono: 'JetBrains Mono' },
  'vale-interior-studio': { display: 'Cormorant Garamond', body: 'Plus Jakarta Sans', extra: ['Cinzel'] },
  'signal-brand-designer': {
    display: 'Syne',
    body: 'Space Grotesk',
    mono: 'JetBrains Mono',
    extra: ['Inter'],
  },
  'northline-developer': {
    display: 'Space Grotesk',
    body: 'Inter',
    mono: 'JetBrains Mono',
    extra: ['Space Mono'],
  },
  'motiondesk-studio': {
    display: 'Outfit',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
    extra: ['Syne'],
  },
  'inkhouse-copy': { display: 'Playfair Display', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono' },
  'framelab-photo': {
    display: 'Cormorant Garamond',
    body: 'Plus Jakarta Sans',
    mono: 'JetBrains Mono',
    extra: ['Cinzel', 'Playfair Display'],
  },
  'cedar-ux-consultant': { display: 'Playfair Display', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono' },
  'artisan-objects': { display: 'Cinzel', body: 'Plus Jakarta Sans', extra: ['Playfair Display'] },

  // ── REAL ESTATE (10) ──────────────────────────────────────────────────────
  'skyline-realty-group': { display: 'Playfair Display', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono' },
  'harborkey-homes': { display: 'Fraunces', body: 'DM Sans' },
  'apex-commercial-realty': { display: 'Libre Baskerville', body: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  'nestpath-mortgage': { display: 'Lexend', body: 'Nunito Sans' },
  'cedar-stone-estates': { display: 'Cormorant Garamond', body: 'Jost' },
  'metroloft-rentals': { display: 'Space Grotesk', body: 'Inter' },
  'foundry-property-group': { display: 'Archivo', body: 'Manrope', mono: 'Space Mono' },
  'suncrest-vacation-villas': { display: 'Newsreader', body: 'Mulish' },
  'oakline-property-management': { display: 'Bitter', body: 'Public Sans' },
  'keystart-realty': { display: 'Outfit', body: 'Figtree' },

  // ── RESTAURANT (10) ───────────────────────────────────────────────────────
  'brewnest-coffee': { display: 'Fraunces', body: 'Work Sans' },
  'urbanbite-kitchen': { display: 'Oswald', body: 'Barlow' },
  'golden-crust-bakery': { display: 'Playfair Display', body: 'Nunito Sans', script: 'Sacramento' },
  'spiceroute-grill': { display: 'Yeseva One', body: 'Mulish' },
  'luna-pizza-house': { display: 'DM Serif Display', body: 'Manrope' },
  'freshbowl-cafe': { display: 'Bricolage Grotesque', body: 'Nunito' },
  'ember-steakhouse': { display: 'Cinzel', body: 'Manrope', extra: ['Cormorant Garamond'] },
  'morningleaf-tea': { display: 'Spectral', body: 'Jost' },
  burgercraft: { display: 'Archivo Black', body: 'Rubik', script: 'Lobster' },
  'oceanplate-seafood': { display: 'Newsreader', body: 'DM Sans' },

  // ── SAAS (10) ─────────────────────────────────────────────────────────────
  'flowpilot-crm': { display: 'Plus Jakarta Sans', body: 'Inter', mono: 'JetBrains Mono' },
  'metricnest-analytics': { display: 'Space Grotesk', body: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  'supportdock-ai': { display: 'Outfit', body: 'DM Sans', mono: 'JetBrains Mono' },
  'launchgrid-pm': { display: 'Sora', body: 'Inter', mono: 'Fira Code' },
  invoicepilot: { display: 'Manrope', body: 'Public Sans', mono: 'JetBrains Mono' },
  recruitflow: { display: 'Bricolage Grotesque', body: 'Figtree', mono: 'JetBrains Mono' },
  securelayer: { display: 'Chakra Petch', body: 'IBM Plex Sans', mono: 'Space Mono' },
  'peoplepulse-hr': { display: 'Lexend', body: 'Nunito Sans', mono: 'JetBrains Mono' },
  'consentlayer-privacy': { display: 'Urbanist', body: 'Work Sans', mono: 'IBM Plex Mono' },
  'routestack-logistics': { display: 'Barlow Condensed', body: 'Albert Sans', mono: 'JetBrains Mono' },
}

/**
 * Curated typography for Home & the 10 Category Hub pages.
 */
const CATEGORY_HUB_FONTS: Record<string, SiteFontPairing> = {
  '/': { display: 'Plus Jakarta Sans', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono' },
  '/beauty': { display: 'Playfair Display', body: 'Plus Jakarta Sans', extra: ['Cormorant Garamond'] },
  '/construction': { display: 'Barlow Condensed', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono' },
  '/e-commerce': { display: 'Fraunces', body: 'DM Sans' },
  '/ecommerce': { display: 'Fraunces', body: 'DM Sans' },
  '/education': { display: 'Sora', body: 'Plus Jakarta Sans' },
  '/fitness': { display: 'Archivo', body: 'Inter', mono: 'JetBrains Mono' },
  '/medical': { display: 'Instrument Serif', body: 'Plus Jakarta Sans' },
  '/portfolio': { display: 'Playfair Display', body: 'Plus Jakarta Sans', mono: 'JetBrains Mono', extra: ['Cinzel'] },
  '/real-estate': { display: 'Cormorant Garamond', body: 'Plus Jakarta Sans' },
  '/restaurant': { display: 'Cormorant Garamond', body: 'Manrope' },
  '/saas': { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono' },
}

const DEFAULT_PAIRING: SiteFontPairing = {
  display: 'Plus Jakarta Sans',
  body: 'Inter',
  mono: 'JetBrains Mono',
}

const FONT_STYLE_ID = 'site-typography-engine'

/** Track which font families have already been injected per Document (main window + iframe) */
const loadedFontsByDoc = new WeakMap<Document, Set<string>>()

function formatFontStack(family: string, fallback: string): string {
  return `"${family}", ${fallback}`
}

export function resolveFontPairing(pathname: string): SiteFontPairing {
  const cleanPath = pathname.split('?')[0].split('#')[0].toLowerCase().replace(/\/+$/, '') || '/'
  if (CATEGORY_HUB_FONTS[cleanPath]) {
    return CATEGORY_HUB_FONTS[cleanPath]
  }
  const site = resolveSiteByPathname(cleanPath)
  if (site && SITE_FONT_PAIRINGS[site.slug]) {
    return SITE_FONT_PAIRINGS[site.slug]
  }
  return DEFAULT_PAIRING
}

function ensureFontsLoadedInDocument(doc: Document, families: string[]) {
  let loadedSet = loadedFontsByDoc.get(doc)
  if (!loadedSet) {
    loadedSet = new Set<string>()
    loadedFontsByDoc.set(doc, loadedSet)
  }

  const specsToLoad: string[] = []
  for (const fam of families) {
    if (!fam || loadedSet.has(fam)) continue
    const spec = GOOGLE_FONT_SPECS[fam]
    if (spec) {
      specsToLoad.push(spec)
      loadedSet.add(fam)
    }
  }

  if (specsToLoad.length === 0) return

  const href = `https://fonts.googleapis.com/css2?${specsToLoad.map((s) => `family=${s}`).join('&')}&display=swap`
  const link = doc.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  link.setAttribute('data-site-fonts', specsToLoad.length.toString())
  doc.head.appendChild(link)
}

function getTargetDocuments(): Document[] {
  if (typeof document === 'undefined') return []
  const docs: Document[] = [document]
  try {
    const iframe = document.getElementById('device-frame-iframe') as HTMLIFrameElement | null
    if (iframe?.contentDocument?.head && iframe.contentDocument.documentElement) {
      docs.push(iframe.contentDocument)
    }
  } catch {
    // ignore cross-origin access errors
  }
  return docs
}

/**
 * Loads only the Google Fonts needed for the active pathname and applies its bespoke
 * display/body/mono/script CSS variables and low-specificity typography rules.
 */
export function applySiteFonts(pathname: string): SiteFontPairing {
  const pairing = resolveFontPairing(pathname)
  const docs = getTargetDocuments()
  if (docs.length === 0) return pairing

  const families = Array.from(
    new Set(
      [pairing.display, pairing.body, pairing.mono, pairing.script, ...(pairing.extra || [])].filter(
        (f): f is string => Boolean(f)
      )
    )
  )

  const displayFallback =
    pairing.displayGeneric === 'cursive'
      ? 'cursive'
      : SERIF_FONTS.has(pairing.display)
        ? 'Georgia, "Times New Roman", serif'
        : 'system-ui, -apple-system, "Segoe UI", sans-serif'

  const displayStack = formatFontStack(pairing.display, displayFallback)
  const bodyStack = formatFontStack(pairing.body, 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif')
  const monoStack = formatFontStack(pairing.mono || 'JetBrains Mono', 'ui-monospace, SFMono-Regular, Menlo, monospace')
  const scriptStack = pairing.script
    ? formatFontStack(pairing.script, 'cursive')
    : '"Alex Brush", "Pinyon Script", cursive'

  const isDemo = Boolean(resolveSiteByPathname(pathname))

  const cssRules = isDemo
    ? `
    :root {
      --site-font-display: ${displayStack};
      --site-font-body: ${bodyStack};
      --site-font-mono: ${monoStack};
      --site-font-script: ${scriptStack};
    }

    /* Map Tailwind v4 & per-page CSS custom properties inside demo sites */
    .demo-canvas {
      --font-sans: var(--site-font-body);
      --font-serif: var(--site-font-display);
      --font-mono: var(--site-font-mono);
      font-family: var(--site-font-body);
    }

    /* Upgrade generic Ecommerce & Education custom font variables to each site's bespoke pairing */
    .demo-canvas :is(.cb-site, .cbx-site, .dn-site, .fn-site, .gc-site, .hl-site, .ls-site, .nk-site, .pp-site, .atlas-app, .ee-site, .fl-site, .ls-page, .pt-site, .ss-site, .sf-app, .tl-app) {
      --cb-font: var(--site-font-body);
      --cb-serif: var(--site-font-display);
      --cbx-font: var(--site-font-body);
      --cbx-heading-font: var(--site-font-display);
      --dn-font-sans: var(--site-font-body);
      --dn-font-serif: var(--site-font-display);
      --fn-font-sans: var(--site-font-body);
      --fn-font-serif: var(--site-font-display);
      --gc-font-sans: var(--site-font-body);
      --gc-font-serif: var(--site-font-display);
      --hl-font-sans: var(--site-font-body);
      --hl-font-serif: var(--site-font-display);
      --ls-font-sans: var(--site-font-body);
      --ls-font-serif: var(--site-font-display);
      --nk-font-sans: var(--site-font-body);
      --pp-font-sans: var(--site-font-body);
      --pp-font-display: var(--site-font-display);
      --atlas-font-sans: var(--site-font-body);
      --atlas-font-serif: var(--site-font-display);
      --ee-font-sans: var(--site-font-body);
      --ee-font-serif: var(--site-font-display);
      --fl-font-sans: var(--site-font-body);
      --fl-font-serif: var(--site-font-display);
      --ls-font: var(--site-font-body);
      --pt-font: var(--site-font-body);
      --ss-font: var(--site-font-body);
      --sf-font: var(--site-font-body);
      --sf-font-mono: var(--site-font-mono);
      --tl-font-family: var(--site-font-body);
    }

    /* Zero-specificity heading & code defaults: empowers every Tailwind-only site without overriding custom page CSS */
    :where(.demo-canvas) :where(h1, h2, h3) {
      font-family: var(--site-font-display);
    }
    :where(.demo-canvas) :where(code, pre, kbd) {
      font-family: var(--site-font-mono);
    }
    `
    : `
    :root {
      --site-font-display: ${displayStack};
      --site-font-body: ${bodyStack};
      --site-font-mono: ${monoStack};
      --site-font-script: ${scriptStack};
    }
    `

  for (const doc of docs) {
    ensureFontsLoadedInDocument(doc, families)
    let styleEl = doc.getElementById(FONT_STYLE_ID) as HTMLStyleElement | null
    if (!styleEl) {
      styleEl = doc.createElement('style')
      styleEl.id = FONT_STYLE_ID
      doc.head.appendChild(styleEl)
    }
    styleEl.textContent = cssRules
  }

  return pairing
}

/**
 * React hook to automatically load and apply bespoke fonts whenever the route changes.
 */
export function useSiteFonts(pathname: string): SiteFontPairing {
  const pairing = resolveFontPairing(pathname)

  useEffect(() => {
    applySiteFonts(pathname)
  }, [pathname])

  return pairing
}
