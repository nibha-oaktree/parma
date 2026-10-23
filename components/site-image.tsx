import type { ImgHTMLAttributes } from "react";
// Unsplash serves optimized, responsive images directly. Replace these
// placeholders with local files or a CMS image adapter when assets arrive.
export function SiteImage({
  src,
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const responsive =
    typeof src === "string" && src.startsWith("https://images.unsplash.com/");
  const srcSet =
    typeof src === "string" && src.startsWith("/media/")
      ? `${src.split("?")[0]}?size=small 640w, ${src.split("?")[0]}?size=medium 1280w, ${src.split("?")[0]} 2400w`
      : responsive
        ? [480, 800, 1200, 1800, 2400]
            .map((width) => {
              const url = new URL(src);
              url.searchParams.set("w", String(width));
              return `${url} ${width}w`;
            })
            .join(", ")
        : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || ""}
      decoding="async"
      srcSet={srcSet}
      sizes={
        props.className === "hero-image"
          ? "100vw"
          : "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 45vw"
      }
      {...props}
    />
  );
}
