import { Practice } from "@/components/practice";
import { Shell } from "@/components/shell";
import { pageInfo } from "@/lib/page-info";

export const metadata = pageInfo(
  "/practice",
  "Practice answering doubts",
  "Get a doubt about going vegan, answer it in 30 seconds, then watch how Arvind handles it.",
);

export default function Page() {
  return (
    <Shell title="Practice answering doubts">
      <Practice />
    </Shell>
  );
}
