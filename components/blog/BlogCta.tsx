import { Reveal } from '../Reveal'
import { Diamond } from '../icons'
import { BOOKING_URL, callHref, phone } from '@/lib/site'
import { blogCta } from '@/lib/blog'
import styles from './Blog.module.css'

/** The dark "Ready to get started!" band that closes the blog pages. */
export function BlogCta() {
  return (
    <section id="ready" className={styles.cta} aria-labelledby="blog-cta-heading">
      <div className={`container ${styles.ctaGrid}`}>
        <Reveal>
          <p className={styles.eyebrow}>
            <Diamond size={10} />
            {blogCta.eyebrow}
          </p>
          <h2 id="blog-cta-heading" className={`serif ${styles.ctaHeading}`}>
            {blogCta.heading}
          </h2>
          <p className={styles.ctaBody}>{blogCta.body}</p>
          <div className={styles.ctaActions}>
            <a href={BOOKING_URL} className="btn btn--teal">
              Book now
            </a>
            <a href={callHref} className="btn btn--onDark">
              Call / Text {phone.display}
            </a>
          </div>
        </Reveal>

        <Reveal delayStep={1}>
          <ul className={styles.ctaPoints}>
            {blogCta.points.map((point) => (
              <li key={point}>
                <Diamond size={12} className={styles.ctaMark} />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
