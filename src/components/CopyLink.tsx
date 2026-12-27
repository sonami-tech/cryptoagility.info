import { useEffect, useState } from 'react'

type Result = 'idle' | 'copied' | 'manual'

const RESULT_TEXT: Record<Exclude<Result, 'idle'>, string> = {
  copied: 'Link Copied',
  manual: 'Copy the link from the address bar.',
}

function LinkIcon({ done }: { done: boolean }) {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {done ? (
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      ) : (
        <>
          <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
          <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1-1" />
        </>
      )}
    </svg>
  )
}

async function writeClipboard(text: string, link: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // The clipboard API exists only on HTTPS and localhost pages, so a dev server on the LAN needs the old method.
    // The field sits next to the link, because an open modal dialog blocks selection everywhere else.
    const field = document.createElement('textarea')
    field.value = text
    field.style.position = 'fixed'
    field.style.opacity = '0'
    link.after(field)
    field.select()
    const copied = document.execCommand('copy')
    field.remove()
    link.focus()
    return copied
  }
}

// A plain link to the anchor that copies its full URL on click. Without JavaScript it still works as a link.
export function CopyLink({ anchor, label, text }: { anchor: string; label: string; text?: string }) {
  const [result, setResult] = useState<Result>('idle')

  useEffect(() => {
    if (result === 'idle') return
    const timer = setTimeout(() => setResult('idle'), 2000)
    return () => clearTimeout(timer)
  }, [result])

  async function copy(event: React.MouseEvent) {
    event.preventDefault()
    const link = event.currentTarget as HTMLElement
    const url = new URL(`#${anchor}`, location.href).href
    if (await writeClipboard(url, link)) {
      setResult('copied')
    } else {
      history.replaceState(null, '', url)
      setResult('manual')
    }
  }

  return (
    <span className="relative inline-flex shrink-0">
      <a
        href={`#${anchor}`}
        onClick={copy}
        aria-label={label}
        title={label}
        className={`inline-flex items-center gap-1.5 rounded-full text-slate-400 ring-1 ring-inset ring-slate-700 transition hover:text-white hover:ring-slate-500 focus-visible:outline-2 focus-visible:outline-sky-300 ${
          text ? 'px-3 py-1 text-xs font-semibold' : 'size-9 justify-center'
        } ${result === 'copied' ? 'text-emerald-300 ring-emerald-400/60' : ''}`}
      >
        <LinkIcon done={result === 'copied'} />
        {text}
      </a>
      <span
        role="status"
        className={`pointer-events-none absolute top-full right-0 z-10 mt-2 w-max rounded-md border border-slate-600 bg-slate-950 px-2 py-1 text-xs font-medium text-slate-200 shadow-lg ${
          result === 'idle' ? 'sr-only' : ''
        }`}
      >
        {result === 'idle' ? '' : RESULT_TEXT[result]}
      </span>
    </span>
  )
}
