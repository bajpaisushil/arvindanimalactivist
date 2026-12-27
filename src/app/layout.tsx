import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin, Anek_Tamil } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const latin = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
});

const tamil = Anek_Tamil({
  subsets: ["tamil"],
  axes: ["wdth"],
  variable: "--font-anek-tamil",
  preload: false,
});

const devanagari = Anek_Devanagari({
  subsets: ["devanagari"],
  axes: ["wdth"],
  variable: "--font-anek-deva",
  preload: false,
});

const description =
  "Common doubts about going vegan in India, answered on video by Arvind Animal Activist. His lectures, debates, vegan guide and how to support his work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Arvind Animal Activist: videos, vegan guide and support",
    template: "%s | Arvind Animal Activist",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Arvind Animal Activist (supporter-made)",
    title: "Arvind speaks for them.",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffd21a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${latin.variable} ${tamil.variable} ${devanagari.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
