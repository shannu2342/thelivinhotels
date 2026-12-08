import type { ImgHTMLAttributes } from "react";
import { asset } from "../lib/asset";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  src: string;
  alt: string;
  priority?: boolean;
};

/** Serves the .webp sibling of every .jpg, falling back to the jpg. */
export function SiteImage({ src, alt, priority = false, className, width, height, ...rest }: Props) {
  const webp = asset(src).replace(/\.jpe?g$/i, ".webp");
  const isJpeg = /\.jpe?g$/i.test(src);
  const img = (
    <img
      src={asset(src)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      {...rest}
    />
  );
  return isJpeg ? (
    <picture className="contents">
      <source srcSet={webp} type="image/webp" />
      {img}
    </picture>
  ) : (
    img
  );
}
