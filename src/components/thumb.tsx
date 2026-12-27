"use client";

type Props = {
  id: string;
  alt?: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
  /** Shorts have no wide thumbnail, so start from the small one. */
  short?: boolean;
};

/** A YouTube thumbnail, straight from YouTube's image servers. */
export function Thumb({ id, alt = "", className, sizes, eager, short }: Props) {
  const small = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const large = `https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp`;
  const medium = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

  const showSmall = (img: HTMLImageElement) => {
    if (img.dataset.fallback) return;
    img.dataset.fallback = "1";
    img.removeAttribute("srcset");
    img.src = small;
  };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={short ? small : large}
      srcSet={short ? undefined : `${medium} 320w, ${large} 1280w`}
      sizes={short ? undefined : (sizes ?? "(min-width: 1024px) 60vw, 100vw")}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
      onError={(e) => showSmall(e.currentTarget)}
      onLoad={(e) => {
        // YouTube answers a missing thumbnail with a tiny grey placeholder.
        if (e.currentTarget.naturalWidth <= 120) showSmall(e.currentTarget);
      }}
    />
  );
}
