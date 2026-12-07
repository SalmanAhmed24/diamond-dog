import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { Reveal } from '@/components/Reveal'
import { ArrowRight, Diamond } from '@/components/icons'
import { PostCard } from '@/components/blog/PostCard'
import { BlogCta } from '@/components/blog/BlogCta'
import styles from '@/components/blog/Blog.module.css'

import { SITE_URL } from '@/lib/site'
import { blogAuthor, blogIndex, blogPosts, postHref, publishedPosts } from '@/lib/blog'

const title = 'Dog Grooming Tips & Advice Blog'
const description =
  'Grooming tips, seasonal care and honest advice from Kaylie at The Diamond Dog in Urbandale, Iowa, drawn from 18+ years of keeping local pups healthy and comfortable.'

const featured = publishedPosts[0]

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/blog`,
    images: featured ? [{ url: featured.hero.src.src, alt: featured.hero.alt }] : undefined,
  },
  twitter: { title, description },
}

export default function BlogIndexPage() {
  const more = blogPosts.filter((post) => post.slug !== featured?.slug)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: 'The Diamond Dog Blog',
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#business` },
        // Only real articles; "coming soon" cards have no page to point at.
        blogPost: publishedPosts.map((post) => ({
          '@type': 'BlogPosting',
          '@id': `${SITE_URL}${postHref(post)}#article`,
          headline: post.title,
          url: `${SITE_URL}${postHref(post)}`,
          datePublished: post.date.iso,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: blogIndex.breadcrumb.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.label,
          item: `${SITE_URL}${crumb.href === '/' ? '' : crumb.href}`,
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        // Static object defined above, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a className="skipLink" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <header className={styles.indexHero}>
          <div className={`container ${styles.indexHeroGrid}`}>
            <div>
              <p className={styles.eyebrow}>
                <Diamond size={10} />
                {blogIndex.eyebrow}
              </p>
              <h1 className={`serif ${styles.indexTitle}`}>
                {blogIndex.headingLines[0]}{' '}
                <em className={styles.accent}>{blogIndex.headingLines[1]}</em>
              </h1>
            </div>
            <p className={styles.indexIntro}>{blogIndex.body}</p>
          </div>
        </header>

        {featured && (
          <section className={styles.featuredSection} aria-labelledby="featured-heading">
            <div className={`container ${styles.featured}`}>
              <Link href={postHref(featured)} className={styles.featuredMedia} tabIndex={-1} aria-hidden="true">
                <Image
                  src={featured.cardImage.src}
                  alt=""
                  placeholder="blur"
                  priority
                  sizes="(min-width: 900px) 52vw, 100vw"
                  className={styles.cover}
                />
              </Link>

              <div className={styles.featuredCopy}>
                <p className={styles.badge}>Latest</p>
                <p className={styles.eyebrow}>
                  <Diamond size={10} />
                  {featured.category}
                </p>
                <h2 id="featured-heading" className={`serif ${styles.featuredTitle}`}>
                  <Link href={postHref(featured)} className={styles.titleLink}>
                    {featured.title}
                  </Link>
                </h2>
                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>

                <div className={styles.byline}>
                  <Image src={blogAuthor.avatar} alt="" width={36} height={36} className={styles.avatar} />
                  <div>
                    <p className={styles.bylineName}>{blogAuthor.name}</p>
                    <p className={styles.bylineMeta}>
                      <time dateTime={featured.date.iso}>{featured.date.label}</time> · {featured.readMinutes} min read
                    </p>
                  </div>
                </div>

                <Link href={postHref(featured)} className={`arrowLink ${styles.featuredLink}`}>
                  Read the article
                  <span className="visuallyHidden">: {featured.title}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {more.length > 0 && (
          <section className={styles.moreSection} aria-labelledby="more-heading">
            <div className="container">
              <Reveal>
                <p className={styles.eyebrow}>
                  <Diamond size={10} />
                  {blogIndex.moreEyebrow}
                </p>
                <h2 id="more-heading" className={`serif ${styles.sectionHeading}`}>
                  {blogIndex.moreHeading}
                </h2>
              </Reveal>
              <ul className={styles.cards}>
                {more.map((post, index) => (
                  <Reveal as="li" key={post.slug} delayStep={index}>
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}

        <BlogCta />
      </main>

      <SiteFooter />
    </>
  )
}
