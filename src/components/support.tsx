"use client";

import { useState, type ReactNode } from "react";
import { LINKS, SITE_URL, UPI_ID, UPI_LINK, whatsappUrl } from "@/lib/site";
import { CopyButton } from "./copy-button";
import { TagNeck, WhatsAppIcon } from "./icons";

/** The QR codes are drawn on the server and passed in. */
export function Support({
  upiQr,
  patreonQr,
}: {
  upiQr: ReactNode;
  patreonQr: ReactNode;
}) {
  const [vegan, setVegan] = useState(true);

  return (
    <section
      id="support"
      aria-labelledby="support-title"
      className="overflow-x-clip bg-hide text-white"
    >
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-14 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <h2 id="support-title" className="display text-6xl sm:text-8xl">
            Keep them going
          </h2>
          <p className="mt-6 max-w-lg text-xl leading-snug text-white/85">
            Arvind and Arshvani shoot, edit and publish everything on their own.
            Donations go into equipment, repairs and running costs.
          </p>
          <p className="mt-6 max-w-lg text-xl leading-snug text-white/85">
            They have one rule, in his words:
          </p>
          <blockquote className="mt-3 max-w-lg text-2xl leading-tight font-bold text-tag">
            &ldquo;Please do not support me financially if you are not a Vegan
            yourself.&rdquo;
          </blockquote>

          <div
            role="group"
            aria-label="Are you vegan?"
            className="mt-10 inline-flex rounded-full bg-white/12 p-1.5"
          >
            {[
              { value: true, label: "I'm vegan" },
              { value: false, label: "Not vegan yet" },
            ].map((option) => (
              <button
                key={option.label}
                type="button"
                aria-pressed={vegan === option.value}
                onClick={() => setVegan(option.value)}
                className={`cursor-pointer rounded-full px-5 pt-3 pb-2.5 leading-none font-semibold transition-colors sm:px-7 ${
                  vegan === option.value
                    ? "bg-tag text-hide"
                    : "text-white hover:text-tag"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {vegan ? (
          <div className="grid items-start gap-10 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] sm:gap-6">
            <div className="mx-auto w-full max-w-88 origin-[50%_2.5rem] animate-swing text-hide">
              <TagNeck className="mx-auto -mb-px block w-60 text-tag" />
              <div className="rounded-[2.5rem] bg-tag p-6 text-center">
                <div className="rounded-3xl bg-white p-5">{upiQr}</div>
                <p className="mt-5 text-lg leading-tight font-semibold">
                  Scan with any UPI app
                </p>
                <p className="mt-1 text-lg leading-tight font-extrabold break-all">
                  {UPI_ID}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={UPI_LINK}
                    className="btn bg-hide text-tag hover:bg-black sm:hidden"
                  >
                    Open my UPI app
                  </a>
                  <CopyButton
                    text={UPI_ID}
                    label="Copy UPI ID"
                    className="btn bg-hide/10 hover:bg-hide/20"
                  />
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-88 rounded-[2rem] bg-white p-5 text-center text-hide sm:mt-24">
              <div className="mx-auto max-w-44">{patreonQr}</div>
              <p className="mt-4 text-lg leading-tight font-semibold">
                Monthly on Patreon, from $1 to $15
              </p>
              <a
                href={LINKS.patreon}
                className="btn mt-4 w-full bg-chalk px-4 hover:bg-tag"
              >
                Open Patreon
              </a>
            </div>
          </div>
        ) : (
          <div className="self-center rounded-[2.5rem] bg-tongue p-7 text-hide sm:p-10">
            <p className="text-3xl leading-tight font-bold sm:text-4xl">
              Then keep your money. These help more:
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <a href="#guide" className="btn bg-hide text-tag hover:bg-black">
                Start with his vegan guide
              </a>
              <a
                href={LINKS.subscribe}
                className="btn bg-white hover:bg-tag"
              >
                Subscribe on YouTube
              </a>
              <a
                href={whatsappUrl(
                  `Got a doubt about going vegan? Arvind has answered it on video: ${SITE_URL}`,
                )}
                target="_blank"
                rel="noopener"
                className="btn bg-white hover:bg-tag"
              >
                <WhatsAppIcon className="size-5" />
                Send this site to a friend
              </a>
            </div>
          </div>
        )}

        <p className="max-w-3xl text-base text-white/70 lg:col-span-2">
          The UPI ID is copied from the descriptions of{" "}
          <a
            href="https://www.youtube.com/watch?v=bqNXfXhZltI"
            className="underline underline-offset-4 hover:text-tag"
          >
            Arvind&rsquo;s own YouTube videos
          </a>
          . Money goes straight to him. This site never handles it. Check the
          name in your UPI app before you pay.
        </p>
      </div>
    </section>
  );
}
