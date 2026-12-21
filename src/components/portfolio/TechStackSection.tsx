"use client";

import { skillGroups } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function TechStackSection() {
  return (
    <section id="skills">
      <SectionHeader
        eyebrow="Skills"
        heading="Tools I use to design, ship, and operate software"
        description="Grouped by the work they support, from application code to production operations."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="surface-card p-6">
            <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
