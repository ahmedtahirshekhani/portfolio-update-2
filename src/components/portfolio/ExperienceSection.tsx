"use client";

import { experience } from "@/data/portfolio";
import Image from "next/image";
import SectionHeader from "./SectionHeader";

export default function ExperienceSection() {
  return (
    <section id="experience">
      <SectionHeader
        eyebrow="Experience"
        heading="Roles where I shipped and operated production software"
        description="Current work at Procter & Gamble, earlier platform engineering at Careem, and backend delivery at Al-Nafi."
      />

      <div className="space-y-5">
        {experience.map((job) => (
          <article key={`${job.company}-${job.period}`} className="surface-card p-6 md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))]">
                <Image
                  src={job.logo}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-[hsl(var(--foreground))]">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[hsl(var(--accent))]">
                      {job.company} · {job.employment}
                    </p>
                  </div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">{job.period}</p>
                </div>

                <p className="mt-4 text-base leading-7 text-[hsl(var(--muted-foreground))]">
                  {job.summary}
                </p>

                <ul className="mt-5 space-y-3">
                  {job.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-6 text-[hsl(var(--foreground))]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--accent))]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
