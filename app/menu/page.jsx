import Link from 'next/link';
import MenuBrowser from '@/components/menu-browser';
import { menuCatalog } from '@/lib/menu-catalog';

export const metadata = {
  title: 'Menu'
};

export default function MenuPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">Full menu</span>
          <h1>
            Browse the <em>complete menu</em> by category.
          </h1>
          <p>
            The menu is now separated into readable sections with product photography, stronger hierarchy and
            filters so customers can jump straight to the item type they want.
          </p>
          <div className="menu-skip">
            {menuCatalog.map((section) => (
              <a key={section.slug} className="section-anchor" href={`#${section.slug}`}>
                {section.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="callout-bar">
            <strong>Order note</strong>
            <p>
              All items are made fresh to order. If you have an allergen question, call the shop before ordering
              and we can walk you through the ingredients.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block menu-stage">
        <div className="container">
          <MenuBrowser menuCatalog={menuCatalog} />
        </div>
      </section>

      <section className="section-block">
        <div className="container cta-card">
          <div className="section-heading">
            <span className="eyebrow">Need help choosing?</span>
            <h2>
              Start with the <em>best sellers</em> and build from there.
            </h2>
            <p>
              Pepperoni pizza, loaded fries and thick shakes are the fastest path to the Fat Joes experience.
            </p>
          </div>
          <div className="action-row">
            <Link className="primary-button" href="/menu#burgers">
              Jump to burgers
            </Link>
            <a className="secondary-button" href="tel:+441738638638">
              Call to order
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
