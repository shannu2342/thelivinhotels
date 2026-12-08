import { Reveal } from "../components/Reveal";
import { JsonLd } from "../components/JsonLd";
import { Icon } from "../components/Icon";
import { ValueIcon } from "../components/ValueIcon";
import { Seo } from "../components/Seo";
import { contact, groupBookings, telHref, type ValueIconName } from "../data/site";
import { pageJsonLd } from "../lib/seo";

const benefitIcons: Record<string, ValueIconName> = {
  "Block Allocations": "layers",
  "Customized Catering": "utensils",
  "Central Coordination": "users",
};

export function GroupBookingsPage() {
  return (
    <>
      <Seo
        title="Group Bookings"
        description="Arrange comfortable group stays, relocations, or events at The Livin Hotels in Hyderabad with block allocations and dedicated coordination."
        path="/enquiries/group-bookings"
        keywords={[
          "group hotel booking Hyderabad",
          "corporate retreat accommodation",
          "delegation hotel stay",
          "block room allocation hotel",
        ]}
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "Group Bookings", path: "/enquiries/group-bookings" },
        ])}
      />
      <main className="flex-grow pt-24 pb-20 bg-cream">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <Reveal>
              <div>
                <p className="eyebrow text-gold">Group Bookings</p>
                <h1 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
                  {groupBookings.title}
                </h1>
                <p className="mt-4 text-lg text-forest/80 italic font-display">{groupBookings.subtitle}</p>
                <p className="mt-6 text-base leading-relaxed text-forest/75">{groupBookings.overview}</p>
                <div className="mt-12 space-y-8">
                  {groupBookings.benefits.map((benefit) => (
                    <div key={benefit.title} className="border-l-2 border-gold pl-6">
                      <div className="flex items-center gap-2.5">
                        <ValueIcon name={benefitIcons[benefit.title]} className="h-5 w-5 shrink-0 text-gold" />
                        <h3 className="font-display text-xl font-medium text-forest">{benefit.title}</h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-forest/70">{benefit.description}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-12 p-6 bg-taupe-light/50 border border-taupe/20">
                  <h4 className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider text-gold">
                    <Icon name="phone" className="h-4 w-4" />
                    Direct Reservations
                  </h4>
                  <p className="mt-2 text-sm text-forest/80">
                    Prefer to discuss over phone or email? Get in touch with our Group Coordinator at{" "}
                    <a
                      href={telHref(contact.phoneReservations[0])}
                      className="inline-flex items-center gap-1 font-semibold text-forest hover:text-gold transition-colors"
                    >
                      <Icon name="phone" className="h-3.5 w-3.5 text-gold" />
                      {contact.phoneReservations[0]}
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
                <h2 className="font-display text-3xl font-medium text-forest mb-2">Request Group Rates</h2>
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
                    <label htmlFor="email" className="enquiry-form-label">
                      Email Address
                    </label>
                    <input type="email" id="email" required className="enquiry-form-field" placeholder="name@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="enquiry-form-label">
                      Mobile Number
                    </label>
                    <input type="tel" id="phone" required className="enquiry-form-field" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rooms" className="enquiry-form-label">
                        No. of Rooms
                      </label>
                      <input type="number" id="rooms" required min={1} className="enquiry-form-field" placeholder="5" />
                    </div>
                    <div>
                      <label htmlFor="nights" className="enquiry-form-label">
                        No. of Nights
                      </label>
                      <input type="number" id="nights" required min={1} className="enquiry-form-field" placeholder="3" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="enquiry-form-label">
                      Requirements / Dates
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="enquiry-form-field resize-none"
                      placeholder="Tell us about the dates and any specific catering or accommodation preferences..."
                    />
                  </div>
                  <button type="submit" className="enquiry-form-submit">
                    Submit Request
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
