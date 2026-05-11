'use client';

import { useMemo, useState } from 'react';
import ProductCard from '@/components/product-card';

export default function MenuBrowser({ menuCatalog }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = useMemo(
    () => [
      { slug: 'all', label: 'All items', count: menuCatalog.reduce((total, section) => total + section.products.length, 0) },
      ...menuCatalog.map((section) => ({ slug: section.slug, label: section.label, count: section.products.length }))
    ],
    [menuCatalog]
  );

  const visibleSections = activeFilter === 'all' ? menuCatalog : menuCatalog.filter((section) => section.slug === activeFilter);

  return (
    <div className="menu-browser">
      <div className="menu-filter-bar">
        {filters.map((filter) => (
          <button
            key={filter.slug}
            type="button"
            className={`menu-filter ${activeFilter === filter.slug ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.slug)}
          >
            <span>{filter.label}</span>
            <strong>{filter.count}</strong>
          </button>
        ))}
      </div>

      <div className="stack">
        {visibleSections.map((section) => (
          <section key={section.slug} className="menu-section" id={section.slug}>
            <div className="section-heading section-heading-left">
              <span className="eyebrow">{section.eyebrow}</span>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </div>
            <div className="product-grid">
              {section.products.map((product, index) => (
                <ProductCard key={product.name} product={product} featured={index === 0} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
