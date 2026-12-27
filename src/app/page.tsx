import { Ask } from "@/components/ask";
import { Guide } from "@/components/guide";
import { Hero } from "@/components/hero";
import { Practice } from "@/components/practice";
import {
  MenuRap,
  ProteinRap,
  SupportThem,
  TellThem,
  WatchMore,
} from "@/components/sections";
import { Shell } from "@/components/shell";
import { Story } from "@/components/story";
import { LIBRARY } from "@/lib/moments";
import { getStats, shortNumber } from "@/lib/stats";

/** Rebuild the page every 3 hours, so new videos and numbers show up. */
export const revalidate = 10_800;

export default async function Home() {
  const stats = await getStats();

  return (
    <Shell updatedAt={stats.updatedAt}>
      <Hero />
      <Ask library={LIBRARY} path="/" />
      <Practice />
      <MenuRap />
      <ProteinRap />
      <Guide />
      <WatchMore stats={stats} />
      <Story
        subscribers={stats.subscribers}
        lectureViews={shortNumber(stats.lectures[0].views)}
      />
      <TellThem />
      <SupportThem />
    </Shell>
  );
}
