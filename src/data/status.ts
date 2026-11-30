import type { AgilityLevel, ProgressState } from './types'

export const LEVEL_INFO: Record<
  'L1' | 'L2' | 'L3' | 'None',
  { label: string; short: string; badge: string; dot: string; description: string }
> = {
  L1: {
    label: 'Level 1',
    short: 'Permissionless',
    badge: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/40',
    dot: 'bg-emerald-400',
    description:
      'Anyone can deploy and use a new signature scheme at any time. No protocol change or consensus is needed.',
  },
  L2: {
    label: 'Level 2',
    short: 'Consensus-Enabled Multi-Scheme',
    badge: 'bg-sky-400/15 text-sky-300 ring-sky-400/40',
    dot: 'bg-sky-400',
    description:
      'New schemes need a protocol upgrade or vote. Once a scheme is added, users can opt in or rotate freely.',
  },
  L3: {
    label: 'Level 3',
    short: 'Framework With Hard-Fork Requirement',
    badge: 'bg-amber-400/15 text-amber-300 ring-amber-400/40',
    dot: 'bg-amber-400',
    description:
      'A migration path or abstraction exists, but each new algorithm still needs a hard fork.',
  },
  None: {
    label: 'None',
    short: 'No Crypto Agility',
    badge: 'bg-rose-500/15 text-rose-300 ring-rose-500/40',
    dot: 'bg-rose-500',
    description:
      'The chain hard-codes its signature schemes and has no accepted migration path.',
  },
}

export function levelKey(level: AgilityLevel): keyof typeof LEVEL_INFO {
  return level === null ? 'None' : (`L${level}` as const)
}

export const STATE_INFO: Record<
  ProgressState,
  { badge: string; bar: string; description: string }
> = {
  None: {
    badge: 'bg-slate-500/15 text-slate-300 ring-slate-500/40',
    bar: 'bg-slate-500',
    description: 'No work toward crypto agility exists.',
  },
  Planned: {
    badge: 'bg-violet-400/15 text-violet-300 ring-violet-400/40',
    bar: 'bg-violet-400',
    description: 'A proposal or roadmap exists, but little code is written.',
  },
  'In Development': {
    badge: 'bg-orange-400/15 text-orange-300 ring-orange-400/40',
    bar: 'bg-orange-400',
    description: 'Code, specs, or testnets are in active development.',
  },
  'Partially Live': {
    badge: 'bg-yellow-300/15 text-yellow-200 ring-yellow-300/40',
    bar: 'bg-yellow-300',
    description: 'Some parts are live on mainnet, and other parts are still in progress.',
  },
  'Fully Operational': {
    badge: 'bg-lime-400/15 text-lime-300 ring-lime-400/40',
    bar: 'bg-lime-400',
    description: 'The capability is live on mainnet and users can use it today.',
  },
  Mature: {
    badge: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/40 shadow-[0_0_12px_rgba(52,211,153,0.35)]',
    bar: 'bg-emerald-400',
    description: 'The capability has been live for years and is proven in production.',
  },
}
