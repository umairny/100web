#!/usr/bin/env node
/**
 * Automated Live Webpage Card Screenshot Generator for 100Web
 *
 * Captures real 1440x900 desktop screenshots of every live demo route (?embed=true),
 * waits for custom Google Fonts & hero images to finish painting, and compresses each
 * into a lightweight 960x600 WebP thumbnail in public/images/cards/<slug>.webp.
 *
 * Usage:
 *   npm run generate-cards                          # Capture all 100 websites
 *   npm run generate-cards -- reset-recovery-club   # Capture specific slug(s)
 *   npm run generate-cards -- --category=fitness    # Capture one category
 *   npm run generate-cards -- --missing             # Capture only missing cards
 *   npm run generate-cards -- --dev                 # Force Vite dev server instead of preview
 *   npm run generate-cards -- --url=http://...      # Reuse an already running server
 */

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import net from 'node:net'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT = path.resolve(__dirname, '..')
const WEBSITES_DATA_DIR = path.join(ROOT, 'src', 'data', 'websites')
const OUTPUT_DIR = path.join(ROOT, 'public', 'images', 'cards')

const VIEWPORT = { width: 1440, height: 900 }
const CARD_SIZE = { width: 960, height: 600 }
const WEBP_QUALITY = 82

function parseArgs() {
  const args = process.argv.slice(2)
  const opts = {
    slugs: [],
    category: null,
    missingOnly: false,
    forceDev: false,
    baseUrl: null,
    concurrency: 4,
  }

  for (const arg of args) {
    if (arg === '--missing') {
      opts.missingOnly = true
    } else if (arg === '--dev') {
      opts.forceDev = true
    } else if (arg.startsWith('--category=')) {
      opts.category = arg.slice('--category='.length).trim().toLowerCase()
    } else if (arg.startsWith('--url=')) {
      opts.baseUrl = arg.slice('--url='.length).trim().replace(/\/+$/, '')
    } else if (arg.startsWith('--concurrency=')) {
      const n = Number(arg.slice('--concurrency='.length))
      if (Number.isFinite(n) && n >= 1 && n <= 10) opts.concurrency = Math.floor(n)
    } else if (!arg.startsWith('-')) {
      opts.slugs.push(arg.trim().toLowerCase())
    }
  }
  return opts
}

function loadSitesFromDataFiles() {
  const files = fs
    .readdirSync(WEBSITES_DATA_DIR)
    .filter((f) => f.endsWith('.ts'))
    .sort()

  const sites = []
  for (const file of files) {
    const content = fs.readFileSync(path.join(WEBSITES_DATA_DIR, file), 'utf8')
    const defaultCategoryPath = file.replace(/\.ts$/, '')

    // Split on top-level object boundaries (`id:` starts each WebsiteDesign entry)
    const chunks = content.split(/(?=\bid\s*:\s*["'`])/).slice(1)
    for (const chunk of chunks) {
      const slugMatch = chunk.match(/\bslug\s*:\s*["'`]([^"'`]+)["'`]/)
      if (!slugMatch) continue
      const catMatch = chunk.match(/\bcategory\s*:\s*["'`]([^"'`]+)["'`]/)
      const category = catMatch ? catMatch[1] : defaultCategoryPath
      const categoryPath = category.toLowerCase().replace(/\s+/g, '-')
      const slug = slugMatch[1]
      sites.push({
        slug,
        category,
        categoryPath,
        route: `/${categoryPath}/${slug}`,
      })
    }
  }

  // Deduplicate by slug
  const seen = new Set()
  return sites.filter((s) => {
    if (seen.has(s.slug)) return false
    seen.add(s.slug)
    return true
  })
}

function findChromeBinary() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH
  }

  const candidates =
    process.platform === 'win32'
      ? [
          path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Google\\Chrome\\Application\\chrome.exe'),
          path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Google\\Chrome\\Application\\chrome.exe'),
          path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
          path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Microsoft\\Edge\\Application\\msedge.exe'),
          path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Microsoft\\Edge\\Application\\msedge.exe'),
        ]
      : process.platform === 'darwin'
        ? [
            '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
            '/Applications/Chromium.app/Contents/MacOS/Chromium',
          ]
        : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']

  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) return candidate
  }
  throw new Error(
    'Could not find Chrome/Edge/Chromium binary. Install Chrome or set CHROME_PATH environment variable.'
  )
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
    server.unref()
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      server.close(() => resolve(addr.port))
    })
  })
}

async function waitForHttp(url, timeoutMs = 25000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return true
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 200))
  }
  throw new Error(`Timed out waiting for ${url}`)
}

function startViteServer(port, usePreview) {
  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js')
  const args = usePreview
    ? [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort']
    : [viteBin, '--host', '127.0.0.1', '--port', String(port), '--strictPort']

  const proc = spawn(process.execPath, args, {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  proc.stderr.on('data', (chunk) => {
    const text = chunk.toString()
    if (text.toLowerCase().includes('error')) {
      process.stderr.write(`[vite] ${text}`)
    }
  })

  return proc
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl
    this.ws = null
    this.nextId = 1
    this.pending = new Map()
    this.listeners = new Map()
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl)
      this.ws = ws
      ws.addEventListener('open', () => resolve())
      ws.addEventListener('error', (err) => reject(err))
      ws.addEventListener('message', (event) => {
        const msg = JSON.parse(event.data.toString())
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej, timer } = this.pending.get(msg.id)
          clearTimeout(timer)
          this.pending.delete(msg.id)
          if (msg.error) {
            rej(new Error(`CDP ${msg.error.message || JSON.stringify(msg.error)}`))
          } else {
            res(msg.result)
          }
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const fn of this.listeners.get(msg.method)) {
            fn(msg.params)
          }
        }
      })
      ws.addEventListener('close', () => {
        for (const { reject: rej, timer } of this.pending.values()) {
          clearTimeout(timer)
          rej(new Error('CDP WebSocket closed'))
        }
        this.pending.clear()
      })
    })
  }

  send(method, params = {}, timeoutMs = 25000) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++
      const timer = setTimeout(() => {
        this.pending.delete(id)
        reject(new Error(`CDP timeout on ${method}`))
      }, timeoutMs)
      this.pending.set(id, { resolve, reject, timer })
      this.ws.send(JSON.stringify({ id, method, params }))
    })
  }

  once(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        cleanup()
        reject(new Error(`Timeout waiting for event ${method}`))
      }, timeoutMs)

      const handler = (params) => {
        cleanup()
        resolve(params)
      }

      const cleanup = () => {
        clearTimeout(timer)
        const set = this.listeners.get(method)
        if (set) set.delete(handler)
      }

      if (!this.listeners.has(method)) this.listeners.set(method, new Set())
      this.listeners.get(method).add(handler)
    })
  }

  close() {
    try {
      this.ws?.close()
    } catch {
      // ignore
    }
  }
}

async function createTab(debugPort) {
  const res = await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, {
    method: 'PUT',
  })
  if (!res.ok) {
    throw new Error(`Failed to open Chrome tab: HTTP ${res.status}`)
  }
  const tab = await res.json()
  const cdp = new CDPClient(tab.webSocketDebuggerUrl)
  await cdp.connect()
  await cdp.send('Page.enable')
  await cdp.send('Runtime.enable')
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: VIEWPORT.width,
    height: VIEWPORT.height,
    deviceScaleFactor: 1,
    mobile: false,
  })
  return { tab, cdp }
}

async function captureSite(cdp, baseUrl, site, outPath) {
  const targetUrl = `${baseUrl}${site.route}?embed=true`
  const loadPromise = cdp.once('Page.loadEventFired', 20000).catch(() => null)
  await cdp.send('Page.navigate', { url: targetUrl })
  await loadPromise

  // Wait for React route lazy-chunk mount, custom Google Fonts, and above-the-fold images
  await cdp.send(
    'Runtime.evaluate',
    {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
        const deadline = Date.now() + 10000;

        // 1. Wait until React mounts actual page content (past Suspense fallback)
        while (Date.now() < deadline) {
          const root = document.getElementById('root');
          const textLen = (root?.innerText || '').trim().length;
          const hasMainOrSection = !!root?.querySelector('main, section, header, h1');
          const isFallbackSpinner = textLen < 40 && !!root?.querySelector('.animate-spin');
          if (hasMainOrSection && !isFallbackSpinner && textLen > 40) break;
          await sleep(100);
        }

        // 2. Wait briefly for siteFonts <link> injection & fonts readiness
        await sleep(200);
        if (document.fonts && document.fonts.ready) {
          await Promise.race([document.fonts.ready, sleep(3500)]);
        }

        // 3. Force scroll-reveal animations in hero viewport to visible immediately
        document.querySelectorAll('[data-ember-reveal],[data-urban-reveal],[data-ocean-reveal],[data-reveal]').forEach((el) => {
          el.classList.add('is-visible');
        });
        window.scrollTo(0, 0);

        // 4. Wait for visible above-the-fold images to decode
        const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
          const r = img.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.top < 1100;
        });
        await Promise.race([
          Promise.all(
            imgs.map((img) => {
              if (img.complete && img.naturalWidth > 0) {
                return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
              }
              return new Promise((res) => {
                img.addEventListener('load', () => res(), { once: true });
                img.addEventListener('error', () => res(), { once: true });
              });
            })
          ),
          sleep(5000),
        ]);

        // 5. Let layout & entrance transitions finish settling
        await sleep(450);
        return true;
      })()`,
    },
    20000
  )

  const { data } = await cdp.send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    clip: {
      x: 0,
      y: 0,
      width: VIEWPORT.width,
      height: VIEWPORT.height,
      scale: 1,
    },
  })

  const pngBuffer = Buffer.from(data, 'base64')
  await sharp(pngBuffer)
    .resize(CARD_SIZE.width, CARD_SIZE.height, { fit: 'cover', position: 'top' })
    .webp({ quality: WEBP_QUALITY, effort: 5 })
    .toFile(outPath)

  const bytes = fs.statSync(outPath).size
  return bytes
}

async function run() {
  const opts = parseArgs()
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  let sites = loadSitesFromDataFiles()
  if (opts.category) {
    sites = sites.filter(
      (s) => s.categoryPath === opts.category || s.category.toLowerCase() === opts.category
    )
  }
  if (opts.slugs.length > 0) {
    const wanted = new Set(opts.slugs)
    sites = sites.filter((s) => wanted.has(s.slug.toLowerCase()))
  }
  if (opts.missingOnly) {
    sites = sites.filter((s) => !fs.existsSync(path.join(OUTPUT_DIR, `${s.slug}.webp`)))
  }

  if (sites.length === 0) {
    console.log('No matching websites to capture.')
    return
  }

  const chromePath = findChromeBinary()
  const debugPort = await getFreePort()
  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), '100web-cards-'))

  let viteProc = null
  let baseUrl = opts.baseUrl

  const children = []
  const cleanup = () => {
    for (const proc of children) {
      try {
        proc.kill('SIGTERM')
      } catch {
        // ignore
      }
    }
    try {
      fs.rmSync(tmpProfile, { recursive: true, force: true })
    } catch {
      // ignore
    }
  }

  process.on('SIGINT', () => {
    cleanup()
    process.exit(130)
  })
  process.on('SIGTERM', () => {
    cleanup()
    process.exit(143)
  })

  try {
    if (!baseUrl) {
      const serverPort = await getFreePort()
      const hasDist = fs.existsSync(path.join(ROOT, 'dist', 'index.html'))
      const usePreview = hasDist && !opts.forceDev
      console.log(
        `Starting Vite ${usePreview ? 'preview (dist/)' : 'dev'} server on http://127.0.0.1:${serverPort}...`
      )
      viteProc = startViteServer(serverPort, usePreview)
      children.push(viteProc)
      baseUrl = `http://127.0.0.1:${serverPort}`
      await waitForHttp(baseUrl)
    }

    console.log(`Launching headless Chrome (${path.basename(chromePath)})...`)
    const chromeProc = spawn(
      chromePath,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--hide-scrollbars',
        '--mute-audio',
        `--window-size=${VIEWPORT.width},${VIEWPORT.height}`,
        `--remote-debugging-port=${debugPort}`,
        `--user-data-dir=${tmpProfile}`,
        'about:blank',
      ],
      { stdio: ['ignore', 'ignore', 'ignore'] }
    )
    children.push(chromeProc)

    await waitForHttp(`http://127.0.0.1:${debugPort}/json/version`, 15000)

    const workerCount = Math.min(opts.concurrency, sites.length)
    console.log(
      `Capturing ${sites.length} website card${sites.length === 1 ? '' : 's'} with ${workerCount} parallel tab${workerCount === 1 ? '' : 's'}...`
    )

    const startTime = Date.now()
    let cursor = 0
    let done = 0
    let totalBytes = 0
    const failed = []

    const workers = Array.from({ length: workerCount }, async () => {
      const { cdp } = await createTab(debugPort)
      try {
        while (cursor < sites.length) {
          const idx = cursor++
          const site = sites[idx]
          const outPath = path.join(OUTPUT_DIR, `${site.slug}.webp`)

          let ok = false
          let lastErr = null
          for (let attempt = 1; attempt <= 2; attempt++) {
            try {
              const bytes = await captureSite(cdp, baseUrl, site, outPath)
              totalBytes += bytes
              done++
              const kb = (bytes / 1024).toFixed(1)
              console.log(
                `[${String(done).padStart(3, '0')}/${String(sites.length).padStart(3, '0')}] ✓ ${site.slug} (${kb} KB)`
              )
              ok = true
              break
            } catch (err) {
              lastErr = err
              await new Promise((r) => setTimeout(r, 400))
            }
          }

          if (!ok) {
            done++
            failed.push({ slug: site.slug, error: lastErr?.message || String(lastErr) })
            console.error(
              `[${String(done).padStart(3, '0')}/${String(sites.length).padStart(3, '0')}] ✗ ${site.slug}: ${lastErr?.message || lastErr}`
            )
          }
        }
      } finally {
        cdp.close()
      }
    })

    await Promise.all(workers)

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1)
    const totalMB = (totalBytes / (1024 * 1024)).toFixed(2)
    const avgKB = done - failed.length > 0 ? (totalBytes / (done - failed.length) / 1024).toFixed(1) : '0'
    console.log('----------------------------------------------------')
    console.log(
      `Captured ${done - failed.length}/${sites.length} cards in ${elapsed}s (${totalMB} MB total, avg ${avgKB} KB/card)`
    )
    console.log(`Output directory: ${path.relative(ROOT, OUTPUT_DIR)}`)

    if (failed.length > 0) {
      console.error(`Failed (${failed.length}):`, failed)
      process.exitCode = 1
    }
  } finally {
    cleanup()
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
