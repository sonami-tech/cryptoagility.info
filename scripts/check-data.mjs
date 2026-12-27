// Validates ecosystem data, market caps, and research/ before each build.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { MAP_CHAIN_PREFIX, SECTIONS, chainAnchor } from '../src/data/anchors.ts'

const MIN_SOURCES = 3
const MAX_STATUS = 36
const STATES = ['No Public Plan', 'Planned', 'In Development', 'Partially Live', 'Fully Operational', 'Mature']
// research/ files that are not about one ecosystem.
const SHARED_RESEARCH = ['README.md', 'precedents.md', 'upstream.md', 'excluded.md']
const { ecosystems, marketCaps, snapshotDate } = JSON.parse(readFileSync(new URL('../src/data/ecosystems.json', import.meta.url), 'utf8'))
const researchDir = new URL('../research/', import.meta.url)


const isIsoDate = (date) => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date

const errors = []
const names = new Set()
const files = new Set()
const usedAssets = new Set()
// Chain anchors share the page with section anchors and section title ids.
const reserved = new Set(Object.values(SECTIONS).flatMap((id) => [id, `${id}-title`]))
const anchors = new Set()
if (!isIsoDate(snapshotDate)) {
  errors.push('Expected a valid ISO snapshot date.')
}
for (const e of ecosystems) {
  if (names.has(e.name)) errors.push(`${e.name}: duplicate name.`)
  names.add(e.name)
  const anchor = chainAnchor(e.name)
  if (anchors.has(anchor) || reserved.has(anchor) || anchor.startsWith(MAP_CHAIN_PREFIX)) errors.push(`${e.name}: link anchor #${anchor} is already in use.`)
  anchors.add(anchor)
  if (!isIsoDate(e.evaluatedOn)) errors.push(`${e.name}: evaluatedOn must be a valid ISO date (YYYY-MM-DD).`)
  const asset = e.marketCapAsset
  if (asset === null) {
    const note = e.marketCapNote
    if (typeof note?.reason !== 'string' || !note.reason || !/^https:\/\//.test(note.url)) {
      errors.push(`${e.name}: explain the missing market cap and link to its source.`)
    }
  } else {
    if (typeof asset !== 'string' || !Object.hasOwn(marketCaps, asset)) {
      errors.push(`${e.name}: expected a market cap asset reference or an explicit null.`)
    }
    if (e.marketCapNote !== undefined) errors.push(`${e.name}: remove the missing market cap note.`)
    usedAssets.add(asset)
  }
  if (![1, 2, 3, null].includes(e.level)) errors.push(`${e.name}: invalid level ${e.level}.`)
  if (!STATES.includes(e.state)) errors.push(`${e.name}: invalid state ${e.state}.`)
  // Level None has no path to a new scheme, so it cannot make progress.
  if (e.level === null && e.state !== 'No Public Plan') errors.push(`${e.name}: Level None must be No Public Plan.`)
  // The Where It Stands labels must stay short enough to scan.
  if (typeof e.statusNow !== 'string' || !e.statusNow || e.statusNow.length > MAX_STATUS) {
    errors.push(`${e.name}: statusNow must be 1 to ${MAX_STATUS} characters.`)
  }
  if (e.statusNext !== null && (typeof e.statusNext !== 'string' || !e.statusNext || e.statusNext.length > MAX_STATUS)) {
    errors.push(`${e.name}: statusNext must be null or 1 to ${MAX_STATUS} characters.`)
  }
  // A confirmed qualifying transfer backs Partially Live and above, and its date must match a milestone.
  const needsAddition = ['Partially Live', 'Fully Operational', 'Mature'].includes(e.state)
  if (needsAddition && e.liveAddition === undefined) {
    errors.push(`${e.name}: ${e.state} needs a liveAddition date.`)
  }
  if (!needsAddition && e.liveAddition !== undefined) {
    errors.push(`${e.name}: remove liveAddition, which only backs Partially Live and above.`)
  }
  if (e.liveAddition !== undefined && (e.level === null || !isIsoDate(e.liveAddition) ||
    e.liveAddition > e.evaluatedOn || !e.keyMilestones?.some((m) => m.date === e.liveAddition))) {
    errors.push(`${e.name}: liveAddition must be a past milestone date on a Level 1, 2, or 3 chain.`)
  }
  if (!Array.isArray(e.sources) || e.sources.length < MIN_SOURCES) {
    errors.push(`${e.name}: needs at least ${MIN_SOURCES} sources.`)
  }
  for (const s of e.sources ?? []) {
    if (!/^https:\/\//.test(s.url)) errors.push(`${e.name}: source URL must use https: ${s.url}`)
  }
  const file = `${anchor}.md`
  files.add(file)
  if (!existsSync(new URL(file, researchDir))) errors.push(`${e.name}: missing research/${file}.`)
}

for (const [asset, quote] of Object.entries(marketCaps)) {
  if (!/^[a-z0-9-]+$/.test(asset) || !quote || !Number.isFinite(quote.usd) || quote.usd <= 0 ||
    typeof quote.symbol !== 'string' || !quote.symbol) {
    errors.push(`${asset}: expected a valid USD market cap and symbol.`)
  }
  if (!usedAssets.has(asset)) errors.push(`${asset}: market cap has no matching ecosystem.`)
}

for (const f of readdirSync(researchDir)) {
  if (f.endsWith('.md') && !files.has(f) && !SHARED_RESEARCH.includes(f)) {
    errors.push(`research/${f}: no matching ecosystem in src/data/ecosystems.json.`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`Data check passed for ${ecosystems.length} ecosystems.`)
