import ProductCard from "./ProductCard.jsx";

function ProductList({ products, loading, onAddToCart }) {
  if (loading) {
    return (
      <section className="products-section">
        <h2>Products</h2>
        <p className="state-message">Loading products...</p>
      </section>
    );
  }

  return (
    <section className="products-section" aria-labelledby="products-title">
      <div className="section-heading">
        <p className="eyebrow">Featured Items</p>
        <h2 id="products-title">Products</h2>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
