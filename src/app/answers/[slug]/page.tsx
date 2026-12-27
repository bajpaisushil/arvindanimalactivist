import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppIcon } from "@/components/icons";
import { Player } from "@/components/player";
import { DOUBTS, findDoubt } from "@/lib/doubts";
import { LINKS, SITE_URL, whatsappUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return DOUBTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/answers/[slug]">): Promise<Metadata> {
  const doubt = findDoubt((await params).slug);
  if (!doubt) return {};
  const description = `Arvind Animal Activist answers this on video in ${doubt.length} minutes.`;
  const image = `https://i.ytimg.com/vi/${doubt.id}/${doubt.smallThumb ? "hqdefault" : "maxresdefault"}.jpg`;
  return {
    title: doubt.q,
    description,
    alternates: { canonical: `/answers/${doubt.slug}` },
    openGraph: {
      type: "article",
      title: doubt.q,
      description,
      url: `/answers/${doubt.slug}`,
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function Answer({ params }: PageProps<"/answers/[slug]">) {
  const doubt = findDoubt((await params).slug);
  if (!doubt) notFound();

  const related = DOUBTS.filter(
    (d) => d !== doubt && d.topics.some((t) => doubt.topics.includes(t)),
  ).slice(0, 6);

  return (
    <>
      <Header />
      <main>
        <div className="bg-tag">
          <div className="wrap max-w-6xl pt-10 pb-12 sm:pt-16 sm:pb-16">
            <h1
              lang={doubt.lang}
              className="display text-5xl leading-[0.95] sm:text-8xl"
            >
              {doubt.q}
            </h1>
            <div className="mt-8 overflow-hidden rounded-3xl">
              <Player id={doubt.id} title={doubt.title} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl(
                  `${doubt.q}\nArvind answers it here: ${SITE_URL}/answers/${doubt.slug}`,
                )}
                target="_blank"
                rel="noopener"
                className="btn bg-board text-white hover:bg-board-deep"
              >
                <WhatsAppIcon className="size-5" />
                Send this on WhatsApp
              </a>
              <a
                href={LINKS.subscribe}
                className="btn border-2 border-hide hover:bg-hide hover:text-tag"
              >
                Subscribe on YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="wrap max-w-6xl py-16 sm:py-20">
          <h2 className="text-3xl font-bold">People also ask him</h2>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {related.map((d) => (
              <li key={d.slug} className="border-t border-line">
                <Link
                  href={`/answers/${d.slug}`}
                  lang={d.lang}
                  className="-mx-3 block rounded-xl px-3 pt-4.5 pb-4 text-xl leading-snug font-semibold hover:bg-tag"
                >
                  {d.q}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/answers"
            className="btn mt-10 bg-hide text-tag hover:bg-black"
          >
            See every doubt
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
