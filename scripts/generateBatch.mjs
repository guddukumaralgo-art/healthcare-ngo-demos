import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, rmSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import Papa from 'papaparse'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

// --- Args: node generateBatch.mjs <batch_name>
const batchArg = process.argv[2] || 'batch_1'
console.log(`\n🚀 Generating batch: ${batchArg}\n`)

// --- Read CSV
const csvPath = join(ROOT, 'src', 'data', 'leads.csv')
const csvContent = readFileSync(csvPath, 'utf-8')
const { data: rows, errors } = Papa.parse(csvContent, { header: true, skipEmptyLines: true })

if (errors.length) {
  console.warn('CSV parse warnings:', errors.map(e => e.message))
}

// --- Filter rows
const filtered = rows.filter(r => r.batch === batchArg && r.status === 'ready')
console.log(`Found ${filtered.length} rows for batch "${batchArg}" with status "ready"\n`)

if (!filtered.length) {
  console.log('No rows to process. Exiting.')
  process.exit(0)
}

// --- Check dist/
const distPath = join(ROOT, 'dist')
if (!existsSync(distPath)) {
  console.error('❌ dist/ folder not found. Run "npm run build" first.')
  process.exit(1)
}

// --- Read dist/index.html template
const distIndexPath = join(distPath, 'index.html')
const distHtml = readFileSync(distIndexPath, 'utf-8')

// --- Create publish/ folder
const publishPath = join(ROOT, 'publish')
mkdirSync(publishPath, { recursive: true })

// --- Copy dist/assets to publish/assets (clean first to remove stale bundles)
const distAssetsPath = join(distPath, 'assets')
const publishAssetsPath = join(publishPath, 'assets')
if (existsSync(distAssetsPath)) {
  if (existsSync(publishAssetsPath)) rmSync(publishAssetsPath, { recursive: true, force: true })
  cpSync(distAssetsPath, publishAssetsPath, { recursive: true })
  console.log('✅ Copied assets to publish/assets/\n')
}

// --- Fix asset paths in template to use absolute base
function fixAssetPaths(html) {
  return html
    .replace(/src="\/healthcare-ngo-demos\/assets\//g, 'src="/healthcare-ngo-demos/assets/')
    .replace(/href="\/healthcare-ngo-demos\/assets\//g, 'href="/healthcare-ngo-demos/assets/')
    .replace(/src="assets\//g, 'src="/healthcare-ngo-demos/assets/')
    .replace(/href="assets\//g, 'href="/healthcare-ngo-demos/assets/')
    .replace(/healthcare-premium-demos/g, 'healthcare-ngo-demos')
}

// --- Generate each page
for (const row of filtered) {
  const slug = (row.slug || '').trim()
  if (!slug) {
    console.warn('⚠️  Skipping row with empty slug:', row)
    continue
  }

  const slugDir = join(publishPath, slug)
  mkdirSync(slugDir, { recursive: true })

  // Sanitise row data (prevent XSS via JSON injection)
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
  // Inject before </head>
  pageHtml = pageHtml.replace('</head>', `${injectionScript}\n</head>`)

  // Update <title>
  const clinicName = row.clinic_name || row.org_name || slug
  pageHtml = pageHtml.replace(
    /<title>.*?<\/title>/,
    `<title>${clinicName} — Design Preview</title>`
  )

  writeFileSync(join(slugDir, 'index.html'), pageHtml, 'utf-8')
  console.log(`  ✅ Generated: publish/${slug}/index.html (${clinicName})`)
}

console.log(`\n✨ Batch "${batchArg}" complete — ${filtered.length} pages generated.\n`)
