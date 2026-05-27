import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  GraduationCap,
  Layers3,
  PlayCircle,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react";
import { MarketingNavbar } from "@/components/marketing-navbar";
import { FadeUp, LiftCard, PageTransition, Stagger } from "@/components/motion-primitives";
import { faculties, testimonials } from "@/lib/mock-data";

const features = [
  {
    title: "Silabus per jurusan",
    description:
      "Kelas disusun mengikuti ritme mata kuliah inti, dari konsep pengantar sampai latihan menjelang ujian.",
    icon: BookOpenCheck,
  },
  {
    title: "Kuis dengan feedback",
    description:
      "Setiap materi punya evaluasi ringkas agar mahasiswa tahu bagian mana yang perlu diulang.",
    icon: Sparkles,
  },
  {
    title: "Premium tanpa friksi",
    description:
      "Simulasi checkout tersambung ke LocalStorage agar alur unlock kelas bisa diuji end-to-end.",
    icon: Layers3,
  },
];

export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen overflow-hidden bg-[#09090B] text-white">
        <MarketingNavbar />

        <section className="relative px-5 pb-24 pt-14 sm:px-8 lg:px-12">
          <div className="premium-grid pointer-events-none absolute inset-0" />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <Stagger className="pt-8 sm:pt-16">
              <FadeUp>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#18181B]/80 px-4 py-2 text-sm font-medium text-zinc-300">
                  <GraduationCap className="h-4 w-4 text-[#A3E635]" />
                  Platform mata kuliah spesifik untuk mahasiswa kampus
                </div>
              </FadeUp>
              <FadeUp>
                <h1 className="mt-8 max-w-5xl text-6xl font-semibold leading-[0.95] tracking-normal text-white sm:text-7xl lg:text-8xl">
                  Belajar kuliah, dibuat lebih tajam.
                </h1>
              </FadeUp>
              <FadeUp>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
                  acads menyatukan video, rangkuman, kuis, dan unlock premium
                  dalam pengalaman belajar yang rapi, cepat, dan fokus.
                </p>
              </FadeUp>
              <FadeUp>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/register"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A3E635] px-7 font-bold text-[#09090B] hover:bg-[#BEF264]"
                  >
                    Mulai sekarang
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/dashboard"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#27272A] bg-[#18181B]/70 px-7 font-semibold text-white hover:border-[#A3E635]/70"
                  >
                    <PlayCircle className="h-4 w-4 text-[#F97316]" />
                    Lihat katalog
                  </Link>
                </div>
              </FadeUp>
              <FadeUp>
                <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-[#27272A] pt-7">
                  {[
                    ["3", "Kelas inti"],
                    ["8", "Section siap"],
                    ["1", "Alur premium"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-4xl font-semibold text-white">{value}</p>
                      <p className="mt-2 text-sm text-zinc-500">{label}</p>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </Stagger>

            <LiftCard className="acads-card relative min-h-[520px] overflow-hidden rounded-[2rem] p-5">
              <div className="absolute right-8 top-8 h-32 w-32 rounded-full bg-[#A3E635]/15 blur-3xl" />
              <div className="absolute bottom-12 left-10 h-36 w-36 rounded-full bg-[#F97316]/10 blur-3xl" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-[#27272A] pb-5">
                  <div>
                    <p className="text-sm text-zinc-500">Studio belajar</p>
                    <h2 className="mt-1 text-2xl font-semibold">acads cockpit</h2>
                  </div>
                  <span className="rounded-full bg-[#A3E635] px-4 py-2 text-sm font-bold text-[#09090B]">
                    Live MVP
                  </span>
                </div>
                <div className="mt-6 space-y-3">
                  {[
                    ["Kalkulus I", "Limit dan Turunan", "Gratis", "38%"],
                    ["Struktur Data", "Array, Stack, Queue", "Premium", "0%"],
                    ["Aljabar Linear", "Matriks dan SPL", "Gratis", "22%"],
                  ].map(([course, topic, status, progress]) => (
                    <div
                      key={course}
                      className="rounded-2xl border border-[#27272A] bg-[#09090B]/72 p-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold text-white">{course}</p>
                          <p className="mt-1 text-sm text-zinc-500">{topic}</p>
                        </div>
                        <span className="rounded-full border border-[#27272A] px-3 py-1 text-xs font-semibold text-zinc-300">
                          {status}
                        </span>
                      </div>
                      <div className="mt-4 h-1.5 rounded-full bg-[#27272A]">
                        <div
                          className="orange-progress h-1.5 rounded-full"
                          style={{ width: progress }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid flex-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#A3E635] p-5 text-[#09090B]">
                    <UsersRound className="h-7 w-7" />
                    <p className="mt-12 text-4xl font-semibold">91%</p>
                    <p className="mt-2 text-sm font-semibold">
                      merasa lebih siap mengikuti kelas.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#27272A] bg-[#09090B]/72 p-5">
                    <Star className="h-7 w-7 fill-[#F97316] text-[#F97316]" />
                    <p className="mt-12 text-4xl font-semibold">4.8</p>
                    <p className="mt-2 text-sm text-zinc-500">
                      rating pengalaman belajar.
                    </p>
                  </div>
                </div>
              </div>
            </LiftCard>
          </div>
        </section>

        <section id="fitur" className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="font-semibold text-[#A3E635]">Sistem belajar</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-white sm:text-6xl">
              Minimal di permukaan, lengkap saat dipakai.
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <LiftCard key={feature.title} className="acads-card rounded-3xl p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A3E635] text-[#09090B]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-4 leading-7 text-zinc-400">
                      {feature.description}
                    </p>
                  </LiftCard>
                );
              })}
            </div>
          </div>
        </section>

        <section id="fakultas" className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-semibold text-[#F97316]">Fakultas & jurusan</p>
                <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-white sm:text-6xl">
                  Pilih jalur, buka materi, lanjut belajar.
                </h2>
              </div>
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 font-bold text-[#09090B] hover:bg-[#A3E635]"
              >
                Daftar sesuai jurusan
              </Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {faculties.map((faculty) => (
                <LiftCard key={faculty.name} className="acads-card rounded-3xl p-7">
                  <h3 className="text-3xl font-semibold text-white">{faculty.name}</h3>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {faculty.majors.map((major) => (
                      <span
                        key={major}
                        className="rounded-full border border-[#27272A] bg-[#09090B] px-4 py-2 text-sm font-medium text-zinc-300"
                      >
                        {major}
                      </span>
                    ))}
                  </div>
                </LiftCard>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="font-semibold text-[#A3E635]">Bukti pengalaman</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-white sm:text-6xl">
              Belajar terasa tenang saat semua ada di satu tempat.
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <LiftCard key={item.name} className="acads-card rounded-3xl p-7">
                  <div className="flex gap-1 text-[#F97316]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-6 leading-8 text-zinc-300">
                    &quot;{item.quote}&quot;
                  </blockquote>
                  <figcaption className="mt-7 border-t border-[#27272A] pt-5">
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="mt-1 text-sm text-zinc-500">{item.major}</p>
                  </figcaption>
                </LiftCard>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
