"use client";

import { profile } from "@/data/portfolio";
import emailjs from "@emailjs/browser";
import { Icon } from "@iconify/react";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (
        !serviceId ||
        !templateId ||
        !publicKey ||
        serviceId.startsWith("YOUR_") ||
        templateId.startsWith("YOUR_") ||
        publicKey.startsWith("YOUR_")
      ) {
        throw new Error("EmailJS is not configured");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: `Message from ${formData.name} (${formData.email}):\n\n${formData.message}`,
          to_email: profile.email,
        },
        publicKey
      );

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact">
      <SectionHeader
        eyebrow="Contact"
        heading="Let’s talk about the next engineering role or project"
        description="The fastest path is email. You can also send a short note with the form."
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="surface-card p-6">
          <h3 className="text-lg font-semibold">Direct contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <p className="text-[hsl(var(--muted-foreground))]">Email</p>
              <a className="font-medium hover:text-[hsl(var(--accent))]" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <p className="text-[hsl(var(--muted-foreground))]">Phone</p>
              <a className="font-medium hover:text-[hsl(var(--accent))]" href={profile.phoneHref}>
                {profile.phone}
              </a>
            </li>
            <li>
              <p className="text-[hsl(var(--muted-foreground))]">Location</p>
              <p className="font-medium">{profile.location}</p>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
              LinkedIn
            </a>
            <a href={profile.cvPath} className="btn-primary">
              Download CV
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="surface-card space-y-5 p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-medium">
              Name
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="mt-2 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm font-medium">
              Email
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="mt-2 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                placeholder="you@company.com"
              />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Message
            <textarea
              name="message"
              required
              rows={6}
              value={formData.message}
              onChange={handleInputChange}
              className="mt-2 w-full resize-none rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
              placeholder="A short note about the role, team, or project."
            />
          </label>
          <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
            {isSubmitting ? (
              <>
                <Icon icon="solar:refresh-linear" className="animate-spin" width={16} height={16} />
                Sending
              </>
            ) : (
              "Send message"
            )}
          </button>

          {submitStatus === "success" ? (
            <p className="text-sm text-emerald-600 dark:text-emerald-400" role="status">
              Message sent. I will get back to you soon.
            </p>
          ) : null}
          {submitStatus === "error" ? (
            <p className="text-sm text-red-600 dark:text-red-400" role="alert">
              The form could not send. Please email {profile.email} directly.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
