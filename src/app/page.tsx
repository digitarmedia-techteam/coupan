import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { HomeView } from "@/components/home/HomeView";
import { UsAutoRedirect } from "@/components/home/UsAutoRedirect";
import { CO_REGION_COOKIE } from "@/lib/geo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [hdrs, jar] = await Promise.all([headers(), cookies()]);
  const hasServerGeo = !!hdrs.get("x-co-geo-country");
  const forcedGlobal =
    hdrs.get("x-co-force-global") === "1" || jar.get(CO_REGION_COOKIE)?.value === "global";

  return (
    <>
      {!hasServerGeo && !forcedGlobal && <UsAutoRedirect />}
      <HomeView />
    </>
  );
}
