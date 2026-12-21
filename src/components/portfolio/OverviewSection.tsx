"use client";

import { profile } from "@/data/portfolio";
import { Icon } from "@iconify/react";
import SectionHeader from "./SectionHeader";

export default function OverviewSection() {
  return (
    <section id="about">
      <SectionHeader
        eyebrow="About"
        heading="Engineering production systems that stay reliable after launch"
        description="A concise view of the work, education, and working style behind the resume."
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="surface-card p-6 md:p-8">
          <div className="space-y-4 text-base leading-7 text-[hsl(var(--muted-foreground))]">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="surface-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[hsl(var(--muted-foreground))]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a className="hover:text-[hsl(var(--accent))]" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a className="hover:text-[hsl(var(--accent))]" href={profile.phoneHref}>
                  {profile.phone}
                </a>
              </li>
              <li>{profile.location}</li>
            </ul>
          </div>

          <div className="surface-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[hsl(var(--muted-foreground))]">
              Languages
            </h3>
            <ul className="mt-4 space-y-3">
              {profile.languages.map((language) => (
                <li key={language.name} className="flex items-start justify-between gap-4 text-sm">
                  <span className="font-medium text-[hsl(var(--foreground))]">{language.name}</span>
                  <span className="text-right text-[hsl(var(--muted-foreground))]">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-6">
            <div className="flex items-start gap-3">
              <Icon icon="solar:case-linear" className="mt-0.5 text-[hsl(var(--accent))]" width={18} height={18} />
              <p className="text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                Currently a working student at Procter & Gamble, based in Frankfurt and available for software engineering conversations.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
