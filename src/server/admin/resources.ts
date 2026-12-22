/**
 * Declarative description of every admin-editable table. The generic list
 * page, form, and CRUD layer (crud.ts) are driven entirely by this config.
 *
 * Table/column names here are trusted identifiers — they are interpolated
 * into SQL, so they must only ever come from this file, never from input.
 */
export type FieldType = "text" | "textarea" | "number" | "checkbox" | "select" | "color" | "store";

/** Pure data — passed to the client form component, so no functions here. */
export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  /** Empty input is stored as NULL (column must be nullable). */
  nullable?: boolean;
  maxLength?: number;
  options?: readonly string[];
  slug?: boolean;
  help?: string;
  /** Initial value on the "new" form. */
  default?: string | number;
}

export type FormValues = Record<string, string | number | null>;

export interface ResourceDef {
  key: string;
  label: string;
  singular: string;
  group: "Catalog" | "Homepage" | "Blog";
  table: string;
  /** "auto" = AUTO_INCREMENT int; "string" = VARCHAR id generated on insert with this prefix. */
  pk: { kind: "auto" } | { kind: "string"; prefix: string };
  orderBy: string;
  listColumns: string[];
  fields: FieldDef[];
  /** Columns that must be unique — duplicate-key errors are reported on these fields. */
  unique?: string[];
  /** Only one row may have field=value; saving one demotes the others to `fallback`. */
  exclusive?: { field: string; value: string; fallback: string };
  validate?: (values: FormValues) => Record<string, string>;
}

const sortOrder: FieldDef = {
  name: "sort_order", label: "Sort order", type: "number",
  help: "Lower numbers appear first.",
};

const TINT_HELP = "Hex colour, e.g. #2563eb";

export const RESOURCES: ResourceDef[] = [
  // ---------------- Catalog ----------------
  {
    key: "stores", label: "Stores", singular: "Store", group: "Catalog",
    table: "stores", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["name", "slug", "category", "active_deals", "verified"],
    unique: ["slug"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, maxLength: 120 },
      { name: "slug", label: "Slug", type: "text", required: true, maxLength: 80, slug: true, help: "Lowercase letters, numbers and dashes, e.g. urban-outfitters" },
      { name: "initials", label: "Initials", type: "text", required: true, maxLength: 4, help: "Shown in the brand avatar, e.g. AM" },
      { name: "brand_color", label: "Brand colour", type: "color", required: true, help: TINT_HELP },
      { name: "category", label: "Category", type: "text", required: true, maxLength: 80 },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "active_deals", label: "Active deals (displayed count)", type: "number" },
      { name: "verified", label: "Verified", type: "checkbox", default: 1 },
      sortOrder,
    ],
  },
  {
    key: "coupons", label: "Coupons", singular: "Coupon", group: "Catalog",
    table: "coupons", pk: { kind: "string", prefix: "c" }, orderBy: "kind DESC, sort_order, id",
    listColumns: ["kind", "store_name", "title", "headline", "code", "ends_today"],
    exclusive: { field: "kind", value: "hero", fallback: "featured" },
    fields: [
      { name: "kind", label: "Placement", type: "select", required: true, options: ["featured", "hero"], help: "Only one hero coupon is shown; saving a new hero turns the previous one into a featured coupon." },
      { name: "store_slug", label: "Store", type: "store", required: true },
      { name: "code", label: "Coupon code", type: "text", required: true, maxLength: 40 },
      { name: "title", label: "Title (featured)", type: "text", nullable: true, maxLength: 160 },
      { name: "description", label: "Description (featured)", type: "text", nullable: true, maxLength: 255 },
      { name: "headline", label: "Headline (hero)", type: "text", nullable: true, maxLength: 120 },
      { name: "image_alt", label: "Image alt text (hero)", type: "text", nullable: true, maxLength: 160 },
      { name: "verified", label: "Verified", type: "checkbox", default: 1 },
      { name: "ends_today", label: "Ends today", type: "checkbox" },
      sortOrder,
    ],
    validate: (v) => {
      const errors: Record<string, string> = {};
      if (v.kind === "featured" && !v.title) errors.title = "Featured coupons need a title.";
      if (v.kind === "hero" && !v.headline) errors.headline = "The hero coupon needs a headline.";
      return errors;
    },
  },
  {
    key: "deals", label: "Deals", singular: "Deal", group: "Catalog",
    table: "deals", pk: { kind: "string", prefix: "d" }, orderBy: "sort_order, id",
    listColumns: ["store_name", "variant_label", "category", "coupon_type", "banner_headline", "featured", "expiring_soon"],
    fields: [
      { name: "store_name", label: "Store name", type: "text", required: true, maxLength: 120 },
      { name: "store_slug", label: "Deal slug", type: "text", required: true, maxLength: 80, slug: true, help: "Unique per deal, e.g. myntra-fwd" },
      { name: "variant_label", label: "Variant label", type: "text", nullable: true, maxLength: 40, help: "Optional, e.g. FWD, Luxury" },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "category", label: "Category", type: "select", required: true, options: ["Fashion", "Lifestyle", "Home"] },
      { name: "coupon_type", label: "Coupon type", type: "select", required: true, options: ["Promo Code", "Sale"] },
      { name: "active_coupons", label: "Active coupons (displayed count)", type: "number" },
      { name: "avg_discount", label: "Average discount %", type: "number" },
      { name: "banner_headline", label: "Banner headline", type: "text", required: true, maxLength: 80 },
      { name: "banner_caption", label: "Banner caption", type: "text", required: true, maxLength: 120 },
      { name: "banner_tint", label: "Banner colour", type: "color", required: true, help: TINT_HELP },
      { name: "verified", label: "Verified", type: "checkbox", default: 1 },
      { name: "featured", label: "Featured", type: "checkbox" },
      { name: "expiring_soon", label: "Expiring soon", type: "checkbox" },
      sortOrder,
    ],
  },

  // ---------------- Homepage ----------------
  {
    key: "trust-bar", label: "Trust bar", singular: "Trust bar item", group: "Homepage",
    table: "trust_bar", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["icon", "title", "caption"],
    fields: [
      { name: "icon", label: "Icon", type: "select", required: true, options: ["ShieldCheck", "Star", "Tag", "Wallet"] },
      { name: "title", label: "Title", type: "text", required: true, maxLength: 80 },
      { name: "caption", label: "Caption", type: "text", required: true, maxLength: 120 },
      sortOrder,
    ],
  },
  {
    key: "trending-brands", label: "Trending brands", singular: "Trending brand", group: "Homepage",
    table: "trending_brands", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["name", "slug", "coupon_count"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, maxLength: 120 },
      { name: "slug", label: "Slug", type: "text", required: true, maxLength: 80, slug: true },
      { name: "coupon_count", label: "Coupon count (displayed)", type: "number" },
      sortOrder,
    ],
  },
  {
    key: "trusted-brands", label: "Trusted brands", singular: "Trusted brand", group: "Homepage",
    table: "trusted_brands", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["name"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, maxLength: 120 },
      sortOrder,
    ],
  },

  // ---------------- Blog ----------------
  {
    key: "articles", label: "Articles", singular: "Article", group: "Blog",
    table: "articles", pk: { kind: "auto" }, orderBy: "kind, sort_order, id",
    listColumns: ["kind", "title", "category", "published_ago"],
    unique: ["slug"],
    exclusive: { field: "kind", value: "featured", fallback: "latest" },
    fields: [
      { name: "kind", label: "Placement", type: "select", required: true, options: ["latest", "featured"], help: "Only one featured article is shown; saving a new one moves the previous one to latest." },
      { name: "title", label: "Title", type: "text", required: true, maxLength: 200 },
      { name: "slug", label: "Slug", type: "text", required: true, maxLength: 120, slug: true },
      { name: "excerpt", label: "Excerpt", type: "text", required: true, maxLength: 255 },
      { name: "category", label: "Category", type: "text", required: true, maxLength: 80 },
      { name: "category_tint", label: "Category colour", type: "color", required: true, help: TINT_HELP },
      { name: "read_minutes", label: "Read time (minutes)", type: "number" },
      { name: "published_ago", label: "Published label", type: "text", required: true, maxLength: 60, help: "Displayed as-is, e.g. 2 days ago" },
      sortOrder,
    ],
  },
  {
    key: "guides", label: "Shopping guides", singular: "Shopping guide", group: "Blog",
    table: "shopping_guides", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["title", "slug", "icon"],
    unique: ["slug"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, maxLength: 200 },
      { name: "slug", label: "Slug", type: "text", required: true, maxLength: 120, slug: true },
      { name: "description", label: "Description", type: "text", required: true, maxLength: 255 },
      { name: "icon", label: "Icon", type: "text", required: true, maxLength: 40, help: "A lucide-react icon name, e.g. Gift, Coins, Ticket" },
      { name: "tint", label: "Background colour", type: "color", required: true, help: TINT_HELP },
      sortOrder,
    ],
  },
  {
    key: "categories", label: "Categories", singular: "Category", group: "Blog",
    table: "blog_categories", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["label", "icon"],
    fields: [
      { name: "label", label: "Label", type: "text", required: true, maxLength: 80 },
      { name: "icon", label: "Icon", type: "text", required: true, maxLength: 40, help: "A lucide-react icon name, e.g. Shirt, Plane" },
      sortOrder,
    ],
  },
  {
    key: "trending-articles", label: "Trending articles", singular: "Trending article", group: "Blog",
    table: "trending_articles", pk: { kind: "auto" }, orderBy: "rank_no, id",
    listColumns: ["rank_no", "title", "read_minutes"],
    fields: [
      { name: "rank_no", label: "Rank", type: "number", required: true },
      { name: "title", label: "Title", type: "text", required: true, maxLength: 200 },
      { name: "read_minutes", label: "Read time (minutes)", type: "number" },
    ],
  },
  {
    key: "popular-tags", label: "Popular tags", singular: "Popular tag", group: "Blog",
    table: "blog_popular_tags", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["label"],
    fields: [{ name: "label", label: "Label", type: "text", required: true, maxLength: 80 }, sortOrder],
  },
  {
    key: "tags", label: "Tags", singular: "Tag", group: "Blog",
    table: "blog_tags", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["label"],
    fields: [{ name: "label", label: "Label", type: "text", required: true, maxLength: 80 }, sortOrder],
  },
  {
    key: "upcoming-sales", label: "Upcoming sales", singular: "Upcoming sale", group: "Blog",
    table: "upcoming_sales", pk: { kind: "auto" }, orderBy: "sort_order, id",
    listColumns: ["name", "window_label"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, maxLength: 120 },
      { name: "window_label", label: "Date window", type: "text", required: true, maxLength: 60, help: "Displayed as-is, e.g. 10 Aug – 15 Aug" },
      sortOrder,
    ],
  },
];

export const RESOURCE_GROUPS = ["Catalog", "Homepage", "Blog"] as const;

export function getResource(key: string): ResourceDef | undefined {
  return RESOURCES.find((r) => r.key === key);
}

export function fieldLabel(resource: ResourceDef, column: string): string {
  if (column === "store_name") return "Store";
  return resource.fields.find((f) => f.name === column)?.label.replace(/ \(.*\)$/, "") ?? column;
}
