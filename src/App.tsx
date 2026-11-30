import { LevelBadge, StateBadge } from './components/Badges'
import { StatusTable } from './components/StatusTable'
import { TweetEmbed } from './components/TweetEmbed'
import { LEVEL_INFO, STATE_INFO, levelKey } from './data/status'
import { RESEARCH_DATE } from './data/ecosystems'
import { PROGRESS_STATES } from './data/types'

const BROKEN = [
  ['DES', '1998'],
  ['MD5', '2008'],
  ['SHA-1', '2017'],
  ['Rainbow', '2022'],
  ['SIKE', '2022'],
  ['HAWK', '2026'],
]

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="mt-2 space-y-2 text-slate-300">{children}</div>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-bold text-white">
            Crypto <span className="text-emerald-300">Agility</span>
          </a>
          <div className="hidden gap-6 text-sm text-slate-400 sm:flex">
            <a href="#why" className="hover:text-white">Why It Matters</a>
            <a href="#levels" className="hover:text-white">Levels</a>
            <a href="#status" className="hover:text-white">Status</a>
            <a href="#ckb" className="hover:text-white">CKB</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.18),transparent_60%)]" />
          <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 md:pt-28">
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              When Cryptography Breaks, Can Your Blockchain Move?
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Crypto agility is the ability of a blockchain to switch to new signature schemes when old ones fail.
              Quantum computers and AI both threaten the math that protects wallets today. This page explains why
              agility matters and rates how ready each major ecosystem is.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#status" className="rounded-full bg-emerald-400 px-5 py-2.5 font-semibold text-slate-950 hover:bg-emerald-300">
                See the Status Table
              </a>
              <a href="#why" className="rounded-full px-5 py-2.5 font-semibold text-slate-200 ring-1 ring-slate-700 hover:ring-slate-500">
                Why It Matters
              </a>
            </div>
          </div>
        </section>

        <Section id="why" eyebrow="The Problem" title="Why Crypto Agility Matters">
          <div className="grid gap-5 md:grid-cols-3">
            <Card title="Cryptography Has a Lifespan">
              <p>
                Every trusted algorithm can fail. DES, MD5, SHA-1, Rainbow, and SIKE were all trusted, and all
                broke. A blockchain that cannot change its signatures is betting that today's math lasts forever.
              </p>
            </Card>
            <Card title="AI Is Speeding Up the Clock">
              <p>
                AI models now find new attacks on cryptography. In 2026 an AI found a new attack on HAWK, and the
                Ethereum Foundation called AI "a more urgent risk" than quantum computers.
              </p>
            </Card>
            <Card title="Quantum Computers Target Wallets">
              <p>
                Shor's algorithm can recover a private key from an elliptic curve public key. Most chains use ECDSA
                or Ed25519, so a large quantum computer could take funds from any exposed key.
              </p>
            </Card>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Trusted, Then Broken</h3>
            <ol className="mt-4 flex flex-wrap items-center gap-2">
              {BROKEN.map(([name, year], i) => (
                <li key={name} className="flex items-center gap-2">
                  <span className="rounded-lg bg-rose-500/10 px-3 py-1.5 text-sm ring-1 ring-rose-500/30">
                    <span className="font-semibold text-rose-200">{name}</span>{' '}
                    <span className="font-mono text-xs text-rose-300/70">{year}</span>
                  </span>
                  {i < BROKEN.length - 1 && <span className="text-slate-600">→</span>}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 grid items-center gap-8 md:grid-cols-2">
            <div className="space-y-4 text-slate-300">
              <h3 className="text-2xl font-semibold text-white">The Q-Day Question</h3>
              <p>
                Picture the worst case. A whole class of algorithms breaks at once, from quantum computers or from AI.
                On most chains, users can do nothing until developers ship a fork and the network agrees to it.
              </p>
              <p>
                On a crypto-agile chain, users can act on their own. They move funds to a lock that uses a safe
                scheme, and they do not wait for anyone.
              </p>
              <p className="text-sm text-slate-400">
                Jordan Mack shared this warning on X with a video. Read the full drill write-up on the{' '}
                <a href="https://blog.sonami.cc/posts/post-quantum-hybrid-lock-ckb/" target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
                  Sōnami blog
                </a>
                .
              </p>
            </div>
            <TweetEmbed />
          </div>
        </Section>

        <Section id="levels" eyebrow="The Framework" title="How We Rate Crypto Agility">
          <p className="max-w-3xl text-slate-300">
            Each ecosystem gets two ratings. The agility level shows who can add a new signature scheme. The progress
            state shows how much of that capability is live today.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {([1, 2, 3, null] as const).map((lvl) => {
              const info = LEVEL_INFO[levelKey(lvl)]
              return (
                <div key={info.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                  <LevelBadge level={lvl} />
                  <h3 className="mt-3 font-semibold text-white">{info.short}</h3>
                  <p className="mt-1 text-sm text-slate-400">{info.description}</p>
                </div>
              )
            })}
          </div>
          <h3 className="mt-12 text-xl font-semibold text-white">Progress States</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {PROGRESS_STATES.map((s) => (
              <li key={s} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <StateBadge state={s} />
                <p className="mt-2 text-xs text-slate-400">{STATE_INFO[s].description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="status" eyebrow="The Status" title="Major Ecosystems at a Glance">
          <p className="mb-6 max-w-3xl text-slate-300">
            Ratings focus on how users secure their funds. They reflect public sources as of {RESEARCH_DATE}. The
            field moves fast, so check the linked sources before you rely on a rating.
          </p>
          <StatusTable />
        </Section>

        <Section id="ckb" eyebrow="Spotlight" title="How CKB Does It">
          <div className="grid gap-5 md:grid-cols-3">
            <Card title="Locks Are Programs">
              <p>
                On CKB, the rule that guards a cell is a lock script. It is a RISC-V program that runs in CKB-VM.
                The protocol does not hard-code secp256k1 or any other scheme.
              </p>
            </Card>
            <Card title="Deploy, Adopt, Migrate">
              <p>
                A developer deploys a new lock. A user makes an address that points to its code hash. The user then
                moves funds to that address. There is no fork and no vote.
              </p>
            </Card>
            <Card title="Big Signatures Fit">
              <p>
                Signatures live in the witness, apart from the lock. Inputs that share a lock are checked as one
                group, so one signature can cover many cells.
              </p>
            </Card>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.05] p-6">
              <h3 className="text-lg font-semibold text-white">SPHINCS+ on Mainnet</h3>
              <p className="mt-2 text-slate-300">
                Cryptape built a quantum-resistant lock script with SPHINCS+, the hash-based scheme NIST standardized
                as SLH-DSA in FIPS 205. ScaleBit audited it, and it supports 12 parameter sets. The community wallet
                Quantum Purse uses it.
              </p>
              <a href="https://github.com/cryptape/quantum-resistant-lock-script" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-sky-300 hover:underline">
                View the Lock Script Repository
              </a>
            </div>
            <div className="rounded-2xl border border-sky-400/30 bg-sky-400/[0.05] p-6">
              <h3 className="text-lg font-semibold text-white">A New Lock in About an Hour</h3>
              <p className="mt-2 text-slate-300">
                In a Q-Day drill, the Sōnami team used AI to write, test, and deploy a hybrid lock on CKB testnet in
                1 hour, 8 minutes, and 48 seconds. The lock needs both a HAETAE-5 lattice signature and a QR-UOV
                multivariate signature, so one broken family cannot open it.
              </p>
              <a href="https://github.com/jordanmack/ckb-hybrid-pq-lock" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-sky-300 hover:underline">
                View the Hybrid Lock Source
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-slate-800">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-slate-500">
          <p>
            This page is for education only and is not financial or security advice. Ratings use the framework above
            and public sources. Select any row in the table to see its sources.
          </p>
        </div>
      </footer>
    </div>
  )
}
