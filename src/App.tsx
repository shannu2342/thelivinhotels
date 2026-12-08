import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { JsonLd } from "./components/JsonLd";
import { initAnalytics, trackPageView } from "./lib/analytics";
import { siteJsonLd } from "./lib/seo";

const HomePage = lazy(() => import("./pages/HomePage").then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage").then((m) => ({ default: m.ExperiencePage })));
const LocationsPage = lazy(() => import("./pages/LocationsPage").then((m) => ({ default: m.LocationsPage })));
const LocationDetailPage = lazy(() =>
  import("./pages/LocationDetailPage").then((m) => ({ default: m.LocationDetailPage })),
);
const RoomFormatsPage = lazy(() => import("./pages/RoomFormatsPage").then((m) => ({ default: m.RoomFormatsPage })));
const RoomDetailPage = lazy(() => import("./pages/RoomDetailPage").then((m) => ({ default: m.RoomDetailPage })));
const CorporateBookingsPage = lazy(() =>
  import("./pages/CorporateBookingsPage").then((m) => ({ default: m.CorporateBookingsPage })),
);
const GroupBookingsPage = lazy(() =>
  import("./pages/GroupBookingsPage").then((m) => ({ default: m.GroupBookingsPage })),
);
const TermsOfServicePage = lazy(() =>
  import("./pages/TermsOfServicePage").then((m) => ({ default: m.TermsOfServicePage })),
);
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

/** Scrolls to top (or to the #hash) on navigation and records page views. */
function RouteEffects() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
      trackPageView(pathname + search);
      return;
    }
    window.scrollTo(0, 0);
    trackPageView(pathname + search);
  }, [pathname, hash, search]);

  return null;
}

function PageFallback() {
  return <div className="min-h-[50vh] flex-grow bg-cream" aria-hidden="true" />;
}

export function App() {
  return (
    <>
      <RouteEffects />
      <JsonLd data={siteJsonLd} />
      <Header />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/the-experience" element={<ExperiencePage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/locations/:slug" element={<LocationDetailPage />} />
          <Route path="/room-formats" element={<RoomFormatsPage />} />
          <Route path="/room-formats/:slug" element={<RoomDetailPage />} />
          <Route path="/enquiries/corporate-bookings" element={<CorporateBookingsPage />} />
          <Route path="/enquiries/group-bookings" element={<GroupBookingsPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}
