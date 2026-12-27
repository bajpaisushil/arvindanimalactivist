import videos from "@/data/moments.json";

/** A place in one of his videos where something is talked about. */
export type Moment = { id: string; title: string; at: number; text: string };

type Hit = { term: number; at: number };

/** Hits further apart than this, in characters, belong to different talks. */
const GAP = 600;
const MAX_RESULTS = 6;
const MAX_PER_VIDEO = 2;

const SMALL_WORDS = new Set(
  "a about all am an and any are as at be been but by can could did do does for from get give go going had has have he her him his how i if in into is it its just like me my no not of on or our out she should so than that the their them then there they this to too was we were what when where which who why will with would you your vegan vegans veganism arvind".split(
    " ",
  ),
);

/** Other ways people, or YouTube's automatic captions, say the same thing. */
const ALSO: Record<string, string> = {
  b12: "b[ -]?12|b twelve",
  dairy: "dairy|milk",
  expensive: "expensive|costly|afford",
  milk: "milk|dairy",
  paneer: "paneer|panee?r|panner|panir",
  soy: "soy|soya",
  soya: "soy|soya",
};

export const LIBRARY = {
  videos: videos.length,
  hours: Math.floor(videos.reduce((sum, v) => sum + v.seconds, 0) / 3600),
};

const library = videos.map((video) => {
  const starts: number[] = [];
  const times: number[] = [];
  let text = "";
  for (const line of video.text.split("\n")) {
    const space = line.indexOf(" ");
    starts.push(text.length);
    times.push(Number(line.slice(0, space)));
    text += `${line.slice(space + 1)} `;
  }
  const title = video.title
    .replace(/\[[^\]]*\]/g, "")
    .split("|")
    .map((part) => part.trim())
    .find(Boolean);
  return { id: video.id, title: title ?? video.title, text, starts, times };
});

function toPattern(word: string) {
  // Word edges only work for Latin letters, so Hindi and Tamil match anywhere.
  if (!/^[a-z0-9]+$/.test(word)) return new RegExp(word, "g");
  const root = /[^s]s$/.test(word) && word.length > 3 ? word.slice(0, -1) : word;
  const forms = ALSO[word] ?? ALSO[root] ?? root;
  return new RegExp(`\\b(?:${forms})(?:'?s|es|ed|ing|er|ers)?\\b`, "gi");
}

function toWords(query: string) {
  const words =
    query
      .toLowerCase()
      .replace(/\bb[ -]12\b/g, "b12")
      .match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  const main = words.filter((word) => !SMALL_WORDS.has(word));
  return [...new Set(main.length ? main : words)].slice(0, 6);
}

/** The tightest stretch that has every word, and where it first happens. */
function bestStretch(hits: Hit[], terms: number) {
  const last = new Array<number>(terms).fill(-1);
  const stretches: { from: number; span: number }[] = [];
  for (const hit of hits) {
    last[hit.term] = hit.at;
    const from = Math.min(...last);
    if (from >= 0) stretches.push({ from, span: hit.at - from });
  }
  if (!stretches.length) return null;
  const tightest = Math.min(...stretches.map((s) => s.span));
  return stretches.find((s) => s.span <= Math.max(tightest * 1.5, 60)) ?? null;
}

const excerpt = (video: (typeof library)[number], line: number) =>
  video.text
    .slice(video.starts[line], video.starts[line] + 150)
    .replace(/\s+\S*$/, "");

/** The moment behind a shared link, or null if the link is wrong. */
export function momentAt(id: string, at: number): Moment | null {
  const video = library.find((v) => v.id === id);
  if (!video || at > video.times[video.times.length - 1]) return null;
  // Links start a second early, so read from the first line after that.
  const line = Math.max(0, video.times.findIndex((time) => time > at));
  return { id, title: video.title, at, text: excerpt(video, line) };
}

function find(patterns: RegExp[]) {
  const found: (Moment & { score: number })[] = [];

  for (const video of library) {
    const hits = patterns
      .flatMap((pattern, term) =>
        [...video.text.matchAll(pattern)].map((m) => ({ term, at: m.index })),
      )
      .sort((a, b) => a.at - b.at);
    const inTitle = patterns.every((p) => video.title.search(p) >= 0);

    for (let i = 0, start = 0; i < hits.length; i++) {
      if (i + 1 < hits.length && hits[i + 1].at - hits[i].at < GAP) continue;
      const talk = hits.slice(start, i + 1);
      start = i + 1;
      const stretch = bestStretch(talk, patterns.length);
      if (!stretch) continue;

      const line = video.starts.findLastIndex((s) => s <= stretch.from);
      found.push({
        id: video.id,
        title: video.title,
        at: Math.max(0, video.times[line] - 1),
        text: excerpt(video, line),
        score:
          (Math.log2(1 + talk.length) * (inTitle ? 1.6 : 1)) /
          (1 + stretch.span / 80),
      });
    }
  }
  return found.sort((a, b) => b.score - a.score);
}

export function searchMoments(query: string): Moment[] {
  const patterns = toWords(query).map(toPattern);
  if (!patterns.length) return [];

  const perVideo = new Map<string, number>();
  return find(patterns)
    .filter(({ id }) => {
      const used = perVideo.get(id) ?? 0;
      perVideo.set(id, used + 1);
      return used < MAX_PER_VIDEO;
    })
    .slice(0, MAX_RESULTS)
    .map(({ id, title, at, text }) => ({ id, title, at, text }));
}
