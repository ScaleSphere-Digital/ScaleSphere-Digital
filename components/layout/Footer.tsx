import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Mail, Phone, MapPin } from "lucide-react";

const services = [
  { label: "Web Design", href: "/services/web-design" },
  { label: "SEO", href: "/services/seo" },
  { label: "Social Media", href: "/services/social-media" },
  { label: "Cyber Security", href: "/services/cyber-security" },
  { label: "IT Support", href: "/services/it-support" },
  { label: "Branding", href: "/services/branding" },
];

const company = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Packages", href: "/packages" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-light border-t-2 border-dashed border-teal/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo + tagline */}
          <div className="lg:col-span-1">
            <Image
              src="/images/ScaleSphere_Full_Typography_T.png"
              alt="ScaleSphere Digital"
              width={200}
              height={60}
              className="h-14 w-auto mb-4"
            />
            <p className="text-blue-grey text-sm leading-relaxed mb-6">
              From visibility to scalability — integrated digital strategies that actually work.
            </p>
            <p className="text-teal text-xs font-semibold tracking-[0.2em] uppercase">
              Scale Beyond Limits
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide text-sm uppercase">
              Services
            </h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-blue-grey hover:text-teal text-sm transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide text-sm uppercase">
              Company
            </h3>
            <ul className="space-y-2">
              {company.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-blue-grey hover:text-teal text-sm transition-colors"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide text-sm uppercase">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-teal mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:hello@scalesphere.co.uk"
                  className="text-blue-grey hover:text-teal text-sm transition-colors"
                >
                  hello@scalesphere.co.uk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-teal mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+442071234567"
                  className="text-blue-grey hover:text-teal text-sm transition-colors"
                >
                  +44 (0)20 7123 4567
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-teal mt-0.5 flex-shrink-0" />
                <span className="text-blue-grey text-sm">London, United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-blue-grey text-xs">
            © {new Date().getFullYear()} ScaleSphere Digital Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { label: "LinkedIn", href: "https://linkedin.com" },
              { label: "Instagram", href: "https://instagram.com" },
              { label: "X / Twitter", href: "https://twitter.com" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-grey hover:text-teal transition-colors text-xs font-semibold flex items-center gap-1"
                aria-label={s.label}
              >
                {s.label} <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
