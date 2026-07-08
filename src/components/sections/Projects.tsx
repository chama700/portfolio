import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, FolderGit2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { PROJECTS, type Project } from "@/data/portfolio";

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={cardVariants}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg dark:border-white/10 dark:bg-brand-900/50"
    >
      {/* Cover */}
      <div
        className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.accent}`}
      >
        <div className="absolute inset-0 bg-grid-light bg-[size:28px_28px] opacity-20" />
        <div className="absolute inset-0 grid place-items-center">
          <FolderGit2
            className="h-14 w-14 text-white/80 transition-transform duration-500 group-hover:scale-110"
            aria-hidden
          />
        </div>
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800 backdrop-blur">
            {project.category}
          </span>
        </div>
        {project.featured && (
          <div className="absolute right-4 top-4">
            <span className="rounded-full bg-brand-900/70 px-3 py-1 text-xs font-semibold text-sky-100 backdrop-blur">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold text-brand-900 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-600/90 dark:text-sky-100/70">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t} variant="soft">
              {t}
            </Badge>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-brand-100 pt-4 dark:border-white/10">
          <a
            href={project.repoUrl ?? "#"}
            target={project.repoUrl ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 transition-colors hover:text-brand-900 dark:text-sky-200 dark:hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden />
            Code
          </a>
          <a
            href={project.liveUrl ?? "#"}
            target={project.liveUrl ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 transition-colors hover:text-brand-900 dark:text-sky-200 dark:hover:text-white"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Live Demo
          </a>
          <ArrowUpRight
            className="ml-auto h-5 w-5 text-brand-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600 dark:text-white/30 dark:group-hover:text-sky-200"
            aria-hidden
          />
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work & experiments"
        description="A mix of enterprise e-commerce delivery, academic projects and personal builds across the full stack. Live demos and source will be linked as they go public."
      />

      <StaggerGroup
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.08}
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </StaggerGroup>
    </Section>
  );
}
