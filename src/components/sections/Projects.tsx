"use client";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { projects } from "@/data/projects";
import { useT } from "@/i18n/LocaleContext";
import { ExternalLink, Github } from "lucide-react";

const PROJECT_KEYS = {
  travelmind: "travelmind",
  "aura-retinal": "aura",
  "bookings-tickets": "bookings",
} as const;

type ProjectKey = keyof typeof PROJECT_KEYS;

export function Projects() {
  const t = useT();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index={t.sections.projects.index}
          label={t.sections.projects.label}
          title={t.sections.projects.title}
          description={t.sections.projects.description}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featured
              dictKey={PROJECT_KEYS[project.id as ProjectKey]}
            />
          ))}
        </div>

        {others.length > 0 && (
          <>
            <h3 className="mt-16 mb-6 font-mono text-xs tracking-widest text-muted uppercase">
              {t.sections.projects.otherProjects}
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {others.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  dictKey={PROJECT_KEYS[project.id as ProjectKey]}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
  featured?: boolean;
  dictKey?: string;
}

function ProjectCard({ project, index, featured, dictKey }: ProjectCardProps) {
  const t = useT();
  const localized = dictKey
    ? t.projectsData[dictKey as keyof typeof t.projectsData]
    : undefined;

  return (
    <SpotlightCard
      delay={index * 0.09}
      className={`group flex flex-col p-6 ${featured ? "md:col-span-1" : ""}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-widest text-accent uppercase">
          {featured ? t.sections.projects.featured : t.sections.projects.repo}
        </span>
        <span className="font-mono text-[10px] text-muted/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-white">
        {localized?.title ?? project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {localized?.description ?? project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/8 bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:border-white/15 group-hover:text-foreground/85"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-5 flex gap-3 pt-1">
        {project.github && (
          <Button
            href={project.github}
            variant="outline"
            external
            className="px-3 py-1.5 text-xs"
          >
            <Github size={14} />
            {t.sections.projects.code}
          </Button>
        )}
        {project.demo && (
          <Button
            href={project.demo}
            variant="ghost"
            external
            className="px-3 py-1.5 text-xs"
          >
            <ExternalLink size={14} />
            {t.sections.projects.demo}
          </Button>
        )}
      </div>
    </SpotlightCard>
  );
}
