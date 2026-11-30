import { useEffect, useRef, useState } from 'react'

const TWEET_URL = 'https://x.com/jordan_mack/status/2126475949235741016'
const WIDGET_SRC = 'https://platform.twitter.com/widgets.js'

declare global {
  interface Window {
    twttr?: { widgets?: { load: (el?: HTMLElement) => void } }
  }
}

// Loads the official X embed script and falls back to a plain card if it is blocked.
export function TweetEmbed() {
  const ref = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const load = () => window.twttr?.widgets?.load(ref.current ?? undefined)
    let script = document.querySelector<HTMLScriptElement>(`script[src="${WIDGET_SRC}"]`)
    if (script) {
      load()
    } else {
      script = document.createElement('script')
      script.src = WIDGET_SRC
      script.async = true
      script.onload = load
      script.onerror = () => setFailed(true)
      document.body.appendChild(script)
    }
    const timer = window.setTimeout(() => {
      if (!ref.current?.querySelector('iframe')) setFailed(true)
    }, 8000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div ref={ref} className="mx-auto w-full max-w-xl">
      {failed ? (
        <a
          href={TWEET_URL}
          target="_blank"
          rel="noreferrer"
          className="block rounded-2xl border border-slate-700 bg-slate-900 p-5 transition hover:border-emerald-400/60"
        >
          <p className="text-sm text-slate-400">Jordan Mack (@jordan_mack) on X, November 27, 2026</p>
          <p className="mt-2 text-slate-100">
            AI is breaking through computer security and cryptography faster than we can deliver solutions. This
            is an existential threat to the cryptocurrency industry. We must get faster.
          </p>
          <p className="mt-3 text-sm font-semibold text-emerald-300">Watch the video on X.</p>
        </a>
      ) : (
        <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true">
          <p lang="en" dir="ltr">
            AI is breaking through computer security and cryptography faster than we can deliver solutions. This
            is an existential threat to the cryptocurrency industry. We must get faster.
          </p>
          &mdash; Jordan Mack (@jordan_mack) <a href={TWEET_URL}>November 27, 2026</a>
        </blockquote>
      )}
    </div>
  )
}
