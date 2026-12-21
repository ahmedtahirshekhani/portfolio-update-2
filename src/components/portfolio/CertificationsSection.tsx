"use client";

import { certifications } from "@/data/portfolio";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import SectionHeader from "./SectionHeader";

export default function CertificationsSection() {
  const [selected, setSelected] = useState<(typeof certifications)[number] | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <section id="certifications">
        <SectionHeader
          eyebrow="Certifications"
          heading="Credentials that support the engineering work"
          description="Language and technical credentials. Select a card to view the original document."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => (
            <button
              key={cert.title}
              type="button"
              onClick={() => setSelected(cert)}
              className="surface-card p-5 text-left transition hover:border-[hsl(var(--accent)/0.45)]"
            >
              <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{cert.title}</p>
              <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">{cert.provider}</p>
              <p className="mt-4 text-xs font-medium text-[hsl(var(--accent))]">View certificate</p>
            </button>
          ))}
        </div>
      </section>

      {selected ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-title"
        >
          <div
            className="surface-card max-h-[90vh] w-full max-w-3xl overflow-auto p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 id="certificate-title" className="text-lg font-semibold">
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                  {selected.provider} · {selected.issued}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--border))]"
                aria-label="Close certificate preview"
              >
                <Icon icon="solar:close-linear" width={18} height={18} />
              </button>
            </div>
            <Image
              src={selected.preview}
              alt={selected.title}
              width={1200}
              height={850}
              className="h-auto w-full rounded-xl border border-[hsl(var(--border))]"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
