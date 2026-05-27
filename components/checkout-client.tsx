"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Banknote, CheckCircle2, Clock3, QrCode } from "lucide-react";
import { PageTransition } from "@/components/motion-primitives";
import { formatRupiah, getCourse, getFirstSection, getSection } from "@/lib/mock-data";
import { markCourseOwned } from "@/lib/storage";
import { useAcadsUser, useHydrated } from "@/lib/use-acads-storage";

type PaymentMethod = "qris" | "mandiri" | "bca";

const methods: Array<{ value: PaymentMethod; label: string; icon: typeof QrCode }> = [
  { value: "qris", label: "QRIS", icon: QrCode },
  { value: "mandiri", label: "VA Mandiri", icon: Banknote },
  { value: "bca", label: "VA BCA", icon: Banknote },
];

export function CheckoutClient({
  courseId,
  sectionId,
}: {
  courseId: string;
  sectionId: string;
}) {
  const router = useRouter();
  const [method, setMethod] = useState<PaymentMethod>("qris");
  const [seconds, setSeconds] = useState(15 * 60);
  const hydrated = useHydrated();
  const user = useAcadsUser();

  const course = getCourse(courseId);
  const fallback = course ? getFirstSection(course) : undefined;
  const section = course ? getSection(course, sectionId) ?? fallback : undefined;

  useEffect(() => {
    if (hydrated && !user) {
      router.replace("/login");
    }
  }, [hydrated, router, user]);

  useEffect(() => {
    if (method !== "qris") return;
    const timer = window.setInterval(() => {
      setSeconds((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [method]);

  const countdown = useMemo(() => {
    const minute = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const second = (seconds % 60).toString().padStart(2, "0");
    return `${minute}:${second}`;
  }, [seconds]);

  function completePayment() {
    if (!course || !section) return;
    markCourseOwned(course.id);
    router.push(`/course/${course.id}/${section.id}`);
  }

  if (!course || !section) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#09090B] px-5 text-white">
        <div className="acads-card max-w-md rounded-3xl p-6 text-center">
          <h1 className="text-2xl font-semibold">Tagihan tidak ditemukan</h1>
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
          Menyiapkan checkout...
        </div>
      </main>
    );
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#09090B] text-white">
        <header className="border-b border-[#27272A] bg-[#09090B]/84 px-5 py-4 backdrop-blur-xl sm:px-8">
          <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <Link
              href={`/course/${course.id}/${section.id}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#27272A] px-4 font-semibold text-zinc-300 hover:border-[#A3E635]/70 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali
            </Link>
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#A3E635] font-black text-[#09090B]">
                a
              </span>
              <span className="hidden text-xl font-semibold sm:block">acads</span>
            </Link>
          </nav>
        </header>

        <section className="px-5 py-10 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_420px]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="acads-card rounded-[2rem] p-6 sm:p-8"
            >
              <p className="text-sm font-semibold text-[#A3E635]">
                Simulasi checkout
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-normal sm:text-6xl">
                Bayar akses premium.
              </h1>
              <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
                Pilih metode pembayaran, selesaikan simulasi, lalu kembali ke
                player dengan akses terbuka.
              </p>

              <div className="mt-8 rounded-3xl border border-[#27272A] bg-[#09090B] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-zinc-500">Kelas premium</p>
                    <p className="mt-2 text-2xl font-semibold">{course.title}</p>
                    <p className="mt-1 text-sm text-zinc-500">{section.title}</p>
                  </div>
                  <span className="rounded-full bg-[#F97316] px-3 py-1 text-xs font-bold text-[#09090B]">
                    Premium
                  </span>
                </div>
                <div className="mt-6 border-t border-[#27272A] pt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Total</span>
                    <span className="text-3xl font-semibold">
                      {formatRupiah(course.price)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-semibold">Metode pembayaran</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {methods.map((item) => {
                    const Icon = item.icon;
                    const active = method === item.value;
                    return (
                      <motion.button
                        key={item.value}
                        type="button"
                        onClick={() => setMethod(item.value)}
                        whileHover={{ y: -4 }}
                        className={[
                          "min-h-28 rounded-3xl border p-5 text-left",
                          active
                            ? "border-[#A3E635] bg-[#A3E635]/10 lime-glow"
                            : "border-[#27272A] bg-[#09090B] hover:border-[#A3E635]/50",
                        ].join(" ")}
                      >
                        <Icon
                          className={[
                            "h-6 w-6",
                            active ? "text-[#A3E635]" : "text-zinc-500",
                          ].join(" ")}
                        />
                        <p className="mt-4 font-semibold text-white">{item.label}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            <aside className="acads-card h-fit rounded-[2rem] p-6 sm:p-8">
              {method === "qris" ? (
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-2xl font-semibold">QRIS</h2>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#09090B] px-3 py-2 text-sm font-semibold text-[#F97316]">
                      <Clock3 className="h-4 w-4" />
                      {countdown}
                    </span>
                  </div>
                  <div className="mx-auto mt-7 grid aspect-square w-full max-w-72 grid-cols-9 gap-1 rounded-[2rem] border border-[#27272A] bg-[#09090B] p-5">
                    {Array.from({ length: 81 }).map((_, index) => {
                      const active =
                        index % 4 === 0 ||
                        index % 9 === 0 ||
                        [10, 11, 19, 41, 53, 61, 62, 70].includes(index);
                      return (
                        <span
                          key={index}
                          className={[
                            "rounded-sm",
                            active ? "bg-[#A3E635]" : "bg-[#27272A]",
                          ].join(" ")}
                        />
                      );
                    })}
                  </div>
                  <p className="mt-6 text-center text-sm leading-6 text-zinc-500">
                    QR Code simulasi untuk menguji alur transaksi premium.
                  </p>
                </div>
              ) : (
                <div>
                  <h2 className="text-2xl font-semibold">
                    {method === "mandiri" ? "VA Mandiri" : "VA BCA"}
                  </h2>
                  <div className="mt-7 rounded-3xl border border-[#27272A] bg-[#09090B] p-5">
                    <p className="text-sm text-zinc-500">Virtual Account</p>
                    <p className="mt-3 text-3xl font-semibold tracking-normal">
                      {method === "mandiri" ? "88908 2401 7781" : "70012 2401 7781"}
                    </p>
                  </div>
                  <p className="mt-6 text-sm leading-6 text-zinc-500">
                    Tombol simulasi akan langsung menandai kelas sebagai terbeli
                    di LocalStorage.
                  </p>
                </div>
              )}

              <motion.button
                type="button"
                onClick={completePayment}
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(163,230,53,0.28)",
                    "0 0 0 12px rgba(163,230,53,0)",
                  ],
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                whileTap={{ scale: 0.98 }}
                className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A3E635] font-bold text-[#09090B] hover:bg-[#BEF264]"
              >
                <CheckCircle2 className="h-5 w-5" />
                [Simulasi] Bayar
              </motion.button>
            </aside>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
