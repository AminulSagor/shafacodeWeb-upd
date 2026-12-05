import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getPublicProjectById } from "@/actions/projects/get-public-projects";
import ProjectCover from "@/components/portfolio/project-cover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

const delay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await getPublicProjectById(id);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary || project.description.slice(0, 160),
    alternates: { canonical: `/portfolio/${project.id}` },
  };
}

const contactHref = (contact: string) =>
  contact.includes("@") && !contact.startsWith("http")
    ? `mailto:${contact}`
    : contact;

const contactLabel = (contact: string) => {
  if (contact.includes("@") && !contact.startsWith("http")) return contact;
  try {
    return new URL(contact).hostname.replace(/^www\./, "");
  } catch {
    return contact;
  }
};

const ProjectDetailsPage = async ({ params }: Props) => {
  const { id } = await params;
  const project = await getPublicProjectById(id);
  if (!project) notFound();

  const delivered = project.status === "delivered";
  const year = project.createdAt
    ? new Date(project.createdAt).getFullYear()
    : null;
  const contact = /^(https?:\/\/|[^\s@]+@[^\s@]+\.[^\s@]+$)/.test(
    project.contact,
  )
    ? project.contact
    : "";

  const facts: { label: string; value: React.ReactNode }[] = [
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
    { label: "Service", value: project.category },
    ...(year && !Number.isNaN(year)
      ? [{ label: "Year", value: String(year) }]
      : []),
    {
      label: "Status",
      value: (
        <span
          className={cn("flex items-center gap-2", delivered && "text-brand")}
        >
          <span
            aria-hidden
            className={cn(
              "size-2 rounded-full",
              delivered
                ? "bg-brand motion-safe:animate-glow-pulse"
                : "border border-body",
            )}
          />
          {delivered ? "Delivered" : "Ongoing"}
        </span>
      ),
    },
  ];

  const paragraphs = project.description.split(/\n{2,}/).filter(Boolean);
  // Lead line: the summary, else the first sentence of the description.
  const lead =
    project.summary || project.description.match(/^.*?[.!?](\s|$)/)?.[0] || "";

  return (
    <main>
      <header className="bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(110,170,10,0.4),transparent_70%)] px-4 pt-32 sm:px-6 sm:pt-44">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" data-reveal="fade">
            <ol className="flex min-w-0 items-center gap-2 text-xs font-medium tracking-wider text-body uppercase sm:text-sm">
              <li className="shrink-0">
                <Link
                  href="/portfolio"
                  className="transition-colors hover:text-brand"
                >
                  Portfolio
                </Link>
              </li>
              {project.client && (
                <li className="flex min-w-0 shrink items-center gap-2">
                  <ChevronRight className="size-3 shrink-0" aria-hidden />
                  <span className="truncate">{project.client}</span>
                </li>
              )}
              <li
                aria-current="page"
                className="flex min-w-0 items-center gap-2 text-brand"
              >
                <ChevronRight
                  className="size-3 shrink-0 text-body"
                  aria-hidden
                />
                <span className="truncate">{project.title}</span>
              </li>
            </ol>
          </nav>

          <div className="mt-8 flex flex-col items-center gap-4 text-center">
            <span
              data-reveal
              className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-panel px-3 py-1 text-xs font-medium tracking-wider text-brand uppercase sm:text-sm"
            >
              <span className="size-2 rounded-full bg-brand motion-safe:animate-glow-pulse" />
              {delivered ? "Case Study" : "In Development"}
            </span>
            <h1
              data-reveal
              style={delay(80)}
              className="type-h1 text-zinc-100 text-balance"
            >
              {project.title}
            </h1>
            {lead && (
              <p
                data-reveal
                style={delay(160)}
                className="max-w-2xl text-base leading-relaxed text-body sm:text-lg"
              >
                {lead}
              </p>
            )}
            <div
              data-reveal
              style={delay(220)}
              className="mt-4 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row"
            >
              <Button
                asChild
                variant="brand"
                size="xl"
                className="group"
              >
                <Link href="/contact">
                  Start a Similar Project
                  <ArrowRight className="transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline-dark"
                size="xl"
              >
                <Link href="/portfolio">View More Work</Link>
              </Button>
            </div>
          </div>

          <div
            data-reveal="scale"
            style={delay(260)}
            className="relative mt-20 lg:mt-30"
          >
            <div
              aria-hidden
              className="absolute inset-0 rounded-xl bg-brand/20 opacity-50 blur-2xl"
            />
            <div className="relative aspect-16/10 overflow-hidden rounded-xl border border-white/10 bg-panel shadow-2xl shadow-black/25">
              <ProjectCover
                src={project.coverImage}
                title={project.title}
                sizes="(max-width: 896px) 100vw, 896px"
                priority
                large
              />
              <div className="absolute inset-0 bg-surface/30" />
            </div>
          </div>
        </div>
      </header>

      <section
        aria-label="Project facts"
        className="px-4 pt-20 sm:px-6 lg:pt-30"
      >
        <dl
          className={cn(
            "mx-auto grid max-w-260 gap-6 sm:grid-cols-2",
            facts.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {facts.map((f, i) => (
            <div key={f.label} data-reveal style={delay(i * 80)}>
              <div className="flex h-full flex-col gap-2 rounded-lg border border-white/5 bg-panel p-6 transition duration-300 hover:border-brand/40 motion-safe:hover:-translate-y-1">
                <dt className="text-sm font-medium tracking-wider text-body uppercase">
                  {f.label}
                </dt>
                <dd className="text-lg font-medium text-white">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-label="Project story"
        className="mx-auto grid max-w-5xl gap-14 px-4 py-20 sm:px-10 md:grid-cols-2 md:gap-20 lg:py-30"
      >
        <div data-reveal="left" className="relative">
          <span
            aria-hidden
            className="absolute top-2 -left-6 h-12 w-1 bg-white/15"
          />
          <h2 className="font-heading text-base font-medium text-white">
            The Project
          </h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-body">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div data-reveal="right" style={delay(120)} className="relative">
          <span
            aria-hidden
            className="absolute top-2 -left-6 h-12 w-1 bg-brand"
          />
          <h2 className="font-heading text-base font-medium text-white">
            Our Role
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-body">
            {delivered
              ? "ShafaCode handled this project end to end: product and UI/UX design, development, testing and deployment, with support after launch."
              : "This project is in active development. ShafaCode is handling design, development and testing in short, reviewable iterations with the client."}
          </p>
          {project.techStack.length > 0 && (
            <div className="mt-8">
              <h3 className="font-sans text-sm font-medium tracking-wider text-white uppercase">
                Tech stack
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-panel px-3 py-1 text-sm text-body"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {/* Only public web links (site, page); a client's email stays private. */}
          {contact.startsWith("http") && (
            <p className="mt-6 text-sm text-body">
              Project link:{" "}
              <a
                href={contactHref(contact)}
                {...(contact.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-medium text-brand underline-offset-4 hover:underline"
              >
                {contactLabel(contact)}
              </a>
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default ProjectDetailsPage;
