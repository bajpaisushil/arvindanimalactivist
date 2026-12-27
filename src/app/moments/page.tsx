import Link from "next/link";
import { Shell } from "@/components/shell";
import { Thumb } from "@/components/thumb";
import { clock } from "@/lib/clock";
import { LIBRARY, searchMoments } from "@/lib/moments";
import { pageInfo } from "@/lib/page-info";
import { askPath, momentPath } from "@/lib/site";

export const metadata = pageInfo(
  "/moments",
  "Best moments",
  "The exact seconds in Arvind's videos where the big doubts come up. Each one has its own link to share.",
);

/** The moments come from the search, so new videos can show up here too. */
const TOPICS = [
  "Plants feel pain",
  "Lions eat meat",
  "Krishna drank milk",
  "Canine teeth",
  "Calcium",
  "Vitamin B12",
  "Protein",
  "Honey",
  "Insects",
  "Farmers' jobs",
].map((name) => ({ name, moments: searchMoments(name).slice(0, 3) }));

export default function Page() {
  return (
    <Shell>
      <div className="bg-tag">
        <div className="wrap py-14 sm:py-20">
          <h1 className="display text-6xl sm:text-8xl">Straight to the second</h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug">
            From {LIBRARY.hours} hours of video, the moments where the big
            doubts come up. Open one, press play, and send its link to whoever
            asked.
          </p>
        </div>
      </div>
      <div className="wrap flex flex-col gap-16 py-16 sm:gap-20 sm:py-24">
        {TOPICS.map((topic) => (
          <section key={topic.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="text-3xl font-bold sm:text-4xl">{topic.name}</h2>
              <Link
                href={askPath(topic.name)}
                className="font-semibold underline underline-offset-4"
              >
                More on this
              </Link>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {topic.moments.map((moment) => (
                <li key={`${moment.id}-${moment.at}`}>
                  <Link href={momentPath(moment)} className="group block">
                    <span className="relative block aspect-video overflow-hidden rounded-2xl bg-hide">
                      <Thumb
                        id={moment.id}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-104"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-tag px-3 pt-1.5 pb-1 text-lg leading-none font-bold tabular-nums">
                        {clock(moment.at)}
                      </span>
                    </span>
                    <span className="mt-3 block text-xl leading-snug font-bold group-hover:underline">
                      {moment.title}
                    </span>
                    <span className="mt-1 line-clamp-2 text-base leading-snug text-hide-soft">
                      &ldquo;{moment.text}&hellip;&rdquo;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="text-base text-hide-soft">
          In debates, both sides are searched. Text is from YouTube captions, so
          some words may be wrong.
        </p>
      </div>
    </Shell>
  );
}
