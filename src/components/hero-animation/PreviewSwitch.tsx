import { Halo } from './Halo'
import { Molt } from './Molt'
import { Shackles } from './Shackles'

// Temporary: pick a demo with ?anim=molt|molt-halo|shackles while the owner compares them.
const DEMOS = { molt: Molt, 'molt-halo': Halo, shackles: Shackles }

export function HeroAnimationPreview() {
  const choice = new URLSearchParams(window.location.search).get('anim')
  const Demo = DEMOS[choice as keyof typeof DEMOS] ?? Molt
  return <Demo />
}
