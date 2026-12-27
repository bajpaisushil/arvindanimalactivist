import Link from "next/link";
import { Ask } from "@/components/ask";
import { Shell } from "@/components/shell";
import { DOUBTS, TOPICS } from "@/lib/doubts";
import { LIBRARY } from "@/lib/moments";
import { pageInfo } from "@/lib/page-info";

export const metadata = pageInfo(
  "/answers",
  "All the answers",
  `${DOUBTS.length} doubts about going vegan, each with its own page and Arvind's video answer.`,
);

const groups = TOPICS.map((topic) => ({
  ...topic,
  doubts: DOUBTS.filter((d) => (d.lang ?? d.topics[0]) === topic.key),
})).filter((group) => group.doubts.length);

export default function Page() {
  return (
    <Shell title="All the answers">
      <Ask library={LIBRARY} path="/answers" />
      <div className="bg-chalk">
        <div className="wrap py-20 sm:py-28">
          <h2 className="display text-5xl sm:text-7xl">
            {DOUBTS.length} answers, one page each
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2">
            {groups.map((group) => (
              <section key={group.key} lang={group.lang}>
                <h3 className="text-2xl font-bold">{group.label}</h3>
                <ul className="mt-3">
                  {group.doubts.map((d) => (
                    <li key={d.slug} className="border-t border-line">
                      <Link
                        href={`/answers/${d.slug}`}
                        className="-mx-3 block rounded-xl px-3 pt-3.5 pb-3 text-lg leading-snug font-semibold hover:bg-tag"
                      >
                        {d.q}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
