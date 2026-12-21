"use client";

import { testimonials } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function TestimonialsSection() {
  return (
    <section id="recommendations">
      <SectionHeader
        eyebrow="Recommendations"
        heading="Notes from people I have worked with"
        description="Feedback from Careem colleagues and a product collaboration."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((item) => (
          <figure key={item.author} className="surface-card flex h-full flex-col p-6">
            <blockquote className="text-sm leading-7 text-[hsl(var(--foreground))]">
              “{item.content}”
            </blockquote>
            <figcaption className="mt-6 border-t border-[hsl(var(--border))] pt-4">
              <p className="font-semibold text-[hsl(var(--foreground))]">{item.author}</p>
              <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                {item.role} · {item.company}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
