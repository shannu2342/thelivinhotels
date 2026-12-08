import { Link } from "react-router";
import { LivinMark } from "../components/LivinMark";
import { Seo } from "../components/Seo";

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Explore The Livin Hotels — boutique business hotels in Hyderabad."
        path="/404"
        noIndex
      />
      <main className="flex flex-grow flex-col items-center justify-center bg-cream px-5 pb-20 pt-32 text-center text-forest">
        <LivinMark className="w-24 text-taupe" />
        <p className="eyebrow mt-8 text-gold">Error 404</p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
          This page seems to have checked out
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-forest/75">
          The page you’re looking for doesn’t exist or has moved. Let us take you back to the lobby.
        </p>
        <Link
          to="/"
          className="mt-8 bg-gold-light px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-forest transition-colors hover:bg-taupe"
        >
          Back to Home
        </Link>
      </main>
    </>
  );
}
