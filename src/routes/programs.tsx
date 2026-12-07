import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Users, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROGRAMS, SAMPLE_SCHEDULE } from "@/data/site-data";

const CATEGORIES = [
  "All Programs",
  "Corporate Team Building",
  "Leadership Workshops",
  "Staff Retreats",
  "Wellness & Engagement",
  "Youth & Institutions",
  "Customized Programs",
] as const;

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Corporate Training & Leadership Programs | Anthill Champions" },
      {
        name: "description",
        content:
          "Explore Anthill Champions corporate team building, leadership development workshops, staff retreats, employee wellness, and youth programs in Nairobi, Kenya.",
      },
      { property: "og:title", content: "Corporate Training & Leadership Programs | Anthill Champions" },
      {
        property: "og:description",
        content:
          "Find the right experiential program for your corporate team, NGO, SME, or learning institution.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Programs");

  const visiblePrograms =
    selectedCategory === "All Programs"
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <section className="bg-forest-deep py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Programs &amp; Workshops
            </p>
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
              Find the Right Program for Your Organization.
            </h1>
            <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Whether you are planning an energetic outdoor offsite, an executive coaching cohort, or a campus leadership seminar, every program is tailored to your goals.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter programs by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-11 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-cream/70 text-foreground hover:bg-secondary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePrograms.map((program) => (
              <article
                key={program.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-xs"
              >
                <div className="space-y-4">
                  <span className="inline-block rounded-md bg-secondary px-2.5 py-1 text-xs font-bold text-primary">
                    {program.category}
                  </span>
                  <h2 className="font-display text-xl font-bold text-foreground">
                    {program.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {program.objective}
                  </p>
                  <dl className="space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>
                        <strong className="text-foreground">Audience:</strong> {program.audience}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>
                        <strong className="text-foreground">Duration:</strong> {program.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>
                        <strong className="text-foreground">Format:</strong> {program.format}
                      </span>
                    </div>
                  </dl>
                </div>
                <div className="mt-6 pt-2">
                  <Button asChild variant="gold" size="default" className="w-full">
                    <Link to="/contact">
                      Enquire About This Program
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              Sample Experiential Team-Building Flow
            </h2>
            <p className="text-base text-muted-foreground">
              An inside look at how a typical Anthill Champions full-day engagement moves from high-energy bonding to concrete workplace action plans.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_SCHEDULE.map((item) => (
              <div key={item.session} className="rounded-xl border border-border bg-card p-6">
                <span className="font-display text-xs font-extrabold tracking-widest text-gold-deep uppercase">
                  {item.session}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-primary">
                  {item.activity}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}