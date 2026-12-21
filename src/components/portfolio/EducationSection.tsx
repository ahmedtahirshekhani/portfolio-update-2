"use client";

import { education, honors, publication } from "@/data/portfolio";
import { Icon } from "@iconify/react";
import Link from "next/link";
import SectionHeader from "./SectionHeader";

export default function EducationSection() {
  return (
    <section id="education">
      <SectionHeader
        eyebrow="Education"
        heading="Academic background and recognition"
        description="Graduate study in Frankfurt, undergraduate computer science at LUMS, and related research."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((item) => (
          <article key={item.school} className="surface-card p-6">
            <p className="text-sm text-[hsl(var(--muted-foreground))]">{item.period}</p>
            <h3 className="mt-2 text-xl font-semibold text-[hsl(var(--foreground))]">
              {item.school}
            </h3>
            <p className="mt-2 font-medium text-[hsl(var(--accent))]">{item.degree}</p>
            <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              {item.detail}
            </p>
            <p className="mt-3 text-sm leading-6 text-[hsl(var(--foreground))]">
              Coursework: {item.coursework}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {honors.map((honor) => (
          <article key={honor.title} className="surface-card p-6">
            <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">{honor.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              {honor.detail}
            </p>
          </article>
        ))}
      </div>

      <article className="surface-card mt-5 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--accent))]">
          Publication
        </p>
        <h3 className="mt-2 text-lg font-semibold text-[hsl(var(--foreground))]">
          {publication.title}
        </h3>
        <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
          {publication.venue} · {publication.affiliations}
        </p>
        <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
          {publication.authors}
        </p>
        <Link
          href={publication.href}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--accent))]"
        >
          Read on SSRN
          <Icon icon="solar:arrow-right-up-linear" width={16} height={16} />
        </Link>
      </article>
    </section>
  );
}
