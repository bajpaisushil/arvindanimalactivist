import { CHANNEL_ID } from "./site";
import { DEBATES, F2F_PLAYLIST, LECTURES, REPLIES, SHOWS, type Video } from "./videos";

const API = "https://www.youtube.com/youtubei/v1";

/** Used only when YouTube cannot be reached. Checked on 27 December 2026. */
const LAST_KNOWN = { subscribers: "252K", videos: "575" };

async function askYouTube(endpoint: string, body: object): Promise<string> {
  const response = await fetch(`${API}/${endpoint}?prettyPrint=false`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      context: {
        client: {
          clientName: "WEB",
          clientVersion: "2.20261222.00.00",
          hl: "en",
          gl: "US",
        },
      },
      ...body,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`YouTube answered ${response.status}`);
  return response.text();
}

async function getViews(id: string): Promise<number | null> {
  try {
    const text = await askYouTube("updated_metadata", { videoId: id });
    const count = text.match(/"simpleText":"([\d,]+) views?"/)?.[1];
    return count ? Number(count.replaceAll(",", "")) : null;
  } catch {
    return null;
  }
}

async function getChannel() {
  try {
    const text = await askYouTube("browse", { browseId: CHANNEL_ID });
    const [, amount, unit] =
      text.match(/"([\d.]+)( thousand| million)? subscribers/) ?? [];
    const videos = text.match(/"content":"([\d,]+) videos"/)?.[1];
    if (!amount || !videos) return null;
    const suffix = { " thousand": "K", " million": "M" }[unit ?? ""] ?? "";
    return { subscribers: amount + suffix, videos };
  } catch {
    return null;
  }
}

/** Debates he adds to his podcast playlist show up on the site by themselves. */
async function getNewDebates(): Promise<Video[]> {
  try {
    const response = await fetch(
      `https://www.youtube.com/feeds/videos.xml?playlist_id=${F2F_PLAYLIST.id}`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return [];
    const known = new Set([...DEBATES.map((v) => v.id), ...F2F_PLAYLIST.skip]);
    const xml = await response.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(
      ([, entry]) => {
        const id = entry.match(/<yt:videoId>([\w-]{11})</)?.[1];
        const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const views = Number(entry.match(/views="(\d+)"/)?.[1] ?? 0);
        if (!id || !title || known.has(id)) return [];
        const [name, topic] = decodeEntities(title).split("|");
        return [
          { id, title: name.trim(), note: topic?.trim() || "F2F podcast", views },
        ];
      },
    );
  } catch {
    return [];
  }
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

export const decodeEntities = (text: string) =>
  text.replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity]);

/**
 * Everything on the page that changes over time. The home page is rebuilt every
 * few hours, so these numbers stay fresh without anybody touching the site.
 */
export async function getStats() {
  const [channel, newDebates] = await Promise.all([
    getChannel(),
    getNewDebates(),
  ]);
  const debates = [...DEBATES, ...newDebates];
  const all = [...LECTURES, ...debates, ...SHOWS, ...REPLIES];
  const counts = await Promise.all(all.map((video) => getViews(video.id)));
  const views = new Map(
    all.map((video, i) => [video.id, counts[i] ?? video.views]),
  );
  const refresh = (videos: Video[]) =>
    videos.map((video) => ({
      ...video,
      views: views.get(video.id) ?? video.views,
    }));

  return {
    ...(channel ?? LAST_KNOWN),
    lectures: refresh(LECTURES),
    debates: refresh(debates).sort((a, b) => b.views - a.views),
    shows: refresh(SHOWS),
    replies: refresh(REPLIES),
    /** When YouTube last answered, or null if it did not. */
    updatedAt: channel && counts.some(Boolean) ? new Date() : null,
  };
}

const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
  roundingMode: "floor",
});

/** 464754 becomes 464K, the way YouTube shows it. */
export const shortNumber = (n: number) =>
  n >= 10_000 && n < 1_000_000
    ? `${Math.floor(n / 1000)}K`
    : compact.format(n);

/** Arvind left his job in 2016 to do this full time. */
export const yearsActive = () => new Date().getFullYear() - 2016;
