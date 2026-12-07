import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ENGAGEMENT_BENCHMARK,
  VERIFIED_CLIENTS,
  VERIFIED_TESTIMONIALS,
} from "@/data/site-data";
import retreatImg from "@/assets/corporate-retreat.jpg";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Our Client Success Stories | Anthill Champions" },
      {
        name: "description",
        content:
          "See how Anthill Champions partners with leading corporates, NGOs, and schools across Kenya and East Africa to build stronger teams.",
      },
      { property: "og:title", content: "Our Client Success Stories | Anthill Champions" },
      {
        property: "og:description",
        content: "Real Experiences. Stronger Teams. Meaningful Impact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ImpactPage,
});

function ImpactPage() {
  return (
    <div>
      <section className="bg-forest-deep py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Our Impact
            </p>
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
              Real Experiences. Stronger Teams. Meaningful Impact.
            </h1>
            <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              People judge your organization by their experience with your staff 90% of the time. We help teams bridge the engagement gap so internal culture drives external excellence.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              Why Employee Engagement Matters
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Drawing on global workforce research (Towers Perrin global survey of 90,000 employees across 18 countries), only 1 in 5 employees is fully engaged—leaving massive untapped performance inside most organizations.
            </p>
            <img
              src={retreatImg}
              alt="East African professionals collaborating outdoors during a staff strategy retreat"
              className="mt-4 aspect-4/3 w-full rounded-2xl object-cover shadow-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ENGAGEMENT_BENCHMARK.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-cream/70 p-6"
              >
                <div className="font-display text-4xl font-extrabold text-primary">
                  {stat.percent}
                </div>
                <div className="mt-1 font-display text-lg font-bold text-foreground">
                  {stat.label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              Verified Client Testimonials
            </h2>
            <p className="text-base text-muted-foreground">
              Authentic feedback shared by HR leaders, directors, and corporate teams we have served.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6"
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

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-primary">
            <Building2 className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Organizations We Have Partnered With
            </h2>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {VERIFIED_CLIENTS.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center rounded-lg border border-border bg-cream/50 px-4 py-4 text-center font-display text-sm font-bold text-foreground"
              >
                {client}
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-10">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Ready to Create Your Team&apos;s Next Breakthrough?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
              Share your objectives and team size—we will put together a tailored proposal for your organization.
            </p>
            <div className="mt-6">
              <Button asChild variant="gold" size="xl">
                <Link to="/contact">
                  Plan Your Team Experience
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}