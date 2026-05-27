"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  GraduationCap,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { PageTransition } from "@/components/motion-primitives";
import { faculties } from "@/lib/mock-data";
import { saveUser } from "@/lib/storage";

type AuthMode = "login" | "register";

const majors = faculties.flatMap((faculty) => faculty.majors);

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [major, setMajor] = useState(majors[0] ?? "Ilmu Komputer");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const isRegister = mode === "register";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.includes("@") || password.length < 6) {
      setError("Gunakan email kampus valid dan password minimal 6 karakter.");
      return;
    }

    const fallbackName = email.split("@")[0]?.replace(/[._-]/g, " ") || "Mahasiswa";
    saveUser({
      name: isRegister ? name || fallbackName : name || fallbackName,
      email,
      major,
    });
    router.push("/dashboard");
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#09090B] px-5 py-8 text-white sm:px-8">
        <div className="premium-grid pointer-events-none fixed inset-0" />
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="hidden lg:block">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#A3E635] font-black text-[#09090B]">
                a
              </span>
              <span className="text-2xl font-semibold">acads</span>
            </Link>
            <h1 className="mt-12 max-w-xl text-6xl font-semibold leading-[0.98] tracking-normal">
              Akses belajar yang terasa seperti produk premium.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-400">
              Session login, katalog, dan transaksi premium disimpan sementara
              di LocalStorage untuk simulasi MVP yang mulus.
            </p>
            <div className="mt-10 grid max-w-lg grid-cols-2 gap-4">
              {[
                ["LocalStorage", "Persistence"],
                ["Framer Motion", "Interactions"],
              ].map(([title, label]) => (
                <div
                  key={title}
                  className="rounded-3xl border border-[#27272A] bg-[#18181B]/70 p-5"
                >
                  <BookOpenCheck className="h-5 w-5 text-[#A3E635]" />
                  <p className="mt-6 font-semibold text-white">{title}</p>
                  <p className="mt-1 text-sm text-zinc-500">{label}</p>
                </div>
              ))}
            </div>
          </section>

          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="acads-card mx-auto w-full max-w-xl rounded-[2rem] p-5 sm:p-8"
          >
            <Link href="/" className="mb-8 flex items-center gap-3 lg:hidden">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#A3E635] font-black text-[#09090B]">
                a
              </span>
              <span className="text-xl font-semibold">acads</span>
            </Link>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#09090B] px-3 py-1.5 text-sm font-semibold text-zinc-300">
                <GraduationCap className="h-4 w-4 text-[#A3E635]" />
                {isRegister ? "Buat akun mahasiswa" : "Masuk kembali"}
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-normal text-white">
                {isRegister ? "Register acads" : "Login acads"}
              </h2>
              <p className="mt-3 text-zinc-400">
                {isRegister
                  ? "Isi profil awal untuk membuka dashboard pembelajaran."
                  : "Gunakan email kampus untuk melanjutkan simulasi belajar."}
              </p>
            </div>

            <form onSubmit={submit} className="mt-8 space-y-4">
              {isRegister ? (
                <label className="block">
                  <span className="text-sm font-semibold text-zinc-300">Nama</span>
                  <span className="mt-2 flex items-center gap-3 rounded-2xl border border-[#27272A] bg-[#09090B] px-4 py-3 focus-within:border-[#A3E635]">
                    <UserRound className="h-5 w-5 text-zinc-500" />
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="w-full bg-transparent text-white outline-none placeholder:text-zinc-600"
                      placeholder="Nama lengkap"
                    />
                  </span>
                </label>
              ) : null}

              <label className="block">
                <span className="text-sm font-semibold text-zinc-300">
                  Email Kampus
                </span>
                <span className="mt-2 flex items-center gap-3 rounded-2xl border border-[#27272A] bg-[#09090B] px-4 py-3 focus-within:border-[#A3E635]">
                  <Mail className="h-5 w-5 text-zinc-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full bg-transparent text-white outline-none placeholder:text-zinc-600"
                    placeholder="nama@student.ac.id"
                    required
                  />
                </span>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-zinc-300">Jurusan</span>
                <select
                  value={major}
                  onChange={(event) => setMajor(event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-[#27272A] bg-[#09090B] px-4 text-white outline-none focus:border-[#A3E635]"
                >
                  {majors.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-zinc-300">Password</span>
                <span className="mt-2 flex items-center gap-3 rounded-2xl border border-[#27272A] bg-[#09090B] px-4 py-3 focus-within:border-[#A3E635]">
                  <LockKeyhole className="h-5 w-5 text-zinc-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full bg-transparent text-white outline-none placeholder:text-zinc-600"
                    placeholder="Minimal 6 karakter"
                    required
                  />
                </span>
              </label>

              {error ? (
                <p className="rounded-2xl border border-orange-500/30 bg-orange-500/10 px-4 py-3 text-sm font-medium text-orange-200">
                  {error}
                </p>
              ) : null}

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A3E635] font-bold text-[#09090B] hover:bg-[#BEF264]"
              >
                {isRegister ? "Buat akun & masuk" : "Masuk dashboard"}
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-zinc-500">
              {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
              <Link
                href={isRegister ? "/login" : "/register"}
                className="font-semibold text-[#A3E635] hover:text-[#BEF264]"
              >
                {isRegister ? "Login" : "Register"}
              </Link>
            </p>
          </motion.section>
        </div>
      </main>
    </PageTransition>
  );
}
