import videos from "@/data/moments.json";

/** A place in one of his videos where something is talked about. */
export type Moment = { id: string; title: string; at: number; text: string };

type Hit = { term: number; at: number };

/** Hits further apart than this, in characters, belong to different talks. */
const GAP = 600;
/** Words further apart than this are not about the same thing. */
const MAX_SPAN = 220;
const MAX_RESULTS = 6;
const MAX_PER_VIDEO = 2;

const SMALL_WORDS = new Set(
  "t s re ll ve don won isn didn doesn aren bro sir please tell say says said other others really even because people a about all am an and any are as at be been but by can could did do does for from get give go going had has have he her him his how i if in into is it its just like me my no not of on or our out she should so than that the their them then there they this to too was we were what when where which who why will with would you your vegan vegans veganism arvind".split(
    " ",
  ),
);

/** Words that should find the same moments, whichever one is typed. */
const SAME = [
  ["b12", "b[ -]?12", "b twelve"],
  ["child", "children", "kid", "baby", "babies"],
  ["eat", "ate", "eaten", "consume"],
  ["expensive", "costly", "afford"],
  ["insect", "bug"],
  ["job", "employment", "livelihood"],
  ["kill", "slaughter", "murder"],
  ["lion", "tiger"],
  ["meat", "flesh"],
  ["milk", "dairy"],
  ["paneer", "panir", "panner", "panier"],
  ["plant", "tree"],
  ["soy", "soya"],
];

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
  const root = word
    .replace(/(?<=[a-z]{3})(?:ing|ed)$/, "")
    .replace(/(?<=[a-z]{2}[^s])s$/, "");
  const forms = SAME.find((group) => group.includes(root)) ?? [root];
  return new RegExp(`\\b(?:${forms.join("|")})(?:'?s|es|ed|ing|er|ers)?\\b`, "gi");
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

type Match = { pattern: RegExp; places: number[][] };

const match = (pattern: RegExp): Match => ({
  pattern,
  places: library.map((video) =>
    Array.from(video.text.matchAll(pattern), (m) => m.index),
  ),
});

/** Every stretch of talk that has all of these words close together. */
function find(words: Match[]) {
  const found: (Moment & { score: number })[] = [];

  library.forEach((video, index) => {
    if (words.some(({ places }) => !places[index].length)) return;
    const hits = words
      .flatMap(({ places }, term) => places[index].map((at) => ({ term, at })))
      .sort((a, b) => a.at - b.at);
    const inTitle = words.every((w) => video.title.search(w.pattern) >= 0);

    for (let i = 0, start = 0; i < hits.length; i++) {
      if (i + 1 < hits.length && hits[i + 1].at - hits[i].at < GAP) continue;
      const talk = hits.slice(start, i + 1);
      start = i + 1;
      const stretch = bestStretch(talk, words.length);
      if (!stretch || stretch.span > MAX_SPAN) continue;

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
  });
  return found;
}

/** All the ways to leave out this many words. */
const without = (words: Match[], count: number): Match[][] =>
  count === 0
    ? [words]
    : words.flatMap((_, i) =>
        without(words.slice(i + 1), count - 1).map((rest) => [
          ...words.slice(0, i),
          ...rest,
        ]),
      );

export function searchMoments(query: string): Moment[] {
  const words = toWords(query)
    .map(toPattern)
    .map(match)
    .filter(({ places }) => places.some((p) => p.length));

  // If no video has every word close together, try with fewer words.
  let found: ReturnType<typeof find> = [];
  for (let skip = 0; skip < words.length && !found.length; skip++) {
    found = without(words, skip).flatMap(find);
  }

  const seen = new Set<string>();
  const perVideo = new Map<string, number>();
  return found
    .sort((a, b) => b.score - a.score)
    .filter(({ id, at }) => {
      const used = perVideo.get(id) ?? 0;
      if (used >= MAX_PER_VIDEO || seen.has(`${id} ${at}`)) return false;
      seen.add(`${id} ${at}`);
      perVideo.set(id, used + 1);
      return true;
    })
    .slice(0, MAX_RESULTS)
    .map(({ id, title, at, text }) => ({ id, title, at, text }));
}
