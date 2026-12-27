/** Vercel fills in the site's own address, so shared links always point back here. */
const host = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : "http://localhost:3000";

export const CHANNEL_ID = "UCuaj1eVLt9O2aHRN-ULEXiQ";

/** Copied from the descriptions of Arvind's own YouTube videos. */
export const UPI_ID = "arvindanimalactivist@oksbi";
export const UPI_LINK = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent("Arvind Animal Activist")}&cu=INR`;

export const LINKS = {
  youtube: "https://www.youtube.com/@arvindanimalactivist8192",
  subscribe:
    "https://www.youtube.com/@arvindanimalactivist8192?sub_confirmation=1",
  instagram: "https://www.instagram.com/arvindanimalactivist/",
  facebook: "https://www.facebook.com/ArvindAnimalActivist",
  x: "https://x.com/AnimalArvind",
  patreon: "https://www.patreon.com/ArvindAnimalActivist",
  email: "mailto:arvindanimalactivist@gmail.com",
} as const;

export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const whatsappUrl = (text: string) =>
  `https://wa.me/?text=${encodeURIComponent(text)}`;

/** The page for one moment in a video, made to be shared. */
export const momentPath = ({ id, at }: { id: string; at: number }) =>
  `/moment/${id}/${at}`;

const PAGE_NAMES = /^(answers|moments?|practice|food|guide|watch|story|support)$/;

/** The address that searches for these words, such as /lions-eat-meat. */
export function askPath(words: string) {
  const slug = (words.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).join("-");
  return `/${PAGE_NAMES.test(slug) ? `${slug}-` : slug}`;
}
