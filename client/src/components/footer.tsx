import { useState } from "react";
import { Link } from "wouter";
import { Bus, MapPin, Phone, Mail, Shield, Headphones, ChevronDown, ChevronUp } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  company: {
    label: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  support: {
    label: "Support",
    links: [
      { label: "Help / FAQ", href: "/help" },
      { label: "Track PNR", href: "/track" },
      { label: "Cancel Booking", href: "/cancel" },
      { label: "Refund Policy", href: "/help" },
    ],
  },
  services: {
    label: "Services",
    links: [
      { label: "Bus Tracking", href: "/bus-tracking" },
      { label: "Bus Operators", href: "#" },
      { label: "Routes", href: "#" },
      { label: "Offers", href: "#" },
    ],
  },
  legal: {
    label: "Legal",
    links: [
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
};

function MobileAccordionSection({ label, links }: { label: string; links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b">
      <button
        className="w-full flex items-center justify-between py-3 text-sm font-semibold text-left"
        onClick={() => setOpen(!open)}
      >
        {label}
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      {open && (
        <ul className="pb-3 space-y-2 pl-1">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-8" data-testid="footer-section">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-10">
        {/* Brand + contact */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-6 md:mb-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Bus className="w-4 h-4 text-white" />
              </div>
              <span className="font-sans font-bold text-lg">BusBooking</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              India's trusted bus booking platform. Travel across 2500+ cities with comfort and safety.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span data-testid="text-footer-phone">1800-XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span data-testid="text-footer-email">support@busbooking.in</span>
              </div>
            </div>
          </div>

          {/* Desktop links grid */}
          <div className="hidden md:grid grid-cols-4 gap-8">
            {Object.values(footerLinks).map((section) => (
              <div key={section.label}>
                <h3 className="font-semibold text-sm mb-3">{section.label}</h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile accordion links */}
        <div className="md:hidden border-t">
          {Object.values(footerLinks).map((section) => (
            <MobileAccordionSection
              key={section.label}
              label={section.label}
              links={section.links}
            />
          ))}
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground text-center sm:text-left" data-testid="text-copyright">
            © 2024–2026 BusBooking. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Headphones className="h-3.5 w-3.5 text-primary" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
