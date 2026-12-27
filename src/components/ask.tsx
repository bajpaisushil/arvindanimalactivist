"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { clock } from "@/lib/clock";
import { DOUBTS, findDoubt, TOPICS, type Topic } from "@/lib/doubts";
import type { Moment } from "@/lib/moments";
import {
  askPath,
  LINKS,
  momentPath,
  SITE_URL,
  watchUrl,
  whatsappUrl,
} from "@/lib/site";
import { CopyButton } from "./copy-button";
import { SearchIcon, WhatsAppIcon } from "./icons";
import { Player } from "./player";

const HASH = "#doubt-";

type Props = {
  /** How much of his work the search covers. */
  library: { videos: number; hours: number };
  /** A search that is already done when the page opens. */
  initial?: { words: string; moments: Moment[] };
  /**
   * The address of the page this is on. The 404 page leaves it out, which keeps
   * the address bar as it is: Next.js starts that page over, and clears the
   * search, when the address changes.
   */
  path?: string;
};

export function Ask({ library, initial, path }: Props) {
  const [topic, setTopic] = useState<Topic | "top">("top");
  const [query, setQuery] = useState(initial?.words ?? "");
  const [slug, setSlug] = useState(DOUBTS[0].slug);
  const [moment, setMoment] = useState<Moment | null>(
    initial?.moments[0] ?? null,
  );
  const [found, setFound] = useState(initial);
  const section = useRef<HTMLElement>(null);

  /** Keeps the address bar on a link that opens the same thing when shared. */
  const showLink = useCallback(
    (link: string) => {
      if (path) history.replaceState(null, "", link);
    },
    [path],
  );

  // After the Back button, the address can still be that of an old result.
  useEffect(() => {
    if (path && location.pathname !== path) showLink(path);
  }, [path, showLink]);

  // Links such as #doubt-protein, used in the ticker, open a doubt here.
  useEffect(() => {
    const open = () => {
      if (!location.hash.startsWith(HASH)) return;
      const found = findDoubt(location.hash.slice(HASH.length));
      if (!found) return;
      setQuery("");
      setTopic(found.top ? "top" : found.topics[0]);
      setSlug(found.slug);
      setMoment(null);
      section.current?.scrollIntoView();
      showLink(`/answers/${found.slug}`);
    };
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [showLink]);

  const words = query.trim().toLowerCase();
  const shown = words
    ? DOUBTS.filter((d) => {
        const text = `${d.q} ${d.title}`.toLowerCase();
        return words.split(/\s+/).every((word) => text.includes(word));
      })
    : DOUBTS.filter((d) =>
        topic === "top" ? d.top : d.topics.includes(topic),
      );

  const canSearch = words.length > 1;
  const isDone = found?.words === words;
  useEffect(() => {
    if (!canSearch || isDone) return;
    const request = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/moments?q=${encodeURIComponent(words)}`,
          { signal: request.signal },
        );
        const results: Moment[] = response.ok ? await response.json() : [];
        setFound({ words, moments: results });
        if (results.length) showLink(askPath(words));
      } catch {
        if (!request.signal.aborted) setFound({ words, moments: [] });
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      request.abort();
    };
  }, [canSearch, isDone, showLink, words]);

  /** Undefined while the search is still running. */
  const moments = isDone ? found?.moments : undefined;

  const doubt = findDoubt(slug) ?? DOUBTS[0];
  const current = moment
    ? {
        ...moment,
        heading: moment.title,
        note: `Opens at ${clock(moment.at)}`,
        href: `${watchUrl(moment.id)}&t=${moment.at}s`,
        share: SITE_URL + momentPath(moment),
        message: `Arvind talks about this at ${clock(moment.at)}`,
        lang: undefined,
      }
    : {
        id: doubt.id,
        at: 0,
        title: doubt.title,
        heading: doubt.q,
        note: doubt.title,
        href: watchUrl(doubt.id),
        share: `${SITE_URL}/answers/${doubt.slug}`,
        message: `${doubt.q}\nArvind answers it here`,
        lang: doubt.lang,
      };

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
            Pick a doubt or type your own. The search goes through{" "}
            {library.videos} of his videos, {library.hours} hours in all, and
            opens each one at the second your doubt comes up.
          </p>
        </div>

        <label className="flex h-14 w-full items-center gap-3 rounded-full border-2 border-hide px-5 focus-within:bg-tag-soft sm:w-80">
          <SearchIcon className="size-5 shrink-0" />
          <span className="sr-only">Search the doubts</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!e.target.value) showLink(path ?? "");
            }}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || !moments?.length) return;
              e.currentTarget.blur();
              setMoment(moments[0]);
              showLink(momentPath(moments[0]));
            }}
            enterKeyHint="search"
            placeholder="Try: lions, B12, paneer"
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
              key={`${current.id}-${current.at}`}
              id={current.id}
              title={current.title}
              startAt={current.at}
            />
          </div>
          <div className="hidden pt-5 lg:block">
            <p lang={current.lang} className="text-2xl leading-tight font-bold">
              {current.heading}
            </p>
            <a
              href={current.href}
              lang={current.lang}
              className="mt-1 inline-block text-hide-soft underline decoration-line underline-offset-4 hover:decoration-hide"
            >
              {current.note}
            </a>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-3 sm:px-0 lg:pt-5">
            <a
              href={whatsappUrl(`${current.message}: ${current.share}`)}
              target="_blank"
              rel="noopener"
              className="btn min-h-11 shrink-0 bg-board px-5 text-base text-white hover:bg-board-deep"
            >
              <WhatsAppIcon className="size-5" />
              Send this on WhatsApp
            </a>
            {moment && (
              <a
                href={current.href}
                target="_blank"
                rel="noopener"
                className="btn min-h-11 shrink-0 bg-chalk px-5 text-base hover:bg-line"
              >
                Open on YouTube at {clock(moment.at)}
              </a>
            )}
            <CopyButton
              text={current.share}
              label={moment ? `Copy link to ${clock(moment.at)}` : "Copy link"}
              className="btn min-h-11 shrink-0 bg-chalk px-5 text-base hover:bg-line"
            />
          </div>
        </div>

        <div aria-live="polite">
          {shown.length > 0 && (
            <ul className="flex flex-col gap-1">
              {shown.map((d) => {
                const on = !moment && d.slug === slug;
                return (
                  <li key={d.slug}>
                    <button
                      type="button"
                      aria-current={on || undefined}
                      onClick={() => {
                        setSlug(d.slug);
                        setMoment(null);
                        showLink(`/answers/${d.slug}`);
                      }}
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
          )}

          {canSearch && moments?.length !== 0 && (
            <h3
              className={`px-4 text-base font-semibold text-hide-soft sm:px-5 ${shown.length ? "mt-6" : ""}`}
            >
              {moments ? "Where it comes up in his videos" : "Searching…"}
            </h3>
          )}
          {canSearch && moments && moments.length > 0 && (
            <>
              <ul className="mt-2 flex flex-col gap-1">
                {moments.map((m) => {
                  const on = moment?.id === m.id && moment.at === m.at;
                  return (
                    <li key={`${m.id}-${m.at}`}>
                      <button
                        type="button"
                        aria-current={on || undefined}
                        onClick={() => {
                          setMoment(m);
                          showLink(momentPath(m));
                        }}
                        className={`grid w-full cursor-pointer grid-cols-[4.5rem_1fr] gap-x-3 rounded-2xl px-4 py-3.5 text-left transition-colors sm:px-5 ${
                          on ? "bg-tag" : "hover:bg-chalk"
                        }`}
                      >
                        <span className="pt-0.5 text-lg font-bold tabular-nums">
                          {clock(m.at)}
                        </span>
                        <span className="min-w-0">
                          <span className="block pt-0.5 text-lg leading-snug font-semibold">
                            {m.title}
                          </span>
                          <span
                            className={`mt-1 line-clamp-2 text-base leading-snug ${on ? "" : "text-hide-soft"}`}
                          >
                            &ldquo;{m.text}&hellip;&rdquo;
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 px-4 text-base text-hide-soft sm:px-5">
                In debates, both sides are searched. Text is from YouTube
                captions, so some words may be wrong.
              </p>
            </>
          )}

          {shown.length === 0 && (!canSearch || moments?.length === 0) && (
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
