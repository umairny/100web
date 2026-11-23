import { allWebsites, WebsiteDesign } from '../data/websites'

/**
 * Explicit alias map from short/alternate URL slugs (normalized without hyphens)
 * to canonical WebsiteDesign slugs. Covers every alias route in AppRoutes.tsx.
 */
const ALIAS_TO_CANONICAL_SLUG: Record<string, string> = {
  // Medical aliases
  northstar: 'northstar-dental',
  northstardental: 'northstar-dental',
  clearview: 'clearview-optometry',
  clearviewoptometry: 'clearview-optometry',
  renewphysical: 'renew-physical-therapy',
  renewpt: 'renew-physical-therapy',
  mindwell: 'mindwell-counseling',
  mindwellcounseling: 'mindwell-counseling',
  harborurgent: 'harbor-urgent-care',
  willow: 'willow-womens-health',
  willowwomenhealth: 'willow-womens-health',
  pulseheart: 'pulseheart-cardiology',
  pulseheartcardiology: 'pulseheart-cardiology',
  clearskin: 'clearskin-dermatology',
  clearskindermatology: 'clearskin-dermatology',

  // Construction aliases
  summitroof: 'summit-roof-co',
  summitroofco: 'summit-roof-co',
  clearline: 'clearline-remodeling',
  clearlineremodeling: 'clearline-remodeling',
  clearlineremodelers: 'clearline-remodeling',
  irongate: 'irongate-commercial',
  irongatecommercial: 'irongate-commercial',
  primedeck: 'primedeck-builders',
  primedeckbuilders: 'primedeck-builders',
  stonefield: 'stonefield-landscapes',
  stonefieldlandscapes: 'stonefield-landscapes',
  bluepeak: 'bluepeak-plumbing',
  bluepeakplumbing: 'bluepeak-plumbing',
  civicworks: 'civicworks-contractors',
  civicworkscontractors: 'civicworks-contractors',

  // Education aliases
  learnsphere: 'learnsphere-academy',
  tutorloop: 'tutorloop',
  skillforgeworkshops: 'skillforge',
  scholarspring: 'scholarspring',
  protracktrades: 'protrack',

  // E-commerce aliases
  cartbloom: 'cartbloom-market',
  cyclebox: 'cyclebox-gear',
  desknest: 'desknest-supply',
  fieldnote: 'fieldnote-skincare',
  glowcart: 'glowcart-beauty',
  hearthlinen: 'hearth-linen',
  littlesprout: 'little-sprout',
  northkind: 'north-kind',
  pantrypilot: 'pantry-pilot',
  pawparcel: 'paw-parcel',

  // Portfolio aliases
  axiomlabs: 'axiom-labs',
  vale: 'vale-interior-studio',
  signal: 'signal-brand-designer',
  northline: 'northline-developer',
  motiondesk: 'motiondesk-studio',
  inkhouse: 'inkhouse-copy',
  framelab: 'framelab-photo',
  cedar: 'cedar-ux-consultant',
  artisan: 'artisan-objects',

  // SaaS aliases
  flowpilot: 'flowpilot-crm',
  metricnest: 'metricnest-analytics',
  supportdock: 'supportdock-ai',
  launchgrid: 'launchgrid-pm',
  invoicepilot: 'invoicepilot',
  recruitflow: 'recruitflow',
  securelayer: 'securelayer',
  peoplepulse: 'peoplepulse-hr',
  consentlayer: 'consentlayer-privacy',
  routestack: 'routestack-logistics',
}

const CATEGORY_HUB_PATHS = new Set([
  'restaurant',
  'beauty',
  'real-estate',
  'fitness',
  'medical',
  'construction',
  'education',
  'e-commerce',
  'ecommerce',
  'portfolio',
  'saas',
])

function compactSlug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

/**
 * Resolves any pathname (canonical or alias, including sub-routes like /flowpilot/pricing)
 * to its matching WebsiteDesign index in `allWebsites`, or -1 if not a demo website route.
 */
export function findWebsiteIndexByPathname(pathname: string): number {
  if (!pathname || pathname === '/') return -1

  const cleanPath = pathname.split('?')[0].split('#')[0].toLowerCase().replace(/\/+$/, '')
  const segments = cleanPath.split('/').filter(Boolean)
  if (segments.length === 0) return -1

  // Category hub pages themselves (e.g. "/beauty", "/ecommerce") are NOT individual demo websites
  if (segments.length === 1 && CATEGORY_HUB_PATHS.has(segments[0])) {
    return -1
  }

  // 1. Direct exact / prefix match against canonical `/${category}/${slug}` or `/${slug}`
  let foundIndex = allWebsites.findIndex((site) => {
    const catPath = site.category.toLowerCase().replace(/\s+/g, '-')
    return (
      cleanPath === `/${catPath}/${site.slug}` ||
      cleanPath.startsWith(`/${catPath}/${site.slug}/`) ||
      cleanPath === `/${site.slug}` ||
      cleanPath.startsWith(`/${site.slug}/`)
    )
  })
  if (foundIndex !== -1) return foundIndex

  // 2. Determine candidate slug segment (segment[1] if segment[0] is a category, else segment[0])
  const candidateSegment = CATEGORY_HUB_PATHS.has(segments[0]) ? segments[1] : segments[0]
  if (!candidateSegment) return -1

  const compactCandidate = compactSlug(candidateSegment)

  // 3. Explicit alias lookup
  const mappedSlug = ALIAS_TO_CANONICAL_SLUG[compactCandidate]
  if (mappedSlug) {
    foundIndex = allWebsites.findIndex((site) => site.slug === mappedSlug)
    if (foundIndex !== -1) return foundIndex
  }

  // 4. Compact (hyphen-insensitive) exact match against site slugs
  foundIndex = allWebsites.findIndex((site) => compactSlug(site.slug) === compactCandidate)
  if (foundIndex !== -1) return foundIndex

  // 5. Fallback substring match
  return allWebsites.findIndex((site) => cleanPath.includes(site.slug))
}

/**
 * Resolves any pathname to its matching WebsiteDesign object, or null.
 */
export function resolveSiteByPathname(pathname: string): WebsiteDesign | null {
  const idx = findWebsiteIndexByPathname(pathname)
  return idx !== -1 ? allWebsites[idx] : null
}

/**
 * Determines whether a pathname corresponds to any individual demo website (including alias routes
 * and category coming-soon child routes).
 */
export function isDemoPathname(pathname: string): boolean {
  if (!pathname || pathname === '/') return false
  if (findWebsiteIndexByPathname(pathname) !== -1) return true

  const segments = pathname.split('?')[0].split('#')[0].toLowerCase().split('/').filter(Boolean)
  // Category child routes (e.g. /restaurant/:slug) are demo pages even if coming soon
  return segments.length >= 2 && CATEGORY_HUB_PATHS.has(segments[0])
}

const AUTO_DARK_SLUGS = new Set([
  // Medical (light-native Tailwind sites)
  'clearskin-dermatology',
  'clearview-optometry',
  'harbor-health-clinic',
  'harbor-urgent-care',
  'mindwell-counseling',
  'willow-womens-health',
  // Restaurant (light-native Tailwind sites)
  'brewnest-coffee',
  'burgercraft',
  'freshbowl-cafe',
  'golden-crust-bakery',
  'luna-pizza-house',
  'morningleaf-tea',
  'oceanplate-seafood',
  'spiceroute-grill',
  // SaaS (light-native & mixed Tailwind sites)
  'consentlayer-privacy',
  'flowpilot-crm',
  'invoicepilot',
  'launchgrid-pm',
  'metricnest-analytics',
  'peoplepulse-hr',
  'recruitflow',
  'routestack-logistics',
  'securelayer',
  'supportdock-ai',
])

const AUTO_LIGHT_SLUGS = new Set([
  // Medical (dark-native Tailwind sites)
  'northstar-dental',
  'pulseheart-cardiology',
  'renew-physical-therapy',
  // SaaS (dark-native hero/sections)
  'metricnest-analytics',
  'routestack-logistics',
])

/**
 * Returns space-separated mood adapter tokens ("auto-dark", "auto-light", or both)
 * for Tailwind-based sites that do not declare full custom light/dark CSS blocks.
 * Sites with hand-crafted custom dark/light CSS return undefined so their own rules remain untouched.
 */
export function getSiteMoodAdapter(pathname: string): string | undefined {
  const site = resolveSiteByPathname(pathname)
  if (!site) return undefined
  const modes: string[] = []
  if (AUTO_DARK_SLUGS.has(site.slug)) modes.push('auto-dark')
  if (AUTO_LIGHT_SLUGS.has(site.slug)) modes.push('auto-light')
  return modes.length > 0 ? modes.join(' ') : undefined
}
