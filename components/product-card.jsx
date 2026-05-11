import Image from 'next/image';

export default function ProductCard({ product, featured = false }) {
  return (
    <article className={`product-card ${featured ? 'featured' : ''}`}>
      <div className="product-media">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="product-image"
        />
      </div>

      <div className="product-body">
        <div className="product-topline">
          <span className="product-category">{product.category || 'House special'}</span>
          <strong className="product-price">{product.price}</strong>
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        {product.tags ? (
          <div className="product-tags">
            {product.tags.map((tag) => (
              <span key={tag} className="product-tag">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
