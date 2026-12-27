import { WatchMore } from "@/components/sections";
import { Shell } from "@/components/shell";
import { pageInfo } from "@/lib/page-info";
import { getStats } from "@/lib/stats";

export const metadata = pageInfo(
  "/watch",
  "Lectures, debates and shows",
  "Arvind's lectures, long debates, TV shows and newest videos.",
);

export const revalidate = 10_800;

export default async function Page() {
  const stats = await getStats();

  return (
    <Shell title="Lectures, debates and shows" updatedAt={stats.updatedAt}>
      <WatchMore stats={stats} />
    </Shell>
  );
}
