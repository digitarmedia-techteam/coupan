import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import type { Article, Coupon, Deal, Store } from "@/types";

export interface FaqItem {
  question: string;
  answer: string;
}

export const GLOBAL_FAQS: FaqItem[] = [
  {
    question: "How do I use a cheaperbox.com promo code at checkout?",
    answer:
      "Click the coupon code box on cheaperbox.com to copy the promo code, visit the retailer checkout page, and paste the code into the promo or discount field before paying.",
  },
  {
    question: "Are coupons and deals on cheaperbox.com free to use?",
    answer:
      "Yes. cheaperbox.com is 100% free for shoppers—no paid membership is required to browse promo codes, store deals, or shopping guides.",
  },
  {
    question: "How does cheaperbox.com verify coupon codes?",
    answer:
      "Our team and partner affiliate feeds continuously sync active promotions and flag verified and expiring-today codes so shoppers avoid expired offers.",
  },
  {
    question: "How can I view US-specific coupons or switch back to Global?",
    answer:
      "Visitors from the United States are automatically routed to /us for US-focused promo codes, and you can switch to the global homepage anytime via the region link.",
  },
];

export const US_FAQS: FaqItem[] = [
  {
    question: "Where do cheaperbox.com US (/us) promo codes come from?",
    answer:
      "Coupons on the cheaperbox.com US page are pulled live from connected affiliate partner feeds and curated promo catalogues so US shoppers get active codes and tracked offer links.",
  },
  {
    question: "How do I apply a US coupon code from cheaperbox.com?",
    answer:
      "Click any code card to copy the promo code to your clipboard, then click Get Deal to open the merchant site and paste the code during checkout.",
  },
  {
    question: "Can I filter US coupons by store or affiliate network?",
    answer:
      "Yes. Use the search bar and the Top Stores or Network filter chips at the top of /us to narrow down active US promo codes instantly.",
  },
];

export function buildSiteSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 960,
          height: 260,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/deals?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildOfferListSchema({
  name,
  path,
  coupons,
}: {
  name: string;
  path: string;
  coupons: Coupon[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: `${SITE_URL}${path}`,
    numberOfItems: coupons.length,
    itemListElement: coupons.slice(0, 20).map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Offer",
        name: c.title,
        description: c.description,
        seller: { "@type": "Organization", name: c.storeName },
        ...(c.offerUrl ? { url: c.offerUrl } : { url: `${SITE_URL}${path}` }),
      },
    })),
  };
}

export function buildDealsSchema(deals: Deal[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Top Deals & Promo Codes — ${SITE_NAME}`,
    url: `${SITE_URL}/deals`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: deals.length,
      itemListElement: deals.slice(0, 20).map((d, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Offer",
          name: `${d.storeName}${d.variantLabel ? ` ${d.variantLabel}` : ""} — ${d.banner.headline}`,
          description: d.description,
          category: d.category,
          seller: { "@type": "Organization", name: d.storeName },
        },
      })),
    },
  };
}

export function buildStoresSchema(stores: Store[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `All Partner Stores — ${SITE_NAME}`,
    url: `${SITE_URL}/stores`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: stores.length,
      itemListElement: stores.slice(0, 30).map((s, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Organization",
          name: s.name,
          description: s.description,
        },
      })),
    },
  };
}

export function buildBlogSchema(articles: Article[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Blog & Shopping Guides — ${SITE_NAME}`,
    url: `${SITE_URL}/blog`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: articles.slice(0, 20).map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      description: a.excerpt,
      articleSection: a.category,
      publisher: { "@id": `${SITE_URL}/#organization` },
    })),
  };
}
