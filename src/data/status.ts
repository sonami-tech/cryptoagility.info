import type { AgilityLevel, ProgressState } from './types'

export const LEVEL_INFO: Record<
  'L1' | 'L2' | 'L3' | 'None',
  { label: string; short: string; switchTime: string; badge: string; dot: string; description: string }
> = {
  L1: {
    label: 'Level 1',
    short: 'Permissionless',
    switchTime: 'Days to Weeks',
    badge: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/40',
    dot: 'bg-emerald-400',
    description:
      'Any user can deploy any new signature scheme and secure funds with it at practical cost. No fork, vote, or permission is needed.',
  },
  L2: {
    label: 'Level 2',
    short: 'Modular Upgrade',
    switchTime: 'Weeks to Months',
    badge: 'bg-sky-400/15 text-sky-300 ring-sky-400/40',
    dot: 'bg-sky-400',
    description:
      'A new scheme plugs into the existing rules for spending and fees. The normal upgrade process can switch it on.',
  },
  L3: {
    label: 'Level 3',
    short: 'Structural Change',
    switchTime: 'Months to Years',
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
    description: 'No roadmap, work, or live added scheme for users is publicly visible.',
  },
  Planned: {
    short: 'Planned',
    badge: 'bg-violet-400/15 text-violet-300 ring-violet-400/40',
    bar: 'bg-violet-400',
    description: 'A roadmap or proposal toward a new signing scheme exists, but little code is written.',
  },
  'In Development': {
    short: 'Development',
    badge: 'bg-orange-400/15 text-orange-300 ring-orange-400/40',
    bar: 'bg-orange-400',
    description: 'Code, specs, or test networks are in active development, or a new verifier has shipped with no confirmed use.',
  },
  'Partially Live': {
    short: 'Partial',
    badge: 'bg-yellow-300/15 text-yellow-200 ring-yellow-300/40',
    bar: 'bg-yellow-300',
    description: 'A new signing scheme has been used on mainnet. A documented route for every user is still missing.',
  },
  'Fully Operational': {
    short: 'Operational',
    badge: 'bg-lime-400/15 text-lime-300 ring-lime-400/40',
    bar: 'bg-lime-400',
    description: 'A new signing scheme is live on mainnet, and any user can use it today.',
  },
  Mature: {
    short: 'Mature',
    badge: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/40 shadow-[0_0_12px_rgba(52,211,153,0.35)]',
    bar: 'bg-emerald-400',
    description: 'New signing schemes have seen steady use on mainnet for at least three years.',
  },
}
