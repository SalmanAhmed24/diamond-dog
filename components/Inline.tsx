import type { ReactNode } from 'react'

/** `**bold**` or `[text](href)`, matched in one pass so either can appear. */
const INLINE = /\*\*(.+?)\*\*|\[(.+?)\]\(([^)]+)\)/g

/**
 * Renders a string of content with `**bold**` runs and `[text](href)` links as
 * real <strong> and <a> elements. No HTML is ever injected, so content in
 * lib/site.ts and lib/blog.ts stays plain text that can't break the page.
 *
 * Links to other sites open in a new tab with noopener, so a reader following
 * a citation doesn't lose their place in the article.
 */
export function Inline({ text, linkClassName }: { text: string; linkClassName?: string }) {
  const nodes: ReactNode[] = []
  let cursor = 0

  for (const match of text.matchAll(INLINE)) {
    const at = match.index ?? 0
    if (at > cursor) nodes.push(text.slice(cursor, at))

    if (match[1] !== undefined) {
      nodes.push(<strong key={at}>{match[1]}</strong>)
    } else {
      const href = match[3]
      const external = /^https?:\/\//.test(href)
      nodes.push(
        <a
          key={at}
          className={linkClassName}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {match[2]}
        </a>,
      )
    }

    cursor = at + match[0].length
  }

  if (cursor < text.length) nodes.push(text.slice(cursor))
  return <>{nodes}</>
}
