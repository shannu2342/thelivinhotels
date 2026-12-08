import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { JsonLd } from "../components/JsonLd";
import { Seo } from "../components/Seo";
import { SiteImage } from "../components/SiteImage";
import { heroSlides } from "../data/images";
import { contact, telHref } from "../data/site";
import { homeJsonLd } from "../lib/seo";

const SLIDE_INTERVAL_MS = 7000;
const TRANSITION_MS = 1400;

type HeroSlide = { src: string; alt: string; objectPositionClass?: string };

/** Cross-fading hero background with dot tabs; pauses on hover/focus and under reduced motion. */
function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const fadeTimeout = useRef<number | null>(null);
  const count = slides.length;

  const goTo = useCallback(
    (index: number) => {
      const next = (index + count) % count;
      if (next === active) return;
      if (fadeTimeout.current !== null) window.clearTimeout(fadeTimeout.current);
      setPrevious(active);
      setActive(next);
      setCycle((c) => c + 1);
      fadeTimeout.current = window.setTimeout(() => {
        setPrevious(null);
        fadeTimeout.current = null;
      }, TRANSITION_MS);
    },
    [active, count],
  );

  useEffect(
    () => () => {
      if (fadeTimeout.current !== null) window.clearTimeout(fadeTimeout.current);
    },
    [],
  );

  useEffect(() => {
    if (count <= 1 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      goTo(active + 1);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [count, paused, cycle, active, goTo]);

  if (count === 0) return null;

  return (
    <>
      <div
        className="absolute inset-0 z-0 overflow-hidden bg-black"
        aria-roledescription="carousel"
        aria-label="The Livin hotel highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
      >
        {slides.map((slide, index) => {
          const isActive = index === active;
          const isPrevious = index === previous;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 overflow-hidden ${isActive ? "z-20 opacity-100 transition-opacity ease-in-out motion-reduce:transition-none" : isPrevious ? "z-10 opacity-100 motion-reduce:transition-none" : "pointer-events-none invisible z-0 opacity-0"}`}
              style={isActive ? { transitionDuration: `${TRANSITION_MS}ms` } : undefined}
              aria-hidden={!isActive}
            >
              <SiteImage
                src={slide.src}
                alt={slide.alt}
                priority={index === 0}
                className={`absolute inset-0 block h-full w-full min-h-full min-w-full object-cover ${slide.objectPositionClass ?? "object-center"}`}
              />
            </div>
          );
        })}
      </div>
      {count > 1 && (
        <div
          className="absolute bottom-6 right-6 z-30 flex items-center gap-2 sm:bottom-8 sm:right-8"
          role="tablist"
          aria-label="Hero slideshow"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Slide ${index + 1} of ${count}: ${slide.alt}`}
              onClick={() => goTo(index)}
              className="group relative flex h-5 w-5 cursor-pointer items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-500 ${index === active ? "h-2 w-6 bg-gold-light" : "h-2 w-2 bg-cream/50 group-hover:bg-cream/80"}`}
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

const BrandIntroPlayer = lazy(() =>
  import("../components/BrandIntroPlayer").then((m) => ({ default: m.BrandIntroPlayer })),
);

function Hero() {
  return (
    <section id="top" className="relative h-[75vh] min-h-[480px] overflow-hidden bg-black">
      <HeroSlideshow slides={[...heroSlides]} />
      <div className="hero-scrim pointer-events-none absolute inset-0 z-10" aria-hidden />
      <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center gap-10 px-5 pb-12 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:justify-between lg:gap-16">
        <div className="relative max-w-xl">
          <p className="eyebrow mb-4 text-gold-light">Boutique Business Hotels · Hyderabad</p>
          <h1 className="font-display text-4xl font-medium leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
            Where refined
            <br />
            hospitality{" "}
            <em className="text-gold-light">livin’s</em>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-taupe/90 sm:text-base">
            Pristine rooms and personalised service in Hyderabad’s corporate epicentres.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
            <a
              href="#book"
              className="inline-flex items-center justify-center bg-gold-light px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-forest transition-colors hover:bg-taupe"
            >
              Book a Stay
            </a>
            <a
              href={telHref(contact.phoneReservations[0])}
              className="inline-flex items-center justify-center gap-2 border border-taupe/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-taupe transition-colors hover:border-taupe hover:bg-taupe/10"
            >
              <Icon name="phone" className="h-3.5 w-3.5 shrink-0" />
              Call {contact.phoneReservations[0]}
            </a>
          </div>
        </div>
        <Suspense fallback={null}>
          <BrandIntroPlayer className="hidden aspect-square w-72 max-w-full shrink-0 xl:block" />
        </Suspense>
      </div>
    </section>
  );
}

const About = lazy(() => import("../components/sections/About").then((m) => ({ default: m.About })));
const Locations = lazy(() => import("../components/sections/Locations").then((m) => ({ default: m.Locations })));
const Rooms = lazy(() => import("../components/sections/Rooms").then((m) => ({ default: m.Rooms })));
const Experience = lazy(() => import("../components/sections/Experience").then((m) => ({ default: m.Experience })));
const Values = lazy(() => import("../components/sections/Values").then((m) => ({ default: m.Values })));
const Partners = lazy(() => import("../components/sections/Partners").then((m) => ({ default: m.Partners })));
const Faq = lazy(() => import("../components/sections/Faq").then((m) => ({ default: m.Faq })));
const Book = lazy(() => import("../components/sections/Book").then((m) => ({ default: m.Book })));

export function HomePage() {
  return (
    <>
      <Seo
        title="The Livin Hotels | Boutique Business Hotels in Hyderabad"
        description="The Livin is a boutique hotel brand for the modern business traveller. Pristine rooms, premium amenities and personalised service in Hyderabad's corporate epicentres — Jubilee Hills, Hitech City and the Financial District."
        path="/"
        keywords={[
          "The Livin Hotels",
          "boutique hotel Hyderabad",
          "business hotel Jubilee Hills",
          "corporate stay Hyderabad",
          "executive rooms Hyderabad",
          "extended stay hotel Hyderabad",
          "Hitech City business hotel",
        ]}
      />
      <JsonLd data={homeJsonLd()} />
      <main className="flex-grow">
        <Hero />
        <Suspense fallback={null}>
          <About />
          <Locations />
          <Rooms />
          <Experience />
          <Values />
          <Partners />
          <Faq />
          <Book />
        </Suspense>
      </main>
    </>
  );
}
