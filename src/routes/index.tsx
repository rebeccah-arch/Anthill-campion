import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Quote, Users, Compass, Sparkles, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  APPROACH_STEPS,
  CORE_SERVICES,
  ENGAGEMENT_BENCHMARK,
  FAQS,
  PARTNER_ORGANIZATIONS,
  PROGRAMS,
  VERIFIED_TESTIMONIALS,
} from "@/data/site-data";
import heroTeamImg from "@/assets/hero-team.jpg";
import leadershipImg from "@/assets/leadership-coaching.jpg";
import retreatImg from "@/assets/corporate-retreat.jpg";

const SERVICE_ICONS = [Users, Compass, Sparkles, GraduationCap] as const;

const WHY_CHOOSE_ITEMS = [
  {
    title: "Superior Systems Thinking",
    description:
      "Practical, elegant simplicity that connects people-development activities directly to measurable organizational goals.",
  },
  {
    title: "Lasting Knowledge Transfer",
    description:
      "Competent skills, materials, and self-assessment tools transferred to your team for continuous improvement.",
  },
  {
    title: "Seasoned Corporate Experts",
    description:
      "15+ years of corporate, CX, HR, and ICF-aligned coaching experience across banking, telecoms, NGOs, and education.",
  },
  {
    title: "Ownership & Action Points",
    description:
      "Coaching and facilitation that build genuine buy-in and practical next steps easy to implement in your workplace.",
  },
] as const;

const AUDIENCES = [
  { name: "Corporates", detail: "Team building, CX transformation & executive leadership" },
  { name: "SMEs", detail: "Role clarity, growing-team alignment & manager coaching" },
  { name: "NGOs & Non-Profits", detail: "Distributed team motivation & collaborative culture" },
  { name: "Learning Institutions", detail: "Faculty strategy cascading & student leadership" },
  { name: "HR & People Leaders", detail: "Employee engagement, retention & workplace culture" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anthill Champions | Team Building & Leadership Development" },
      {
        name: "description",
        content:
          "Discover Anthill Champions, your partner for corporate team building, employee engagement, leadership coaching and organizational development in Nairobi, Kenya.",
      },
      { property: "og:title", content: "Anthill Champions | Team Building & Leadership Development" },
      {
        property: "og:description",
        content:
          "Stronger Teams. Inspired Leaders. Better Organizations. Partner with Anthill Champions in Nairobi, Kenya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-forest-deep text-primary-foreground">
        <img
          src={heroTeamImg}
          alt="East African corporate team collaborating outdoors during an Anthill Champions leadership experience"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl space-y-6">
           
            <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Stronger Teams. Inspired Leaders. Better Organizations.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
              We help organizations unlock their people&apos;s potential through engaging team-building experiences, leadership coaching, and employee development programs.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="gold" size="xl">
                <Link to="/contact">
                  Plan Your Team Experience
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
              Building stronger people, stronger teams, and stronger organizations.
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              At Anthill Champions, we believe every successful organization starts with people. More than an event company, we are your organizational development and people-performance partner across Kenya and East Africa.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Through customized team-building experiences, leadership coaching, employee engagement initiatives, and practical training, we help corporates, SMEs, NGOs, and learning institutions turn workplace relationships into measurable performance.
            </p>
            <div className="pt-2">
              <Button asChild variant="default" size="lg">
                <Link to="/about">
                  Meet Anthill Champions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src={leadershipImg}
              alt="Executive leadership facilitator leading a corporate strategy workshop in Nairobi"
              className="aspect-4/3 w-full rounded-2xl object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      {/* 3. Our Services */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
                Our Core Services
              </h2>
              <p className="text-base text-muted-foreground">
                Practical, high-energy solutions tailored to strengthen teamwork, leadership capability, and workplace culture.
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <Link to="/services">Explore Our Solutions</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index] ?? Users;
              return (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                  </div>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us & 5. Our Approach */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
                Why Choose Anthill Champions?
              </h2>
              <p className="text-base text-muted-foreground">
                Talent wins games, but teamwork wins championships. We blend energetic facilitation with disciplined organizational thinking.
              </p>
              <ul className="space-y-4 pt-2">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10">
                <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                  Our 4-Step Approach
                </h2>
                <p className="mt-2 text-sm text-primary-foreground/80">
                  Every engagement is customized around your strategic direction and people realities.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {APPROACH_STEPS.map((item) => (
                    <div key={item.step} className="space-y-2 border-t border-primary-foreground/20 pt-4">
                      <span className="font-display text-xs font-extrabold tracking-widest text-gold">
                        STEP {item.step}
                      </span>
                      <h3 className="font-display text-xl font-bold">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-primary-foreground/80">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="impact" className="bg-primary py-20 text-primary-foreground lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Our Impact
            </p>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Real Experiences. Stronger Teams. Meaningful Impact.
            </h2>
            <p className="text-base leading-relaxed text-primary-foreground/85">
              People judge your organization by their experience with your staff 90% of the time. We help teams bridge the engagement gap so internal culture drives external excellence.
            </p>
          </div>
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h3 className="font-display text-2xl font-extrabold">
                Why Employee Engagement Matters
              </h3>
              <p className="text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Drawing on global workforce research (Towers Perrin global survey of 90,000 employees across 18 countries), only 1 in 5 employees is fully engaged—leaving massive untapped performance inside most organizations.
              </p>
              <img
                src={retreatImg}
                alt="East African professionals collaborating outdoors during a staff strategy retreat"
                className="aspect-4/3 w-full rounded-2xl object-cover shadow-sm"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {ENGAGEMENT_BENCHMARK.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-xl border border-border bg-background p-6 text-foreground"
                >
                  <div className="font-display text-4xl font-extrabold text-primary">
                    {stat.percent}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold">{stat.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stat.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Industries & Verified Clients */}
      <section className="border-y border-border bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-extrabold text-primary sm:text-3xl">
              Organizations &amp; Sectors We Serve
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Trusted by leading corporates, financial institutions, NGOs, and schools across Kenya and East Africa.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {AUDIENCES.map((aud) => (
              <div key={aud.name} className="rounded-lg border border-border bg-card p-4">
                <h3 className="font-display text-base font-bold text-primary">{aud.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{aud.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Organizations We Have Partnered With
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {PARTNER_ORGANIZATIONS.map((partner) => {
                const logoUrl =
                  partner.logoUrl ??
                  (partner.website
                    ? `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(partner.website)}&sz=128`
                    : undefined);
                const cardClassName =
                  "flex min-h-32 flex-col items-center justify-center gap-3 rounded-lg border border-border bg-white px-4 py-5 text-center transition-colors";

                const content = (
                  <>
                    {logoUrl ? (
                      <img
                        src={logoUrl}
                        alt={`${partner.name} logo`}
                        className="h-14 w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        Logo unavailable
                      </span>
                    )}
                    <span className="font-display text-sm font-bold text-foreground">
                      {partner.name}
                    </span>
                  </>
                );

                return partner.website ? (
                  <a
                    key={partner.name}
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${partner.name} website (opens in a new tab)`}
                    className={`${cardClassName} hover:border-primary/40 hover:bg-cream/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={partner.name}
                    className={`${cardClassName} bg-cream/50`}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
                What Our Clients Say
              </h2>
              <p className="text-base text-muted-foreground">
                Verified feedback from HR directors, country directors, and teams we have facilitated.
              </p>
            </div>
            
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-border bg-cream/60 p-6"
              >
                <div className="space-y-4">
                  <Quote className="h-7 w-7 text-gold-deep" aria-hidden="true" />
                  <blockquote className="text-base leading-relaxed text-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <div className="font-display text-sm font-bold text-primary">{item.name}</div>
                  <div className="text-xs text-muted-foreground">{item.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Programs */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
                Featured Programs
              </h2>
              <p className="text-base text-muted-foreground">
                Structured workshops, retreats, and experiential modules built around real workplace outcomes.
              </p>
            </div>
            <Button asChild variant="default" size="lg">
              <Link to="/programs">Find the Right Program</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROGRAMS.slice(0, 3).map((program) => (
              <div
                key={program.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                    {program.category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-foreground">{program.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {program.objective}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span>{program.duration}</span>
                  <Link to="/contact" className="font-semibold text-primary hover:underline">
                    Enquire →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ Accordion */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-muted-foreground">
              Quick answers on booking, customization, team sizes, and regional delivery.
            </p>
          </div>
          <Accordion type="single" collapsible className="mt-10">
            {FAQS.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left font-display text-base font-bold text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Ready to Create Your Team&apos;s Next Breakthrough?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">
            Share your objectives and team size—we will put together a tailored proposal for your organization.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="xl">
              <Link to="/contact">
                Talk to Our Team
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <Link to="/programs">Browse Programs</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
