import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, rmSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import Papa from 'papaparse'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

console.log('\n🚀 Generating ALL ready pages across all batches\n')

// --- Read CSV
const csvPath = join(ROOT, 'src', 'data', 'leads.csv')
const csvContent = readFileSync(csvPath, 'utf-8')
const { data: rows, errors } = Papa.parse(csvContent, { header: true, skipEmptyLines: true })

if (errors.length) {
  console.warn('CSV parse warnings:', errors.map(e => e.message))
}

const filtered = rows.filter(r => r.status === 'ready')
console.log(`Found ${filtered.length} total rows with status "ready"\n`)

// --- Check dist/
const distPath = join(ROOT, 'dist')
if (!existsSync(distPath)) {
  console.error('❌ dist/ folder not found. Run "npm run build" first.')
  process.exit(1)
}

const distIndexPath = join(distPath, 'index.html')
const distHtml = readFileSync(distIndexPath, 'utf-8')

// --- Create publish/
const publishPath = join(ROOT, 'publish')
mkdirSync(publishPath, { recursive: true })

// --- Copy assets (clean first to remove stale bundles from previous builds)
const distAssetsPath = join(distPath, 'assets')
const publishAssetsPath = join(publishPath, 'assets')
if (existsSync(distAssetsPath)) {
  if (existsSync(publishAssetsPath)) rmSync(publishAssetsPath, { recursive: true, force: true })
  cpSync(distAssetsPath, publishAssetsPath, { recursive: true })
  console.log('✅ Copied assets to publish/assets/\n')
}

function fixAssetPaths(html) {
  return html
    .replace(/src="\/healthcare-ngo-demos\/assets\//g, 'src="/healthcare-ngo-demos/assets/')
    .replace(/href="\/healthcare-ngo-demos\/assets\//g, 'href="/healthcare-ngo-demos/assets/')
    .replace(/src="assets\//g, 'src="/healthcare-ngo-demos/assets/')
    .replace(/href="assets\//g, 'href="/healthcare-ngo-demos/assets/')
    .replace(/healthcare-premium-demos/g, 'healthcare-ngo-demos')
}

const generatedPages = []

// --- Generate each page
for (const row of filtered) {
  const slug = (row.slug || '').trim()
  if (!slug) continue

  const slugDir = join(publishPath, slug)
  mkdirSync(slugDir, { recursive: true })

  const safeData = JSON.stringify(row)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')

  const injectionScript = `
  <script>
    window.__DEMO_DATA__ = ${safeData};
    window.__DEMO_SLUG__ = ${JSON.stringify(slug)};
  </script>`

  let pageHtml = fixAssetPaths(distHtml)
  pageHtml = pageHtml.replace('</head>', `${injectionScript}\n</head>`)

  const clinicName = row.clinic_name || row.org_name || slug
  pageHtml = pageHtml.replace(
    /<title>.*?<\/title>/,
    `<title>${clinicName} — Design Preview</title>`
  )

  writeFileSync(join(slugDir, 'index.html'), pageHtml, 'utf-8')
  console.log(`  ✅ ${slug} — ${clinicName} (${row.business_type})`)

  generatedPages.push({
    slug,
    name: clinicName,
    businessType: row.business_type,
    niche: row.niche,
    batch: row.batch,
    city: row.city,
  })
}

// --- Generate publish/index.html gallery
const batches = [...new Set(generatedPages.map(p => p.batch))].sort()
const niches = [...new Set(generatedPages.map(p => p.niche))].sort()

const galleryHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Healthcare &amp; NGO Demo Gallery</title>
  <meta name="robots" content="noindex, nofollow"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #0f0f11; color: #e5e7eb; min-height: 100vh; }
    .header { padding: 48px 24px 32px; text-align: center; background: linear-gradient(to bottom, #1a1a2e, #0f0f11); border-bottom: 1px solid #1f2937; }
    .badge { display: inline-block; background: rgba(245,158,11,0.15); color: #f59e0b; border: 1px solid rgba(245,158,11,0.3); border-radius: 999px; padding: 4px 14px; font-size: 12px; font-weight: 600; margin-bottom: 16px; }
    h1 { font-size: clamp(24px, 5vw, 42px); font-weight: 900; background: linear-gradient(to right, #fff, #9ca3af); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; }
    .subtitle { color: #6b7280; font-size: 15px; margin-bottom: 6px; }
    .disclaimer { color: #b45309; font-size: 12px; background: rgba(180,83,9,0.1); border: 1px solid rgba(180,83,9,0.2); border-radius: 999px; display: inline-block; padding: 4px 14px; margin-top: 12px; }
    .controls { max-width: 1200px; margin: 24px auto; padding: 0 24px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    input[type=search] { flex: 1; min-width: 200px; background: #1f2937; border: 1px solid #374151; color: #e5e7eb; border-radius: 12px; padding: 10px 16px; font-size: 14px; outline: none; }
    input[type=search]:focus { border-color: #6366f1; }
    select { background: #1f2937; border: 1px solid #374151; color: #e5e7eb; border-radius: 12px; padding: 10px 16px; font-size: 14px; outline: none; cursor: pointer; }
    .count { color: #6b7280; font-size: 13px; }
    .grid { max-width: 1200px; margin: 0 auto; padding: 0 24px 48px; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
    .card { background: #1f2937; border: 1px solid #374151; border-radius: 16px; padding: 20px; transition: all 0.2s; cursor: default; }
    .card:hover { border-color: #6366f1; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.15); }
    .card-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px; }
    .card-badge { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 3px 8px; border-radius: 6px; }
    .badge-healthcare { background: rgba(59,130,246,0.2); color: #60a5fa; }
    .badge-ngo { background: rgba(34,197,94,0.2); color: #4ade80; }
    .card-batch { font-size: 10px; color: #6b7280; background: #111827; border-radius: 6px; padding: 3px 8px; }
    .card-name { font-size: 17px; font-weight: 800; color: #f9fafb; margin-bottom: 4px; }
    .card-type { font-size: 12px; color: #6b7280; margin-bottom: 4px; }
    .card-city { font-size: 12px; color: #4b5563; margin-bottom: 16px; }
    .card-link { display: block; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; text-align: center; text-decoration: none; font-size: 13px; font-weight: 700; padding: 10px; border-radius: 10px; transition: opacity 0.2s; }
    .card-link:hover { opacity: 0.85; }
    .hidden { display: none !important; }
    .empty { text-align: center; padding: 48px; color: #4b5563; grid-column: 1/-1; }
    @media (max-width: 600px) { .controls { flex-direction: column; } input[type=search], select { width: 100%; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="badge">Design Preview Gallery</div>
    <h1>Healthcare &amp; NGO Demos</h1>
    <p class="subtitle">${generatedPages.length} demo pages ready for review</p>
    <p class="disclaimer">⚠ Unofficial sample concepts — created for design preview only.</p>
  </div>

  <div class="controls">
    <input type="search" id="searchInput" placeholder="Search by name, type, city..." oninput="filterCards()" />
    <select id="batchFilter" onchange="filterCards()">
      <option value="">All Batches</option>
      ${batches.map(b => `<option value="${b}">${b}</option>`).join('\n      ')}
    </select>
    <select id="nicheFilter" onchange="filterCards()">
      <option value="">All Niches</option>
      ${niches.map(n => `<option value="${n}">${n.charAt(0).toUpperCase() + n.slice(1)}</option>`).join('\n      ')}
    </select>
    <span class="count" id="countLabel">${generatedPages.length} demos</span>
  </div>

  <div class="grid" id="demoGrid">
    ${generatedPages.map(p => `
    <div class="card"
      data-name="${p.name.toLowerCase()}"
      data-type="${p.businessType.toLowerCase()}"
      data-city="${(p.city || '').toLowerCase()}"
      data-batch="${p.batch}"
      data-niche="${p.niche}"
    >
      <div class="card-header">
        <span class="card-badge ${p.niche === 'ngo' ? 'badge-ngo' : 'badge-healthcare'}">${p.niche === 'ngo' ? 'NGO' : 'Healthcare'}</span>
        <span class="card-batch">${p.batch}</span>
      </div>
      <div class="card-name">${p.name}</div>
      <div class="card-type">${p.businessType.replace(/-/g, ' ')}</div>
      <div class="card-city">${p.city || ''}</div>
      <a class="card-link" href="/healthcare-ngo-demos/${p.slug}/" target="_blank">
        Open Demo →
      </a>
    </div>`).join('\n    ')}
    <div class="empty hidden" id="emptyState">No demos match your filters.</div>
  </div>

  <script>
    function filterCards() {
      const search = document.getElementById('searchInput').value.toLowerCase()
      const batch = document.getElementById('batchFilter').value
      const niche = document.getElementById('nicheFilter').value
      const cards = document.querySelectorAll('.card')
      let visible = 0
      cards.forEach(c => {
        const matchSearch = !search || c.dataset.name.includes(search) || c.dataset.type.includes(search) || c.dataset.city.includes(search)
        const matchBatch = !batch || c.dataset.batch === batch
        const matchNiche = !niche || c.dataset.niche === niche
        const show = matchSearch && matchBatch && matchNiche
        c.classList.toggle('hidden', !show)
        if (show) visible++
      })
      document.getElementById('countLabel').textContent = visible + ' demos'
      document.getElementById('emptyState').classList.toggle('hidden', visible > 0)
    }
  </script>
</body>
</html>`

writeFileSync(join(publishPath, 'index.html'), galleryHtml, 'utf-8')
console.log(`\n✅ Generated gallery: publish/index.html\n`)
console.log(`✨ All done — ${generatedPages.length} pages generated in publish/\n`)
console.log('Preview with: npx serve publish')
console.log('Then open: http://localhost:3000/healthcare-ngo-demos/\n')
