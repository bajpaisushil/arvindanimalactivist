"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from "react";
import { watchUrl } from "@/lib/site";
import { loadYouTubeApi, PLAYING, type YTPlayer } from "@/lib/youtube";
import { Thumb } from "./thumb";

/** Only one video plays at a time on the page. */
let nowPlaying: YTPlayer | null = null;

export type PlayerHandle = {
  /**
   * Jumps to this second. If the viewer has not pressed play yet, the video
   * waits there until they do.
   */
  goTo: (seconds: number) => void;
};

type Props = {
  id: string;
  title: string;
  vertical?: boolean;
  /** The second the video waits at until the viewer presses play. */
  startAt?: number;
  onTime?: (seconds: number) => void;
  ref?: Ref<PlayerHandle>;
};

/**
 * YouTube's own player, loaded when it comes near the screen.
 *
 * Never start a video from code, and never add autoplay. YouTube only counts a
 * view when the viewer presses the play button inside its player, and those
 * views are what help Arvind. It is also why this does not use the
 * youtube-nocookie.com player, which limits the ads that pay him.
 * https://developers.google.com/youtube/iframe_api_reference#playVideo
 */
export function Player({
  id,
  title,
  vertical = false,
  startAt = 0,
  onTime,
  ref,
}: Props) {
  const [near, setNear] = useState(false);
  const [start, setStart] = useState(startAt);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const pressedPlay = useRef(false);
  const reportTime = useRef(onTime);

  useEffect(() => {
    reportTime.current = onTime;
  }, [onTime]);

  useImperativeHandle(ref, () => ({
    goTo(seconds) {
      box.current?.scrollIntoView({ block: "nearest" });
      if (pressedPlay.current && player.current) {
        player.current.seekTo(seconds, true);
        player.current.playVideo();
      } else {
        setNear(true);
        setStart(Math.floor(seconds));
      }
    },
  }));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let gone = false;
    let raf = 0;
    let own: YTPlayer | null = null;

    // The player only reports its time a few times a second, so fill the gaps
    // with the clock to keep the lyrics in step.
    const tick = (last: number, since: number) => (now: number) => {
      if (gone || !own) return;
      const reported = own.getCurrentTime();
      const moved = reported !== last;
      const base = moved ? reported : last;
      const from = moved ? now : since;
      reportTime.current?.(base + Math.min((now - from) / 1000, 1));
      raf = requestAnimationFrame(tick(base, from));
    };

    const onState = (state: number) => {
      cancelAnimationFrame(raf);
      if (state !== PLAYING || !own) return;
      pressedPlay.current = true;
      if (nowPlaying && nowPlaying !== own) nowPlaying.pauseVideo();
      nowPlaying = own;
      if (reportTime.current) {
        raf = requestAnimationFrame(tick(-1, performance.now()));
      }
    };

    loadYouTubeApi()
      .then((YT) => {
        if (gone || !frame.current) return;
        const created = new YT.Player(frame.current, {
          events: {
            onReady: () => {
              if (gone) return;
              own = created;
              player.current = created;
              onState(created.getPlayerState());
            },
            onStateChange: (event) => onState(event.data),
          },
        });
      })
      .catch(() => {
        // The video still plays without the API. Only jumping and syncing stop.
      });

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      if (nowPlaying === own) nowPlaying = null;
      player.current = null;
      pressedPlay.current = false;
    };
  }, [near, start]);

  const src = () => {
    const params = new URLSearchParams({
      enablejsapi: "1",
      playsinline: "1",
      rel: "0",
      origin: window.location.origin,
    });
    if (start) params.set("start", String(start));
    return `https://www.youtube.com/embed/${id}?${params}`;
  };

  return (
    <div
      ref={box}
      className={`relative w-full scroll-mt-4 overflow-hidden bg-hide ${vertical ? "aspect-[9/16]" : "aspect-video"}`}
    >
      <a href={watchUrl(id)} aria-label={`Watch on YouTube: ${title}`}>
        <Thumb id={id} short={vertical} className="size-full object-cover" />
      </a>
      {near && (
        <iframe
          key={start}
          ref={frame}
          src={src()}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}
