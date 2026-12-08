import { useEffect, useRef } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { markPaths, markViewBox } from "./LivinMark";

const FPS = 30;
const DURATION = 300;
const WIDTH = 880;
const HEIGHT = 880;
const TAUPE = "#dfd8c3";
const GOLD = "#d4bc85";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Animated logo: petals spin in one by one, then the wordmark and tagline rise in. */
function BrandIntro() {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeOut = interpolate(frame, [durationInFrames - 30, durationInFrames - 6], [1, 0], clamp);
  const breathe = 1 + 0.014 * Math.sin((frame / fps) * Math.PI * 0.55);
  const wordmark = spring({ frame: frame - 55, fps, config: { damping: 200, stiffness: 60 } });
  const rule = interpolate(frame, [80, 120], [0, 1], clamp);
  const tagline = interpolate(frame, [95, 130], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeOut,
        fontFamily: "'Cormorant', Georgia, serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44 }}>
        <svg
          viewBox={markViewBox}
          style={{
            width: 380,
            height: 356,
            transform: `scale(${breathe})`,
            filter: "drop-shadow(0 10px 40px rgba(0,0,0,0.35))",
          }}
        >
          {markPaths.map((d, i) => {
            const progress = spring({ frame: frame - i * 7, fps, config: { damping: 16, stiffness: 90, mass: 0.9 } });
            const rotate = interpolate(progress, [0, 1], [-28, 0]);
            const scale = interpolate(progress, [0, 1], [0.4, 1]);
            return (
              <g
                key={i}
                style={{ transformOrigin: "362px 339px", transform: `rotate(${rotate}deg) scale(${scale})`, opacity: progress }}
              >
                <path d={d} fill={TAUPE} />
              </g>
            );
          })}
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            opacity: wordmark,
            transform: `translateY(${interpolate(wordmark, [0, 1], [36, 0])}px)`,
          }}
        >
          <div style={{ color: TAUPE, fontSize: 30, letterSpacing: "0.62em", marginRight: "-0.62em", fontWeight: 500 }}>
            THE
          </div>
          <div
            style={{
              color: TAUPE,
              fontSize: 118,
              lineHeight: 0.8,
              letterSpacing: "0.24em",
              marginRight: "-0.24em",
              fontWeight: 600,
            }}
          >
            LIVIN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <div style={{ height: 1, width: 300 * rule, backgroundColor: GOLD, opacity: rule }} />
          <div
            style={{
              color: GOLD,
              fontSize: 21,
              letterSpacing: "0.5em",
              marginRight: "-0.5em",
              opacity: tagline,
              fontFamily: "'Open Sans', ui-sans-serif, sans-serif",
              fontWeight: 600,
            }}
          >
            REFINED HOSPITALITY
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

export function BrandIntroPlayer({ className }: { className?: string }) {
  const playerRef = useRef<PlayerRef>(null);

  // Browsers can block autoplay; keep nudging until it plays, and retry on first tap.
  useEffect(() => {
    const play = () => playerRef.current?.play();
    const timer = setInterval(() => {
      if (playerRef.current?.isPlaying()) {
        clearInterval(timer);
        return;
      }
      play();
    }, 500);
    window.addEventListener("pointerdown", play, { once: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener("pointerdown", play);
    };
  }, []);

  return (
    <div className={className} aria-hidden="true">
      <Player
        ref={playerRef}
        component={BrandIntro}
        durationInFrames={DURATION}
        fps={FPS}
        compositionWidth={WIDTH}
        compositionHeight={HEIGHT}
        autoPlay
        loop
        controls={false}
        clickToPlay={false}
        numberOfSharedAudioTags={0}
        acknowledgeRemotionLicense
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
