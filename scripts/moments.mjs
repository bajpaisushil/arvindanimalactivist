// Builds src/data/moments.json: what is said in Arvind's videos, and when.
//
//   npm run moments               adds his newest uploads
//   npm run moments -- <id> ...   adds these videos
//
// It reads YouTube's own captions, so a video without captions is skipped.
import { readFile, writeFile } from "node:fs/promises";

const FILE = new URL("../src/data/moments.json", import.meta.url);
const CHANNEL_ID = "UCuaj1eVLt9O2aHRN-ULEXiQ";
const AGENT = "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip";

const get = async (url, options) => {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`YouTube answered ${response.status}`);
  return response;
};

async function newestUploads() {
  const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
  const xml = await (await get(feed)).text();
  return [...xml.matchAll(/<yt:videoId>([\w-]{11})</g)].map(([, id]) => id);
}

/** Captions written by a person beat automatic ones, and English comes first. */
function bestTrack(tracks) {
  const score = (track) =>
    (track.languageCode.startsWith("en") ? 2 : 0) + (track.kind === "asr" ? 0 : 1);
  return tracks
    .filter((track) => /^(en|hi|ta)/.test(track.languageCode))
    .sort((a, b) => score(b) - score(a))[0];
}

async function read(id) {
  const response = await get(
    "https://www.youtube.com/youtubei/v1/player?prettyPrint=false",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": AGENT },
      body: JSON.stringify({
        videoId: id,
        context: {
          client: {
            clientName: "ANDROID",
            clientVersion: "20.10.38",
            androidSdkVersion: 30,
            hl: "en",
            gl: "US",
          },
        },
      }),
    },
  );
  const { videoDetails, captions } = await response.json();
  const track = bestTrack(
    captions?.playerCaptionsTracklistRenderer?.captionTracks ?? [],
  );
  if (!track || videoDetails?.channelId !== CHANNEL_ID) return null;

  const url = new URL(track.baseUrl);
  url.searchParams.set("fmt", "json3");
  const { events } = await (
    await get(url, { headers: { "User-Agent": AGENT } })
  ).json();

  const lines = [];
  for (const { tStartMs, segs = [] } of events) {
    const text = segs
      .map((seg) => seg.utf8)
      .join("")
      .replace(/\[[^\]]*\]/g, " ")
      .replace(/>>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (text) lines.push(`${Math.floor(tStartMs / 1000)} ${text}`);
  }
  return {
    id,
    title: videoDetails.title,
    seconds: Number(videoDetails.lengthSeconds),
    text: lines.join("\n"),
  };
}

const saved = new Map(
  JSON.parse(await readFile(FILE, "utf8").catch(() => "[]")).map((v) => [v.id, v]),
);
const asked = process.argv.slice(2);
const queue = asked.length
  ? asked
  : (await newestUploads()).filter((id) => !saved.has(id));

const skipped = [];
let added = 0;
await Promise.all(
  Array.from({ length: 5 }, async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
      try {
        const video = await read(id);
        if (!video?.text) throw new Error("no captions");
        saved.set(id, video);
        added++;
      } catch (error) {
        skipped.push(`${id} (${error.message})`);
      }
    }
  }),
);

const rows = [...saved.values()].map((video) => JSON.stringify(video));
await writeFile(FILE, `[\n${rows.join(",\n")}\n]\n`);
console.log(`Added ${added}. ${saved.size} videos in all.`);
if (skipped.length) console.log(`Skipped: ${skipped.join(", ")}`);
