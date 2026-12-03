import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, Sparkles } from "lucide-react";

import abacusImg from "@/assets/activity-abacus.webp.asset.json";
import handwritingImg from "@/assets/activity-handwriting.webp.asset.json";
import mathsImg from "@/assets/activity-maths.webp.asset.json";
import pronunciationImg from "@/assets/activity-pronunciation.webp.asset.json";
import puzzlesImg from "@/assets/activity-puzzles.webp.asset.json";
import rubiksImg from "@/assets/activity-rubiks.webp.asset.json";
import logo from "@/assets/wittywhiz-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "WittyWhiz Mind Gym — Brain Upliftment",
      "A focused practice space for maths, abacus, language, handwriting, pronunciation and puzzles through short, age-appropriate activities.",
    ),
  }),
  component: Index,
});

const SKILLS = [
  { name: "Abacus", text: "Number sense and focus.", image: abacusImg.url },
  { name: "Maths", text: "Accuracy and problem solving.", image: mathsImg.url },
  { name: "Puzzles", text: "Logic and patience.", image: puzzlesImg.url },
  { name: "Rubik Cube", text: "Patterns and spatial skill.", image: rubiksImg.url },
  { name: "Handwriting", text: "Neat expression.", image: handwritingImg.url },
  { name: "Pronunciation", text: "Clear speech practice.", image: pronunciationImg.url },
] as const;

const CALLOUTS = [
  { label: "Focus", dot: "bg-skill-maths", pos: "left-0 top-2 md:top-6" },
  { label: "Memory", dot: "bg-skill-puzzles", pos: "right-0 top-10 md:top-16" },
  { label: "Confidence", dot: "bg-skill-abacus", pos: "left-0 bottom-12 md:bottom-16" },
  { label: "Creativity", dot: "bg-skill-rubik", pos: "right-0 bottom-4 md:bottom-8" },
] as const;

const LIBRARY = [
  {
    to: "/lessons",
    title: "Lessons",
    text: "Sample sessions for maths, abacus, writing, speech, and puzzles.",
  },
  {
    to: "/guide",
    title: "Weekly guide",
    text: "A simple rhythm for short daily practice at home or after class.",
  },
  {
    to: "/faq",
    title: "FAQ",
    text: "Plain answers for parents about age groups, format, and support.",
  },
] as const;

function Index() {
  return (
    <>
      <section className="page-shell grid items-center gap-10 pt-8 pb-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-12">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-display text-sm font-bold text-brand shadow-soft">
            <Sparkles className="size-4 shrink-0" />
            Mind Gym for Growing Students
          </p>
          <h1 className="mt-5 text-[3.25rem] leading-[0.95] font-extrabold text-foreground sm:text-7xl">
            WittyWhiz
            <br />
            Mind Gym
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            A focused practice space for{" "}
            <strong className="font-bold text-foreground">
              maths, abacus, language, handwriting, pronunciation and puzzles
            </strong>{" "}
            through short, age-appropriate activities.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="cta" size="pill">
              <Link to="/contact">
                <ArrowRight />
                Connect to Mind Gym
              </Link>
            </Button>
            <Button asChild variant="pill" size="pill">
              <a href={PHONE_HREF}>
                <Phone />
                {PHONE_DISPLAY}
              </a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div className="bg-gradient-halo mx-6 rounded-[50%] border border-border px-6 py-8 shadow-soft md:mx-10 md:px-10">
            <img
              src={logo.url}
              alt="Brain Upliftment — Focus, Confidence, Concentration, Creativity. A brain-shaped tree above a meditating figure, with Abacus, Maths, Rubik Cube, Handwriting, Pronunciation and Puzzle Solving."
              width={500}
              height={500}
              fetchPriority="high"
              className="mx-auto aspect-square w-full max-w-sm object-contain"
            />
          </div>
          {CALLOUTS.map((c) => (
            <span
              key={c.label}
              className={`absolute ${c.pos} inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-display text-sm font-bold text-foreground shadow-soft md:text-base`}
            >
              <span className={`size-2.5 rounded-full ${c.dot}`} />
              {c.label}
            </span>
          ))}
        </div>
      </section>

      <section className="page-shell grid gap-4 py-4 md:grid-cols-3">
        <article className="surface-card p-5">
          <h2 className="text-lg font-bold text-foreground">Original learning purpose</h2>
          <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
            Student enrichment, not copied or auto-generated filler.
          </p>
        </article>
        <article className="surface-card p-5">
          <h2 className="text-lg font-bold text-foreground">Clear for parents</h2>
          <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
            Simple program scope, contact details and responsible claims.
          </p>
        </article>
        <article className="surface-card p-5">
          <h2 className="text-lg font-bold text-foreground">Ads and privacy</h2>
          <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
            Privacy matters. We use the contact details you share only to respond to your enquiry.{" "}
            <Link to="/privacy" className="font-bold text-foreground underline underline-offset-4">
              Read our privacy notice
            </Link>
            .
          </p>
        </article>
      </section>

      <section
        aria-label="Practice skills"
        className="page-shell grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SKILLS.map((s) => (
          <article key={s.name} className="surface-card overflow-hidden">
            <img
              src={s.image}
              alt={`${s.name} learning illustration`}
              width={800}
              height={800}
              loading="lazy"
              className="aspect-[2/1] w-full border-b border-border object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl leading-tight font-bold text-foreground">{s.name}</h3>
              <p className="mt-0.5 text-[0.95rem] text-muted-foreground">{s.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="page-shell py-4">
        <div className="surface-card grid gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">
              Publisher content
            </p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">
              Read the actual learning library.
            </h2>
            <p className="mt-2 text-[0.95rem] text-muted-foreground">
              Browse short lessons, a weekly practice guide, and parent-friendly answers before you
              reach for the ads.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {LIBRARY.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary hover:bg-accent"
              >
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
