"use client";

import { projects } from "@/data/portfolio";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

export default function ProjectsSection() {
  const [openTitle, setOpenTitle] = useState<string | null>(projects[0]?.title ?? null);

  return (
    <section id="projects">
      <SectionHeader
        eyebrow="Projects"
        heading="Selected engineering work"
        description="Product, research, distributed systems, backend, mobile, and embedded projects drawn from recent work and study."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => {
          const open = openTitle === project.title;
          return (
            <article
              key={project.title}
              className={`surface-card flex flex-col p-6 ${project.featured ? "lg:col-span-1" : ""}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--accent))]">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[hsl(var(--foreground))]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                    {project.subtitle}
                  </p>
                </div>
                {project.live ? (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]"
                    aria-label={`Open ${project.title}`}
                  >
                    <Icon icon="solar:arrow-right-up-linear" width={18} height={18} />
                  </Link>
                ) : null}
              </div>

              <p className="mt-4 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-[hsl(var(--accent))]"
                aria-expanded={open}
                onClick={() => setOpenTitle(open ? null : project.title)}
              >
                {open ? "Hide details" : "Show details"}
                <Icon
                  icon={open ? "solar:alt-arrow-up-linear" : "solar:alt-arrow-down-linear"}
                  width={16}
                  height={16}
                />
              </button>

              {open ? (
                <ul className="mt-4 space-y-3 border-t border-[hsl(var(--border))] pt-4">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-6 text-[hsl(var(--foreground))]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--accent))]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
