// Submit every canonical URL from dist/sitemap.xml to IndexNow.
// IndexNow distributes submissions to participating engines (Bing, Yandex, Seznam, Naver).
// Run AFTER the new build is deployed, so the key file and URLs resolve:
//   npm run build && npm run indexnow
import fs from 'node:fs'
import path from 'node:path'

const HOST = 'datepilot.online'
const KEY = 'b928ffecc4ca7ab14aef5b80a752a526'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

const sitemapPath = path.join(process.cwd(), 'dist', 'sitemap.xml')
if (!fs.existsSync(sitemapPath)) {
  console.error('Missing dist/sitemap.xml. Run `npm run build` first.')
  process.exit(1)
}

const sitemap = fs.readFileSync(sitemapPath, 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim())

if (urlList.length === 0) {
  console.error('No URLs found in dist/sitemap.xml.')
  process.exit(1)
}

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})

const ok = response.status === 200 || response.status === 202
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${response.status}${ok ? ' (accepted)' : ''}`)
if (!ok) {
  console.error(await response.text().catch(() => ''))
  process.exit(1)
}
console.log(`Key file (must be live): ${KEY_LOCATION}`)
