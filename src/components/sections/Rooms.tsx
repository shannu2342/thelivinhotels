import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { roomAmenities, rooms } from "../../data/site";
import { AmenityGrid } from "../AmenityGrid";
import { Reveal } from "../Reveal";
import { SiteImage } from "../SiteImage";

const AUTOPLAY_MS = 5000;

function RoomCarousel({
  images,
  alt,
  roomSize,
  resetKey,
}: {
  images: string[];
  alt: string;
  roomSize: string;
  resetKey: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const count = images.length;

  useEffect(() => {
    setActive(0);
    setTimerKey((k) => k + 1);
  }, [resetKey]);

  const restartTimer = useCallback(() => {
    setTimerKey((k) => k + 1);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setActive((index + count) % count);
      restartTimer();
    },
    [count, restartTimer],
  );

  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  useEffect(() => {
    if (count <= 1 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [count, paused, timerKey]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div
        className="relative aspect-[3/2] overflow-hidden bg-cream"
        aria-roledescription="carousel"
        aria-label={`${alt} photo gallery`}
      >
        {images.map((src, index) => {
          const isActive = index === active;
          return (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${isActive ? "opacity-100 z-10" : "pointer-events-none opacity-0 z-0"}`}
              aria-hidden={!isActive}
            >
              <SiteImage
                src={src}
                alt={index === 0 ? alt : `${alt} — view ${index + 1}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          );
        })}
        <div className="absolute bottom-0 left-0 z-20 bg-forest px-6 py-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cream">Room size · {roomSize}</span>
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-cream drop-shadow-md transition-opacity hover:opacity-80 cursor-pointer"
              aria-label="Previous image"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-cream drop-shadow-md transition-opacity hover:opacity-80 cursor-pointer"
              aria-label="Next image"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="mt-4 flex justify-center gap-2.5" role="tablist" aria-label="Room photos">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Photo ${index + 1} of ${count}`}
              onClick={() => goTo(index)}
              className={`h-2 w-2 rounded-full transition-colors cursor-pointer ${index === active ? "bg-gold" : "bg-taupe hover:bg-gold-light"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Rooms() {
  const [activeId, setActiveId] = useState(rooms[0].id);
  const room = rooms.find((r) => r.id === activeId) ?? rooms[0];

  return (
    <section id="rooms" className="bg-taupe-light pt-24 pb-10 text-midnight sm:pt-32 sm:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Rooms &amp; Suites</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-midnight sm:text-5xl">
              Calming tones. Productive stays.
            </h2>
          </div>
          <div
            className="flex w-full border border-gold/35 bg-cream/60 sm:w-auto"
            role="tablist"
            aria-label="Room types"
          >
            {rooms.map((r) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={r.id === activeId}
                onClick={() => setActiveId(r.id)}
                className={`flex-1 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer sm:flex-none ${r.id === activeId ? "bg-gold-light text-midnight" : "text-midnight/65 hover:text-midnight"}`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <RoomCarousel
            key={room.id}
            resetKey={room.id}
            images={room.images}
            roomSize={room.size}
            alt={`${room.name} at The Livin Hotels — ${room.size} business hotel room in Hyderabad`}
          />
          <div>
            <div className="flex flex-wrap gap-1.5">
              {room.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center border border-gold/35 bg-cream/50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] leading-tight text-midnight/70"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="mt-4 font-display text-3xl font-medium text-midnight">{room.name}</h3>
            <p className="mt-4 text-sm leading-relaxed text-midnight/75">{room.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-midnight/75">
              <span className="font-semibold text-gold">Perfect for:</span> {room.perfectFor}
            </p>
            <Link
              to={`/room-formats/${room.slug}`}
              className="mt-10 inline-block bg-gold-light px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-midnight transition-colors hover:bg-gold hover:text-cream"
            >
              Explore {room.name}
            </Link>
          </div>
        </div>
        <div className="mt-10 border-t border-gold/20 pt-8">
          <h4 className="eyebrow text-gold">In every room</h4>
          <AmenityGrid amenities={roomAmenities} className="mt-3" />
        </div>
      </div>
    </section>
  );
}
