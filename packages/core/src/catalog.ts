import type { Category, Product } from "./types";

/**
 * Demo essentials catalog. Prices are list prices; the refill engine derives
 * per-mode pricing. `daysPerUnit` feeds the usage-rate "running low" model.
 */
export const PRODUCTS: Product[] = [
  // Bathroom
  { id: "tp-charmin", name: "Ultra Soft Toilet Paper", brand: "Charmin", category: "bath", sizeLabel: "18 mega rolls", basePrice: 24.99, image: "🧻", trusted: true, daysPerUnit: 30 },
  { id: "soap-method", name: "Gel Hand Soap", brand: "Method", category: "bath", sizeLabel: "12 oz", basePrice: 4.49, image: "🧴", trusted: true, daysPerUnit: 24 },
  { id: "tooth-colgate", name: "Toothpaste 2-pack", brand: "Colgate", category: "bath", sizeLabel: "5.1 oz ×2", basePrice: 7.99, image: "🪥", trusted: true, daysPerUnit: 45 },
  { id: "clean-clorox", name: "Disinfecting Wipes", brand: "Clorox", category: "cleaning", sizeLabel: "75 ct ×3", basePrice: 11.97, image: "🧽", trusted: true, daysPerUnit: 28 },

  // Kitchen
  { id: "dish-dawn", name: "Ultra Dish Soap", brand: "Dawn", category: "kitchen", sizeLabel: "19.4 oz", basePrice: 3.99, image: "🍽️", trusted: true, daysPerUnit: 26 },
  { id: "towel-bounty", name: "Paper Towels", brand: "Bounty", category: "kitchen", sizeLabel: "12 rolls", basePrice: 26.99, image: "🧻", trusted: true, daysPerUnit: 21 },
  { id: "trash-glad", name: "Tall Kitchen Bags", brand: "Glad", category: "kitchen", sizeLabel: "13 gal, 110 ct", basePrice: 18.49, image: "🗑️", trusted: true, daysPerUnit: 40 },
  { id: "foil-reynolds", name: "Aluminum Foil", brand: "Reynolds", category: "kitchen", sizeLabel: "200 sq ft", basePrice: 9.49, image: "📦", trusted: false, daysPerUnit: 90 },
  { id: "coffee-peets", name: "Whole Bean Coffee", brand: "Peet's", category: "grocery", sizeLabel: "32 oz", basePrice: 21.95, image: "☕", trusted: true, daysPerUnit: 18 },
  { id: "ziploc", name: "Storage Bags", brand: "Ziploc", category: "kitchen", sizeLabel: "Gallon, 75 ct", basePrice: 10.99, image: "🛍️", trusted: false, daysPerUnit: 50 },

  // Laundry
  { id: "deter-tide", name: "Liquid Detergent", brand: "Tide", category: "laundry", sizeLabel: "92 loads", basePrice: 19.99, image: "🧺", trusted: true, daysPerUnit: 35 },
  { id: "soft-downy", name: "Fabric Softener", brand: "Downy", category: "laundry", sizeLabel: "103 oz", basePrice: 12.49, image: "🌸", trusted: true, daysPerUnit: 38 },
  { id: "pods-tide", name: "PODS 3-in-1", brand: "Tide", category: "laundry", sizeLabel: "81 ct", basePrice: 22.99, image: "🧼", trusted: true, daysPerUnit: 33 },
  { id: "stain-shout", name: "Stain Remover", brand: "Shout", category: "laundry", sizeLabel: "32 oz", basePrice: 6.99, image: "✨", trusted: false, daysPerUnit: 60 },

  // Pet
  { id: "pet-food-bb", name: "Dry Dog Food", brand: "Blue Buffalo", category: "pet", sizeLabel: "30 lb", basePrice: 58.99, image: "🐕", trusted: true, daysPerUnit: 30 },
  { id: "pet-litter", name: "Clumping Litter", brand: "Arm & Hammer", category: "pet", sizeLabel: "40 lb", basePrice: 19.99, image: "🐈", trusted: true, daysPerUnit: 24 },
  { id: "pet-treats", name: "Dental Treats", brand: "Greenies", category: "pet", sizeLabel: "36 ct", basePrice: 24.99, image: "🦴", trusted: false, daysPerUnit: 28 },
  { id: "pet-bags", name: "Waste Bags", brand: "Earth Rated", category: "pet", sizeLabel: "270 ct", basePrice: 12.99, image: "♻️", trusted: true, daysPerUnit: 36 },

  // Nursery
  { id: "diaper-pampers", name: "Baby Diapers Size 4", brand: "Pampers", category: "baby", sizeLabel: "150 ct", basePrice: 49.99, image: "👶", trusted: true, daysPerUnit: 20 },
  { id: "wipes-huggies", name: "Baby Wipes", brand: "Huggies", category: "baby", sizeLabel: "608 ct", basePrice: 21.99, image: "🧷", trusted: true, daysPerUnit: 22 },
  { id: "formula", name: "Infant Formula", brand: "Similac", category: "baby", sizeLabel: "30.8 oz", basePrice: 38.99, image: "🍼", trusted: true, daysPerUnit: 14 },
  { id: "diaper-cream", name: "Diaper Rash Cream", brand: "Desitin", category: "baby", sizeLabel: "4 oz", basePrice: 8.49, image: "🧴", trusted: false, daysPerUnit: 40 },
];

const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

/** Look up a product by id. Throws on unknown ids so seed/data bugs surface early. */
export function getProduct(id: string): Product {
  const product = PRODUCT_BY_ID.get(id);
  if (!product) throw new Error(`Unknown product id: ${id}`);
  return product;
}

/** Safe lookup that returns undefined instead of throwing. */
export function findProduct(id: string): Product | undefined {
  return PRODUCT_BY_ID.get(id);
}

/** Human labels for product categories (used in the zone item picker). */
export const CATEGORY_LABELS: Record<Category, string> = {
  bath: "Bath",
  cleaning: "Cleaning",
  kitchen: "Kitchen",
  laundry: "Laundry",
  pet: "Pet",
  baby: "Baby & Nursery",
  grocery: "Grocery",
};

export const CATEGORY_ORDER: Category[] = ["bath", "cleaning", "kitchen", "laundry", "pet", "baby", "grocery"];

/** Group the catalog by category for pickers. */
export function productsByCategory(): { category: Category; label: string; products: Product[] }[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    products: PRODUCTS.filter((p) => p.category === category),
  })).filter((g) => g.products.length > 0);
}
