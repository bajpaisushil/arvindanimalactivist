import { Guide } from "@/components/guide";
import { Shell } from "@/components/shell";
import { pageInfo } from "@/lib/page-info";

export const metadata = pageInfo(
  "/guide",
  "How to go vegan in India",
  "Arvind and Arshvani's full vegan guide for India, split into parts you can jump to.",
);

export default function Page() {
  return (
    <Shell title="How to go vegan in India">
      <Guide />
    </Shell>
  );
}
