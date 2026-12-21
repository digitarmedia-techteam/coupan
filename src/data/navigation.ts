import type { NavLink, FooterColumn } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Global", href: "/" },
  { label: "US", href: "/us" },
  { label: "Stores", href: "/stores" },
  { label: "Deals", href: "/deals" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Marketplace",
    links: [
      { label: "All Stores", href: "/stores" },
      { label: "Today's Deals", href: "/deals" },
      { label: "Categories", href: "/stores" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Partner Program", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Help Center", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Refund Policy", href: "#" },
    ],
  },
];

export const MINIMAL_FOOTER_LINKS: NavLink[] = [
  { label: "About Us", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact Support", href: "#" },
  { label: "Partner Program", href: "#" },
];

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: "Facebook" },
  { label: "Twitter", href: "#", icon: "Twitter" },
  { label: "Instagram", href: "#", icon: "Instagram" },
  { label: "YouTube", href: "#", icon: "Youtube" },
] as const;
