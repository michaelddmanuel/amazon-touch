"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { palette } from "@amazon-touch/tokens";
import {
  buildRefillList,
  decideConfirmation,
  DELIVERY_MODES,
  DeliveryMode,
  formatCurrency,
  getProduct,
  getZone,
  MODE_META,
  predictLowItems,
  priceLine,
  RefillItem,
  summarizeBasket,
  ZONES,
  ZoneId,
} from "@amazon-touch/core";
import { DEFAULT_GUARDRAILS } from "@amazon-touch/core";
import { Icon, IconName } from "@/components/Icon";
import { Nav } from "@/components/Chrome";
import { Logo } from "@/components/Logo";

type Screen = "home" | "sheet" | "order";

interface PlacedState {
  zoneId: ZoneId | null;
  mode: DeliveryMode;
  summary: ReturnType<typeof summarizeBasket>;
  instant: boolean;
}

const HINTS: Record<Screen, { title: string; body: string }> = {
  home: {
    title: "1 · Tap a zone",
    body: "Pretend your phone just touched the tag by the kitchen sink. Tap any zone glyph to open its prefilled refill sheet — or one-tap a “running low” item to reorder instantly.",
  },
  sheet: {
    title: "2 · Review & choose a mode",
    body: "The list is preselected from your usage. Pick Fast, Cheap, or Simple — totals update live. Trusted items place instantly; anything new, pricey, or over budget asks for a quick confirm.",
  },
  order: {
    title: "3 · Done in under 10 seconds",
    body: "Order placed with an ETA and a receipt. The best coupon and your delivery mode were applied automatically.",
  },
};

export default function DemoPage() {
  const guardrails = DEFAULT_GUARDRAILS;
  const [screen, setScreen] = useState<Screen>("home");
  const [zoneId, setZoneId] = useState<ZoneId | null>(null);
  const [items, setItems] = useState<RefillItem[]>([]);
  const [mode, setMode] = useState<DeliveryMode>("simple");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [placed, setPlaced] = useState<PlacedState | null>(null);

  const openZone = (id: ZoneId) => {
    setZoneId(id);
    setItems(buildRefillList(id));
    setMode("simple");
    setScreen("sheet");
  };

  const basketItems = useMemo(
    () => items.filter((i) => i.selected).map((i) => ({ product: i.product, quantity: i.quantity })),
    [items],
  );
  const summaries = useMemo(
    () =>
      Object.fromEntries(DELIVERY_MODES.map((m) => [m, summarizeBasket(basketItems, m, guardrails)])) as Record<
        DeliveryMode,
        ReturnType<typeof summarizeBasket>
      >,
    [basketItems, guardrails],
  );
  const summary = summaries[mode];
  const decision = useMemo(
    () => decideConfirmation(basketItems, summary.total, guardrails),
    [basketItems, summary.total, guardrails],
  );

  const update = (id: string, patch: Partial<RefillItem>) =>
    setItems((prev) => prev.map((it) => (it.product.id === id ? { ...it, ...patch } : it)));

  const place = (state: PlacedState) => {
    setPlaced(state);
    setConfirmOpen(false);
    setScreen("order");
  };

  const onPlacePress = () => {
    if (basketItems.length === 0) return;
    const state: PlacedState = { zoneId, mode, summary, instant: decision.mode === "instant" };
    if (decision.mode === "instant") place(state);
    else setConfirmOpen(true);
  };

  const reorderOne = (productId: string) => {
    const product = getProduct(productId);
    const single = summarizeBasket([{ product, quantity: 1 }], mode, guardrails);
    setPlaced({ zoneId: null, mode, summary: single, instant: true });
    setScreen("order");
  };

  const reset = () => {
    setScreen("home");
    setZoneId(null);
    setItems([]);
    setPlaced(null);
  };

  const hint = HINTS[screen];

  return (
    <>
      <Nav />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container demo-grid">
          {/* Explanation */}
          <div>
            <span className="eyebrow"><Icon name="nfc" size={15} strokeWidth={2.2} /> Interactive demo</span>
            <h1 className="h1" style={{ marginTop: 16 }}>The tap-to-refill flow, end to end.</h1>
            <p className="lead" style={{ marginTop: 14, maxWidth: 540 }}>
              This is the exact intelligence and pricing that powers the mobile app — the
              shared <code>@amazon-touch/core</code> package — running live in your browser.
            </p>

            <div className="card-lg" style={{ marginTop: 28, maxWidth: 540 }}>
              <span className="badge badge-accent">{hint.title}</span>
              <p style={{ marginTop: 12, fontSize: 16 }}>{hint.body}</p>
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
              {ZONES.map((z) => (
                <button key={z.id} className="btn btn-secondary btn-sm" onClick={() => openZone(z.id)}>
                  <Icon name={z.icon as IconName} size={16} color={z.tint} strokeWidth={2} /> Tap {z.name}
                </button>
              ))}
            </div>

            <p className="tertiary" style={{ marginTop: 20, fontSize: 13, maxWidth: 540 }}>
              On a real device a physical NFC tag opens the deep link
              {" "}<code>amazontouch://zone/&lt;id&gt;</code>. Here we simulate the tap.
            </p>
            <Link href="/" className="btn btn-ghost btn-sm" style={{ marginTop: 8, paddingLeft: 0 }}>
              ← Back to overview
            </Link>
          </div>

          {/* Phone */}
          <div className="phone">
            <div className="phone-notch" />
            <div className="phone-screen">
              {screen === "home" && <PhoneChrome />}
              <div className="phone-body">
                {screen === "home" && <HomeView onZone={openZone} onReorder={reorderOne} />}
                {screen === "sheet" && zoneId && (
                  <SheetView
                    zoneId={zoneId}
                    items={items}
                    mode={mode}
                    summaries={summaries}
                    summary={summary}
                    instant={decision.mode === "instant"}
                    overBudget={summary.total > guardrails.maxBasket}
                    onToggle={(id) => update(id, { selected: !items.find((i) => i.product.id === id)?.selected })}
                    onQty={(id, q) => update(id, { quantity: q })}
                    onMode={setMode}
                    onClose={reset}
                    onPlace={onPlacePress}
                  />
                )}
                {screen === "order" && placed && <OrderView placed={placed} onDone={reset} />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {confirmOpen && (
        <ConfirmModal
          reasons={decision.reasons}
          total={summary.total}
          onConfirm={() => place({ zoneId, mode, summary, instant: false })}
          onClose={() => setConfirmOpen(false)}
        />
      )}
    </>
  );
}

/* ---------------------------------------------------------------- phone */

function PhoneChrome() {
  return (
    <div className="phone-chrome">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Logo height={16} onDark />
        <Icon name="bell" size={20} color="#fff" strokeWidth={1.9} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8, fontSize: 12, color: "var(--c-chrome-muted)" }}>
        <Icon name="pin" size={13} color={palette.orange[500]} strokeWidth={2.2} /> Deliver to The Rivera Home
      </div>
    </div>
  );
}

function HomeView({ onZone, onReorder }: { onZone: (id: ZoneId) => void; onReorder: (productId: string) => void }) {
  const predicted = predictLowItems(3);
  return (
    <>
      <div className="card-lg" style={{ padding: 16 }}>
        <span className="badge badge-accent"><Icon name="nfc" size={13} strokeWidth={2.2} /> Tap-to-Refill</span>
        <div style={{ fontWeight: 800, fontSize: 17, marginTop: 8 }}>Refill in under 10 seconds</div>
        <div className="zone-row" style={{ marginTop: 12 }}>
          {ZONES.map((z) => (
            <button key={z.id} className="zone-chip" onClick={() => onZone(z.id)}>
              <span className="zone-glyph" style={{ background: z.tint + "1A", color: z.tint }}>
                <Icon name={z.icon as IconName} size={24} strokeWidth={1.9} />
              </span>
              <span className="zone-name">{z.name}</span>
            </button>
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
            <button
              className="btn btn-primary"
              style={{ width: 36, height: 36, padding: 0, borderRadius: 18 }}
              onClick={() => onReorder(p.product.id)}
              aria-label={`Reorder ${p.product.name}`}
            >
              <Icon name="plus" size={20} strokeWidth={2.6} />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function SheetView(props: {
  zoneId: ZoneId;
  items: RefillItem[];
  mode: DeliveryMode;
  summaries: Record<DeliveryMode, ReturnType<typeof summarizeBasket>>;
  summary: ReturnType<typeof summarizeBasket>;
  instant: boolean;
  overBudget: boolean;
  onToggle: (id: string) => void;
  onQty: (id: string, q: number) => void;
  onMode: (m: DeliveryMode) => void;
  onClose: () => void;
  onPlace: () => void;
}) {
  const zone = getZone(props.zoneId);
  const selected = props.items.filter((i) => i.selected).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="zone-glyph" style={{ width: 40, height: 40, background: zone.tint + "1A", color: zone.tint }}>
            <Icon name={zone.icon as IconName} size={22} strokeWidth={1.9} />
          </span>
          <div>
            <div style={{ fontWeight: 800 }}>{zone.name} refill</div>
            <div className="tertiary" style={{ fontSize: 12, display: "flex", gap: 4, alignItems: "center" }}>
              <Icon name="nfc" size={12} color={palette.success[600]} strokeWidth={2.2} /> Tapped just now
            </div>
          </div>
        </div>
        <button className="btn btn-secondary" style={{ width: 32, height: 32, padding: 0, borderRadius: 16 }} onClick={props.onClose} aria-label="Close">
          <Icon name="close" size={16} strokeWidth={2.2} />
        </button>
      </div>

      <div className="card" style={{ padding: "4px 14px" }}>
        {props.items.map((item) => (
          <div key={item.product.id} className="refill-row">
            <span className={`checkbox ${item.selected ? "on" : ""}`} onClick={() => props.onToggle(item.product.id)}>
              {item.selected && <Icon name="check" size={14} strokeWidth={3} />}
            </span>
            <span className="thumb">{item.product.image}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.product.name}</div>
              <div className="tertiary" style={{ fontSize: 11 }}>{item.product.brand}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 3 }}>
                {item.confidence >= 0.75 && <span className="badge badge-warning">Running low</span>}
                {item.product.trusted ? <span className="badge badge-success">Instant</span> : <span className="badge badge-neutral">Confirm</span>}
              </div>
            </div>
            <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end", flexShrink: 0 }}>
              <strong style={{ fontSize: 13 }}>{formatCurrency(priceLine(item.product, props.mode))}</strong>
              <span className="stepper">
                <button onClick={() => props.onQty(item.product.id, Math.max(1, item.quantity - 1))}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => props.onQty(item.product.id, item.quantity + 1)}>+</button>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="tertiary" style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>DELIVERY MODE</div>
        <div className="mode-grid">
          {DELIVERY_MODES.map((m) => {
            const meta = MODE_META[m];
            const on = props.mode === m;
            return (
              <button key={m} className={`mode-opt ${on ? "on" : ""}`} onClick={() => props.onMode(m)}>
                <Icon name={meta.icon as IconName} size={18} color={on ? palette.orange[700] : palette.gray[500]} strokeWidth={2} />
                <strong style={{ fontSize: 13, color: on ? palette.orange[700] : palette.gray[900] }}>{meta.label}</strong>
                <span className="tertiary" style={{ fontSize: 11 }}>{formatCurrency(props.summaries[m].total)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {props.overBudget && (
        <div className="badge badge-warning" style={{ padding: "10px 12px", display: "flex", gap: 8, alignItems: "center" }}>
          <Icon name="shield" size={16} strokeWidth={2} /> Over your budget cap — confirm required.
        </div>
      )}

      <div style={{ borderTop: "1px solid var(--c-border)", paddingTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div className="tertiary" style={{ fontSize: 11 }}>Total · {props.summary.etaLabel}</div>
            <strong style={{ fontSize: 22 }}>{formatCurrency(props.summary.total)}</strong>
          </div>
          {props.summary.savings > 0 && <span className="badge badge-success"><Icon name="tag" size={12} strokeWidth={2.2} /> Save {formatCurrency(props.summary.savings)}</span>}
        </div>
        <button className="btn btn-cta" style={{ width: "100%" }} onClick={props.onPlace} disabled={selected === 0}>
          <Icon name={props.instant ? "bolt" : "shield"} size={18} strokeWidth={2.2} />
          {props.instant ? `Place order · ${formatCurrency(props.summary.total)}` : `Review & confirm · ${formatCurrency(props.summary.total)}`}
        </button>
      </div>
    </div>
  );
}

function OrderView({ placed, onDone }: { placed: PlacedState; onDone: () => void }) {
  const { summary, mode } = placed;
  const meta = MODE_META[mode];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 16 }}>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <span style={{ width: 76, height: 76, borderRadius: 38, background: palette.success[600], color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="check" size={40} strokeWidth={3} />
        </span>
        <h2 className="h2" style={{ fontSize: 22 }}>Order placed</h2>
        <p className="muted" style={{ fontSize: 14 }}>Arriving {summary.etaLabel.toLowerCase()} · {meta.label}</p>
      </div>

      <div className="card" style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
        {summary.lines.map((line) => (
          <div key={line.product.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>{line.product.image}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{line.product.name}</div>
              <div className="tertiary" style={{ fontSize: 11 }}>Qty {line.quantity} · {formatCurrency(line.unitPrice)} ea</div>
            </div>
            <strong style={{ fontSize: 13 }}>{formatCurrency(line.lineTotal)}</strong>
          </div>
        ))}
        <div style={{ borderTop: "1px solid var(--c-border)", marginTop: 4, paddingTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
          <Row label="Subtotal" value={formatCurrency(summary.subtotal)} />
          {summary.appliedCoupon && <Row label={`Coupon ${summary.appliedCoupon.code}`} value={`−${formatCurrency(summary.couponDiscount)}`} good />}
          <Row label="Delivery" value={summary.deliveryFee === 0 ? "Free" : formatCurrency(summary.deliveryFee)} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <strong>Total</strong>
            <strong style={{ fontSize: 16 }}>{formatCurrency(summary.total)}</strong>
          </div>
        </div>
      </div>

      <button className="btn btn-dark" style={{ width: "100%" }} onClick={onDone}>
        <Icon name="nfc" size={18} strokeWidth={2.2} /> Start a new refill
      </button>
    </div>
  );
}

function Row({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
      <span className="tertiary">{label}</span>
      <span style={{ fontWeight: 600, color: good ? palette.success[700] : palette.gray[600] }}>{value}</span>
    </div>
  );
}

function ConfirmModal({ reasons, total, onConfirm, onClose }: { reasons: string[]; total: number; onConfirm: () => void; onClose: () => void }) {
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="card-lg" style={{ maxWidth: 380, width: "100%" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <span style={{ width: 48, height: 48, borderRadius: 24, background: "var(--c-warning-soft)", color: "var(--c-warning-text)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="shield" size={26} strokeWidth={2} />
          </span>
          <h3 className="h2" style={{ fontSize: 20 }}>Quick confirm</h3>
          <p className="muted" style={{ fontSize: 14 }}>A few items need a second look first.</p>
        </div>
        <div style={{ margin: "18px 0", display: "flex", flexDirection: "column", gap: 8 }}>
          {reasons.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <Icon name="chevronRight" size={16} color={palette.orange[500]} strokeWidth={2.4} />
              <span style={{ fontSize: 14 }}>{r}</span>
            </div>
          ))}
        </div>
        <button className="btn btn-cta" style={{ width: "100%" }} onClick={onConfirm}>
          <Icon name="check" size={18} strokeWidth={2.2} /> Confirm & place · {formatCurrency(total)}
        </button>
        <button className="btn btn-ghost" style={{ width: "100%", marginTop: 8 }} onClick={onClose}>
          Keep editing
        </button>
      </div>
    </div>
  );
}
