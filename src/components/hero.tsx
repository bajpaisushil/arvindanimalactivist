import Image from "next/image";
import portrait from "@/assets/arvind-calf.jpg";
import { DOUBTS } from "@/lib/doubts";
import { yearsActive } from "@/lib/stats";
import { TagNeck } from "./icons";

const TICKER = DOUBTS.filter((d) => !d.lang).slice(0, 16);

export function Hero() {
  return (
    <section className="overflow-hidden bg-tag">
      <div className="wrap grid grid-cols-1 items-end gap-x-10 gap-y-12 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="lg:pb-20">
          <h1 className="display text-[clamp(4.6rem,20.5vw,7.5rem)] leading-[0.82] lg:text-[clamp(7rem,11.6vw,11.25rem)]">
            <span className="block animate-rise">Arvind</span>
            <span className="block animate-rise [animation-delay:90ms]">
              speaks
            </span>
            <span className="block animate-rise [animation-delay:180ms]">
              for them.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-xl leading-snug sm:text-2xl">
            For {yearsActive()} years, Arvind Kannan has walked into classrooms, TV studios
            and three-hour debates to answer India&rsquo;s doubts about going
            vegan. Start with yours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#ask" className="btn bg-hide text-tag hover:bg-black">
              Ask your doubt
            </a>
            <a
              href="#guide"
              className="btn border-2 border-hide hover:bg-hide hover:text-tag"
            >
              Start going vegan
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-136 lg:mr-0">
          <Image
            src={portrait}
            alt="Arvind winking at the camera while a brown calf licks his face"
            priority
            sizes="(min-width: 1024px) 544px, 92vw"
            className="aspect-square w-full rounded-t-[3rem] object-cover object-[45%_50%] lg:aspect-[4/5]"
          />
          <div className="absolute bottom-6 left-3 w-30 origin-[50%_1.4rem] animate-swing text-board [animation-delay:400ms] sm:bottom-12 sm:-left-20 sm:w-40">
            <TagNeck className="mx-auto -mb-px block w-3/4" />
            <div className="rounded-3xl bg-board px-3 pt-3 pb-3 text-center text-tag">
              <span className="block text-lg leading-none font-semibold text-white sm:text-xl">
                Vegan since
              </span>
              <span className="display mt-1 block text-5xl leading-[0.95] sm:text-6xl">
                2014
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="group overflow-x-auto bg-hide text-white no-scrollbar motion-safe:overflow-hidden">
        <div className="flex w-max animate-ticker group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {TICKER.map((d) => (
                <li key={d.slug}>
                  <a
                    href={`#doubt-${d.slug}`}
                    tabIndex={copy === 1 ? -1 : undefined}
                    className="block px-5 pt-5 pb-4 text-xl leading-tight font-semibold whitespace-nowrap hover:bg-tag hover:text-hide sm:px-7 sm:text-2xl"
                  >
                    {d.q}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
