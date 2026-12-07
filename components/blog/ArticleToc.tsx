'use client'

import { useEffect, useState } from 'react'

import { ChevronDown } from '../icons'
import styles from './Blog.module.css'

/**
 * "In this article". Every link is in the server HTML; the script only adds
 * two things: highlighting the section you're reading, and collapsing the list
 * behind a toggle on narrow screens, where it sits above the article instead
 * of in a sticky sidebar.
 */
export function ArticleToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      // The section being read is the last heading that has scrolled past a
      // line a little below the sticky header.
      const line = window.innerHeight * 0.3
      let current = items[0]?.id
      for (const { id } of items) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  return (
    <nav className={`${styles.toc} ${open ? styles.tocOpen : ''}`} aria-label="In this article">
      {/* Wide screens: a plain label over an always-open list. Narrow screens:
          a toggle instead. CSS shows one or the other (display: none also
          hides the unused one from screen readers). */}
      <p className={`${styles.tocHeading} ${styles.tocLabelWide}`}>In this article</p>
      <button
        type="button"
        className={styles.tocToggle}
        aria-expanded={open}
        aria-controls="toc-list"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.tocHeading}>In this article</span>
        <ChevronDown className={styles.tocChevron} />
      </button>

      <ol id="toc-list" className={styles.tocList}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`${styles.tocLink} ${active === item.id ? styles.tocActive : ''}`}
              aria-current={active === item.id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
