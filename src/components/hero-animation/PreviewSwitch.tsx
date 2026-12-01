import { HALO, HALO_LITE, MOLT } from './configs'
import { Rings } from './Rings'

// Temporary: pick a demo with ?anim=molt|molt-halo|molt-halo-lite while the owner compares them.
const DEMOS = { molt: MOLT, 'molt-halo': HALO, 'molt-halo-lite': HALO_LITE }

export function HeroAnimationPreview() {
  const choice = new URLSearchParams(window.location.search).get('anim')
  return <Rings cfg={DEMOS[choice as keyof typeof DEMOS] ?? MOLT} />
}
