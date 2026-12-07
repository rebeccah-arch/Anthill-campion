import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RESOURCE_ARTICLES } from "@/data/site-data";

type Article = (typeof RESOURCE_ARTICLES)[number];

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Workplace Culture & Leadership Insights | Anthill Champions" },
      {
        name: "description",
        content:
          "Practical articles and insights on employee engagement, corporate team building, leadership in African workplaces, and organizational culture.",
      },
      { property: "og:title", content: "Workplace Culture & Leadership Insights | Anthill Champions" },
      {
        property: "og:description",
        content:
          "Actionable guides for HR professionals, executives, and team leaders across East Africa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  return (
    <div>
      <section className="bg-forest-deep py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Resources &amp; Insights
            </p>
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
              Workplace Culture &amp; Leadership Insights.
            </h1>
            <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Practical ideas from our facilitators on employee engagement, team communication, leadership coaching, and building resilient organizations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESOURCE_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-bold tracking-wider text-gold-deep uppercase">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-primary">{article.title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                </div>
                <div className="mt-6 border-t border-border pt-4">
                  <Button
                    variant="link"
                    className="h-auto p-0 font-semibold text-primary"
                    onClick={() => setActiveArticle(article)}
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Read article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={Boolean(activeArticle)} onOpenChange={(open) => !open && setActiveArticle(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          {activeArticle && (
            <>
              <DialogHeader>
                <p className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                  {activeArticle.category} · {activeArticle.readTime}
                </p>
                <DialogTitle className="font-display text-2xl font-extrabold text-primary">
                  {activeArticle.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {activeArticle.excerpt}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground">
                {activeArticle.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs text-muted-foreground">
                  Want to explore this topic with your team?
                </span>
                <Button asChild variant="gold" size="default" onClick={() => setActiveArticle(null)}>
                  <Link to="/contact">Book a Consultation</Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}