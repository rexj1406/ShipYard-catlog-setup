import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export const dynamicParams = false;

export default async function ProductPage({
  params,
}: PageProps<"/products/[id]">) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <main className="detail-shell">
      <Link className="back-link" href="/#catalog">← Back to catalog</Link>
      <article className="detail">
        <div className="detail-art" style={{ background: product.accent }} aria-hidden="true">
          <span>{product.emoji}</span>
        </div>
        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <strong className="detail-price">${product.price}</strong>
          <p className="detail-description">{product.description}</p>
          <h2>Details</h2>
          <ul>{product.specs.map((spec) => <li key={spec}>{spec}</li>)}</ul>
        </div>
      </article>
    </main>
  );
}
