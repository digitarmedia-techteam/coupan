import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SearchInput } from "@/components/ui/Input";
import { DealRow } from "@/components/deals/DealRow";
import { DealsFilterSidebar } from "@/components/deals/DealsFilterSidebar";
import { Pagination } from "@/components/common/Pagination";
import { Footer } from "@/components/layout/Footer";
import { getDeals } from "@/server/repositories/deals.repo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Deals",
  description: "Browse verified promo codes, sales, and top brand deals on CrazyOffers.",
  alternates: { canonical: "/deals" },
};

export default async function DealsPage() {
  const deals = await getDeals();

  return (
    <>
      <section className="py-8">
        <Container>
          <div className="mb-8 sm:max-w-xl">
            <SearchInput placeholder="Search deals and stores..." aria-label="Search deals" />
          </div>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <DealsFilterSidebar />

            <div>
              <div className="space-y-5">
                {deals.map((deal) => (
                  <DealRow key={deal.id} deal={deal} />
                ))}
              </div>
              <div className="mt-8">
                <Pagination pages={3} current={1} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer variant="minimal" />
    </>
  );
}
