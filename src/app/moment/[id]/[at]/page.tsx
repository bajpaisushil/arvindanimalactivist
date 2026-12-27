import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/copy-button";
import { WhatsAppIcon } from "@/components/icons";
import { Player } from "@/components/player";
import { Shell } from "@/components/shell";
import { clock } from "@/lib/clock";
import { momentAt } from "@/lib/moments";
import { pageInfo } from "@/lib/page-info";
import { momentPath, SITE_URL, watchUrl, whatsappUrl } from "@/lib/site";

type Props = PageProps<"/moment/[id]/[at]">;

/** Built the first time somebody opens the link, then kept. */
export const generateStaticParams = () => [];

async function find(params: Props["params"]) {
  const { id, at } = await params;
  return /^\d{1,5}$/.test(at) ? momentAt(id, Number(at)) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const moment = await find(params);
  if (!moment) return {};
  return pageInfo(
    momentPath(moment),
    `${moment.title}, from ${clock(moment.at)}`,
    `Arvind Animal Activist's video, opened at ${clock(moment.at)}.`,
    `https://i.ytimg.com/vi/${moment.id}/hqdefault.jpg`,
  );
}

export default async function Page({ params }: Props) {
  const moment = await find(params);
  if (!moment) notFound();
  const time = clock(moment.at);
  const url = SITE_URL + momentPath(moment);

  return (
    <Shell>
      <div className="bg-tag">
        <div className="wrap max-w-6xl pt-10 pb-14 sm:pt-16 sm:pb-20">
          <p className="text-xl font-semibold">Starts at {time}</p>
          <h1 className="display mt-3 text-5xl leading-[0.95] sm:text-7xl">
            {moment.title}
          </h1>
          <div className="mt-8 overflow-hidden rounded-3xl">
            <Player id={moment.id} title={moment.title} startAt={moment.at} />
          </div>
          <blockquote className="mt-6 max-w-3xl text-xl leading-snug">
            &ldquo;{moment.text}&hellip;&rdquo;
          </blockquote>
          <p className="mt-2 text-base text-hide-soft">
            From YouTube captions, so some words may be wrong.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(`Arvind talks about this at ${time}: ${url}`)}
              target="_blank"
              rel="noopener"
              className="btn bg-board text-white hover:bg-board-deep"
            >
              <WhatsAppIcon className="size-5" />
              Send this on WhatsApp
            </a>
            <CopyButton
              text={url}
              label="Copy link"
              className="btn bg-white hover:bg-chalk"
            />
            <a
              href={`${watchUrl(moment.id)}&t=${moment.at}s`}
              className="btn border-2 border-hide hover:bg-hide hover:text-tag"
            >
              Open on YouTube at {time}
            </a>
          </div>
          <Link
            href="/answers"
            className="mt-10 inline-block text-xl font-semibold underline underline-offset-4"
          >
            Search another doubt
          </Link>
        </div>
      </div>
    </Shell>
  );
}
