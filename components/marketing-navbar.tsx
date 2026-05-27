"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, LayoutDashboard, LogIn, Menu, UserPlus, X } from "lucide-react";
import { useAcadsUser } from "@/lib/use-acads-storage";

const links = [
  { href: "/#fitur", label: "Fitur" },
  { href: "/#fakultas", label: "Fakultas" },
  { href: "/dashboard", label: "Katalog" },
];

export function MarketingNavbar() {
  const [open, setOpen] = useState(false);
  const isLoggedIn = Boolean(useAcadsUser());

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-[#27272A]/80 bg-[#09090B]/82 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-12"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#A3E635] font-black text-[#09090B]">
            a
          </span>
          <span className="text-xl font-semibold tracking-normal text-white">
            acads
          </span>
        </Link>

        <div className="hidden items-center rounded-full border border-[#27272A] bg-[#18181B]/70 p-1 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-5 py-2 text-sm font-medium text-zinc-400 hover:bg-[#27272A] hover:text-[#A3E635]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/login"
            className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-zinc-300 hover:bg-[#18181B] hover:text-white"
          >
            <LogIn className="h-4 w-4" />
            Login
          </Link>
          <Link
            href={isLoggedIn ? "/dashboard" : "/register"}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#A3E635] px-5 text-sm font-bold text-[#09090B] hover:bg-[#BEF264]"
          >
            {isLoggedIn ? (
              <LayoutDashboard className="h-4 w-4" />
            ) : (
              <UserPlus className="h-4 w-4" />
            )}
            {isLoggedIn ? "Dashboard" : "Register"}
          </Link>
        </div>

        <button
          type="button"
          aria-label="Buka navigasi"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272A] text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-4 max-w-7xl rounded-2xl border border-[#27272A] bg-[#18181B] p-3 md:hidden"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 hover:bg-[#27272A] hover:text-[#A3E635]"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#27272A] pt-3">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#27272A] font-semibold text-white"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
            <Link
              href={isLoggedIn ? "/dashboard" : "/register"}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#A3E635] font-bold text-[#09090B]"
            >
              <BookOpen className="h-4 w-4" />
              {isLoggedIn ? "Dashboard" : "Register"}
            </Link>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
