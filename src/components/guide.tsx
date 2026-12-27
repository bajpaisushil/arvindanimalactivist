"use client";

import { useRef, useState } from "react";
import { CHAPTERS, GUIDE } from "@/lib/videos";
import { OpenVideo } from "./lightbox";
import { Player, type PlayerHandle } from "./player";

const clock = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};

export function Guide() {
  const [active, setActive] = useState(-1);
  const player = useRef<PlayerHandle>(null);

  return (
    <section
      id="guide"
      aria-labelledby="guide-title"
      className="wrap py-20 sm:py-32"
    >
      <h2
        id="guide-title"
        className="display max-w-4xl text-6xl sm:text-8xl"
      >
        Ready? He made you a manual.
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2 lg:items-start">
        <div>
          <div className="overflow-hidden rounded-3xl">
            <Player
              ref={player}
              id={GUIDE.id}
              title={GUIDE.title}
              onTime={(seconds) =>
                setActive(CHAPTERS.findLastIndex((c) => c.at <= seconds + 0.5))
              }
            />
          </div>
          <p className="mt-6 text-xl leading-snug">
            The Ultimate Guide to Veganism in India took Arvind and Arshvani
            more than four months to make. It is 85 minutes long and free. Watch
            it whole, or pick a part and press play.
          </p>
          <p className="mt-4 text-xl leading-snug">
            One thing he keeps repeating:{" "}
            <OpenVideo
              id="QSsSLLnW-DU"
              title="Vegans need to take Vitamin B12 supplements"
              vertical
              className="cursor-pointer text-left font-bold underline decoration-tag decoration-4 underline-offset-4 hover:bg-tag"
            >
              take your vitamin B12 supplement.
            </OpenVideo>
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-1 xl:grid-cols-2">
          {CHAPTERS.map((chapter, i) => (
            <li key={chapter.at} className="border-b border-line">
              <button
                type="button"
                aria-current={i === active || undefined}
                onClick={() => {
                  setActive(i);
                  player.current?.goTo(chapter.at);
                }}
                className={`-mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-baseline gap-4 rounded-xl px-3 pt-4 pb-3.5 text-left transition-colors ${
                  i === active ? "bg-tag" : "hover:bg-chalk"
                }`}
              >
                <span
                  className={`w-16 shrink-0 text-base tabular-nums ${i === active ? "" : "text-hide-soft"}`}
                >
                  {clock(chapter.at)}
                </span>
                <span className="text-lg leading-tight font-semibold">
                  {chapter.label}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
