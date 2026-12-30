import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS } from "@/content/projects";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SampleReelGallery } from "@/components/work/SampleReelGallery";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found — HVD" };
  return {
    title: `${project.title} — HVD`,
    description: project.description,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const hasDetails =
    project.objective ||
    project.approach ||
    project.deliverables.length > 0 ||
    project.results;

  return (
    <>
      <main
        id="main-content"
        data-header-theme="cream"
        className="hvd-main-sheet hvd-page-enter min-h-screen bg-cream pt-[120px] pb-24 text-charcoal"
      >
        <div className="hvd-container">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.08em] text-charcoal uppercase underline-offset-4 hover:underline"
          >
            ← Back to Work
          </Link>

          <div className="mt-8">
            <span className="inline-block rounded-full bg-charcoal px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-cream uppercase">
              {project.category}
            </span>
          </div>

          <h1 className="hvd-display-section mt-5 text-charcoal">
            {project.title}
          </h1>

          {project.description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal/85 md:text-xl">
              {project.description}
            </p>
          )}

          {project.video ? (
            <div className="mt-10 flex justify-center">
              <div
                className={`relative w-full overflow-hidden rounded-[22px] border-2 border-charcoal bg-black shadow-[9px_9px_0_0_#1A1A1A] ${
                  project.aspect === "landscape"
                    ? "aspect-[16/9] max-w-[960px]"
                    : "aspect-[9/16] max-h-[78vh] max-w-[420px]"
                }`}
              >
                <video
                  src={project.video}
                  poster={project.thumbnail}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={project.title}
                  className="h-full w-full bg-black object-contain"
                />
              </div>
            </div>
          ) : project.driveId ? (
            <div className="mt-10 flex justify-center">
              <div className="relative aspect-[9/16] max-h-[78vh] w-full max-w-[420px] overflow-hidden rounded-[22px] border-2 border-charcoal bg-black shadow-[9px_9px_0_0_#1A1A1A]">
                <iframe
                  src={`https://drive.google.com/file/d/${project.driveId}/preview`}
                  title={project.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : (
            <div
              className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-xl bg-charcoal"
              style={{ viewTransitionName: `work-${project.slug}` }}
            >
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1440px) 92vw, 1280px"
                className="object-cover"
              />
            </div>
          )}

          {/* Real HVD Drive sample reels for this category */}
          {project.samples && project.samples.length > 0 && (
            <SampleReelGallery samples={project.samples} />
          )}

          {/* Only populated case-study fields render; unknown values stay hidden */}
          {hasDetails && (
            <div className="mt-14 grid grid-cols-1 gap-10 border-t-2 border-charcoal pt-10 md:grid-cols-2">
              {project.objective && (
                <div>
                  <h2 className="font-mono text-xs font-semibold tracking-[0.08em] text-charcoal/70 uppercase">
                    Objective
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-charcoal">
                    {project.objective}
                  </p>
                </div>
              )}

              {project.approach && (
                <div>
                  <h2 className="font-mono text-xs font-semibold tracking-[0.08em] text-charcoal/70 uppercase">
                    Approach
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-charcoal">
                    {project.approach}
                  </p>
                </div>
              )}

              {project.deliverables.length > 0 && (
                <div>
                  <h2 className="font-mono text-xs font-semibold tracking-[0.08em] text-charcoal/70 uppercase">
                    Deliverables
                  </h2>
                  <ul className="mt-3 space-y-2 text-base text-charcoal">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.results && (
                <div>
                  <h2 className="font-mono text-xs font-semibold tracking-[0.08em] text-charcoal/70 uppercase">
                    Results
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-charcoal">
                    {project.results}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t-2 border-charcoal pt-8">
            <MagneticButton
              href="/#work"
              className="border-2 border-charcoal px-6 py-3 font-mono text-xs font-semibold tracking-[0.08em] text-charcoal uppercase hover:bg-charcoal hover:text-cream"
            >
              ← All work
            </MagneticButton>
            <MagneticButton
              href="/#contact"
              className="border-2 border-charcoal bg-charcoal px-6 py-3 font-mono text-xs font-semibold tracking-[0.08em] text-cream uppercase hover:border-orange hover:bg-orange hover:text-black"
            >
              Start a project →
            </MagneticButton>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
