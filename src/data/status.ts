import type { AgilityLevel, ProgressState } from './types'

export const LEVEL_INFO: Record<
  'L1' | 'L2' | 'L3' | 'None',
  { label: string; short: string; switchTime: string; badge: string; dot: string; description: string }
> = {
  L1: {
    label: 'Level 1',
    short: 'Permissionless',
    switchTime: 'Hours to Days',
    badge: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/40',
    dot: 'bg-emerald-400',
    description:
      "Any user can add and use verifiers for signature schemes of their choice as the protocol's spend rule for native funds, without permission or a protocol change for each scheme. Users must be able to authorize transfers and pay fees from those funds with only the chosen scheme and keys they control. No one can spend those funds or change their spend rule without authorization under that signing policy. Independent maintenance of shared verifier code is an exception: treat it as chain-upgrade authority and disclose it. A bypass through the owner's old key still fails, including through shared code. Setup must be practical, and full transfers must fit the chain's limits and obtain timely inclusion at an affordable fee under heavy demand.",
  },
  L2: {
    label: 'Level 2',
    short: 'Modular Upgrade',
    switchTime: 'Days to Weeks',
    badge: 'bg-sky-400/15 text-sky-300 ring-sky-400/40',
    dot: 'bg-sky-400',
    description:
      'A new scheme plugs into the existing rules for spending and fees. The normal upgrade process can switch it on.',
  },
  L3: {
    label: 'Level 3',
    short: 'Structural Change',
    switchTime: 'Weeks to Years',
    badge: 'bg-amber-400/15 text-amber-300 ring-amber-400/40',
    dot: 'bg-amber-400',
    description:
      'A new scheme needs a larger protocol change, such as a new transaction or output type. Public evidence shows a path.',
  },
  None: {
    label: 'None',
    short: 'No Clear Path',
    switchTime: 'Unknown',
    badge: 'bg-slate-400/15 text-slate-300 ring-slate-400/40',
    dot: 'bg-slate-400',
    description:
      'No plan, development, discussion, or past upgrade shows a public path to a new scheme.',
  },
}

export function levelKey(level: AgilityLevel): keyof typeof LEVEL_INFO {
  return level === null ? 'None' : (`L${level}` as const)
}

export const STATE_INFO: Record<
  ProgressState,
  { short: string; badge: string; bar: string; description: string }
> = {
  'No Public Plan': {
    short: 'No Plan',
    badge: 'bg-slate-500/15 text-slate-300 ring-slate-500/40',
    bar: 'bg-slate-500',
    description: 'No roadmap or work toward adding new schemes is publicly visible.',
  },
  Planned: {
    short: 'Planned',
    badge: 'bg-violet-400/15 text-violet-300 ring-violet-400/40',
    bar: 'bg-violet-400',
    description: 'A roadmap or proposal exists, but little code is written.',
  },
  'In Development': {
    short: 'Development',
    badge: 'bg-orange-400/15 text-orange-300 ring-orange-400/40',
    bar: 'bg-orange-400',
    description: 'Code, specs, or test networks are in active development.',
  },
  'Partially Live': {
    short: 'Partial',
    badge: 'bg-yellow-300/15 text-yellow-200 ring-yellow-300/40',
    bar: 'bg-yellow-300',
    description: 'Part of the roadmap is live on mainnet.',
  },
  'Fully Operational': {
    short: 'Operational',
    badge: 'bg-lime-400/15 text-lime-300 ring-lime-400/40',
    bar: 'bg-lime-400',
    description: 'The roadmap is live on mainnet, and users can use it today.',
  },
  Mature: {
    short: 'Mature',
    badge: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/40 shadow-[0_0_12px_rgba(52,211,153,0.35)]',
    bar: 'bg-emerald-400',
    description: 'The capability has been live for years and is proven in production.',
  },
}
