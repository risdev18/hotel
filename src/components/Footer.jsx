import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS } from '../data/resortData';

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#183D32] text-[#F4F0E6]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F4F0E6]/15 pb-14 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-3xl font-light tracking-[0.28em] uppercase">
                AURELLE
              </span>
              <span className="mt-1.5 text-[10px] tracking-[0.34em] text-[#B89B70] uppercase">
                Island Sanctuary
              </span>
            </div>
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed font-light text-[#F4F0E6]/75">
              An intimate tropical island sanctuary crafted around quiet
              architecture, restorative wellness, and the unhurried beauty of
              the Indian Ocean.
            </p>

            <div className="mt-7 flex items-center gap-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#home');
                }}
                aria-label="Aurelle Instagram (Portfolio Demo)"
                className="flex h-9 w-9 items-center justify-center border border-[#F4F0E6]/20 text-[#F4F0E6]/80 transition-colors hover:border-[#B89B70] hover:text-[#B89B70]"
              >
                <InstagramIcon />
              </a>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#home');
                }}
                aria-label="Aurelle Facebook (Portfolio Demo)"
                className="flex h-9 w-9 items-center justify-center border border-[#F4F0E6]/20 text-[#F4F0E6]/80 transition-colors hover:border-[#B89B70] hover:text-[#B89B70]"
              >
                <FacebookIcon />
              </a>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#home');
                }}
                aria-label="Aurelle Website (Portfolio Demo)"
                className="flex h-9 w-9 items-center justify-center border border-[#F4F0E6]/20 text-[#F4F0E6]/80 transition-colors hover:border-[#B89B70] hover:text-[#B89B70]"
              >
                <Globe className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.25em] text-[#B89B70] uppercase">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="font-sans text-sm font-light text-[#F4F0E6]/80 transition-colors hover:text-[#B89B70]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fictional Demonstration Contact Information */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-medium tracking-[0.25em] text-[#B89B70] uppercase">
              Concierge &amp; Enquiries
            </h3>
            <ul className="mt-5 space-y-4 font-sans text-sm font-light text-[#F4F0E6]/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B70]" strokeWidth={1.5} />
                <span>
                  Aurelle Private Island, South Coral Atoll
                  <br />
                  <span className="text-xs text-[#F4F0E6]/55">
                    (Fictional Portfolio Location)
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#B89B70]" strokeWidth={1.5} />
                <span>+91 00 4000 8820 (Demo)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#B89B70]" strokeWidth={1.5} />
                <span>concierge@aurelle-sanctuary.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-xs font-light tracking-wider text-[#F4F0E6]/55 sm:flex-row sm:text-left">
          <p>&copy; {CURRENT_YEAR} AURELLE Sanctuary. All rights reserved.</p>
          <p>
            Portfolio Demonstration Project — Fictional Resort &amp; Non-Transactional UI
          </p>
        </div>
      </div>
    </footer>
  );
}
