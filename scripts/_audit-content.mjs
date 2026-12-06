import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
let toolContent, guideContent
try {
  const mod = await server.ssrLoadModule('/src/content/index.ts')
  toolContent = mod.toolContent
  guideContent = mod.guideContent
} finally {
  await server.close()
}

const words = (s) => (String(s).match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length
const countImages = (s) => (String(s).match(/\[Image:/g) || []).length
const countInternal = (s) => (String(s).match(/\]\(\/[a-z0-9/-]+\)/gi) || []).length

function blockText(blocks) {
  let out = ''
  for (const b of blocks || []) {
    if (b.type === 'p' || b.type === 'note' || b.type === 'h3') out += ' ' + (b.text || '')
    else if (b.type === 'ol' || b.type === 'ul') out += ' ' + (b.items || []).join(' ')
    else if (b.type === 'table') out += ' ' + (b.headers || []).join(' ') + ' ' + (b.rows || []).flat().join(' ')
    else if (b.type === 'links') out += ' ' + (b.items || []).map((x) => (typeof x === 'string' ? x : (x.label || ''))).join(' ')
  }
  return out
}
function toolText(t) {
  let out = (t.answer || '') + ' ' + (t.intro || []).join(' ') + ' ' + (t.howTo || []).join(' ')
  for (const s of t.sections || []) out += ' ' + (s.heading || '') + ' ' + blockText(s.blocks)
  for (const f of t.faqs || []) out += ' ' + f[0] + ' ' + f[1]
  for (const s of t.sources || []) out += ' ' + s[0]
  return out
}

console.log('=== CALCULATORS ===')
const rows = []
for (const [slug, t] of Object.entries(toolContent)) {
  const txt = toolText(t)
  const headings = (t.sections || []).map((s) => s.heading)
  const has = (re) => headings.some((h) => re.test(h))
  rows.push({ slug, words: words(txt), images: countImages(txt), sources: (t.sources || []).length, faqs: (t.faqs || []).length, internal: countInternal(txt), rw: has(/real[- ]world|application|use case|used for|where .*appear/i), ex: has(/worked example|examples?/i), mist: has(/mistake|pitfall|error/i), intl: has(/international|regional|country|locale|time zone/i) })
}
rows.sort((a, b) => a.slug.localeCompare(b.slug))
for (const r of rows) console.log(`${r.slug.padEnd(26)} w=${String(r.words).padStart(4)} img=${r.images} src=${String(r.sources).padStart(2)} faq=${String(r.faqs).padStart(2)} int=${String(r.internal).padStart(2)} rw=${r.rw ? 'Y' : '.'} ex=${r.ex ? 'Y' : '.'} mist=${r.mist ? 'Y' : '.'} intl=${r.intl ? 'Y' : '.'}`)

console.log('\n=== GUIDES ===')
const grows = []
for (const [slug, g] of Object.entries(guideContent)) {
  let txt = (g.answer || '') + ' '
  for (const s of g.sections || []) txt += ' ' + s[0] + ' ' + s[1]
  for (const f of g.faq || []) txt += ' ' + f[0] + ' ' + f[1]
  for (const s of g.sources || []) txt += ' ' + s[0]
  grows.push({ slug, words: words(txt), images: countImages(txt), sources: (g.sources || []).length, faqs: (g.faq || []).length, internal: countInternal(txt) })
}
grows.sort((a, b) => a.slug.localeCompare(b.slug))
for (const r of grows) console.log(`${r.slug.padEnd(24)} w=${String(r.words).padStart(4)} img=${r.images} src=${String(r.sources).padStart(2)} faq=${String(r.faqs).padStart(2)} int=${String(r.internal).padStart(2)}`)
