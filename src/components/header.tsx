"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { LINKS } from "@/lib/site";
import { CloseIcon, EarTag, MenuIcon } from "./icons";

const NAV = [
  { href: "/answers", label: "Answers" },
  { href: "/moments", label: "Moments" },
  { href: "/practice", label: "Practice" },
  { href: "/food", label: "Food" },
  { href: "/guide", label: "Go vegan" },
  { href: "/watch", label: "Watch" },
  { href: "/story", label: "Story" },
];

export function Header() {
  const menu = useRef<HTMLDivElement>(null);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-tag">
      <div className="wrap flex h-16 items-center gap-6">
        <Link href="/" className="mr-auto flex items-center gap-2.5">
          <EarTag className="h-9 w-auto" />
          <span className="pt-0.5 text-lg leading-[1.05] font-extrabold tracking-tight font-stretch-[85%] sm:text-xl">
            Arvind Animal Activist
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={path.startsWith(item.href) ? "page" : undefined}
              className="pt-0.5 font-semibold decoration-2 underline-offset-4 hover:underline aria-[current]:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/support"
          className="btn min-h-11 bg-hide px-5 text-base text-tag hover:bg-black"
        >
          Support
        </Link>

        <button
          type="button"
          popoverTarget="site-menu"
          aria-label="Open menu"
          className="-mr-2 grid size-11 cursor-pointer place-items-center lg:hidden"
        >
          <MenuIcon className="size-7" />
        </button>
      </div>

      <div
        ref={menu}
        id="site-menu"
        popover="auto"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-hide p-6 text-chalk backdrop:bg-hide"
      >
        <div className="flex justify-end">
          <button
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="hide"
            aria-label="Close menu"
            className="grid size-11 cursor-pointer place-items-center"
          >
            <CloseIcon className="size-7" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-6 flex flex-col gap-5">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => menu.current?.hidePopover()}
              className="display text-5xl"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={LINKS.subscribe}
            className="btn mt-6 self-start bg-tag text-hide"
          >
            Subscribe on YouTube
          </a>
        </nav>
      </div>
    </header>
  );
}
