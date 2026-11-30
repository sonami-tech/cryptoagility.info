import { LevelBadge, StateBadge } from './components/Badges'
import { Hero } from './components/Hero'
import { StatusTable } from './components/StatusTable'
import breaksTimeline from './assets/breaks-timeline.svg'
import { ecosystems, RESEARCH_DATE } from './data/ecosystems'
import { LEVEL_INFO, levelKey } from './data/status'
import type { AgilityLevel, ProgressState } from './data/types'
import { PROGRESS_STATES } from './data/types'

const ISSUES_URL = 'https://github.com/sonami-tech/cryptoagility.info/issues'

function Section({ id, eyebrow, title, intro, children }: {
  id: string
  eyebrow: string
  title: string
  intro?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-6 px-5 py-16 md:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
      {intro && <div className="mt-4 max-w-3xl text-slate-300">{intro}</div>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

const THREATS = [
  {
    icon: <path d="M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9M3.6 8.5c2.5 4.3 6.4 8.2 10.7 10.7M20.4 8.5c-2.5 4.3-6.4 8.2-10.7 10.7M12 3c4.97 0 9 4.03 9 9" />,
    title: 'Quantum Computers',
    text: "Shor's algorithm recovers private keys from ECDSA and Ed25519 public keys.",
  },
  {
    icon: <path d="M9 3h6M10 3v4M14 3v4M5 9h14v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM9 13h.01M15 13h.01M9 17h6" />,
    title: 'AI Cryptanalysis',
    text: 'In 2026 an AI model halved the key strength of HAWK, a post-quantum candidate.',
    href: 'https://www.anthropic.com/research/discovering-cryptographic-weaknesses',
  },
  {
    icon: <path d="M12 8v5l3 2M12 21a8 8 0 1 0 0-16a8 8 0 0 0 0 16zM9 2h6" />,
    title: 'Slow Upgrades',
    text: 'A hard fork takes months or years. Exposed keys can be drained in hours.',
  },
]

function WhyItMatters() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
      <ul className="space-y-6">
        {THREATS.map((t) => (
          <li key={t.title} className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-300 ring-1 ring-rose-500/30">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {t.icon}
              </svg>
            </span>
            <div>
              <h3 className="font-semibold text-white">{t.title}</h3>
              <p className="text-slate-400">
                {t.text}{' '}
                {t.href && (
                  <a href={t.href} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
                    Source.
                  </a>
                )}
              </p>
            </div>
          </li>
        ))}
        <li className="rounded-xl border-l-2 border-emerald-400 bg-emerald-400/5 px-4 py-3 text-slate-200">
          Breaks are normal. What matters is whether users can move to a safe scheme before attackers move first.
        </li>
      </ul>
      <figure>
        <img
          src={breaksTimeline}
          alt="A timeline of well-known ciphers and algorithms that were trusted and then broken, from Caesar around 850 to HAWK in 2026."
          className="w-full rounded-2xl shadow-2xl shadow-black/40"
        />
      </figure>
    </div>
  )
}

const LEVELS: AgilityLevel[] = [1, 2, 3, null]

// Some chains share a ticker (Ethereum and Base use ETH), so their chips show the name.
const SHARED_TICKERS = new Set(
  ecosystems.map((e) => e.ticker).filter((t, i, all) => all.indexOf(t) !== i),
)

// Level rows by progress columns. Each cell lists the ecosystems with that rating.
function Chips({ lvl, state }: { lvl: AgilityLevel; state: ProgressState }) {
  const dot = LEVEL_INFO[levelKey(lvl)].dot
  return (
    <div className="flex flex-wrap gap-1">
      {ecosystems
        .filter((e) => e.level === lvl && e.state === state)
        .map((e) => (
          <span key={e.name} className={`rounded-md px-1.5 py-0.5 text-xs font-medium text-slate-950 ${dot}`} title={e.name}>
            {SHARED_TICKERS.has(e.ticker) ? e.name : e.ticker}
          </span>
        ))}
    </div>
  )
}

// Compact layout for small screens: one card per level, listing only states that have ecosystems.
function RatingCards() {
  return (
    <div className="space-y-3 md:hidden">
      {LEVELS.map((lvl) => {
        const info = LEVEL_INFO[levelKey(lvl)]
        const states = [...PROGRESS_STATES].reverse().filter((s) => ecosystems.some((e) => e.level === lvl && e.state === s))
        return (
          <div key={info.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="flex items-center gap-2">
              <LevelBadge level={lvl} />
              <span className="font-semibold text-slate-100">{info.short}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">{info.description}</p>
            {states.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">No ecosystems have this rating.</p>
            ) : (
              <dl className="mt-3 space-y-2">
                {states.map((s) => (
                  <div key={s} className="grid grid-cols-[8.5rem_1fr] items-start gap-2">
                    <dt>
                      <StateBadge state={s} />
                    </dt>
                    <dd>
                      <Chips lvl={lvl} state={s} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )
      })}
    </div>
  )
}

function RatingMatrix() {
  const states = PROGRESS_STATES
  return (
    <>
    <RatingCards />
    <div className="hidden overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 md:block">
      <table className="w-full min-w-[860px] table-fixed border-collapse text-sm">
        <thead>
          <tr>
            <th scope="col" className="w-56 p-3 text-left text-xs uppercase tracking-wider text-slate-500">
              Level / Progress
            </th>
            {states.map((s) => (
              <th key={s} scope="col" className="p-3 text-left align-bottom">
                <StateBadge state={s} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {LEVELS.map((lvl) => {
            const info = LEVEL_INFO[levelKey(lvl)]
            return (
              <tr key={info.label} className="border-t border-slate-800">
                <th scope="row" className="p-3 text-left align-top font-normal">
                  <LevelBadge level={lvl} />
                  <div className="mt-1.5 font-semibold text-slate-100">{info.short}</div>
                  <p className="mt-1 text-xs text-slate-500">{info.description}</p>
                </th>
                {states.map((s) => (
                  <td key={s} className="border-l border-slate-800/70 p-2 align-top">
                    <Chips lvl={lvl} state={s} />
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
    </>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />

        <Section
          id="status"
          eyebrow="The Status"
          title="Major Ecosystems at a Glance"
          intro={
            <p>
              Ratings cover how users secure their funds, based on public sources as of {RESEARCH_DATE}. The list
              includes every blockchain in the CoinMarketCap top 100, plus other notable chains. Select a row for
              details and sources.
            </p>
          }
        >
          <StatusTable />
        </Section>

        <Section id="why" eyebrow="The Problem" title="Why Crypto Agility Matters">
          <WhyItMatters />
        </Section>

        <Section
          id="ratings"
          eyebrow="The Framework"
          title="How to Read the Ratings"
          intro={
            <p>
              The level shows what a chain's design allows: who can add a new signature scheme, and how. Progress
              shows how far the chain has come on its own roadmap toward that capability.
            </p>
          }
        >
          <RatingMatrix />
        </Section>
      </main>

      <footer className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            This page is for education only. It is not financial or security advice. Something out of date?{' '}
            <a href={ISSUES_URL} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
              Request an update on GitHub
            </a>
            .
          </p>
          <p className="text-slate-600">
            Made by{' '}
            <a href="https://sonami.cc" target="_blank" rel="noreferrer" className="hover:text-slate-400">
              Sōnami
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  )
}
