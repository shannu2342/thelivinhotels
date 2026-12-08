import { Link } from "react-router";
import { contact, footerLinks, telHref } from "../data/site";
import { Icon } from "./Icon";
import { asset } from "../lib/asset";

export function Footer() {
  return (
    <footer className="bg-forest pb-10 pt-20 text-taupe">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <img src={asset("/brand/logo-taupe.svg")} alt="The Livin" width={120} height={128} loading="lazy" className="h-28 w-auto" />
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-taupe/75">
              Boutique hotels for the modern business traveller — pristine accommodation and top-tier service in
              Hyderabad’s corporate epicentres. Embrace a blend of luxury and functionality at The Livin.
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-gold-light">Corporate Office</h3>
            <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-taupe/85">
              <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <address className="not-italic">{contact.address}</address>
            </div>
            <p className="mt-4 flex items-center gap-3 text-sm text-taupe/85">
              <Icon name="phone" className="h-4 w-4 shrink-0 text-gold-light" />
              <span>
                Corporate:{" "}
                <a href={telHref(contact.phoneCorporate)} className="transition-colors hover:text-gold-light">
                  {contact.phoneCorporate}
                </a>
              </span>
            </p>

            <h3 className="eyebrow mt-8 text-gold-light">Reservations</h3>
            <div className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-taupe/85">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <ul className="space-y-1">
                {contact.phoneReservations.map((phone) => (
                  <li key={phone}>
                    <a href={telHref(phone)} className="transition-colors hover:text-gold-light">
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 flex items-center gap-3 text-sm text-taupe/85">
              <Icon name="email" className="h-4 w-4 shrink-0 text-gold-light" />
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-gold-light">
                {contact.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-gold-light">Explore</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-taupe/85 transition-colors hover:text-gold-light">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className="text-sm text-taupe/85 transition-colors hover:text-gold-light">
                  Book a Stay
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-taupe/15 pt-8 text-xs text-taupe/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {contact.company}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.2em]">{contact.website}</p>
        </div>
      </div>
    </footer>
  );
}
