import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Target, Eye, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TEAM_PROFILES } from "@/data/site-data";
import outdoorActivityImg from "@/assets/outdoor-activity.jpg";
import heroTeamImg from "@/assets/hero-team.jpg";

const CORE_VALUES = [
  {
    title: "Teamwork",
    description:
      "We believe collective energy, diverse perspectives, and mutual trust outperform isolated individual effort every time.",
  },
  {
    title: "Excellence",
    description:
      "From pre-engagement discovery to post-session recommendations, we execute every detail with discipline and care.",
  },
  {
    title: "Fun",
    description:
      "People learn fastest and open up most authentically when experiences are energetic, memorable, and genuinely enjoyable.",
  },
] as const;

const CAPABILITY_PILLARS = [
  "Superior results through the practical simplicity of our Systems Thinking approach.",
  "Competent knowledge, skills, materials, and methodology transferred to your staff for continuous self-assessment.",
  "Greater value for your investment by working with seasoned consultants with deep corporate world experience.",
  "A coaching approach that builds ownership and practical action points suited to your current organizational realities.",
  "Engagements delivered by a dedicated team of competent facilitators from Anthill Champions Limited.",
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Anthill Champions | People Development Experts" },
      {
        name: "description",
        content:
          "Meet Anthill Champions Ltd. in Nairobi, Kenya — seasoned organizational development consultants, coaches, and team-building facilitators.",
      },
      { property: "og:title", content: "About Anthill Champions | People Development Experts" },
      {
        property: "og:description",
        content:
          "People Are the Heart of Every Successful Organization. Learn about our mission, vision, values, and leadership team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="bg-forest-deep py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
           
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
              People Are the Heart of Every Successful Organization.
            </h1>
            <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Anthill Champions Limited is a qualified and passionate team of seasoned consultants and coaches focused on creating value and memorable experiences through team building, experiential training, and leadership coaching.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <article className="flex aspect-4/3 flex-col justify-center rounded-2xl border border-border bg-cream p-6 sm:p-10">
              <Eye className="h-6 w-6 text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-display text-2xl font-bold text-primary">Our Vision</h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                

To become a leading force in employee engagement,
team building, experiential learning, and coaching.
Inspiring stronger teams and exceptional leaders,
while building thriving organizations across Africa.
              </p>
            </article>
            <img
              src={outdoorActivityImg}
              alt="Participants smiling and working together in an Anthill Champions outdoor team-building activity"
              className="aspect-4/3 w-full rounded-2xl object-cover shadow-md"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <article className="flex aspect-4/3 flex-col justify-center rounded-2xl border border-border bg-cream p-6 sm:p-10">
              <Target className="h-6 w-6 text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-display text-2xl font-bold text-primary">Our Mission</h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            

To build effective and high-performing teams,
empowering individuals to grow and reach their potential.
Strengthening connections through meaningful experiences,
and helping organizations achieve lasting success.
              </p>
            </article>
            <img
              src={heroTeamImg}
              alt="A team working together during an Anthill Champions team-building exercise"
              className="aspect-4/3 w-full rounded-2xl object-cover shadow-md"
            />
          </div>

          <div className="space-y-6 border-t border-border pt-10">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              Our Capability Statement
            </h2>
            <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
              {CAPABILITY_PILLARS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-primary">Our Core Values</h2>
            <p className="text-base text-muted-foreground">
              Three principles that shape every workshop, retreat, and coaching conversation.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="rounded-xl border border-border bg-card p-6">
                <HeartHandshake className="h-6 w-6 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-primary">
              Leadership &amp; Facilitators
            </h2>
            <p className="text-base text-muted-foreground">
              Experienced coaches and facilitators combining corporate track records with internationally recognized certifications.
            </p>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {TEAM_PROFILES.map((member) => (
              <article
                key={member.name}
                className="rounded-2xl border border-border bg-cream/50 p-8"
              >
                <span className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                  {member.role}
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-primary">
                  {member.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {member.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5">
                  {member.credentials.map((cred) => (
                    <li key={cred} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-10">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Partner with Anthill Champions
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
              Tell us about your team and goals—we will craft a practical, engaging program tailored to your organization.
            </p>
            <div className="mt-6">
              <Button asChild variant="gold" size="xl">
                <Link to="/contact">
                  Request a Consultation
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