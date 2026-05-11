import { aboutPoints, faqs } from '@/lib/site-data';

export const metadata = {
  title: 'About'
};

export default function AboutPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">About Fat Joes</span>
          <h1>
            A stronger <em>brand story</em> with real operational details.
          </h1>
          <p>
            The about page now explains the kitchen standards, the late-night promise and why the site is built
            like a real production website rather than a single scroll page.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container about-grid">
          {aboutPoints.map((point) => (
            <article key={point.title} className="info-card">
              <h3>{point.title}</h3>
              <p className="card-copy">{point.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">Kitchen standards</span>
            <h2 className="split-title">
              Food photography, <em>trust signals</em> and production clarity.
            </h2>
            <p>
              Production-standard sites need to answer what the business is, how it works and why people should
              trust it. This structure gives Fat Joes room for that story.
            </p>
          </div>
          <div className="stack">
            <article className="highlight-card">
              <h3>Fresh dough every morning</h3>
              <p className="card-copy">
                Pizza and dough-based items are framed around handmade preparation and made-to-order cooking.
              </p>
            </article>
            <article className="highlight-card">
              <h3>High-intent ordering flow</h3>
              <p className="card-copy">
                The navbar is split by page so customers can go straight to the content they need without hunting.
              </p>
            </article>
            <article className="highlight-card">
              <h3>Late-night takeaway positioning</h3>
              <p className="card-copy">
                Opening hours, contact details and delivery areas are now visible in dedicated sections instead of
                being buried.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">FAQ</span>
            <h2>
              Quick answers for the <em>most common</em> customer questions.
            </h2>
          </div>
          <div className="faq-list" style={{ marginTop: 24 }}>
            {faqs.map((faq) => (
              <article key={faq.question} className="faq-card">
                <h3>{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
