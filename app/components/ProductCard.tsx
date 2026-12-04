import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-art" style={{ background: product.accent }} aria-hidden="true">
        <span className="product-emoji">{product.emoji}</span>
        <span className="product-arrow">↗</span>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <div className="product-title-row">
          <h2>{product.name}</h2>
          <strong>${product.price}</strong>
        </div>
        <p>{product.tagline}</p>
      </div>
    </Link>
  );
}
