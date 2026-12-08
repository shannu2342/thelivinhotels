import { Reveal } from "../components/Reveal";
import { JsonLd } from "../components/JsonLd";
import { Icon } from "../components/Icon";
import { Seo } from "../components/Seo";
import { Faq } from "../components/sections/Faq";
import { contact, telHref } from "../data/site";
import { pageJsonLd } from "../lib/seo";

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with The Livin Hotels. Call our reservations desk or email us for custom enquiries, corporate stays, and group bookings."
        path="/contact"
        keywords={["The Livin Hotels contact", "hotel reservations Hyderabad", "corporate hotel booking"]}
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <main className="flex-grow pt-24 bg-cream text-forest">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <Reveal>
              <div>
                <p className="eyebrow text-gold">Get in touch</p>
                <h1 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
                  We’ll be glad to hear from you
                </h1>
                <p className="mt-6 text-base leading-relaxed text-forest/75">
                  For booking extensions, reservations, corporate pricing, or feedback, please reach out to our desk. Our reservations team is available round-the-clock.
                </p>
                <div className="mt-12 space-y-10">
                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                      <Icon name="phone" className="h-4 w-4" />
                      Reservations Office
                    </h3>
                    <p className="mt-3 space-y-2 text-sm leading-relaxed text-forest/90">
                      <span className="flex items-center gap-2.5">
                        <Icon name="phone" className="h-4 w-4 shrink-0 text-gold" />
                        {contact.phoneReservations.map((phone, index) => (
                          <span key={phone}>
                            <a href={telHref(phone)} className="font-semibold text-forest hover:text-gold transition-colors">
                              {phone}
                            </a>
                            {index < contact.phoneReservations.length - 1 && " / "}
                          </span>
                        ))}
                      </span>
                      <span className="flex items-center gap-2.5">
                        <Icon name="email" className="h-4 w-4 shrink-0 text-gold" />
                        <a href={`mailto:${contact.email}`} className="font-semibold text-forest hover:text-gold transition-colors">
                          {contact.email}
                        </a>
                      </span>
                    </p>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                      <Icon name="building" className="h-4 w-4" />
                      Corporate Headquarters
                    </h3>
                    <div className="mt-3 space-y-2 text-sm text-forest/90">
                      <p className="flex items-start gap-2.5 leading-relaxed">
                        <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        <address className="not-italic">{contact.address}</address>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Icon name="phone" className="h-4 w-4 shrink-0 text-gold" />
                        <a href={telHref(contact.phoneCorporate)} className="font-semibold text-forest hover:text-gold transition-colors">
                          {contact.phoneCorporate}
                        </a>
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                      <Icon name="building" className="h-4 w-4" />
                      Operator
                    </h3>
                    <p className="mt-3 text-sm text-forest/70">Operated by {contact.company}</p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="enquiry-form-card p-8 sm:p-10 text-forest">
                <h2 className="font-display text-3xl font-medium text-forest mb-2">Send a Message</h2>
                <p className="text-xs text-forest/55 uppercase tracking-widest mb-8">Allow up to 4 hours for our team to revert</p>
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
                  <div>
                    <label htmlFor="message" className="enquiry-form-label">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      className="enquiry-form-field resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button type="submit" className="enquiry-form-submit">
                    Send Message
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
        <Faq />
      </main>
    </>
  );
}
