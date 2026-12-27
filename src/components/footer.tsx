import { LINKS } from "@/lib/site";
import { EarTag } from "./icons";

const CHANNELS = [
  { href: LINKS.youtube, label: "YouTube" },
  { href: LINKS.instagram, label: "Instagram" },
  { href: LINKS.facebook, label: "Facebook" },
  { href: LINKS.x, label: "X" },
  { href: LINKS.patreon, label: "Patreon" },
  { href: LINKS.email, label: "Email" },
];

const SOURCES = [
  { href: LINKS.youtube, label: "his YouTube channel" },
  { href: LINKS.patreon, label: "his Patreon page" },
  {
    href: "https://www.dtnext.in/lifestyle/culture/going-vegan-for-animal-rights?TId=112139",
    label: "DT Next",
  },
  {
    href: "https://www.youtube.com/watch?v=ACligsfVy9s",
    label: "Tamil Flixbuzz",
  },
];

const when = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export function Footer({ updatedAt }: { updatedAt?: Date | null }) {
  return (
    <footer className="bg-tag">
      <div className="wrap py-16 sm:py-20">
        <nav aria-label="Arvind's channels">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  className="display text-4xl underline-offset-8 hover:underline sm:text-6xl"
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14 flex flex-col gap-6 border-t-2 border-hide pt-6 text-base sm:flex-row sm:gap-12">
          <EarTag className="h-12 w-auto shrink-0 self-start" />
          <p className="max-w-md">
            A supporter made this site as a gift. It is not run by Arvind or
            Arshvani. The videos are theirs and play from YouTube.
          </p>
          <p className="max-w-md">
            Facts come from{" "}
            {SOURCES.map((source, i) => (
              <span key={source.href}>
                {i > 0 && (i === SOURCES.length - 1 ? " and " : ", ")}
                <a
                  href={source.href}
                  className="underline underline-offset-4 hover:no-underline"
                >
                  {source.label}
                </a>
              </span>
            ))}
            .
            {updatedAt &&
              ` Views and subscribers update by themselves, last on ${when.format(updatedAt)}.`}
          </p>
        </div>
      </div>
    </footer>
  );
}
