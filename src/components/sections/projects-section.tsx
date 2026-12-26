import Image from "next/image";
import { FolderKanban } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import type { Project } from "@/types/content";

interface ProjectsSectionProps {
  projects: readonly Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      aria-labelledby="projects-heading"
      className="section-space scroll-mt-20 bg-brand-dark/[0.035]"
      id="projects"
    >
      <Container>
        <div className="flex flex-col gap-4 border-b border-brand-dark/15 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionHeading eyebrow="Selected work" id="projects-heading" title="Projects" />
          </div>
          {projects.length > 0 ? (
            <p className="type-ui max-w-xl text-brand-dark/60 md:pb-1" data-aos="fade">
              {homepageMessages.projects}
            </p>
          ) : null}
        </div>

        {projects.length > 0 ? (
          <div className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-brand-dark/10 bg-brand-white" data-aos="fade-up" key={project.id}>
                {project.image ? (
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-dark/10">
                    <Image
                      alt={project.image.alt}
                      className="object-cover transition-transform duration-500 hover:scale-[1.025]"
                      fill
                      sizes={project.image.sizes ?? "(min-width: 1280px) 32vw, (min-width: 640px) 48vw, 100vw"}
                      src={project.image.src}
                    />
                    {project.image.caption ? (
                      <span className="type-ui absolute bottom-2 left-2 rounded-[var(--radius-badge)] bg-brand-dark/80 px-2 py-1 font-semibold text-brand-white">
                        {project.image.caption}
                      </span>
                    ) : null}
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    {project.category ? (
                      <span className="type-ui font-semibold uppercase tracking-[0.07em] text-brand-dark/55">{project.category}</span>
                    ) : <span />}
                    {project.status ? (
                      <span className="type-ui border-l-2 border-brand-orange pl-2 font-semibold uppercase tracking-[0.05em] text-brand-dark/60">{project.status}</span>
                    ) : null}
                  </div>
                  <h3 className="type-subheading mt-2 uppercase">{project.title}</h3>
                  {project.description ? (
                    <p className="type-ui mt-2 line-clamp-3 text-brand-dark/65">{project.description}</p>
                  ) : null}
                  {project.location || project.year ? (
                    <p className="type-ui mt-auto pt-4 font-semibold uppercase tracking-[0.06em] text-brand-dark/50">
                      {[project.location, project.year].filter(Boolean).join(" Â· ")}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-7 border-y border-brand-dark/15 py-6">
            <div className="max-w-3xl">
              <FolderKanban aria-hidden="true" className="text-brand-orange" size={30} strokeWidth={1.5} />
              <p className="type-body mt-4 max-w-2xl text-brand-dark/70" data-aos="fade">{homepageMessages.projects}</p>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}





