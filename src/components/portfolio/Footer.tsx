import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))]">
      <div className="container-page flex flex-col gap-3 py-8 text-sm text-[hsl(var(--muted-foreground))] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex flex-wrap gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-[hsl(var(--foreground))]">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[hsl(var(--foreground))]">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-[hsl(var(--foreground))]">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
