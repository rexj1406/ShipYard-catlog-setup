import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 / WRONG TURN</p>
      <h1>That piece is out of stock.</h1>
      <p>We could not find that product.</p>
      <Link className="hero-link" href="/#catalog">Back to the collection ↗</Link>
    </main>
  );
}
