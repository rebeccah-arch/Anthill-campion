import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Menu,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowRight,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CONTACT_INFO } from "@/data/site-data";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Programs", to: "/programs" },
  { label: "Resources", to: "/resources" },
  { label: "Contact", to: "/contact" },
] as const;

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: CONTACT_INFO.socials.linkedin, icon: Linkedin },
  { label: "Facebook", href: CONTACT_INFO.socials.facebook, icon: Facebook },
  { label: "Instagram", href: CONTACT_INFO.socials.instagram, icon: Instagram },
  { label: "YouTube", href: CONTACT_INFO.socials.youtube, icon: Youtube },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Anthill Champions, I would like to enquire about a team experience or training program.",
  )}`;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <img
              src="/anthill-mindframes-logo.png"
              alt="The Anthill Mindframes"
              className="h-12 w-auto max-w-[190px] object-contain sm:h-14"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-primary font-semibold" }}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary/70 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{CONTACT_INFO.phoneLocal}</span>
            </a>
            <Button asChild variant="gold" size="default">
              <Link to="/contact">Plan Your Team Experience</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
              <Link to="/contact">Book Now</Link>
            </Button>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open navigation menu" className="h-11 w-11">
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-background">
                <SheetHeader className="text-left">
                  <SheetTitle>
                    <img
                      src="/anthill-mindframes-logo.png"
                      alt="The Anthill Mindframes"
                      className="h-12 w-auto max-w-[190px] object-contain"
                    />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      activeOptions={{ exact: item.to === "/" }}
                      activeProps={{ className: "bg-secondary text-primary font-semibold" }}
                      className="flex min-h-11 items-center rounded-md px-3 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
                  <Button asChild variant="gold" size="lg" onClick={() => setMobileOpen(false)}>
                    <Link to="/contact">
                      Plan Your Team Experience
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={CONTACT_INFO.phoneHref}>
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call {CONTACT_INFO.phoneLocal}
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="bg-forest-deep text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="inline-flex rounded-md bg-white p-1.5">
                <img
                  src="/anthill-mindframes-logo.png"
                  alt="The Anthill Mindframes"
                  className="h-12 w-auto max-w-[190px] object-contain"
                />
              </div>
              <p className="text-sm leading-relaxed text-primary-foreground/80">
                {CONTACT_INFO.tagline} Organizational development, team building, and leadership coaching across East Africa.
              </p>
            </div>

            <div>
              <h2 className="font-display text-sm font-bold tracking-wider text-gold uppercase">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-primary-foreground/80 transition-colors hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-sm font-bold tracking-wider text-gold uppercase">
                Contact Us
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-2.5 transition-colors hover:text-gold"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-gold"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-sm font-bold tracking-wider text-gold uppercase">
                Let&apos;s Start a Conversation
              </h2>
              <p className="text-sm text-primary-foreground/80">
                Ready to strengthen your team, leaders, or workplace culture?
              </p>
              <Button asChild variant="gold" size="lg" className="w-full">
                <Link to="/contact">Request a Proposal</Link>
              </Button>
              <nav aria-label="Follow us on social media" className="flex gap-3 pt-1">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit us on ${label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/25 text-primary-foreground/80 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/70 sm:flex-row">
            <p>© {new Date().getFullYear()} {CONTACT_INFO.companyName} All rights reserved.</p>
            <p>Privacy notice: Enquiry details are used solely to respond to your consultation request.</p>
            <p>
              Designed by <span className="font-semibold text-gold">rebeccah-arch</span>
            </p>
          </div>
        </div>
      </footer>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to Our Team on WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">Talk to Our Team</span>
      </a>
    </div>
  );
}