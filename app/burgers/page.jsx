import Link from 'next/link';
import CategorySection from '@/components/category-section';
import ProductCard from '@/components/product-card';
import { burgerExtras, burgerItems } from '@/lib/site-data';

export const metadata = {
  title: 'Burgers'
};

export default function BurgersPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">Burgers</span>
          <h1>
            Loaded stacks with a <em>proper visual identity</em>.
          </h1>
          <p>
            This page isolates the burger range so the strongest sellers get a cleaner presentation, larger
            photography and a more convincing ordering path.
          </p>
          <div className="page-meta">
            <span className="pill">Smash burgers</span>
            <span className="pill">Chicken fillets</span>
            <span className="pill">Signature combos</span>
            <span className="pill">Meal upgrades</span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="product-grid">
            {burgerItems.map((item, index) => (
              <ProductCard key={item.name} product={item} featured={index % 3 === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">Build your meal</span>
            <h2 className="split-title">
              Add sides and upgrades to <em>push the design</em> even further.
            </h2>
            <p>
              Real production websites are not just about the hero and cards. They need upsell structure,
              operational info and clear decision support.
            </p>
          </div>
          <div className="stack">
            {burgerExtras.map((item) => (
              <article key={item} className="info-card">
                <h3>{item}</h3>
                <p className="card-copy">
                  High-contrast option styling makes it easy to read on mobile while keeping the page premium and
                  sharp.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container cta-card">
          <div className="section-heading">
            <span className="eyebrow">Fast order path</span>
            <h2>
              Keep the <em>burger page</em> focused and conversion-ready.
            </h2>
            <p>
              If you want me to, I can add a live cart or online order integration next.
            </p>
          </div>
          <div className="action-row">
            <a className="primary-button" href="tel:+441738638638">
              Call to order
            </a>
            <Link className="secondary-button" href="/menu#pizza">
              See pizzas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
