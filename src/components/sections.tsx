import type { getStats } from "@/lib/stats";
import { LINKS, UPI_ID, UPI_LINK, watchUrl } from "@/lib/site";
import {
  AMINO_ACIDS,
  FOODS,
  PROTEIN_FOODS,
  PROTEIN_RAP,
  RAP,
} from "@/lib/videos";
import { Latest } from "./latest";
import { OpenVideo } from "./lightbox";
import { Lyrics } from "./lyrics";
import { Qr } from "./qr";
import { Scroller } from "./scroller";
import { Support } from "./support";
import { VideoCard } from "./video-card";

type Stats = Awaited<ReturnType<typeof getStats>>;

export function MenuRap() {
  return (
    <Lyrics
      id="menu"
      question="Vegan food is pretty expensive."
      answer="A student said it. Arvind answered with a menu."
      words={FOODS}
      video={RAP}
      vertical
      hints={["Press play and rap along", "Tap any dish to jump to it"]}
      className="bg-board"
    >
      <p className="mt-10 max-w-2xl text-xl leading-snug text-white/85">
        &ldquo;Majority of our traditional Indian foods and Indo-Chinese
        cuisine can be veganised easily by merely removing the dairy
        component, or they&rsquo;re already vegan by default.&rdquo;
      </p>
      <OpenVideo
        id="CRX0nwj3eXU"
        title={'"Expensive" Vegan Food'}
        vertical
        className="btn mt-8 bg-tag text-hide hover:bg-white"
      >
        Watch his newest version
      </OpenVideo>
    </Lyrics>
  );
}

export function ProteinRap() {
  return (
    <Lyrics
      id="protein"
      question="And what about proteins?"
      answer={`He names ${AMINO_ACIDS.length} amino acids in about five seconds. Plants have them all.`}
      words={AMINO_ACIDS}
      video={PROTEIN_RAP}
      hints={["Press play and keep up", "Tap any name to hear it"]}
      className="bg-hide"
    >
      <p className="mt-10 max-w-2xl text-xl leading-snug text-white/85">
        Where to get them, from his lecture at NIT Trichy:{" "}
        <strong className="text-tag">
          {PROTEIN_FOODS.names.join(", ")}.
        </strong>{" "}
        Put rice and dal together, he says, and you get a complete protein.
      </p>
      <a
        href={PROTEIN_FOODS.href}
        className="btn mt-8 bg-tag text-hide hover:bg-white"
      >
        Watch him show the list
      </a>
    </Lyrics>
  );
}

export function WatchMore({ stats }: { stats: Stats }) {
  const rows = [
    { title: "Long debates", videos: stats.debates },
    { title: "On TV and other shows", videos: stats.shows },
    { title: "Replies to famous people", videos: stats.replies },
  ];

  return (
    <section
      id="watch"
      aria-labelledby="watch-title"
      className="flex flex-col gap-16 bg-chalk py-20 sm:gap-20 sm:py-28"
    >
      <div className="wrap">
        <h2 id="watch-title" className="display text-6xl sm:text-8xl">
          Watch more
        </h2>
        <p className="mt-4 text-xl text-hide-soft">
          {stats.videos} videos so far, for {stats.subscribers} subscribers.
        </p>
      </div>
      <Latest />
      <Scroller title="Full lectures">
        {stats.lectures.map((video) => (
          <VideoCard key={video.id} video={video} wide />
        ))}
      </Scroller>
      {rows.map((row) => (
        <Scroller key={row.title} title={row.title}>
          {row.videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </Scroller>
      ))}
    </section>
  );
}

export function TellThem() {
  return (
    <section
      aria-labelledby="tell-title"
      className="bg-tongue"
    >
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-8 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end">
        <h2 id="tell-title" className="display text-6xl sm:text-7xl">
          Did they change your mind? Tell them.
        </h2>
        <div>
          <blockquote className="text-2xl leading-tight font-semibold">
            &ldquo;If you are someone who&rsquo;s become a vegan because of
            the activism that me and Arshvani have done these past 9 years,
            please drop a message in the comment section and let us know. It
            would honestly mean the world to us.&rdquo;
          </blockquote>
          <a
            href={watchUrl("dNqZjTaB-XM")}
            className="btn mt-6 bg-hide text-tag hover:bg-black"
          >
            Leave them a comment
          </a>
        </div>
      </div>
    </section>
  );
}

export function SupportThem() {
  return (
    <Support
      upiQr={
        <Qr text={UPI_LINK} label={`UPI QR code that pays ${UPI_ID}`} />
      }
      patreonQr={
        <Qr text={LINKS.patreon} label="QR code for Arvind's Patreon page" />
      }
    />
  );
}
