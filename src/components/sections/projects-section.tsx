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
      className="scroll-mt-20 bg-brand-dark/[0.035] py-16 md:py-20"
      id="projects"
    >
      <Container>
        <div data-aos="fade-up">
          <SectionHeading eyebrow="Selected work" id="projects-heading" title="Projects" />
        </div>

        {projects.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-2">
            {projects.map((project, index) => (
              <article
                className="overflow-hidden border border-brand-dark/15 bg-brand-white"
                data-aos={index % 2 === 0 ? "fade-up" : "fade-left"}
                data-aos-delay={index % 3 * 80}
                key={project.id}
              >
                {project.image ? (
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-dark/10">
                    <Image
                      alt={project.image.alt}
                      className="object-cover"
                      fill
                      sizes={project.image.sizes ?? "(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"}
                      src={project.image.src}
                    />
                  </div>
                ) : null}
                <div className="p-5 sm:p-6">
                  <h3 className="type-subheading uppercase">
                    {project.title}
                  </h3>
                  {project.description ? (
                    <p className="type-body mt-3 text-brand-dark/70">{project.description}</p>
                  ) : null}
                  {project.location || project.year ? (
                    <p className="type-ui mt-4 font-semibold uppercase tracking-[0.08em] text-brand-dark/55">
                      {[project.location, project.year].filter(Boolean).join(" · ")}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-9 border-y border-brand-dark/15 py-6 sm:py-8" data-aos="fade-up">
            <div className="max-w-3xl">
              <FolderKanban aria-hidden="true" className="text-brand-orange" size={34} strokeWidth={1.5} />
              <p className="type-body mt-4 max-w-2xl text-brand-dark/70">
                {homepageMessages.projects}
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
