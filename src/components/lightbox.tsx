"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { watchUrl } from "@/lib/site";
import { CloseIcon } from "./icons";
import { Player } from "./player";

type Item = { id: string; title: string; vertical?: boolean };

const EVENT = "open-video";

/** A button that opens a video in the lightbox. */
export function OpenVideo({
  id,
  title,
  vertical,
  className,
  children,
}: Item & { className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent<Item>(EVENT, { detail: { id, title, vertical } }),
        )
      }
    >
      {children}
    </button>
  );
}

/** Plays any video on top of the page. Rendered once, next to the content. */
export function Lightbox() {
  const [item, setItem] = useState<Item | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = (event: Event) => {
      setItem((event as CustomEvent<Item>).detail);
      dialog.current?.showModal();
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={item?.title}
      onClose={() => setItem(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className={`m-auto w-[calc(100%-2rem)] overflow-visible bg-transparent text-white backdrop:bg-hide/90 ${
        item?.vertical
          ? "max-w-[min(24rem,calc((100dvh-9rem)*9/16))]"
          : "max-w-[min(72rem,calc((100dvh-9rem)*16/9))]"
      }`}
    >
      {item && (
        <>
          <div className="mb-3 flex items-center gap-4">
            <p className="line-clamp-2 flex-1 text-lg leading-tight font-semibold">
              {item.title}
            </p>
            <button
              type="button"
              aria-label="Close video"
              onClick={() => dialog.current?.close()}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-hide hover:bg-tag"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <Player
              key={item.id}
              id={item.id}
              title={item.title}
              vertical={item.vertical}
            />
          </div>
          <a
            href={watchUrl(item.id)}
            className="mt-3 inline-block underline underline-offset-4 hover:text-tag"
          >
            Like and comment on YouTube
          </a>
        </>
      )}
    </dialog>
  );
}
