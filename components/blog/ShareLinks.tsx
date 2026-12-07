'use client'

import { useState } from 'react'

import { SocialIcon } from '../icons'
import styles from './Blog.module.css'

/** Copy link, Facebook and email. Plain links where they can be, so they work before hydration. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // The clipboard can be blocked (insecure context, permissions); the
      // Facebook and email links still work, so there's nothing to fall back to.
    }
  }

  return (
    <div className={styles.share}>
      <p className={styles.shareHeading}>Share</p>
      <div className={styles.shareRow}>
        <button type="button" className={styles.shareButton} onClick={copy} aria-label="Copy link to this article">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
            <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
          </svg>
        </button>
        <a
          className={styles.shareButton}
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
        >
          <SocialIcon name="facebook" size={14} />
        </a>
        <a
          className={styles.shareButton}
          href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`}
          aria-label="Share by email"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5.5" width="18" height="13" />
            <path d="m3.5 6 8.5 7 8.5-7" />
          </svg>
        </a>
      </div>
      <p className={styles.shareStatus} role="status" aria-live="polite">
        {copied ? 'Link copied' : ''}
      </p>
    </div>
  )
}
