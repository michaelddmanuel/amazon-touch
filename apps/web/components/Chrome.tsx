import Link from "next/link";
import { Logo } from "./Logo";

export function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <Logo height={26} />
        </Link>
        <div className="nav-links">
          <a href="/#how">How it works</a>
          <a href="/#zones">Zones</a>
          <a href="/#surfaces">Surfaces</a>
          <Link href="/app">Live app</Link>
        </div>
        <Link href="/demo" className="btn btn-cta btn-sm">
          Try the demo
        </Link>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div className="brand" style={{ fontSize: 16 }}>
          <Logo height={20} />
        </div>
        <span>Concept demo · Built from the Amazon Touch blueprint · {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
