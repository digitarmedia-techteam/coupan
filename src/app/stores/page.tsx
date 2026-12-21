import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SearchInput } from "@/components/ui/Input";
import { StoreCard } from "@/components/stores/StoreCard";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildStoresSchema } from "@/lib/seo";
import { buildPageMetadata } from "@/lib/site";
import { getStores } from "@/server/repositories/stores.repo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = buildPageMetadata({
  title: "All Stores",
  description: "Explore partner brands, verified coupon codes, and active deals on cheaperbox.com.",
  path: "/stores",
  keywords: ["coupon stores", "brand directory", "partner brands", "cheaperbox.com stores"],
});

export default async function StoresPage() {
  const stores = await getStores();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "All Stores", path: "/stores" },
        ])}
      />
      <JsonLd data={buildStoresSchema(stores)} />
      <section className="py-10">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">All Stores</h1>
              <p className="mt-2 text-sm text-body">
                Browse exclusive coupons and deals from our {stores.length} partner brands.
              </p>
            </div>
            <div className="w-full sm:max-w-xs">
              <SearchInput placeholder="Search stores..." aria-label="Search stores" />
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {stores.map((store) => (
              <StoreCard key={store.slug} store={store} />
            ))}
          </div>
        </Container>
      </section>

      <Footer variant="full" />
    </>
  );
}
