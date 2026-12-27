import { TellThem } from "@/components/sections";
import { Story } from "@/components/story";
import { Shell } from "@/components/shell";
import { pageInfo } from "@/lib/page-info";
import { getStats, shortNumber } from "@/lib/stats";

export const metadata = pageInfo(
  "/story",
  "The story of Arvind and Arshvani",
  "How two people from Tamil Nadu and Malaysia came to speak up for animals across India.",
);

export const revalidate = 10_800;

export default async function Page() {
  const stats = await getStats();

  return (
    <Shell title="The story of Arvind and Arshvani" updatedAt={stats.updatedAt}>
      <Story
        subscribers={stats.subscribers}
        lectureViews={shortNumber(stats.lectures[0].views)}
      />
      <TellThem />
    </Shell>
  );
}
