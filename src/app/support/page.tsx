import { SupportThem } from "@/components/sections";
import { Shell } from "@/components/shell";
import { pageInfo } from "@/lib/page-info";

export const metadata = pageInfo(
  "/support",
  "Support their work",
  "UPI and Patreon for vegans, and free ways to help for everyone.",
);

export default function Page() {
  return (
    <Shell title="Support their work">
      <SupportThem />
    </Shell>
  );
}
