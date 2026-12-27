import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Ask } from "@/components/ask";
import { Practice } from "@/components/practice";
import { Shell } from "@/components/shell";
import { clock } from "@/lib/clock";
import { LIBRARY, searchMoments } from "@/lib/moments";
import { pageInfo } from "@/lib/page-info";
import { askPath } from "@/lib/site";

type Props = PageProps<"/[query]">;

/** Any doubt works as an address: /lions-eat-meat, /b12, /lion eats flesh. */
export const generateStaticParams = () => [];

async function search(params: Props["params"]) {
  let words = (await params).query;
  try {
    words = decodeURIComponent(words);
  } catch {
    notFound();
  }
  // Browsers and bots ask for files such as /favicon.ico.
  if (words.includes(".")) notFound();
  words = words.toLowerCase().replace(/[-+_\s]+/g, " ").trim().slice(0, 80);
  const moments = searchMoments(words);
  if (!moments.length) notFound();
  return { words, moments };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { words, moments } = await search(params);
  const [best] = moments;
  return {
    ...pageInfo(
      askPath(words),
      `${best.title}, from ${clock(best.at)}`,
      `${moments.length} places in Arvind Animal Activist's videos where this comes up.`,
      `https://i.ytimg.com/vi/${best.id}/hqdefault.jpg`,
    ),
    robots: { index: false },
  };
}

export default async function Page({ params }: Props) {
  const initial = await search(params);
  return (
    <Shell title="Search Arvind's videos">
      <Ask
        key={initial.words}
        library={LIBRARY}
        initial={initial}
        path={askPath(initial.words)}
      />
      <Practice />
    </Shell>
  );
}
