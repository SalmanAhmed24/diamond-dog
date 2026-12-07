import Image from 'next/image'
import Link from 'next/link'

import { ArrowRight, Diamond } from '../icons'
import { type BlogPost, postHref } from '@/lib/blog'
import styles from './Blog.module.css'

/**
 * A post in the "More articles" grid. A published post's title is its link,
 * stretched over the whole card. An unpublished one shows "Coming soon" and no
 * link at all, so the blog never points at a page that doesn't exist yet.
 */
export function PostCard({ post, headingLevel = 'h3' }: { post: BlogPost; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  const live = post.published

  return (
    <article className={`${styles.card} ${live ? '' : styles.cardSoon}`}>
      <div className={styles.cardMedia}>
        <Image
          src={post.cardImage.src}
          alt={post.cardImage.alt}
          placeholder="blur"
          sizes="(min-width: 900px) 30vw, (min-width: 600px) 50vw, 100vw"
          className={styles.cover}
          style={post.cardImage.position ? { objectPosition: post.cardImage.position } : undefined}
        />
      </div>

      <p className={styles.cardMeta}>
        <span className={styles.category}>
          <Diamond size={9} />
          {post.category}
        </span>
        <span>{post.readMinutes} min read</span>
      </p>

      <Heading className={`serif ${styles.cardTitle}`}>
        {live ? (
          <Link href={postHref(post)} className={styles.cardLink}>
            {post.title}
          </Link>
        ) : (
          post.title
        )}
      </Heading>
      <p className={styles.cardExcerpt}>{post.cardExcerpt ?? post.excerpt}</p>

      {live ? (
        <span className={styles.cardMore} aria-hidden="true">
          Read the article
          <ArrowRight size={14} />
        </span>
      ) : (
        <span className={styles.soon}>Coming soon</span>
      )}
    </article>
  )
}
