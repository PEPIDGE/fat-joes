import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/product-card';
import {
  categoryHighlights,
  featuredItems,
  heroStats,
  testimonials,
  trustCards
} from '@/lib/site-data';

export const metadata = {
  title: 'Home'
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Perth&apos;s premium takeaway</span>
            <h1 className="hero-title">
              Bigger flavor.
              <br />
              <em>Sharper design.</em>
              <br />
              Real product pages.
            </h1>
            <p>
              Fat Joes now reads like a proper production restaurant site: separate pages, stronger content,
              richer product photography and a clearer order journey from first click to checkout.
            </p>
            <div className="action-row">
              <a className="primary-button" href="tel:+441738638638">
                Order now
              </a>
              <Link className="secondary-button" href="/menu">
                Explore menu
              </Link>
              <Link className="ghost-button" href="/burgers">
                View burgers
              </Link>
            </div>
            <div className="stats-row">
              {heroStats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-image-wrap">
              <Image
                src="https://images.unsplash.com/photo-1606755962773-d324e1a3b3b9?w=1400&auto=format&fit=crop&q=80"
                alt="Fat Joes burger hero"
                fill
                priority
                sizes="(max-width: 860px) 100vw, 45vw"
                className="product-image"
              />
              <div className="hero-badge-stack">
                <span className="hero-badge">Signature burger stack</span>
                <span className="hero-badge">Handmade dough, loaded fries, thick shakes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-split">
            <div className="section-heading">
              <span className="eyebrow">Featured items</span>
              <h2>
                The menu now feels like a <em>real brand</em>, not a single static page.
              </h2>
            </div>
            <p>
              Every featured item uses a dedicated food photo, a strong price hierarchy and consistent tagging so
              customers can scan the site quickly on desktop or mobile.
            </p>
          </div>

          <div className="product-grid">
            {featuredItems.map((item, index) => (
              <ProductCard key={item.name} product={item} featured={index === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="grid-3">
            {trustCards.map((card) => (
              <article key={card.title} className="trust-card">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-copy">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-split">
            <div className="section-heading">
              <span className="eyebrow">Browse by section</span>
              <h2>
                Pages are separated, but the <em>brand story</em> stays cohesive.
              </h2>
            </div>
            <p>
              The navbar routes users into focused pages for menu browsing, burgers, reviews, about and contact.
              That makes the site feel like a modern food brand instead of a one-page flyer.
            </p>
          </div>

          <div className="grid-3">
            {categoryHighlights.map((item) => (
              <article key={item.slug} className="highlight-card">
                <div className="hero-image-wrap" style={{ minHeight: 250, marginBottom: 18 }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 860px) 100vw, 33vw"
                    className="product-image"
                  />
                </div>
                <span className="eyebrow">{item.title}</span>
                <p>{item.description}</p>
                <div className="action-row">
                  <Link className="ghost-button" href={`/menu#${item.slug}`}>
                    Open page
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container split-layout">
          <div>
              <span className="eyebrow">Customer proof</span>
            <h2 className="split-title">
              High intent pages need <em>high trust</em> content.
            </h2>
            <p>
              Reviews, opening hours, allergen guidance and delivery details are now properly surfaced instead of
              being buried in one giant page.
            </p>
          </div>
          <div className="review-grid">
            {testimonials.slice(0, 2).map((review) => (
              <article key={review.name} className="review-card">
                <div className="label-chip">4.9 stars</div>
                <h3>{review.name}</h3>
                <p className="review-quote">&quot;{review.quote}&quot;</p>
                <p className="muted">{review.meta}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container cta-card">
          <div className="section-heading">
            <span className="eyebrow">Ready to order</span>
            <h2>
              Stronger design. <em>Better structure.</em> Faster decisions.
            </h2>
            <p>
              If you want, I can also turn the menu into CMS-driven data later. Right now the Next.js build gives
              you a clean, separated, production-style marketing site with proper route pages.
            </p>
          </div>
          <div className="action-row">
            <a className="primary-button" href="tel:+441738638638">
              Call now
            </a>
            <Link className="secondary-button" href="/contact">
              Contact details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
