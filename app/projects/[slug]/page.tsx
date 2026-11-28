import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaCode, FaExternalLinkAlt } from "react-icons/fa";
import { anton } from "@/lib/fonts";
import { projects } from "@/lib/projects";
import ImageCarousel from "@/components/image-carousel";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-black bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.25),transparent_60%)] px-8 py-10 text-white md:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link
            href="/#proyek"
            className="flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-2.5 font-semibold transition-colors hover:border-red-600"
          >
            <FaArrowLeft /> Back
          </Link>
          <span className="text-neutral-500">Projects</span>
          <span className="text-neutral-600">›</span>
          <span className="font-medium">{project.title}</span>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          {/* Kiri: penjelasan */}
          <div>
            <h1
              className={`${anton.className} text-5xl uppercase leading-none md:text-7xl`}
            >
              {project.title}
              <span className="text-red-500">.</span>
            </h1>

            <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-300">
              {project.details.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <h2 className="mt-10 flex items-center gap-2 text-2xl font-bold">
              <FaCode className="text-red-500" /> Technologies Used
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-xl border border-neutral-800 bg-neutral-900/50 px-4 py-2.5 text-sm font-semibold"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold transition-colors hover:bg-red-500"
              >
                Lihat proyek <FaExternalLinkAlt />
              </a>
            )}
          </div>

          {/* Kanan: carousel gambar */}
          <ImageCarousel images={project.images} title={project.title} />
        </div>
      </div>
    </main>
  );
}