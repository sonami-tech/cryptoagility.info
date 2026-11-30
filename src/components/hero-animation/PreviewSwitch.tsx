import { ConceptA } from './ConceptA'
import { ConceptB } from './ConceptB'
import { ConceptC } from './ConceptC'

// Temporary: pick a concept with ?anim=a|b|c while the owner compares them.
const CONCEPTS = { a: ConceptA, b: ConceptB, c: ConceptC }

export function HeroAnimationPreview() {
  const choice = new URLSearchParams(window.location.search).get('anim')
  const Concept = CONCEPTS[choice as keyof typeof CONCEPTS] ?? ConceptA
  return <Concept />
}
