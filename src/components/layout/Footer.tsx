import Link from "next/link";
import { FacebookIcon, TwitterIcon, InstagramIcon, YoutubeIcon } from "@/components/common/SocialIcons";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/ui/Container";
import { FOOTER_COLUMNS, MINIMAL_FOOTER_LINKS } from "@/data/navigation";
import { currentYear } from "@/lib/format";
import { SITE_NAME } from "@/lib/site";

const socialIcons = { Facebook: FacebookIcon, Twitter: TwitterIcon, Instagram: InstagramIcon, Youtube: YoutubeIcon };

export function Footer({ variant = "full" }: { variant?: "full" | "minimal" }) {
  if (variant === "minimal") {
    return (
      <footer className="border-t border-line bg-surface">
        <Container className="flex flex-col items-center gap-4 py-6 text-sm md:flex-row md:justify-between">
          <Logo className="text-lg" />
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {MINIMAL_FOOTER_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="text-body hover:text-ink">{l.label}</Link>
            ))}
          </nav>
          <p className="text-muted">© {currentYear()} {SITE_NAME}. All rights reserved.</p>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo className="text-lg" />
            <p className="mt-4 max-w-xs text-sm text-body">
              Verified coupons and exclusive deals from the brands you already love. Save more on every order.
            </p>
            <div className="mt-5 flex gap-3">
              {(Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((name) => {
                const Icon = socialIcons[name];
                return (
                  <a key={name} href="#" aria-label={name}
                    className="flex size-9 items-center justify-center rounded-full bg-canvas text-body transition-colors hover:bg-brand-50 hover:text-brand-600">
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">{col.heading}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-body hover:text-ink">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>© {currentYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Made for smart shoppers.</p>
        </div>
      </Container>
    </footer>
  );
}
