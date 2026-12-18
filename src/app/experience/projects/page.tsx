import type { Metadata } from "next";
import { ExperienceSectionNav } from "../../../components/ExperienceSectionNav";
import { ExpandableText } from "../../../components/ExpandableText";
import { db } from "../../../lib/db";
import { parseDescription } from "../../../lib/experienceDescription";

const pageDescription =
  "A selection of projects I've built — what they do, the technologies behind them, and where to find the code.";

export const metadata: Metadata = {
  title: "Projects",
  description: pageDescription,
  openGraph: {
    title: "Projects | Joanna Jurasz",
    description: pageDescription,
    url: "/experience/projects",
    images: [
      { url: "/og-image.png", alt: "Joanna Jurasz — Fullstack Developer" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Joanna Jurasz",
    description: pageDescription,
    images: ["/og-image.png"],
  },
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

const ProjectsPage = async () => {
  const projects = await db.project.findMany({
    orderBy: { orderIndex: "asc" },
  });

  const anchorItems = projects.map((p) => ({
    id: slugify(p.title),
    label: p.title,
  }));

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
      <ExperienceSectionNav anchorItems={anchorItems} />
      <div className="min-w-0 flex-1">
        <h2 className="text-foreground text-2xl font-semibold">Projects</h2>
        <div className="mt-8 space-y-10">
          {projects.length === 0 && (
            <p className="text-muted">No projects yet.</p>
          )}
          {projects.map((project) => {
            const description = parseDescription(project.description);
            const technologies = project.technologies
              ? project.technologies
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean)
              : [];
            return (
              <section
                key={project.id}
                id={slugify(project.title)}
                className="border-border scroll-mt-24 rounded-lg border p-6"
              >
                <h3 className="text-foreground text-xl font-semibold">
                  {project.title}
                </h3>
                {description && (
                  <div className="text-muted mt-3 leading-7">
                    <ExpandableText>
                      {description.summary && <p>{description.summary}</p>}
                      {description.highlights.length > 0 && (
                        <ul className="mt-3 list-disc space-y-1 pl-5">
                          {description.highlights.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      )}
                    </ExpandableText>
                  </div>
                )}
                {technologies.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-surface text-foreground rounded-full px-3 py-1 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {(project.liveUrl || project.repoUrl) && (
                  <div className="mt-6 flex gap-4 text-sm font-medium">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-foreground transition-colors"
                      >
                        Check it yourself →
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-foreground transition-colors"
                      >
                        Source code →
                      </a>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
