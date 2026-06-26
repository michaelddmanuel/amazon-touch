import Link from "next/link";
import { palette } from "@amazon-touch/tokens";
import { formatCurrency, MODE_META, predictLowItems, ZONES } from "@amazon-touch/core";
import { Footer, Nav } from "@/components/Chrome";
import { Icon, IconName } from "@/components/Icon";
import { Logo } from "@/components/Logo";

const STEPS = [
  { n: 1, title: "Tap a zone", body: "Touch your phone to the Amazon Touch tag by the sink, washer, or pantry." },
  { n: 2, title: "We prefill the refill", body: "The right essentials appear, already ranked by what's running low." },
  { n: 3, title: "Confirm and go", body: "Pick Fast, Cheap, or Simple. Trusted items place instantly — done in under 10s." },
];

const SURFACES: { icon: IconName; title: string; body: string }[] = [
  { icon: "nfc", title: "NFC zones", body: "Stickers in each room map to a refill profile. The primary physical trigger." },
  { icon: "bell", title: "Lock & home widgets", body: "“Refill Kitchen” quick actions and your top low-stock items, one tap away." },
  { icon: "clock", title: "Apple Watch", body: "One-tap refill for your top zone or last basket — confirm right on your wrist." },
  { icon: "shield", title: "Smart button (future)", body: "A dedicated press for a single zone bundle. No phone required." },
];

const GUARDRAILS = [
  { icon: "shield" as IconName, title: "Budget caps", body: "A max-basket alert fires before any order over your ceiling is placed." },
  { icon: "checkCircle" as IconName, title: "Approved brands", body: "Restrict reorders to the brands your household already trusts." },
  { icon: "tag" as IconName, title: "Auto-coupons", body: "The best eligible deal is applied automatically at checkout." },
];

export default function HomePage() {
  const predicted = predictLowItems(3);

  return (
    <>
      <Nav />

      {/* Hero */}
      <header className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <Icon name="nfc" size={15} strokeWidth={2.2} /> NFC Tap-to-Refill
            </span>
            <h1 className="h-display" style={{ marginTop: 18 }}>
              Reorder essentials in a single tap.
            </h1>
            <p className="lead" style={{ marginTop: 18, maxWidth: 520 }}>
              Walk up to a zone in your home, tap your phone, and refill household staples in
              under 10 seconds. No wake word. No barcode scanning.
            </p>
            <div className="hero-cta">
              <Link href="/demo" className="btn btn-cta">
                <Icon name="bolt" size={18} strokeWidth={2.2} /> Try the tap demo
              </Link>
              <a href="#how" className="btn btn-secondary">
                See how it works
              </a>
            </div>
            <div className="hero-points">
              <span className="hero-point"><Icon name="bolt" size={16} color={palette.orange[500]} strokeWidth={2.2} /> Under 10 seconds</span>
              <span className="hero-point"><Icon name="shield" size={16} color={palette.success[600]} strokeWidth={2.2} /> Budget guardrails</span>
              <span className="hero-point"><Icon name="checkCircle" size={16} color={palette.blue[600]} strokeWidth={2.2} /> No duplicate buying</span>
            </div>
          </div>

          {/* Static phone preview */}
          <div className="phone">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-chrome">
                <Logo height={16} onDark />
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8, fontSize: 12, color: "var(--c-chrome-muted)" }}>
                  <Icon name="pin" size={13} color={palette.orange[500]} strokeWidth={2.2} /> Deliver to The Rivera Home
                </div>
              </div>
              <div className="phone-body">
                <div className="card-lg" style={{ padding: 18 }}>
                  <span className="badge badge-accent"><Icon name="nfc" size={13} strokeWidth={2.2} /> Tap-to-Refill</span>
                  <div style={{ fontWeight: 800, fontSize: 18, marginTop: 8 }}>Refill in under 10 seconds</div>
                  <div className="zone-row" style={{ marginTop: 14 }}>
                    {ZONES.slice(0, 4).map((z) => (
                      <div key={z.id} className="zone-chip">
                        <span className="zone-glyph" style={{ background: z.tint + "1A", color: z.tint }}>
                          <Icon name={z.icon as IconName} size={24} strokeWidth={1.9} />
                        </span>
                        <span className="zone-name">{z.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card" style={{ padding: 14 }}>
                  <div className="tertiary" style={{ fontSize: 12, fontWeight: 700 }}>RUNNING LOW</div>
                  {predicted.map((p) => (
                    <div key={p.product.id} className="refill-row">
                      <span className="thumb">{p.product.image}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{p.product.name}</div>
                        <div className="tertiary" style={{ fontSize: 12 }}>out in ~{p.daysUntilEmpty} days</div>
                      </div>
                      <span className="badge badge-success">{formatCurrency(p.product.basePrice)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* How it works */}
      <section className="section" id="how">
        <div className="container">
          <span className="eyebrow">The core magic flow</span>
          <h2 className="h1" style={{ marginTop: 14, maxWidth: 620 }}>
            From physical tap to placed order in three steps.
          </h2>
          <div className="grid grid-3" style={{ marginTop: 40 }}>
            {STEPS.map((step) => (
              <div key={step.n} className="card-lg">
                <span className="step-num">{step.n}</span>
                <h3 className="h2" style={{ marginTop: 16, fontSize: 20 }}>{step.title}</h3>
                <p className="muted" style={{ marginTop: 8 }}>{step.body}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-3" style={{ marginTop: 20 }}>
            {(Object.values(MODE_META)).map((mode) => (
              <div key={mode.id} className="card" style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <span className="icon-tile"><Icon name={mode.icon as IconName} size={24} strokeWidth={1.9} /></span>
                <div>
                  <div style={{ fontWeight: 800 }}>{mode.label}</div>
                  <div className="tertiary" style={{ fontSize: 14 }}>{mode.tagline}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zones */}
      <section className="section" id="zones" style={{ background: "var(--c-surface)", borderTop: "1px solid var(--c-border)", borderBottom: "1px solid var(--c-border)" }}>
        <div className="container">
          <span className="eyebrow">Anchored to your home</span>
          <h2 className="h1" style={{ marginTop: 14 }}>Every zone knows its refill set.</h2>
          <div className="grid grid-3" style={{ marginTop: 40 }}>
            {ZONES.map((zone) => (
              <div key={zone.id} className="card-lg">
                <span className="zone-glyph" style={{ width: 56, height: 56, background: zone.tint + "1A", color: zone.tint }}>
                  <Icon name={zone.icon as IconName} size={30} strokeWidth={1.9} />
                </span>
                <h3 className="h2" style={{ marginTop: 16, fontSize: 20 }}>{zone.name}</h3>
                <p className="tertiary" style={{ marginTop: 4 }}>{zone.room}</p>
                <p className="muted" style={{ marginTop: 10 }}>
                  {zone.productIds.length} default essentials · deep link {zone.deepLink}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Surfaces */}
      <section className="section" id="surfaces">
        <div className="container">
          <span className="eyebrow">Touch surfaces</span>
          <h2 className="h1" style={{ marginTop: 14 }}>Trigger a refill from anywhere.</h2>
          <div className="grid grid-2" style={{ marginTop: 40 }}>
            {SURFACES.map((s) => (
              <div key={s.title} className="card-lg" style={{ display: "flex", gap: 16 }}>
                <span className="icon-tile" style={{ flex: "0 0 auto" }}><Icon name={s.icon} size={24} strokeWidth={1.9} /></span>
                <div>
                  <h3 className="h2" style={{ fontSize: 19 }}>{s.title}</h3>
                  <p className="muted" style={{ marginTop: 6 }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / guardrails */}
      <section className="section band-dark" id="trust">
        <div className="container">
          <span className="eyebrow" style={{ background: "rgba(255,153,0,0.14)", borderColor: "rgba(255,153,0,0.25)" }}>
            <Icon name="shield" size={15} strokeWidth={2.2} /> Guardrails & trust
          </span>
          <h2 className="h1" style={{ marginTop: 14, color: "#fff", maxWidth: 640 }}>
            Effortless reordering, with spending kept on a leash.
          </h2>
          <div className="grid grid-3" style={{ marginTop: 40 }}>
            {GUARDRAILS.map((g) => (
              <div key={g.title} className="surface-card-dark">
                <Icon name={g.icon} size={26} color={palette.orange[500]} strokeWidth={1.9} />
                <h3 style={{ color: "#fff", marginTop: 14, fontSize: 18 }}>{g.title}</h3>
                <p className="muted" style={{ marginTop: 8 }}>{g.body}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 36 }}>
            <Link href="/demo" className="btn btn-cta">
              <Icon name="bolt" size={18} strokeWidth={2.2} /> Place a refill in the demo
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
