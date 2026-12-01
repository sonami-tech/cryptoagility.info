// Validates src/data/ecosystems.json and research/ before each build.
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const MIN_SOURCES = 3
const STATES = ['No Public Plan', 'Planned', 'In Development', 'Partially Live', 'Fully Operational', 'Mature']
// research/ files that are not about one ecosystem.
const SHARED_RESEARCH = ['README.md', 'precedents.md', 'upstream.md', 'excluded.md']
const data = JSON.parse(readFileSync(new URL('../src/data/ecosystems.json', import.meta.url), 'utf8'))
const researchDir = new URL('../research/', import.meta.url)

// Must match the naming rule in research/README.md.
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const errors = []
const names = new Set()
const files = new Set()
for (const e of data) {
  if (names.has(e.name)) errors.push(`${e.name}: duplicate name.`)
  names.add(e.name)
  if (![1, 2, 3, null].includes(e.level)) errors.push(`${e.name}: invalid level ${e.level}.`)
  if (!STATES.includes(e.state)) errors.push(`${e.name}: invalid state ${e.state}.`)
  if (!Array.isArray(e.sources) || e.sources.length < MIN_SOURCES) {
    errors.push(`${e.name}: needs at least ${MIN_SOURCES} sources.`)
  }
  for (const s of e.sources ?? []) {
    if (!/^https:\/\//.test(s.url)) errors.push(`${e.name}: source URL must use https: ${s.url}`)
  }
  const file = `${slug(e.name)}.md`
  files.add(file)
  if (!existsSync(new URL(file, researchDir))) errors.push(`${e.name}: missing research/${file}.`)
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
console.log(`Data check passed for ${data.length} ecosystems.`)
