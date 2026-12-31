import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="shell grid min-h-svh content-center gap-6">
      <h1 className="section-title">This page does not exist.</h1>
      <p className="text-lg text-ink-2">The address may be old or mistyped.</p>
      <Link href="/" className="btn justify-self-start">
        Go to the home page
      </Link>
    </main>
  );
}
