import Image from 'next/image'
import type { CSSProperties } from 'react'

import { Inline } from '../Inline'
import { Diamond } from '../icons'
import type { BlogBlock, BlogImage } from '@/lib/blog'
import styles from './Blog.module.css'

const text = (value: string) => <Inline text={value} linkClassName={styles.link} />

function Photo({ image, sizes }: { image: BlogImage; sizes: string }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      placeholder="blur"
      sizes={sizes}
      className={styles.cover}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  )
}

const COLUMN = '(min-width: 1100px) 690px, 92vw'

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'lead':
      return <p className={styles.lead}>{text(block.text)}</p>
    case 'standout':
      return <p className={`serif ${styles.standout}`}>{block.text}</p>
    case 'p':
      return <p className={styles.p}>{text(block.text)}</p>
    case 'h2':
      return (
        <h2 id={block.id} className={`serif ${styles.h2}`}>
          {block.text}
        </h2>
      )
    case 'h3':
      return <h3 className={`serif ${styles.h3}`}>{block.text}</h3>
    case 'list':
      return (
        <ul className={styles.list}>
          {block.items.map((item) => (
            <li key={item}>
              <Diamond size={10} className={styles.listMark} />
              <span>{text(item)}</span>
            </li>
          ))}
        </ul>
      )
    case 'figure':
      return (
        <figure className={`${styles.figure} ${block.wide ? styles.figureWide : ''}`}>
          <div className={styles.figureFrame} style={{ aspectRatio: block.aspect }}>
            <Photo image={block.image} sizes={block.wide ? '(min-width: 1100px) 780px, 100vw' : COLUMN} />
          </div>
          {block.caption && <figcaption className={styles.caption}>{block.caption}</figcaption>}
        </figure>
      )
    case 'figurePair':
      return (
        <figure className={styles.figure}>
          <div className={styles.pair}>
            {block.images.map((image) => (
              <div key={image.alt} className={styles.figureFrame} style={{ aspectRatio: block.aspect ?? '8 / 9' }}>
                <Photo image={image} sizes="(min-width: 1100px) 340px, 46vw" />
              </div>
            ))}
          </div>
          {block.caption && <figcaption className={styles.caption}>{block.caption}</figcaption>}
        </figure>
      )
    case 'callout':
      return (
        <aside className={`${styles.callout} ${block.tone === 'teal' ? styles.calloutTeal : ''}`}>
          <p className={styles.calloutTitle}>{block.title}</p>
          <p className={styles.calloutText}>{text(block.text)}</p>
        </aside>
      )
    case 'steps':
      if (block.variant === 'dark') {
        return (
          <ol className={styles.trio}>
            {block.items.map((step, index) => (
              <li key={step.title} className={styles.trioItem}>
                <span className={styles.trioNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className={`serif ${styles.trioTitle}`}>{step.title}</h3>
                <p className={styles.trioText}>{text(step.text)}</p>
              </li>
            ))}
          </ol>
        )
      }
      return (
        <ol className={styles.steps}>
          {block.items.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={`serif oldstyle ${styles.stepNumber}`} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className={`serif ${styles.stepTitle}`}>{step.title}</h3>
              <p className={styles.stepText}>{text(step.text)}</p>
            </li>
          ))}
        </ol>
      )
    case 'quote':
      return (
        <figure className={styles.quote}>
          <span className={styles.quoteMark} aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className={`serif ${styles.quoteText}`}>
            <p>{block.text}</p>
          </blockquote>
          <figcaption className={styles.quoteCite}>{block.cite}</figcaption>
        </figure>
      )
    case 'stats':
      return (
        <dl className={styles.stats} style={{ '--cols': block.items.length } as CSSProperties}>
          {block.items.map((item) => (
            <div key={item.value} className={styles.stat}>
              <dt className={`serif oldstyle ${styles.statValue}`}>{item.value}</dt>
              <dd className={styles.statLabel}>{item.label}</dd>
            </div>
          ))}
        </dl>
      )
    case 'compare':
      return (
        <dl className={styles.compare}>
          <div className={styles.compareCell}>
            <dt className={styles.compareLooks}>What it looks like</dt>
            <dd>{text(block.looks)}</dd>
          </div>
          <div className={styles.compareCell}>
            <dt className={styles.compareDoes}>What we do</dt>
            <dd>{text(block.does)}</dd>
          </div>
        </dl>
      )
    case 'stepStrip':
      return (
        <ol className={styles.strip}>
          {block.items.map((item, index) => (
            <li key={item} className={styles.stripItem}>
              <span className={`serif oldstyle ${styles.stripNumber}`} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className={`serif ${styles.stripLabel}`}>{item}</span>
            </li>
          ))}
        </ol>
      )
    case 'reference':
      return (
        <section className={styles.reference} aria-labelledby={block.id}>
          <p className={styles.referenceEyebrow}>
            <Diamond size={10} />
            {block.eyebrow}
          </p>
          <h2 id={block.id} className={`serif ${styles.referenceTitle}`}>
            {block.title}
          </h2>
          <p className={styles.referenceIntro}>{block.intro}</p>
          <table className={styles.referenceTable}>
            <caption className="visuallyHidden">{block.title}</caption>
            <thead className="visuallyHidden">
              <tr>
                <th scope="col">What we see</th>
                <th scope="col">What it means</th>
                <th scope="col">What we do</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className={`serif ${styles.referenceLabel}`}>
                    {row.label}
                  </th>
                  <td className={styles.referenceText}>{row.text}</td>
                  <td className={styles.referenceAction}>
                    <span className={`${styles.badge2} ${styles[`badge_${row.tone}`]}`}>{row.action}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )
  }
}

/** The article's own content, rendered entirely on the server. */
export function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className={styles.body}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  )
}
