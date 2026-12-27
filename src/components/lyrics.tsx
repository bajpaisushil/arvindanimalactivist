"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { TimedWord } from "@/lib/videos";
import { Player, type PlayerHandle } from "./player";

type Props = {
  id: string;
  /** What somebody asked him, and how he answered. */
  question: string;
  answer: string;
  words: TimedWord[];
  video: { id: string; title: string; start: number; end: number };
  vertical?: boolean;
  /** Shown under the video before and after the viewer presses play. */
  hints: [before: string, after: string];
  className: string;
  children: ReactNode;
};

/** Words that light up as he says them in the video. */
export function Lyrics({
  id,
  question,
  answer,
  words,
  video,
  vertical,
  hints,
  className,
  children,
}: Props) {
  const wordAt = (seconds: number) =>
    words.findLastIndex((word) => word.at <= seconds);

  /** Index of the word being said. -1 before the list, null when at rest. */
  const [active, setActive] = useState<number | null>(null);
  /** True once the viewer has pressed play on the video. */
  const [live, setLive] = useState(false);
  const player = useRef<PlayerHandle>(null);
  const list = useRef<HTMLParagraphElement>(null);
  const started = useRef(false);

  // The first time the list scrolls into view, run through it once in the
  // rhythm of the rap, so people see what pressing play does.
  useEffect(() => {
    const el = list.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const from = performance.now();
        const step = (now: number) => {
          if (started.current) return;
          const seconds = video.start + (now - from) / 1000;
          if (seconds > video.end) {
            setActive(null);
            return;
          }
          setActive(words.findLastIndex((word) => word.at <= seconds));
          raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [video, words]);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`text-white ${className}`}
    >
      <div
        className={`wrap grid grid-cols-1 gap-x-16 gap-y-10 py-20 sm:py-24 lg:grid-rows-[auto_1fr] ${vertical ? "lg:grid-cols-[minmax(0,1fr)_20rem]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]"}`}
      >
        <h2
          id={`${id}-title`}
          className="text-3xl leading-[1.12] font-bold text-balance sm:text-[2.75rem]"
        >
          <span className="block">
            &ldquo;{question}&rdquo;
          </span>
          <span className="block text-white/75">
            {answer}
          </span>
        </h2>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div
            className={`mx-auto lg:sticky lg:top-24 lg:w-full ${vertical ? "w-56" : "w-full"}`}
          >
            <div className="overflow-hidden rounded-[1.75rem] ring-8 ring-white/10">
              <Player
                ref={player}
                id={video.id}
                title={video.title}
                vertical={vertical}
                startAt={Math.floor(video.start) - 2}
                onTime={(seconds) => {
                  started.current = true;
                  setLive(true);
                  setActive(wordAt(seconds));
                }}
              />
            </div>
            <p className="mt-5 flex items-center justify-center gap-3 text-center text-base leading-tight font-semibold">
              {live && (
                <span className="flex h-4 items-end gap-0.75" aria-hidden>
                  {[0, 0.25, 0.5, 0.15].map((delay) => (
                    <span
                      key={delay}
                      style={{ animationDelay: `-${delay}s` }}
                      className="h-full w-1 origin-bottom animate-bar rounded-full bg-tag"
                    />
                  ))}
                </span>
              )}
              {hints[live ? 1 : 0]}
            </p>
          </div>
        </div>

        <div>
          <p
            ref={list}
            className="flex flex-wrap gap-x-[0.34em] gap-y-[0.1em] text-[clamp(2.3rem,4.6vw,4.1rem)] leading-none font-extrabold tracking-[-0.02em] font-stretch-[78%]"
          >
            {words.map((word, i) => {
              const state =
                active === null
                  ? "text-white"
                  : i === active
                    ? "text-tag -translate-y-[0.06em]"
                    : i < active
                      ? "text-tag"
                      : "text-white/45";
              return (
                <button
                  key={word.name}
                  type="button"
                  disabled={!live}
                  onClick={() => player.current?.goTo(word.at - 0.15)}
                  className={`text-left transition duration-150 enabled:cursor-pointer enabled:hover:text-white ${state}`}
                >
                  {word.name}
                </button>
              );
            })}
          </p>

          {children}
        </div>
      </div>
    </section>
  );
}
