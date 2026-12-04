import { ISSUES_URL } from '../data/ecosystems'

export function UpdatePrompt() {
  return (
    <p className="mt-3 text-xs text-slate-500">
      Something out of date? Missing your favorite chain?{' '}
      <a href={ISSUES_URL} target="_blank" rel="noreferrer" className="text-sky-300 hover:underline">
        Request an update
      </a>
      .
    </p>
  )
}
