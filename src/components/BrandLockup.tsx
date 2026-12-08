import { LivinMark } from "./LivinMark";
import { asset } from "../lib/asset";

const variantColor = { white: "text-cream", taupe: "text-taupe", gold: "text-gold-light" } as const;

type Props = {
  variant?: keyof typeof variantColor;
  showJubilee?: boolean;
  markClassName?: string;
  wordmarkClassName?: string;
  className?: string;
};

export function BrandLockup({
  variant = "white",
  showJubilee = false,
  markClassName = "h-8 w-8 sm:h-9 sm:w-9",
  wordmarkClassName = "h-7 w-auto sm:h-8",
  className = "",
}: Props) {
  const color = variantColor[variant];
  const wordmark = variant === "taupe" ? "/brand/wordmark-taupe.svg" : "/brand/wordmark-white.svg";

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <LivinMark className={`shrink-0 ${markClassName} ${color}`} />
      <div className="flex flex-col items-start">
        {variant === "gold" ? (
          <div className="font-display text-gold-light">
            <div className="text-[11px] font-medium uppercase tracking-[0.52em] sm:text-xs">The</div>
            <div className="text-4xl font-semibold uppercase leading-[0.85] tracking-[0.18em] sm:text-5xl">Livin</div>
          </div>
        ) : (
          <img src={asset(wordmark)} alt="The Livin" width={131} height={40} className={wordmarkClassName} />
        )}
        {showJubilee && (
          <div
            className={`mt-1.5 flex w-full items-center justify-center gap-2 text-[9px] font-semibold uppercase tracking-[0.38em] sm:mt-2 sm:text-[10px] ${color}`}
          >
            <span className="h-px w-5 bg-current opacity-60 sm:w-7" />
            Jubilee
            <span className="h-px w-5 bg-current opacity-60 sm:w-7" />
          </div>
        )}
      </div>
    </div>
  );
}
