import { Reveal } from "../components/Reveal";
import { AmenityIcon } from "../components/AmenityIcon";
import { JsonLd } from "../components/JsonLd";
import { Icon } from "../components/Icon";
import { ValueIcon } from "../components/ValueIcon";
import { Seo } from "../components/Seo";
import { contact, corporateBookings, telHref, type ValueIconName } from "../data/site";
import { pageJsonLd } from "../lib/seo";

type FeatureIcon = { type: "value"; name: ValueIconName } | { type: "amenity"; name: string };

const featureIcons: Record<string, FeatureIcon> = {
  "Seamless Corporate Bilings": { type: "value", name: "invoice" },
  "Preferred Rates & Contracts": { type: "value", name: "hand-heart" },
  "Work-ready Spaces": { type: "amenity", name: "Work Desk" },
};

export function CorporateBookingsPage() {
  return (
    <>
      <Seo
        title="Corporate Bookings"
        description="Set up corporate accounts and preferred annual rate contracts for your company with The Livin Hotels in Hyderabad."
        path="/enquiries/corporate-bookings"
        keywords={[
          "corporate hotel booking Hyderabad",
          "business travel accommodation",
          "company hotel contract",
          "extended stay corporate hotel",
        ]}
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "Corporate Bookings", path: "/enquiries/corporate-bookings" },
        ])}
      />
      <main className="flex-grow pt-24 pb-20 bg-cream">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <Reveal>
              <div>
                <p className="eyebrow text-gold">Corporate Desk</p>
                <h1 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
                  {corporateBookings.title}
                </h1>
                <p className="mt-4 text-lg text-forest/80 italic font-display">{corporateBookings.subtitle}</p>
                <p className="mt-6 text-base leading-relaxed text-forest/75">{corporateBookings.overview}</p>
                <div className="mt-12 space-y-8">
                  {corporateBookings.features.map((feature) => {
                    const icon = featureIcons[feature.title];
                    return (
                      <div key={feature.title} className="border-l-2 border-gold pl-6">
                        <div className="flex items-center gap-2.5">
                          {icon?.type === "amenity" ? (
                            <AmenityIcon amenity={icon.name} className="h-5 w-5 shrink-0 text-gold" />
                          ) : icon ? (
                            <ValueIcon name={icon.name} className="h-5 w-5 shrink-0 text-gold" />
                          ) : null}
                          <h3 className="font-display text-xl font-medium text-forest">{feature.title}</h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-forest/70">{feature.description}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-12 p-6 bg-taupe-light/50 border border-taupe/20">
                  <h4 className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider text-gold">
                    <Icon name="phone" className="h-4 w-4" />
                    Immediate Assistance
                  </h4>
                  <p className="mt-2 text-sm text-forest/80">
                    Speak directly with our Corporate Account Manager at{" "}
                    <a
                      href={telHref(contact.phoneCorporate)}
                      className="inline-flex items-center gap-1 font-semibold text-forest hover:text-gold transition-colors"
                    >
                      <Icon name="phone" className="h-3.5 w-3.5 text-gold" />
                      {contact.phoneCorporate}
                    </a>{" "}
                    or write to us at{" "}
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-1 font-semibold text-forest hover:text-gold transition-colors"
                    >
                      <Icon name="email" className="h-3.5 w-3.5 text-gold" />
                      {contact.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="enquiry-form-card p-8 sm:p-10 text-forest">
                <h2 className="font-display text-3xl font-medium text-forest mb-2">Request Corporate Account</h2>
                <p className="text-xs text-forest/55 uppercase tracking-widest mb-8">Please fill out the form below</p>
                {/* The live site's form has no submit handler; it is kept that way. */}
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="enquiry-form-label">
                      Full Name
                    </label>
                    <input type="text" id="name" required className="enquiry-form-field" placeholder="Enter your name" />
                  </div>
                  <div>
                    <label htmlFor="company" className="enquiry-form-label">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      required
                      className="enquiry-form-field"
                      placeholder="Enter company name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="enquiry-form-label">
                      Email Address
                    </label>
                    <input type="email" id="email" required className="enquiry-form-field" placeholder="name@company.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="enquiry-form-label">
                      Mobile Number
                    </label>
                    <input type="tel" id="phone" required className="enquiry-form-field" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div>
                    <label htmlFor="volume" className="enquiry-form-label">
                      Estimated Monthly Room Nights
                    </label>
                    <select id="volume" className="enquiry-form-field">
                      <option value="1-10">1 - 10 nights</option>
                      <option value="11-30">11 - 30 nights</option>
                      <option value="31-50">31 - 50 nights</option>
                      <option value="50+">50+ nights</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="enquiry-form-label">
                      Specific Requirements
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="enquiry-form-field resize-none"
                      placeholder="Tell us about your team's typical travel needs..."
                    />
                  </div>
                  <button type="submit" className="enquiry-form-submit">
                    Submit Enquiry
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </main>
    </>
  );
}
