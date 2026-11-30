import { Corner } from './Corner'
import { Guilloche } from './Guilloche'
import { Stones } from './Stones'
import { Watermark } from './Watermark'

// Temporary: pick a demo with ?anim=guilloche|watermark|stones|corner while the owner compares them.
const DEMOS = { guilloche: Guilloche, watermark: Watermark, stones: Stones, corner: Corner }

export function HeroAnimationPreview() {
  const choice = new URLSearchParams(window.location.search).get('anim')
  const Demo = DEMOS[choice as keyof typeof DEMOS] ?? Guilloche
  return <Demo />
}
