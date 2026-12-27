import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { Lightbox } from "./lightbox";

type Props = {
  /** Read out by screen readers when the page has no visible main heading. */
  title?: string;
  updatedAt?: Date | null;
  children: ReactNode;
};

/** What every page shares: header, footer and the pop-up video player. */
export function Shell({ title, updatedAt, children }: Props) {
  return (
    <>
      <Header />
      <main>
        {title && <h1 className="sr-only">{title}</h1>}
        {children}
      </main>
      <Footer updatedAt={updatedAt} />
      <Lightbox />
    </>
  );
}
