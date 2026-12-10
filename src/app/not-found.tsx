import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="wrap">
        <span className="eyebrow">Error 404</span>
        <h1 className="page-title">Out of the ground!</h1>
        <p className="lead">The page you were looking for has gone for a six. Let&apos;s get you back to the action.</p>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/">
            Back to home
          </Link>
          <Link className="btn btn-ghost" href="/matches/">
            Matches
          </Link>
        </div>
      </div>
    </section>
  );
}
