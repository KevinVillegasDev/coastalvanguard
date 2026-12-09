import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="wrap" style={{ paddingBlock: "min(20vh, 10rem)", display: "grid", gap: "1.5rem", justifyItems: "start" }}>
      <h1 className="h1">This page isn&apos;t here.</h1>
      <p className="lead">The link may be old. Everything is on the homepage.</p>
      <a className="btn btn--primary" href="/">
        Go to the homepage
      </a>
    </main>
  );
}
