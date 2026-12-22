import { LevelBadge, ProgressMeter, StateBadge } from './components/Badges'
import { MarketCapMap } from './components/MarketCapMap'
import { CopyLink } from './components/CopyLink'
import { Hero } from './components/Hero'
import { StatusTable } from './components/StatusTable'
import breaksTimeline from './assets/breaks-timeline.svg'
import { SECTIONS } from './data/anchors'
import { COVERAGE, ISSUES_URL, RULES_URL } from './data/ecosystems'
import { MARKET_CAP_MAP_TITLE } from './data/marketCapChart'
import { LEVEL_INFO, STATE_INFO, levelKey } from './data/status'
import type { AgilityLevel } from './data/types'
import { PROGRESS_STATES } from './data/types'

function Section({ id, alias, title, intro, children }: {
  id: string
  alias?: string
  title: string
  intro?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-6 px-5 py-16 md:py-20">
      {alias && <span id={alias} aria-hidden="true" className="absolute top-0 scroll-mt-6" />}
      <div className="flex items-start justify-between gap-4">
        <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
        <span className="mt-0.5 md:mt-1">
          <CopyLink anchor={id} label={`Copy link to ${title}`} />
        </span>
      </div>
      {intro && <div className="mt-4 text-slate-300">{intro}</div>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function InlineUpdatePrompt() {
  return (
    <span className="inline-block text-[clamp(0.75em,3.9vw,1em)] whitespace-nowrap">
      Something out of date?{' '}
      <a href={ISSUES_URL} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
        Request an update
      </a>
      .
    </span>
  )
}

function WhyItMatters() {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-4 text-slate-300 lg:max-w-prose">
        <p>
          Blockchains protect funds using digital signatures. A signature scheme is safe only until new technology or new
          attacks can break it.
        </p>
        <p>
          Two threats are growing fast. Quantum computers will soon be powerful enough to break the schemes that most
          chains use today. AI tools are also finding serious flaws in both classical and post-quantum
          cryptography at an alarming rate.
        </p>
        <p>
          A hard fork is the traditional requirement for upgrading a blockchain, but it can take months or years. At AI
          speed, a chain may have only days to respond. A chain must be <em>agile</em>: able to upgrade its cryptography
          quickly to give users a safe migration path before attackers get there first.
        </p>
        <p>
          How realistic is a loss of funds? Very realistic for dormant accounts and unmaintained chains. On an actively
          maintained chain with an upgrade path, users who move their funds in time stay safe. Over the long run, a loss of
          confidence would harm crypto far more. The defense is to make upgrades routine, with the tools and procedures in
          place before they are needed. Chains that stay ahead of threats earn lasting confidence. One chain's failure
          can make headlines that shake confidence in the whole industry.
        </p>
      </div>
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

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6v4l2.5 1.75" />
    </svg>
  )
}

function RatingGuide() {
  return (
    <div className="space-y-12">
      <div>
        <h3 className="text-xl font-semibold text-white">Agility Levels</h3>
        <p className="mt-1 text-slate-400">Level shows what each chain's design allows. Level 1 is the most agile.</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((lvl) => {
            const info = LEVEL_INFO[levelKey(lvl)]
            return (
              <li
                key={info.label}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <span className={`absolute inset-x-0 top-0 h-1 ${info.dot}`} aria-hidden="true" />
                <div>
                  <LevelBadge level={lvl} />
                </div>
                <h4 className="mt-3 font-semibold text-slate-100">{info.short}</h4>
                <p className="mt-2 text-sm text-slate-400">{info.description}</p>
                <div className="mt-auto pt-4">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-800 pt-4 text-sm">
                    <span className="text-slate-500">
                      <ClockIcon />
                    </span>
                    <span className="text-slate-400">Time to Switch:</span>
                    <span className="font-semibold text-slate-100 sm:basis-full sm:pl-6">{info.switchTime}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-white">Progress States</h3>
        <p className="mt-1 text-slate-400">Progress shows how far each chain has come toward a new signing scheme for users, through its roadmap or a scheme it has already added.</p>
        <ol className="mt-4 divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/60">
          {PROGRESS_STATES.map((s) => (
            <li key={s} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex shrink-0 items-center gap-3">
                <span className="w-36 shrink-0">
                  <StateBadge state={s} />
                </span>
                <ProgressMeter state={s} />
              </div>
              <p className="text-sm text-slate-400">{STATE_INFO[s].description}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="text-sm text-slate-400">
        Every rating follows the same{' '}
        <a href={RULES_URL} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
          detailed rating rules
        </a>
        .
      </p>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />

        <Section
          id={SECTIONS.status}
          title="Ecosystems at a Glance"
          intro={
            <div className="space-y-4">
              <p>
                Each chain has two ratings. Level shows how easily its design can switch cryptography (Level 1 is the
                most agile). Progress shows how far it has come toward a new signing scheme. See{' '}
                <a href="#ratings" className="text-sky-300 hover:underline">
                  How to Read the Ratings
                </a>
                .
              </p>
              <p>
                We use the{' '}
                <a href={COVERAGE.rankingUrl} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
                  CoinMarketCap top {COVERAGE.cutoff} assets
                </a>{' '}
                to find live chains that users can spend on. We also list other notable chains.{' '}
                <InlineUpdatePrompt />
              </p>
            </div>
          }
        >
          <StatusTable />
        </Section>

        <Section
          id={SECTIONS.map}
          alias={SECTIONS.mapAlias}
          title={MARKET_CAP_MAP_TITLE}
          intro={
            <p>
              The map compares each chain’s Agility Score with its asset’s circulating market cap in US dollars.
              The score combines Agility Level and Progress on a scale from 0 to 100.{' '}
              <InlineUpdatePrompt />
            </p>
          }
        >
          <MarketCapMap labelledBy="market-cap-map-title" />
        </Section>

        <Section id={SECTIONS.ratings} title="How to Read the Ratings">
          <RatingGuide />
        </Section>

        <Section id={SECTIONS.why} title="Why Crypto Agility Matters">
          <WhyItMatters />
        </Section>
      </main>

      <footer className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Something out of date? Missing your favorite chain?{' '}
            <a href={ISSUES_URL} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
              Request an update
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
