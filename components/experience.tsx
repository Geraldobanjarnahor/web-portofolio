"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { anton } from "@/lib/fonts";
import { FaCode, FaAward, FaBriefcase, FaExternalLinkAlt, FaTimes, FaPaintBrush } from "react-icons/fa";

const tabs = [
  { id: "projects", label: "Projects", Icon: FaCode },
  { id: "design", label: "Design", Icon: FaPaintBrush },
  { id: "certificates", label: "Certificates & Training", Icon: FaAward },
  { id: "work", label: "Work", Icon: FaBriefcase },
];

import Link from "next/link";
import { projects } from "@/lib/projects";

const designs = [
  { alt: "Desain 1", image: "/design/dsgn1.jpg" },
  { alt: "Desain 2", image: "/design/dsgn2.jpg" },
];

const certificates = [
  { alt: "Sertifikat 1", image: "/sertf/25-bnsp.jpg" },
  { alt: "Sertifikat 2", image: "/sertf/25-excel-time.jpg" },
  { alt: "Sertifikat 3", image: "/sertf/24-design-time.jpg" },
  { alt: "Sertifikat 4", image: "/sertf/23-pemrograman-time.jpeg" },
];

const work = [
  {
    role: "Event Organizer",
    place: "Kopi Fest Indonesia by Otten - TOP Event Organizer",
    type: "Freelance",
    period: "2024, 2025, 2026",
    points: [
      "Menangani keluhan dan pertanyaan pengunjung dengan komunikasi yang baik.",
      "Mampu bekerja di bawah tekanan dengan tenggat waktu yang ketat.",
      "Berkoordinasi dengan tim untuk memastikan kelancaran operasional acara dari persiapan hingga selesai.",
    ],
    photos: [
      "/work/kfest/1.jpeg",
      "/work/kfest/2.jpeg",
      "/work/kfest/3.jpeg",
      "/work/kfest/4.jpeg",
      "/work/kfest/5.jpeg",
    ] as string[],
  },
  {
    role: "Event Organizer",
    place: "Inaugural Malaysia - Indonesia International GP Symposium - TOP Event Organizer",
    type: "Freelance",
    period: "2024",
    points: [
      "Membantu koordinasi dan registrasi peserta berskala internasional dengan standar pelayanan profesional.",
      "Berkomunikasi dengan peserta dan pihak terkait untuk menangani kebutuhan operasional di lapangan secara cepat dan efisien.",
    ],
    photos: [
      "/work/kpjcare/1.jpeg",
      "/work/kpjcare/2.jpeg",
      "/work/kpjcare/3.jpeg",
      "/work/kpjcare/4.jpeg",
      "/work/kpjcare/5.jpeg",
    ] as string[],
  }
];

function Cover({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-video w-full bg-neutral-800">
      {src ? (
        <Image src={src} alt={alt} fill className="object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-neutral-600">
          Gambar belum ada
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  const [active, setActive] = useState("projects");

    const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="proyek" className="bg-black px-8 py-8 md:px-16">
      <div className="mx-auto max-w-6xl">
        <h2
          className={`${anton.className} text-center text-6xl uppercase md:text-8xl`}
        >
          Experience<span className="text-red-500">.</span>
        </h2>

        {/* Tab */}
        <div className="mt-10 flex justify-center">
          <div className="flex flex-wrap justify-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-950 p-1.5">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setActive(id)}
                className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active === id
                    ? "bg-red-600 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Icon /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Isi tab */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {active === "projects" &&
            projects.map((p) => (
              <article
                key={p.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 transition-colors hover:border-red-600"
              >
                <Cover src={p.images[0] ?? ""} alt={p.title} />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
                    {p.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-neutral-700 px-4 py-2 text-sm font-semibold transition-colors hover:border-red-600 hover:text-red-500"
                  >
                    Details →
                  </Link>
                </div>
              </article>
            ))}

            {active === "design" &&
            designs.map((d) => (
              <button
                key={d.alt}
                onClick={() => d.image && setSelected(d.image)}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900"
              >
                {d.image ? (
                  <Image
                    src={d.image}
                    alt={d.alt}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-neutral-600">
                    Gambar belum ada
                  </div>
                )}
                <span className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Lihat desain <FaExternalLinkAlt />
                </span>
              </button>
            ))}

          {active === "certificates" &&
            certificates.map((c) => (
              <button
                key={c.alt}
                onClick={() => c.image && setSelected(c.image)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900"
              >
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-neutral-600">
                    Gambar belum ada
                  </div>
                )}
                <span className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Lihat sertifikat <FaExternalLinkAlt />
                </span>
              </button>
            ))}

            {active === "work" &&
            work.map((w) => {
              const photos: string[] = w.photos.length
                ? w.photos
                : Array(5).fill("");

              return (
                <article
                  key={w.role + w.period}
                  className="col-span-full grid gap-8 rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-colors hover:border-red-600 lg:grid-cols-2 lg:p-8"
                >
                  <div>
                    <p className="text-sm font-semibold tracking-widest text-red-500">
                      {w.period}
                    </p>
                    <h3
                      className={`${anton.className} mt-3 text-4xl uppercase leading-none`}
                    >
                      {w.role}
                    </h3>
                    {w.type && (
                      <span className="mt-3 inline-block rounded-full border border-red-600/60 bg-red-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-400">
                        {w.type}
                      </span>
                    )}
                    <p className="mt-2 text-neutral-400">{w.place}</p>
                    <ul className="mt-6 list-disc space-y-3 pl-5 text-neutral-300">
                      {w.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid h-72 grid-cols-6 grid-rows-[3fr_2fr] gap-3 md:h-96">
                    {photos.slice(0, 5).map((src, i) => (
                      <div
                        key={i}
                        className={`relative overflow-hidden rounded-xl bg-neutral-800 ${
                          i === 0 ? "col-span-4" : "col-span-2"
                        }`}
                      >
                        {src ? (
                          <Image
                            src={src}
                            alt={`${w.role} foto ${i + 1}`}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-neutral-600">
                            Foto belum ada
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            aria-label="Tutup"
            className="absolute right-6 top-6 text-3xl text-white transition-colors hover:text-red-500"
          >
            <FaTimes />
          </button>
          <Image
            src={selected}
            alt="Sertifikat"
            width={1600}
            height={1200}
            className="h-auto max-h-[90vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </section>
  );
}