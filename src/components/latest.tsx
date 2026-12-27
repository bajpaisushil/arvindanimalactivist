import { CHANNEL_ID, LINKS } from "@/lib/site";
import { decodeEntities } from "@/lib/stats";
import { OpenVideo } from "./lightbox";
import { Scroller } from "./scroller";
import { Thumb } from "./thumb";

type Upload = { id: string; title: string; short: boolean };

/** Shown only if YouTube's feed cannot be reached. */
const FALLBACK: Upload[] = [
  { id: "CRX0nwj3eXU", title: '"Expensive" Vegan Food', short: true },
  {
    id: "Rygiy4rnUKA",
    title: "World's Worst Vegan Challenge | DADBODS | Roast Video | Reaction",
    short: false,
  },
  { id: "EgtLMs58V_k", title: "Farmers Are Not The Victims", short: true },
  { id: "JcrMT68Oq1I", title: "Hypocrisy of Meat Eaters", short: true },
  {
    id: "4QVm9BmM28o",
    title: "Hypocrisy Helps Me Survive | Morals Are Only For Humans",
    short: false,
  },
  { id: "y2PGaskoG-g", title: "Let's Widen Our Circle of Morality", short: true },
  { id: "Pk9zbDGRgno", title: "Where Do Vegans Draw The Line?", short: true },
];

/** Titles carry hashtags for YouTube search. They only add noise here. */
const clean = (title: string) =>
  decodeEntities(title)
    .replace(/#[\p{L}\p{M}\p{N}_]+/gu, "")
    .replace(/\s+/g, " ")
    .trim();

/** The newest uploads, from the channel's public feed. */
async function getUploads(): Promise<Upload[]> {
  try {
    const response = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return FALLBACK;
    const xml = await response.text();
    const uploads = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(
      ([, entry]) => {
        const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
        const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        return id && title
          ? [{ id, title: clean(title), short: entry.includes("/shorts/") }]
          : [];
      },
    );
    return uploads.length > 0 ? uploads.slice(0, 12) : FALLBACK;
  } catch {
    return FALLBACK;
  }
}

export async function Latest() {
  const uploads = await getUploads();

  return (
    <Scroller
      title="New on the channel"
      action={
        <a
          href={LINKS.subscribe}
          className="btn min-h-11 bg-hide px-5 text-base text-tag hover:bg-black"
        >
          Subscribe
        </a>
      }
    >
      {uploads.map((video) => (
        <li
          key={video.id}
          className={`shrink-0 snap-start ${video.short ? "w-27 sm:w-37" : "w-85 sm:w-117"}`}
        >
          <OpenVideo
            id={video.id}
            title={video.title}
            vertical={video.short}
            className="group block w-full cursor-pointer text-left"
          >
            <span className="block h-48 overflow-hidden rounded-2xl bg-hide sm:h-66">
              <Thumb
                id={video.id}
                short={video.short}
                sizes="468px"
                className="size-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
              />
            </span>
            <span className="mt-3 line-clamp-3 text-base leading-tight font-bold sm:text-lg">
              {video.title}
            </span>
          </OpenVideo>
        </li>
      ))}
    </Scroller>
  );
}
