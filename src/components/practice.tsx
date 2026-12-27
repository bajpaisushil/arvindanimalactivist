"use client";

import { useEffect, useState } from "react";
import { DOUBTS, type Doubt } from "@/lib/doubts";
import { Player } from "./player";

const SECONDS = 30;
const DECK = DOUBTS.filter((doubt) => !doubt.lang);

export function Practice() {
  const [doubt, setDoubt] = useState<Doubt | null>(null);
  const [left, setLeft] = useState(SECONDS);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    if (!doubt || answered || left === 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [doubt, answered, left]);

  const next = () => {
    const others = DECK.filter((other) => other !== doubt);
    setDoubt(others[Math.floor(Math.random() * others.length)]);
    setLeft(SECONDS);
    setAnswered(false);
  };

  return (
    <section
      id="practice"
      aria-labelledby="practice-title"
      className="bg-tongue"
    >
      <div className="wrap grid min-h-[34rem] grid-cols-1 items-center gap-x-16 gap-y-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <h2 id="practice-title" className="display text-6xl sm:text-8xl">
            Can you answer first?
          </h2>
          <p className="mt-5 max-w-lg text-xl leading-snug">
            Practice for young activists. You get a doubt and {SECONDS} seconds.
            Say your answer out loud, then watch how Arvind handles the same one.
          </p>
        </div>

        {!doubt && (
          <div className="flex flex-col items-start justify-between gap-10 rounded-3xl bg-hide p-6 text-white sm:p-10">
            <p className="display text-5xl sm:text-6xl">
              Someone at dinner says&hellip;
            </p>
            <button
              type="button"
              onClick={next}
              className="btn bg-tag text-hide hover:bg-white"
            >
              Give me a doubt
            </button>
          </div>
        )}
        {doubt && (
          <div className="rounded-3xl bg-hide p-6 text-white sm:p-10">
            <div className="flex flex-col-reverse justify-between gap-4 sm:flex-row sm:gap-6">
              <p
                aria-live="polite"
                className="display min-h-[2lh] min-w-0 text-5xl wrap-break-word sm:text-6xl"
              >
                {doubt.q}
              </p>
              {!answered && (
                <span
                  role="timer"
                  aria-label={`${left} seconds left`}
                  className="display text-6xl text-tag tabular-nums sm:text-7xl"
                >
                  {left}
                </span>
              )}
            </div>
            {answered ? (
              <div className="mt-6 overflow-hidden rounded-2xl">
                <Player key={doubt.slug} id={doubt.id} title={doubt.title} />
              </div>
            ) : (
              <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  style={{ transform: `scaleX(${left / SECONDS})` }}
                  className="h-full origin-left bg-tag transition-transform duration-1000 ease-linear"
                />
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {!answered && (
                <button
                  type="button"
                  onClick={() => setAnswered(true)}
                  className="btn bg-tag text-hide hover:bg-white"
                >
                  {left ? "Show Arvind's answer" : "Time's up. Show his answer"}
                </button>
              )}
              <button
                type="button"
                onClick={next}
                className="btn border-2 border-white/40 hover:border-white"
              >
                {answered ? "Next doubt" : "Skip"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
