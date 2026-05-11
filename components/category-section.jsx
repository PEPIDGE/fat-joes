import ProductCard from './product-card';

export default function CategorySection({ section, id }) {
  return (
    <section className="content-section" id={id}>
      <div className="section-heading">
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
  );
}
