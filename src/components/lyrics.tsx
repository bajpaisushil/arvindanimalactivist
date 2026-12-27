"use client";

import { useEffect, useRef, useState } from "react";
import { FOODS, RAP } from "@/lib/videos";
import { OpenVideo } from "./lightbox";
import { Player, type PlayerHandle } from "./player";

const foodAt = (seconds: number) => {
  let index = -1;
  while (index + 1 < FOODS.length && FOODS[index + 1].at <= seconds) index++;
  return index;
};

export function Lyrics() {
  /** Index of the food being said. -1 before the list, null when at rest. */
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
          const seconds = RAP.start + (now - from) / 1000;
          if (seconds > RAP.end) {
            setActive(null);
            return;
          }
          setActive(foodAt(seconds));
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
  }, []);

  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="bg-board text-white"
    >
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]">
        <h2
          id="menu-title"
          className="text-3xl leading-[1.12] font-bold text-balance sm:text-[2.75rem]"
        >
          <span className="block">
            &ldquo;Vegan food is pretty expensive.&rdquo;
          </span>
          <span className="block text-white/75">
            A student said it. Arvind answered with a menu.
          </span>
        </h2>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="mx-auto w-56 lg:sticky lg:top-24 lg:w-full">
            <div className="overflow-hidden rounded-[1.75rem] ring-8 ring-board-deep">
              <Player
                ref={player}
                id={RAP.id}
                title={RAP.title}
                vertical
                onTime={(seconds) => {
                  started.current = true;
                  setLive(true);
                  setActive(foodAt(seconds));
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
              {live ? "Tap any dish to jump to it" : "Press play and rap along"}
            </p>
          </div>
        </div>

        <div>
          <p
            ref={list}
            className="flex flex-wrap gap-x-[0.34em] gap-y-[0.1em] text-[clamp(2.3rem,4.6vw,4.1rem)] leading-none font-extrabold tracking-[-0.02em] font-stretch-[78%]"
          >
            {FOODS.map((food, i) => {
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
                  key={food.name}
                  type="button"
                  disabled={!live}
                  onClick={() => player.current?.goTo(food.at - 0.15)}
                  className={`text-left transition duration-150 enabled:cursor-pointer enabled:hover:text-white ${state}`}
                >
                  {food.name}
                </button>
              );
            })}
          </p>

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
        </div>
      </div>
    </section>
  );
}
