import { testimonials } from '@/lib/site-data';

export const metadata = {
  title: 'Reviews'
};

export default function ReviewsPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">Reviews</span>
          <h1>
            Social proof with <em>strong visual hierarchy</em>.
          </h1>
          <p>
            Reviews are no longer tucked into the bottom of a long landing page. They have their own route and a
            cleaner trust-first presentation.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container stat-row-compact">
          <div className="stat-card">
            <div className="stat-number">4.9</div>
            <div className="stat-label">Average rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">2k+</div>
            <div className="stat-label">Customer reviews</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">95%</div>
            <div className="stat-label">Repeat orders</div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container review-grid">
          {testimonials.map((review) => (
            <article key={review.name} className="review-card">
              <div className="label-chip">Google review</div>
              <h3>{review.name}</h3>
              <p className="review-quote">&quot;{review.quote}&quot;</p>
              <p className="muted">{review.meta}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container cta-card">
          <div className="section-heading">
            <span className="eyebrow">Customer confidence</span>
            <h2>
              Let the <em>food photography</em> and the reviews do the selling.
            </h2>
            <p>
              That combination is what makes a site feel finished, credible and ready for real traffic.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
