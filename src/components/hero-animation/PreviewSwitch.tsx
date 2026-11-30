import { Gap2 } from './Gap2'
import { Gap4 } from './Gap4'
import { Carrier } from './Carrier'
import { Dates } from './Dates'

// Temporary: pick a demo with ?anim=gap2|gap4|carrier|dates while the owner compares them.
const DEMOS = { gap2: Gap2, gap4: Gap4, carrier: Carrier, dates: Dates }

export function HeroAnimationPreview() {
  const choice = new URLSearchParams(window.location.search).get('anim')
  const Demo = DEMOS[choice as keyof typeof DEMOS] ?? Gap4
  return <Demo />
}
