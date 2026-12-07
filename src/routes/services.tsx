import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Users, Compass, Sparkles, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CORE_SERVICES } from "@/data/site-data";
import heroTeamImg from "@/assets/hero-team.jpg";
import leadershipImg from "@/assets/leadership-coaching.jpg";
import retreatImg from "@/assets/corporate-retreat.jpg";
import outdoorImg from "@/assets/outdoor-activity.jpg";

const SERVICE_PHOTOS = [
  {
    src: outdoorImg,
    alt: "Team members engaged in an outdoor Anthill Champions team-building exercise",
  },
  {
    src: leadershipImg,
    alt: "Executive coach facilitating a leadership development session in Nairobi",
  },
  {
    src: retreatImg,
    alt: "Staff members collaborating during an outdoor employee engagement retreat",
  },
  {
    src: heroTeamImg,
    alt: "Corporate team participating in experiential training and development",
  },
] as const;

const SERVICE_ICONS = [Users, Compass, Sparkles, GraduationCap] as const;

const SPECIALIZED_MODULES = [
  {
    title: "Customer Care Training",
    tagline: "Customer care is not a department — it is an attitude.",
    description:
      "Equips front-line and internal staff to reflect your core values, sharpen communication across customer touch points, and deliver consistent service excellence.",
  },
  {
    title: "Attitude & Culture Change",
    tagline: "Learn, unlearn, and relearn for market relevance.",
    description:
      "Helps teams let go of outdated routines, adapt to changing business realities, and co-create the high-performance workplace culture your strategy demands.",
  },
  {
    title: "Sales Force Training",
    tagline: "Astute, customer-centric sales teams.",
    description:
      "Builds sales professionals who deeply understand customer needs, achieve sustainable revenue numbers, and strengthen long-term client relationships.",
  },
  {
    title: "Motivational & Inspirational Talks",
    tagline: "Flip perspectives and inject renewed meaning.",
    description:
      "Energizing keynotes covering perspective shifts, MBTI® self-awareness, work-life balance, and bridging multi-generational workplace habits.",
  },
] as const;

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Corporate Team Building & Employee Engagement Kenya | Anthill Champions" },
      {
        name: "description",
        content:
          "Explore Anthill Champions services in Nairobi, Kenya: corporate team building, leadership coaching, employee engagement, customer care, and experiential training.",
      },
      {
        property: "og:title",
        content: "Corporate Team Building & Employee Engagement Kenya | Anthill Champions",
      },
      {
        property: "og:description",
        content:
          "Customized team building, ICF-aligned leadership coaching, employee engagement, and practical training for East African organizations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div>
      <section className="bg-forest-deep py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
              Practical Solutions for Stronger Teams &amp; Leaders.
            </h1>
            <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Every engagement is designed around your organization&apos;s goals—blending experiential learning, leadership coaching, and measurable workplace outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {CORE_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Users;
            const photo = SERVICE_PHOTOS[index] ?? SERVICE_PHOTOS[0];
            const isReversed = index % 2 === 1;

            return (
              <article
                key={service.id}
                id={service.id}
                className="grid items-center gap-10 lg:grid-cols-12"
              >
                <div className={isReversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="aspect-4/3 w-full rounded-2xl object-cover shadow-md"
                  />
                </div>
                <div className={isReversed ? "space-y-5 lg:order-1 lg:col-span-6" : "space-y-5 lg:col-span-6"}>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-primary">
                    {service.title}
                  </h2>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {service.fullDescription}
                  </p>
                  <p className="text-sm text-foreground">
                    <span className="font-semibold text-primary">Ideal for:</span>{" "}
                    {service.targetAudience}
                  </p>

                  <div className="grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-xs font-bold tracking-wider text-gold-deep uppercase">
                        Delivery &amp; Activities
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.deliveryMethods.map((method) => (
                          <li key={method} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            <span>{method}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-display text-xs font-bold tracking-wider text-gold-deep uppercase">
                        Expected Outcomes
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button asChild variant="gold" size="lg">
                      <Link to="/contact">
                        Request a Proposal
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              Specialized Training &amp; Advisory Modules
            </h2>
            <p className="text-base text-muted-foreground">
              Focused capability programs that can be delivered standalone or integrated into your corporate retreat.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SPECIALIZED_MODULES.map((mod) => (
              <div key={mod.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-display text-xl font-bold text-primary">{mod.title}</h3>
                <p className="mt-1 text-xs font-semibold text-gold-deep">{mod.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="default" size="xl">
              <Link to="/contact">
                Let&apos;s Design a Program for Your Team
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}