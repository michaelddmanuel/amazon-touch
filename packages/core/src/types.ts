/** Shared domain types for Amazon Touch. */

/** Delivery optimization the user picks at refill time. */
export type DeliveryMode = "fast" | "cheap" | "simple";

/** Hybrid basket confirmation outcome. */
export type ConfirmationMode = "instant" | "quick_confirm";

/** Household member roles (mirrors the Supabase `member_role` enum). */
export type MemberRole = "owner" | "adult" | "limited" | "guest";

/** Order lifecycle (mirrors the Supabase `order_status` enum). */
export type OrderStatus = "draft" | "confirmed" | "placed" | "fulfilled" | "cancelled";

/** Product category — drives zone mapping + approved-brand checks. */
export type Category =
  | "bath"
  | "cleaning"
  | "kitchen"
  | "laundry"
  | "pet"
  | "baby"
  | "grocery";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  sizeLabel: string;
  /** List price for a single unit, in USD. */
  basePrice: number;
  /** Emoji stand-in for product imagery in the demo. */
  image: string;
  /** Trusted, frequently reordered item → eligible for instant (no-confirm) buy. */
  trusted: boolean;
  /** Average days a single unit lasts the household (usage-rate model input). */
  daysPerUnit: number;
}

/** Zone identifier. Built-in zones use stable slugs; custom zones use generated ids. */
export type ZoneId = string;

export interface Zone {
  id: ZoneId;
  name: string;
  room: string;
  /** Icon name resolved by each platform's icon set. */
  icon: string;
  /** Accent hex used for the zone chip. */
  tint: string;
  /** Default products surfaced when this zone is tapped. */
  productIds: string[];
  /** Deep link a physical NFC tag would encode. */
  deepLink: string;
  /** Household member this zone belongs to, or null when shared. */
  ownerMemberId?: string | null;
}

/** A line item inside a zone refill sheet. */
export interface RefillItem {
  product: Product;
  quantity: number;
  selected: boolean;
  /** 0..1 confidence that this item is running low. */
  confidence: number;
  /** Whole days since the household last ordered this. */
  lastOrderedDaysAgo: number;
}

/** Output of the usage-rate prediction model. */
export interface PredictedItem {
  product: Product;
  zoneId: ZoneId;
  confidence: number;
  daysUntilEmpty: number;
}

export interface Bundle {
  id: string;
  name: string;
  zoneId: ZoneId;
  icon: string;
  productIds: string[];
}

export interface HouseholdMember {
  id: string;
  name: string;
  role: MemberRole;
  /** Avatar background hex. */
  color: string;
}

export interface ActivityEntry {
  id: string;
  memberId: string;
  memberName: string;
  productName: string;
  /** Whole days ago the action happened. */
  daysAgo: number;
}

export interface Coupon {
  code: string;
  label: string;
  /** Fractional discount applied to the subtotal (e.g. 0.1 = 10% off). */
  percentOff: number;
  /** Only applies when the subtotal meets this floor. */
  minSubtotal: number;
}

export interface Guardrails {
  /** Alert when a basket total exceeds this ceiling. */
  maxBasket: number;
  /** Restrict purchases to the approved brand list. */
  approvedBrandsOnly: boolean;
  approvedBrands: string[];
  /** Automatically apply the best eligible coupon. */
  autoCoupons: boolean;
  /** Baskets at/above this total always require a quick confirm. */
  highCostThreshold: number;
}

export interface PricedLine {
  product: Product;
  quantity: number;
  /** Per-unit price after the selected mode's discount. */
  unitPrice: number;
  lineTotal: number;
}

export interface BasketSummary {
  lines: PricedLine[];
  subtotal: number;
  savings: number;
  deliveryFee: number;
  couponDiscount: number;
  appliedCoupon?: Coupon;
  total: number;
  etaHours: number;
  etaLabel: string;
}

export interface ConfirmationDecision {
  mode: ConfirmationMode;
  reasons: string[];
  overBudget: boolean;
  unapprovedBrands: string[];
}

export interface PlacedOrder {
  id: string;
  zoneId: ZoneId | null;
  mode: DeliveryMode;
  summary: BasketSummary;
  status: OrderStatus;
  placedAt: number;
  etaLabel: string;
}
