import type { Metadata } from "next";

/** Title, description and share preview for a page. */
export const pageInfo = (
  path: string,
  title: string,
  description: string,
  image = "/opengraph-image.png",
): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", title, description, url: path, images: [image] },
  twitter: { card: "summary_large_image", images: [image] },
});
