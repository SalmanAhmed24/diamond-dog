import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Reveal } from '@/components/Reveal'
import { ArrowRight, Diamond } from '@/components/icons'
import { ArticleBody } from '@/components/blog/ArticleBody'
import { ArticleToc } from '@/components/blog/ArticleToc'
import { ShareLinks } from '@/components/blog/ShareLinks'
import { PostCard } from '@/components/blog/PostCard'
import { BlogCta } from '@/components/blog/BlogCta'
import styles from '@/components/blog/Blog.module.css'

import { BOOKING_URL, SITE_URL, callHref, phone } from '@/lib/site'
import { blogAuthor, blogCta, blogPosts, getPost, headline, postHref, publishedPosts } from '@/lib/blog'

type Params = { params: Promise<{ slug: string }> }

// Only real articles get a page; any other /blog/<slug> is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return publishedPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const url = `${SITE_URL}${postHref(post)}`
  const title = headline(post)
  return {
    title,
    description: post.excerpt,
    alternates: { canonical: postHref(post) },
    authors: [{ name: blogAuthor.name, url: `${SITE_URL}${blogAuthor.storyHref}` }],
    openGraph: {
      type: 'article',
      title,
      description: post.excerpt,
      url,
      publishedTime: post.date.iso,
      modifiedTime: post.updated ?? post.date.iso,
      authors: [blogAuthor.name],
      section: post.category,
      images: [{ url: post.hero.src.src, width: post.hero.src.width, height: post.hero.src.height, alt: post.hero.alt }],
    },
    twitter: { card: 'summary_large_image', title, description: post.excerpt },
  }
}

export default async function BlogPostPage({ params }: Params) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const url = `${SITE_URL}${postHref(post)}`
  const others = blogPosts.filter((other) => other.slug !== post.slug).slice(0, 3)
  const breadcrumb = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: post.title, href: postHref(post) },
  ]
  // The table of contents runs on past the article into the page's closing
  // sections, as the design shows.
  const toc = [
    ...post.toc,
    ...(others.length ? [{ id: 'more-articles', label: 'More from the grooming table' }] : []),
    { id: 'ready', label: blogCta.heading },
  ]

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: headline(post),
        description: post.excerpt,
        image: `${SITE_URL}${post.hero.src.src}`,
        datePublished: post.date.iso,
        dateModified: post.updated ?? post.date.iso,
        articleSection: post.category,
        inLanguage: 'en-US',
        author: {
          '@type': 'Person',
          name: blogAuthor.name,
          jobTitle: 'Owner and groomer',
          url: `${SITE_URL}${blogAuthor.storyHref}`,
          worksFor: { '@id': `${SITE_URL}/#business` },
        },
        publisher: { '@id': `${SITE_URL}/#business` },
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumb.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.label,
          item: `${SITE_URL}${crumb.href === '/' ? '' : crumb.href}`,
        })),
      },
    ],
  }

  const [titleFirst, titleSecond] = post.titleLines ?? [post.title, '']

  return (
    <>
      <script
        type="application/ld+json"
        // Static object built from lib/blog.ts, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a className="skipLink" href="#main">
        Skip to content
      </a>

      <SiteHeader />
      <Breadcrumbs trail={breadcrumb} />

      <main id="main">
        <article>
          <header className={`container ${styles.postHeader}`}>
            <p className={styles.eyebrow}>
              <Diamond size={10} />
              {post.category}
            </p>
            <h1 className={`serif ${styles.postTitle}`}>
              {titleFirst}
              {titleSecond && (
                <>
                  {' '}
                  <em className={post.titleBreak ? styles.accent : styles.accentInline}>{titleSecond}</em>
                </>
              )}
            </h1>
            <p className={styles.postExcerpt}>{post.excerpt}</p>

            <div className={styles.postMeta}>
              <div className={styles.byline}>
                <Image src={blogAuthor.avatar} alt="" width={36} height={36} className={styles.avatar} />
                <div>
                  <p className={styles.bylineName}>{blogAuthor.name}</p>
                  <p className={styles.bylineMeta}>{blogAuthor.role}</p>
                </div>
              </div>
              <span className={styles.metaItem}>
                <Diamond size={9} />
                <time dateTime={post.date.iso}>{post.date.label}</time>
              </span>
              <span className={styles.metaItem}>
                <Diamond size={9} />
                {post.readMinutes} min read
              </span>
            </div>
          </header>

          <div className={`container ${styles.postHero}`}>
            <Image
              src={post.hero.src}
              alt={post.hero.alt}
              placeholder="blur"
              priority
              sizes="(min-width: 1360px) 1280px, 100vw"
              className={styles.cover}
              style={post.hero.position ? { objectPosition: post.hero.position } : undefined}
            />
          </div>

          <div className={`container ${styles.postGrid}`}>
            <aside className={styles.postSide}>
              <div className={styles.sticky}>
                <ArticleToc items={toc} />
                <div className={styles.sideCta}>
                  <p className={`serif ${styles.sideCtaText}`}>{blogCta.sidebar}</p>
                  <a href={BOOKING_URL} className={`btn btn--teal ${styles.sideCtaButton}`}>
                    Book now
                  </a>
                  <p className={styles.sideCtaCall}>
                    or call / text <a href={callHref}>{phone.display}</a>
                  </p>
                </div>
              </div>
            </aside>

            <div className={styles.postMain}>
              <ArticleBody blocks={post.body} />

              {post.signoff && (
                <div className={styles.signoff}>
                  <Image
                    src="/images/kaylie-signature.svg"
                    alt="Kaylie"
                    width={127}
                    height={105}
                    className={styles.signature}
                  />
                  <p className={styles.signoffMeta}>
                    {post.signoff}
                    <br />
                    Owner and groomer, The Diamond Dog
                  </p>
                </div>
              )}

              <aside className={styles.author} aria-labelledby="about-author">
                <Image src={blogAuthor.avatar} alt="" width={72} height={72} className={styles.authorPhoto} />
                <div>
                  <p className={styles.eyebrow}>
                    <Diamond size={10} />
                    About the groomer
                  </p>
                  <p id="about-author" className={`serif ${styles.authorName}`}>
                    {blogAuthor.name}
                  </p>
                  <p className={styles.authorBio}>{blogAuthor.bio}</p>
                  <Link href={blogAuthor.storyHref} className={styles.authorLink}>
                    Read Kaylie&rsquo;s story
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </aside>
            </div>

            <div className={styles.postShare}>
              <div className={styles.sticky}>
                <ShareLinks url={url} title={post.title} />
              </div>
            </div>
          </div>
        </article>

        {others.length > 0 && (
          <section id="more-articles" className={styles.keepReading} aria-labelledby="keep-reading-heading">
            <div className="container">
              <Reveal className={styles.keepReadingHead}>
                <div>
                  <p className={styles.eyebrow}>
                    <Diamond size={10} />
                    Keep reading
                  </p>
                  <h2 id="keep-reading-heading" className={`serif ${styles.sectionHeading}`}>
                    More from the grooming table
                  </h2>
                </div>
                <Link href="/blog" className={`arrowLink ${styles.allArticles}`}>
                  All articles
                  <ArrowRight size={15} />
                </Link>
              </Reveal>
              <ul className={styles.cards}>
                {others.map((other, index) => (
                  <Reveal as="li" key={other.slug} delayStep={index}>
                    <PostCard post={other} />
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
