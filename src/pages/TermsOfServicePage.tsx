import { JsonLd } from "../components/JsonLd";
import { Reveal } from "../components/Reveal";
import { Seo } from "../components/Seo";
import { termsOfService } from "../data/site";
import { pageJsonLd } from "../lib/seo";

export function TermsOfServicePage() {
  return (
    <>
      <Seo
        title="Terms of Service"
        description="Terms and conditions of booking accommodations at The Livin Hotels, operated by Milieu Hospitality Private Limited."
        path="/terms-of-service"
        keywords={["The Livin Hotels terms", "hotel booking policy", "cancellation policy"]}
        noIndex
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms-of-service" },
        ])}
      />
      <main className="flex-grow pt-24 pb-20 bg-cream text-forest">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow text-gold">Legal Agreement</p>
            <h1 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
              {termsOfService.title}
            </h1>
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-forest/50">
              Last Updated: {termsOfService.lastUpdated}
            </p>
            <div className="mt-10 space-y-8 border-t border-forest/10 pt-8">
              {termsOfService.sections.map((section) => (
                <div key={section.title}>
                  <h2 className="font-display text-2xl font-medium text-forest">{section.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-forest/75 whitespace-pre-line">{section.content}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
