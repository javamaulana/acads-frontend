"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Home,
  LibraryBig,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react";
import { LiftCard, PageTransition } from "@/components/motion-primitives";
import { courses, formatRupiah, getFirstSection } from "@/lib/mock-data";
import { clearUser } from "@/lib/storage";
import {
  useAcadsUser,
  useHydrated,
  useOwnedCourseIds,
} from "@/lib/use-acads-storage";

const navItems = [
  { label: "Home", icon: Home },
  { label: "Katalog", icon: LibraryBig },
  { label: "Billing", icon: CreditCard },
  { label: "Settings", icon: Settings },
];

export default function DashboardPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useAcadsUser();
  const owned = useOwnedCourseIds();

  useEffect(() => {
    if (hydrated && !user) {
      router.replace("/login");
    }
  }, [hydrated, router, user]);

  function logout() {
    clearUser();
    router.push("/");
  }

  if (!hydrated || !user) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#09090B] px-5 text-white">
        <div className="rounded-2xl border border-[#27272A] bg-[#18181B] px-5 py-4 text-zinc-300">
          Menyiapkan dashboard acads...
        </div>
      </main>
    );
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#09090B] text-white lg:grid lg:grid-cols-[280px_1fr]">
        <aside className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/90 px-5 py-4 backdrop-blur-xl lg:h-screen lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
          <div className="flex items-center justify-between gap-4 lg:block">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#A3E635] font-black text-[#09090B]">
                a
              </span>
              <span className="text-xl font-semibold">acads</span>
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#27272A] px-4 text-sm font-semibold text-zinc-300 hover:border-[#A3E635]/70 hover:text-white lg:hidden"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>

          <nav className="mt-8 hidden space-y-2 lg:block">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={[
                    "flex h-12 w-full items-center gap-3 rounded-2xl px-4 text-left text-sm font-semibold",
                    index === 1
                      ? "bg-[#18181B] text-[#A3E635]"
                      : "text-zinc-500 hover:bg-[#18181B] hover:text-white",
                  ].join(" ")}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 hidden rounded-3xl border border-[#27272A] bg-[#18181B]/70 p-5 lg:block">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#27272A]">
              <UserRound className="h-6 w-6 text-[#A3E635]" />
            </div>
            <p className="mt-5 font-semibold">{user.name}</p>
            <p className="mt-1 text-sm text-zinc-500">{user.major}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#27272A] text-sm font-semibold text-zinc-300 hover:border-[#A3E635]/70 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </aside>

        <section className="px-5 py-8 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-[#27272A] bg-[#18181B]/70 p-6 sm:p-8"
            >
              <p className="text-sm font-semibold text-[#A3E635]">
                Dashboard mahasiswa
              </p>
              <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <h1 className="text-4xl font-semibold tracking-normal sm:text-6xl">
                    Halo, {user.name}
                  </h1>
                  <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
                    Pilih kelas, cek progres, lalu unlock materi premium saat
                    kamu siap masuk ke mode belajar fokus.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:min-w-80">
                  <div className="rounded-2xl border border-[#27272A] bg-[#09090B] p-4">
                    <p className="text-3xl font-semibold">{owned.length}</p>
                    <p className="mt-1 text-sm text-zinc-500">Premium terbeli</p>
                  </div>
                  <div className="rounded-2xl border border-[#27272A] bg-[#09090B] p-4">
                    <p className="text-3xl font-semibold">{courses.length}</p>
                    <p className="mt-1 text-sm text-zinc-500">Kelas tersedia</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="mt-10 flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-[#F97316]" />
              <h2 className="text-2xl font-semibold">Katalog kursus</h2>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {courses.map((course) => {
                const section = getFirstSection(course);
                const isOwned = course.status === "free" || owned.includes(course.id);
                const progress = isOwned ? Math.max(course.progress, 12) : 0;
                return (
                  <LiftCard
                    key={course.id}
                    className="acads-card flex min-h-[350px] flex-col rounded-3xl p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#27272A]">
                        <BookOpen className="h-6 w-6 text-[#A3E635]" />
                      </div>
                      <span
                        className={[
                          "rounded-full px-3 py-1 text-xs font-bold",
                          course.status === "free"
                            ? "bg-[#A3E635] text-[#09090B]"
                            : "bg-[#F97316] text-[#09090B]",
                        ].join(" ")}
                      >
                        {course.status === "free"
                          ? "Gratis"
                          : `Premium - ${formatRupiah(course.price)}`}
                      </span>
                    </div>
                    <h3 className="mt-7 text-2xl font-semibold">{course.title}</h3>
                    <p className="mt-2 text-sm font-medium text-zinc-500">
                      {course.major} | {course.lecturer}
                    </p>
                    <p className="mt-4 flex-1 leading-7 text-zinc-400">
                      {course.summary}
                    </p>
                    <div className="mt-6">
                      <div className="flex justify-between text-xs font-semibold text-zinc-500">
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-[#27272A]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="orange-progress h-2 rounded-full"
                        />
                      </div>
                    </div>
                    <Link
                      href={
                        isOwned
                          ? `/course/${course.id}/${section?.id ?? "intro"}`
                          : `/checkout/${course.id}/${section?.id ?? "intro"}`
                      }
                      className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#27272A] bg-[#09090B] font-bold text-white hover:border-[#A3E635]/70 hover:text-[#A3E635]"
                    >
                      {isOwned ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Buka kelas
                        </>
                      ) : (
                        <>
                          Unlock premium
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Link>
                  </LiftCard>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
