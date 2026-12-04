import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span />A FEW GOOD THINGS, BUILT TO GO</p>
          <h1>Good gear for<br /><em>the long way.</em></h1>
          <p className="hero-description">Considered essentials for people who build, run, and explore.</p>
          <a className="hero-link" href="#catalog">Browse the collection <span>↓</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <small>FIELD NOTES / 001</small>
          <span>🎒</span>
        </div>
      </section>

      <section className="catalog" id="catalog" aria-labelledby="catalog-title">
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">THE SHIPYARD EDIT</p>
            <h2 id="catalog-title">Ready when you are.</h2>
          </div>
          <span className="catalog-count">{String(products.length).padStart(2, "0")} PIECES</span>
        </div>
        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
