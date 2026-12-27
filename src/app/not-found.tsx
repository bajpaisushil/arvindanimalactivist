import type { Metadata } from "next";
import Link from "next/link";
import { Ask } from "@/components/ask";
import { EarTag } from "@/components/icons";
import { Shell } from "@/components/shell";
import { LIBRARY } from "@/lib/moments";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell>
      <div className="bg-tag">
        <div className="wrap flex flex-col-reverse justify-between gap-8 py-16 sm:flex-row sm:items-center sm:py-24">
          <div>
            <p className="text-2xl font-bold">404</p>
            <h1 className="display mt-2 text-6xl sm:text-8xl">
              This page wandered off
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-snug">
              The link may be wrong, or nobody has said those words in the
              videos we search. Try your doubt in the search below.
            </p>
            <Link
              href="/"
              className="btn mt-8 bg-hide text-tag hover:bg-black"
            >
              Go to the home page
            </Link>
          </div>
          <EarTag className="h-32 w-auto shrink-0 origin-top animate-swing self-start sm:h-64 sm:self-center" />
        </div>
      </div>
      <Ask library={LIBRARY} />
    </Shell>
  );
}
