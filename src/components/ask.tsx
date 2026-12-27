"use client";

import { useEffect, useRef, useState } from "react";
import { DOUBTS, findDoubt, TOPICS, type Topic } from "@/lib/doubts";
import { LINKS, SITE_URL, watchUrl, whatsappUrl } from "@/lib/site";
import { CopyButton } from "./copy-button";
import { SearchIcon, WhatsAppIcon } from "./icons";
import { Player } from "./player";

const HASH = "#doubt-";

export function Ask() {
  const [topic, setTopic] = useState<Topic | "top">("top");
  const [query, setQuery] = useState("");
  const [slug, setSlug] = useState(DOUBTS[0].slug);
  const section = useRef<HTMLElement>(null);

  // Links such as #doubt-protein, used in the ticker, open a doubt here.
  useEffect(() => {
    const open = () => {
      if (!location.hash.startsWith(HASH)) return;
      const found = findDoubt(location.hash.slice(HASH.length));
      if (!found) return;
      setQuery("");
      setTopic(found.top ? "top" : found.topics[0]);
      setSlug(found.slug);
      section.current?.scrollIntoView();
      history.replaceState(null, "", "#ask");
    };
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const words = query.trim().toLowerCase();
  const shown = words
    ? DOUBTS.filter((d) => `${d.q} ${d.title}`.toLowerCase().includes(words))
    : DOUBTS.filter((d) =>
        topic === "top" ? d.top : d.topics.includes(topic),
      );

  const current = findDoubt(slug) ?? DOUBTS[0];
  const shareUrl = `${SITE_URL}/answers/${current.slug}`;

  return (
    <section
      ref={section}
      id="ask"
      aria-labelledby="ask-title"
      className="wrap pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <h2 id="ask-title" className="display text-6xl sm:text-8xl">
            What&rsquo;s stopping you?
          </h2>
          <p className="mt-4 max-w-xl text-xl text-hide-soft">
            Pick your doubt and press play. Arvind has already answered it, and
            every play here counts as a view on his channel.
          </p>
        </div>

        <label className="flex h-14 w-full items-center gap-3 rounded-full border-2 border-hide px-5 focus-within:bg-tag-soft sm:w-80">
          <SearchIcon className="size-5 shrink-0" />
          <span className="sr-only">Search the doubts</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: paneer, eggs, farmers"
            className="w-full bg-transparent pt-0.5 outline-none placeholder:text-hide-soft"
          />
        </label>
      </div>

      <div
        role="group"
        aria-label="Topics"
        className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {TOPICS.map((t) => {
          const on = !words && topic === t.key;
          return (
            <button
              key={t.key}
              type="button"
              lang={t.lang}
              aria-pressed={on}
              onClick={() => {
                setTopic(t.key);
                setQuery("");
              }}
              className={`shrink-0 cursor-pointer rounded-full px-4.5 pt-2.5 pb-2 leading-tight font-semibold whitespace-nowrap transition-colors ${
                on ? "bg-hide text-tag" : "bg-chalk hover:bg-tag-soft"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 lg:mt-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className="sticky top-16 z-10 -mx-5 self-start bg-white sm:mx-0 lg:top-24">
          <div className="overflow-hidden sm:rounded-3xl">
            <Player
              key={current.slug}
              id={current.id}
              title={current.title}
            />
          </div>
          <div className="hidden pt-5 lg:block">
            <p lang={current.lang} className="text-2xl leading-tight font-bold">
              {current.q}
            </p>
            <a
              href={watchUrl(current.id)}
              lang={current.lang}
              className="mt-1 inline-block text-hide-soft underline decoration-line underline-offset-4 hover:decoration-hide"
            >
              {current.title}
            </a>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-3 sm:px-0 lg:pt-5">
            <a
              href={whatsappUrl(`${current.q}\nArvind answers it here: ${shareUrl}`)}
              target="_blank"
              rel="noopener"
              className="btn min-h-11 shrink-0 bg-board px-5 text-base text-white hover:bg-board-deep"
            >
              <WhatsAppIcon className="size-5" />
              Send this on WhatsApp
            </a>
            <CopyButton
              text={shareUrl}
              label="Copy link"
              className="btn min-h-11 shrink-0 bg-chalk px-5 text-base hover:bg-line"
            />
          </div>
        </div>

        <div aria-live="polite">
          {shown.length > 0 ? (
            <ul className="flex flex-col gap-1">
              {shown.map((d) => {
                const on = d.slug === current.slug;
                return (
                  <li key={d.slug}>
                    <button
                      type="button"
                      aria-current={on || undefined}
                      onClick={() => setSlug(d.slug)}
                      className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors sm:px-5 ${
                        on ? "bg-tag" : "hover:bg-chalk"
                      }`}
                    >
                      <span
                        lang={d.lang}
                        className="flex-1 pt-0.5 text-xl leading-snug font-semibold sm:text-[1.375rem]"
                      >
                        {d.q}
                      </span>
                      <span
                        className={`text-base tabular-nums ${on ? "" : "text-hide-soft"}`}
                      >
                        {d.length}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="rounded-2xl bg-chalk p-6">
              Nothing here for &ldquo;{query.trim()}&rdquo; yet.{" "}
              <a
                href={`${LINKS.youtube}/search?query=${encodeURIComponent(query.trim())}`}
                className="font-semibold underline underline-offset-4"
              >
                Search all of his videos on YouTube
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
