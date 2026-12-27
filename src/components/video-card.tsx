import { shortNumber } from "@/lib/stats";
import type { Video } from "@/lib/videos";
import { PlayIcon } from "./icons";
import { OpenVideo } from "./lightbox";
import { Thumb } from "./thumb";

export function VideoCard({ video, wide }: { video: Video; wide?: boolean }) {
  return (
    <li
      className={`shrink-0 snap-start ${wide ? "w-[82vw] max-w-[30rem]" : "w-[74vw] max-w-[21.5rem]"}`}
    >
      <OpenVideo
        id={video.id}
        title={video.title}
        className="group block w-full cursor-pointer text-left"
      >
        <span className="relative block overflow-hidden rounded-2xl bg-hide">
          <Thumb
            id={video.id}
            sizes={wide ? "480px" : "344px"}
            className="aspect-video w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
          />
          {video.length && (
            <span className="absolute right-3 bottom-3 rounded-lg bg-hide/90 px-2 pt-1 pb-0.5 text-sm leading-tight font-semibold text-white tabular-nums">
              {video.length}
            </span>
          )}
          <span className="absolute bottom-3 left-3 grid size-11 scale-75 place-items-center rounded-full bg-tag opacity-0 transition duration-200 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <PlayIcon className="ml-0.5 size-5" />
          </span>
        </span>
        <span className="mt-3 block text-xl leading-tight font-bold">
          {video.title}
        </span>
        <span className="mt-1 block text-base leading-snug text-hide-soft">
          {video.note}. {shortNumber(video.views)} views
        </span>
      </OpenVideo>
    </li>
  );
}
