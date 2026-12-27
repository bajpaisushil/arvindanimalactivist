"use client";

import { useRef, type ReactNode } from "react";
import { ArrowIcon } from "./icons";

/** A titled row that scrolls sideways, with arrows for mouse users. */
export function Scroller({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const row = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) =>
    row.current?.scrollBy({
      left: direction * row.current.clientWidth * 0.8,
      behavior: "smooth",
    });

  return (
    <div>
      <div className="wrap flex items-center gap-3">
        <h3 className="mr-auto text-2xl leading-tight font-bold sm:text-3xl">
          {title}
        </h3>
        {action}
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            aria-label={`${title}: scroll back`}
            onClick={() => move(-1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white hover:bg-tag"
          >
            <ArrowIcon className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            aria-label={`${title}: scroll forward`}
            onClick={() => move(1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white hover:bg-tag"
          >
            <ArrowIcon className="size-5" />
          </button>
        </div>
      </div>
      <ul
        ref={row}
        className="no-scrollbar mt-5 flex snap-x scroll-px-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))] gap-5 overflow-x-auto px-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))] pb-2"
      >
        {children}
      </ul>
    </div>
  );
}
