"use client";

import { highlights, profile } from "@/data/portfolio";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";

const socials = [
  { href: profile.github, label: "GitHub", icon: "simple-icons:github" },
  { href: profile.linkedin, label: "LinkedIn", icon: "simple-icons:linkedin" },
  { href: `mailto:${profile.email}`, label: "Email", icon: "solar:letter-linear" },
];

export default function HeroSection() {
  return (
    <section id="top" className="border-b border-[hsl(var(--border))]">
      <div className="container-page grid items-center gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1 text-sm text-[hsl(var(--muted-foreground))]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[hsl(var(--foreground))] sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-[hsl(var(--accent))] md:text-2xl">
            {profile.title}
            <span className="text-[hsl(var(--muted-foreground))]"> · {profile.headline}</span>
          </p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[hsl(var(--muted-foreground))] md:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View projects
            </a>
            <a href="#contact" className="btn-secondary">
              Contact
            </a>
            <a href={profile.cvPath} className="btn-secondary">
              Download CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[hsl(var(--muted-foreground))]">
            <span className="inline-flex items-center gap-2">
              <Icon icon="solar:map-point-linear" width={16} height={16} />
              {profile.location}
            </span>
            <div className="flex items-center gap-2">
              {socials.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] transition hover:bg-[hsl(var(--muted))]"
                  aria-label={item.label}
                >
                  <Icon icon={item.icon} width={18} height={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="surface-card overflow-hidden p-3">
            <Image
              src="/ahmed_pic.png"
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={640}
              className="aspect-square w-full rounded-xl object-cover"
              priority
            />
            <div className="px-2 py-4">
              <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
                {profile.title}
              </p>
              <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                M.Sc. High Integrity Systems · Frankfurt UAS
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/0.6)]">
        <div className="container-page grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label}>
              <p className="text-lg font-semibold text-[hsl(var(--foreground))]">{item.value}</p>
              <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
