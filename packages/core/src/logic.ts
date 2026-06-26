import { findProduct, getProduct, PRODUCTS } from "./catalog";
import { COUPONS, DEFAULT_GUARDRAILS } from "./household";
import {
  BasketSummary,
  ConfirmationDecision,
  Coupon,
  DeliveryMode,
  Guardrails,
  PredictedItem,
  PricedLine,
  Product,
  RefillItem,
  ZoneId,
} from "./types";
import { getZone, ZONES } from "./zones";

/** Per-mode delivery economics. The user picks one at refill time. */
export const MODE_META: Record<
  DeliveryMode,
  { id: DeliveryMode; label: string; tagline: string; icon: string; discount: number; deliveryFee: number; etaHours: number }
> = {
  fast: { id: "fast", label: "Fast", tagline: "Fastest delivery", icon: "bolt", discount: 0, deliveryFee: 5.99, etaHours: 4 },
  cheap: { id: "cheap", label: "Cheap", tagline: "Lowest trusted total", icon: "tag", discount: 0.12, deliveryFee: 0, etaHours: 48 },
  simple: { id: "simple", label: "Simple", tagline: "Best balance", icon: "sparkle", discount: 0.05, deliveryFee: 0, etaHours: 24 },
};

export const DELIVERY_MODES: DeliveryMode[] = ["fast", "cheap", "simple"];

/** Stable hash so the "usage model" is deterministic across renders + platforms. */
function hash(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 0xffffffff; // 0..1
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Whole days since the household last ordered this item (deterministic demo model). */
function daysSinceOrder(product: Product): number {
  return Math.round(hash(product.id + ":order") * product.daysPerUnit * 1.2);
}

/**
 * Usage-rate model: confidence that an item is running low, derived from how far
 * the household is through the item's expected lifespan. No scanning required.
 */
function lowConfidence(product: Product): number {
  const elapsed = daysSinceOrder(product);
  const ratio = elapsed / product.daysPerUnit; // >1 means likely empty
  return Math.max(0, Math.min(1, ratio));
}

/** Build a prefilled refill list from an arbitrary set of product ids. */
export function buildRefillItems(productIds: string[]): RefillItem[] {
  const items = productIds
    .map((id) => findProduct(id))
    .filter((p): p is Product => Boolean(p))
    .map((product) => {
      const confidence = lowConfidence(product);
      return {
        product,
        quantity: 1,
        selected: confidence >= 0.55, // preselect likely-low items
        confidence,
        lastOrderedDaysAgo: daysSinceOrder(product),
      };
    })
    .sort((a, b) => b.confidence - a.confidence);

  // Always prefill something: if nothing reads as "running low", select all.
  if (items.length > 0 && !items.some((i) => i.selected)) {
    for (const item of items) item.selected = true;
  }
  return items;
}

/** Build the prefilled refill list for a tapped zone. */
export function buildRefillList(zoneId: ZoneId): RefillItem[] {
  const zone = getZone(zoneId);
  return buildRefillItems(zone.productIds);
}

/** Predicted "running low" items across every zone, ranked by confidence. */
export function predictLowItems(limit = 4): PredictedItem[] {
  const zoneOfProduct = new Map<string, ZoneId>();
  for (const zone of ZONES) {
    for (const id of zone.productIds) if (!zoneOfProduct.has(id)) zoneOfProduct.set(id, zone.id);
  }

  return PRODUCTS.map((product) => {
    const confidence = lowConfidence(product);
    const daysUntilEmpty = Math.max(0, product.daysPerUnit - daysSinceOrder(product));
    return { product, zoneId: zoneOfProduct.get(product.id) ?? "kitchen", confidence, daysUntilEmpty };
  })
    .filter((p) => p.confidence >= 0.5)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, limit);
}

/** Per-unit price for a product under a delivery mode. */
export function priceLine(product: Product, mode: DeliveryMode): number {
  return round(product.basePrice * (1 - MODE_META[mode].discount));
}

/** Pick the best coupon the guardrails allow for a given subtotal. */
export function bestCoupon(subtotal: number, guardrails: Guardrails, coupons: Coupon[] = COUPONS): Coupon | undefined {
  if (!guardrails.autoCoupons) return undefined;
  return coupons
    .filter((c) => subtotal >= c.minSubtotal)
    .sort((a, b) => b.percentOff - a.percentOff)[0];
}

/**
 * Price a basket under a delivery mode, applying mode discounts, the best auto-coupon,
 * and the mode's delivery fee. Returns everything the UI needs to render the receipt.
 */
export function summarizeBasket(
  items: { product: Product; quantity: number }[],
  mode: DeliveryMode,
  guardrails: Guardrails = DEFAULT_GUARDRAILS,
): BasketSummary {
  const lines: PricedLine[] = items.map(({ product, quantity }) => {
    const unitPrice = priceLine(product, mode);
    return { product, quantity, unitPrice, lineTotal: round(unitPrice * quantity) };
  });

  const listSubtotal = round(items.reduce((s, i) => s + i.product.basePrice * i.quantity, 0));
  const subtotal = round(lines.reduce((s, l) => s + l.lineTotal, 0));
  const modeSavings = round(listSubtotal - subtotal);

  const appliedCoupon = bestCoupon(subtotal, guardrails);
  const couponDiscount = appliedCoupon ? round(subtotal * appliedCoupon.percentOff) : 0;

  // No delivery fee on an empty basket.
  const deliveryFee = items.length === 0 ? 0 : MODE_META[mode].deliveryFee;
  const total = round(subtotal - couponDiscount + deliveryFee);
  const etaHours = MODE_META[mode].etaHours;

  return {
    lines,
    subtotal,
    savings: round(modeSavings + couponDiscount),
    deliveryFee,
    couponDiscount,
    appliedCoupon,
    total,
    etaHours,
    etaLabel: formatEta(etaHours),
  };
}

/**
 * Hybrid confirmation logic: trusted + low-cost + normal-quantity baskets buy instantly;
 * anything new, expensive, over budget, off-brand, or unusual asks for a quick confirm.
 */
export function decideConfirmation(
  items: { product: Product; quantity: number }[],
  total: number,
  guardrails: Guardrails = DEFAULT_GUARDRAILS,
): ConfirmationDecision {
  const reasons: string[] = [];

  const untrusted = items.filter((i) => !i.product.trusted).map((i) => i.product.name);
  if (untrusted.length) reasons.push(`New or infrequent item: ${untrusted.join(", ")}`);

  const bigQty = items.filter((i) => i.quantity >= 3).map((i) => i.product.name);
  if (bigQty.length) reasons.push(`Unusual quantity: ${bigQty.join(", ")}`);

  const overBudget = total > guardrails.maxBasket;
  if (overBudget) reasons.push(`Over your $${guardrails.maxBasket} basket cap`);

  if (total >= guardrails.highCostThreshold) reasons.push(`High-cost order (≥ $${guardrails.highCostThreshold})`);

  const unapprovedBrands = guardrails.approvedBrandsOnly
    ? Array.from(new Set(items.filter((i) => !guardrails.approvedBrands.includes(i.product.brand)).map((i) => i.product.brand)))
    : [];
  if (unapprovedBrands.length) reasons.push(`Brand not on approved list: ${unapprovedBrands.join(", ")}`);

  return {
    mode: reasons.length ? "quick_confirm" : "instant",
    reasons,
    overBudget,
    unapprovedBrands,
  };
}

export function formatCurrency(n: number): string {
  return `$${n.toFixed(2)}`;
}

export function formatEta(hours: number): string {
  if (hours <= 6) return "Today by 9pm";
  if (hours <= 24) return "Tomorrow by 5pm";
  const days = Math.round(hours / 24);
  return `In ${days} days`;
}

/** Expand a list of product ids into refill line items (used by Quick Bundles). */
export function itemsFromIds(ids: string[]): { product: Product; quantity: number }[] {
  return ids.map((id) => ({ product: getProduct(id), quantity: 1 }));
}
