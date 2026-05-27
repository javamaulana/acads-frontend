"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import type { PlyrOptions, PlyrSource } from "plyr-react";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  LockKeyhole,
  Play,
} from "lucide-react";
import { InteractiveQuiz } from "@/components/interactive-quiz";
import { PageTransition } from "@/components/motion-primitives";
import { formatRupiah, getCourse, getFirstSection, getSection } from "@/lib/mock-data";
import {
  useAcadsUser,
  useHydrated,
  useOwnedCourseIds,
} from "@/lib/use-acads-storage";

type Tab = "deskripsi" | "pdf" | "kuis";

const playerOptions: PlyrOptions = {
  controls: ["play-large", "play", "progress", "current-time", "mute", "volume", "fullscreen"],
  keyboard: { focused: true, global: false },
  tooltips: { controls: true, seek: true },
};

const PlyrPlayer = dynamic(
  () => import("plyr-react").then((module) => module.Plyr),
  {
    ssr: false,
    loading: () => (
      <div className="grid aspect-video place-items-center rounded-[1.25rem] bg-black text-sm font-semibold text-zinc-500">
        Menyiapkan player...
      </div>
    ),
  },
);

export function CourseViewer({
  courseId,
  sectionId,
}: {
  courseId: string;
  sectionId: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("deskripsi");
  const hydrated = useHydrated();
  const user = useAcadsUser();
  const owned = useOwnedCourseIds();

  const course = getCourse(courseId);
  const fallback = course ? getFirstSection(course) : undefined;
  const section = course ? getSection(course, sectionId) ?? fallback : undefined;

  useEffect(() => {
    if (hydrated && !user) {
      router.replace("/login");
    }
  }, [hydrated, router, user]);

  const hasAccess = Boolean(
    course && (course.status === "free" || owned.includes(course.id)),
  );

  const playerSource: PlyrSource | null = section
    ? {
        type: "video",
        sources: [
          {
            src: section.videoUrl,
            type: "video/mp4",
            size: 720,
          },
        ],
      }
    : null;

  const currentPath = useMemo(
    () => (course && section ? `/course/${course.id}/${section.id}` : "/dashboard"),
    [course, section],
  );

  if (!course || !section) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#09090B] px-5 text-white">
        <div className="acads-card max-w-md rounded-3xl p-6 text-center">
          <h1 className="text-2xl font-semibold">Materi tidak ditemukan</h1>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-[#A3E635] px-5 font-bold text-[#09090B]"
          >
            Kembali ke dashboard
          </Link>
        </div>
      </main>
    );
  }

  if (!hydrated || !user) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#09090B] px-5 text-white">
        <div className="rounded-2xl border border-[#27272A] bg-[#18181B] px-5 py-4 text-zinc-300">
          Membuka ruang belajar...
        </div>
      </main>
    );
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#09090B] text-white">
        <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/84 px-5 py-4 backdrop-blur-xl sm:px-8">
          <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#27272A] px-4 font-semibold text-zinc-300 hover:border-[#A3E635]/70 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </Link>
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#A3E635] font-black text-[#09090B]">
                a
              </span>
              <span className="hidden text-xl font-semibold sm:block">acads</span>
            </Link>
          </nav>
        </header>

        <section className="px-5 py-8 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#A3E635]">
                  {course.major}
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-normal sm:text-6xl">
                  {section.title}
                </h1>
                <p className="mt-4 max-w-3xl leading-8 text-zinc-400">
                  {course.title} | {course.lecturer}
                </p>
              </div>

              <div className="relative rounded-[1.75rem] border border-[#27272A] bg-black p-2">
                <div
                  className={[
                    "overflow-hidden rounded-[1.25rem]",
                    hasAccess ? "" : "pointer-events-none blur-sm brightness-50",
                  ].join(" ")}
                >
                  <PlyrPlayer
                    key={section.id}
                    source={playerSource}
                    options={playerOptions}
                  />
                </div>
                {hasAccess ? (
                  <div className="pointer-events-none absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
                    <Play className="h-4 w-4 text-[#A3E635]" />
                    Plyr player
                  </div>
                ) : (
                  <div className="absolute inset-2 grid place-items-center rounded-[1.25rem] bg-black/55 p-5 text-center backdrop-blur-sm">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="max-w-md rounded-3xl border border-[#27272A] bg-[#18181B]/95 p-7"
                    >
                      <LockKeyhole className="mx-auto h-10 w-10 text-[#A3E635]" />
                      <h2 className="mt-5 text-2xl font-semibold">
                        Materi premium acads
                      </h2>
                      <p className="mt-3 leading-7 text-zinc-400">
                        Unlock akses untuk membuka video, rangkuman, dan kuis
                        premium tanpa batas.
                      </p>
                      <Link
                        href={`/checkout/${course.id}/${section.id}`}
                        className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#A3E635] px-6 font-bold text-[#09090B] hover:bg-[#BEF264]"
                      >
                        Beli Akses Premium
                      </Link>
                    </motion.div>
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-[#27272A] bg-[#18181B]/70 p-2">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["deskripsi", "Deskripsi"],
                    ["pdf", "PDF"],
                    ["kuis", "Kuis"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setTab(value as Tab)}
                      className={[
                        "h-12 rounded-2xl text-sm font-bold",
                        tab === value
                          ? "bg-[#A3E635] text-[#09090B]"
                          : "text-zinc-400 hover:bg-[#27272A] hover:text-white",
                      ].join(" ")}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {tab === "deskripsi" ? (
                <motion.article
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="acads-card rounded-3xl p-6"
                >
                  <h2 className="text-2xl font-semibold">Tentang materi</h2>
                  <p className="mt-4 leading-8 text-zinc-400">{section.description}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {[
                      ["Durasi", section.duration],
                      ["Pengajar", course.lecturer],
                      [
                        "Status",
                        course.status === "free"
                          ? "Gratis"
                          : `Premium ${formatRupiah(course.price)}`,
                      ],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-[#27272A] bg-[#09090B] p-4"
                      >
                        <p className="text-sm text-zinc-500">{label}</p>
                        <p className="mt-1 font-semibold text-white">{value}</p>
                      </div>
                    ))}
                  </div>
                </motion.article>
              ) : null}

              {tab === "pdf" ? (
                <motion.article
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="acads-card rounded-3xl p-6"
                >
                  <FileText className="h-7 w-7 text-[#F97316]" />
                  <h2 className="mt-5 text-2xl font-semibold">Rangkuman PDF</h2>
                  <p className="mt-4 leading-8 text-zinc-400">
                    Unduh rangkuman singkat untuk mengulang definisi, rumus, dan
                    contoh soal sebelum kelas berikutnya.
                  </p>
                  <a
                    href={section.pdfUrl}
                    download
                    className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A3E635] px-6 font-bold text-[#09090B] hover:bg-[#BEF264]"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </motion.article>
              ) : null}

              {tab === "kuis" ? <InteractiveQuiz /> : null}
            </div>

            <aside className="h-fit rounded-3xl border border-[#27272A] bg-[#18181B]/70 p-5 xl:sticky xl:top-24">
              <div className="flex items-center gap-3">
                <BookOpenCheck className="h-6 w-6 text-[#A3E635]" />
                <h2 className="text-xl font-semibold">Kurikulum</h2>
              </div>
              <div className="mt-5 space-y-3">
                {course.chapters.map((chapter) => (
                  <details
                    key={chapter.title}
                    className="group rounded-2xl border border-[#27272A] bg-[#09090B] p-4"
                    open={chapter.sections.some((item) => item.id === section.id)}
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
                      {chapter.title}
                      <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                    </summary>
                    <div className="mt-3 space-y-2">
                      {chapter.sections.map((item) => (
                        <Link
                          key={item.id}
                          href={`/course/${course.id}/${item.id}`}
                          className={[
                            "flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm",
                            currentPath === `/course/${course.id}/${item.id}`
                              ? "bg-[#A3E635] font-bold text-[#09090B]"
                              : "bg-[#18181B] text-zinc-400 hover:text-white",
                          ].join(" ")}
                        >
                          <span>{item.title}</span>
                          {hasAccess ? <CheckCircle2 className="h-4 w-4" /> : null}
                        </Link>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </aside>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
