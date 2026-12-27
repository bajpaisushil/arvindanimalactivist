import { MenuRap, ProteinRap } from "@/components/sections";
import { Shell } from "@/components/shell";
import { pageInfo } from "@/lib/page-info";

export const metadata = pageInfo(
  "/food",
  "Vegan food and protein",
  "The dishes and the amino acids Arvind raps through, lighting up as he says them.",
);

export default function Page() {
  return (
    <Shell title="Vegan food and protein">
      <MenuRap />
      <ProteinRap />
    </Shell>
  );
}
