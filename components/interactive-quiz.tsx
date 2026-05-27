"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, RotateCcw, Trophy } from "lucide-react";

const questions = [
  {
    question: "Apa fungsi utama struktur data stack?",
    options: [
      "Menyimpan data dengan prinsip LIFO",
      "Mengurutkan data otomatis",
      "Menyimpan pasangan key-value",
    ],
    answer: 0,
    explanation:
      "Stack memakai prinsip Last In First Out, elemen terakhir yang masuk akan keluar lebih dulu.",
  },
  {
    question: "Pada limit fungsi, apa yang diamati?",
    options: [
      "Nilai fungsi hanya saat x sama dengan titik",
      "Perilaku fungsi saat x mendekati titik",
      "Jumlah semua nilai fungsi",
    ],
    answer: 1,
    explanation:
      "Limit melihat nilai yang didekati fungsi ketika variabel mendekati titik tertentu.",
  },
  {
    question: "Operasi baris elementer sering dipakai untuk apa?",
    options: [
      "Mencari turunan fungsi",
      "Menyelesaikan sistem persamaan linear",
      "Menghitung peluang kejadian",
    ],
    answer: 1,
    explanation:
      "Eliminasi Gauss memakai operasi baris elementer untuk menyederhanakan SPL.",
  },
];

export function InteractiveQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () =>
      questions.reduce(
        (total, item, index) => total + (answers[index] === item.answer ? 1 : 0),
        0,
      ),
    [answers],
  );

  function select(questionIndex: number, optionIndex: number) {
    if (submitted) return;
    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = optionIndex;
      return next;
    });
  }

  function reset() {
    setAnswers([]);
    setSubmitted(false);
  }

  return (
    <section className="acads-card rounded-3xl p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#A3E635]">Kuis interaktif</p>
          <h3 className="mt-1 text-2xl font-semibold text-white">
            Validasi pemahaman
          </h3>
        </div>
        {submitted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-4 py-2 font-bold text-[#09090B]"
          >
            <Trophy className="h-5 w-5" />
            Skor {score}/{questions.length}
          </motion.div>
        ) : null}
      </div>

      <div className="mt-6 space-y-5">
        {questions.map((item, questionIndex) => (
          <div
            key={item.question}
            className="rounded-3xl border border-[#27272A] bg-[#09090B] p-4"
          >
            <p className="font-semibold text-white">
              {questionIndex + 1}. {item.question}
            </p>
            <div className="mt-4 grid gap-2">
              {item.options.map((option, optionIndex) => {
                const picked = answers[questionIndex] === optionIndex;
                const correct = submitted && item.answer === optionIndex;
                const wrong = submitted && picked && item.answer !== optionIndex;
                return (
                  <motion.button
                    whileHover={{ x: submitted ? 0 : 4 }}
                    key={option}
                    type="button"
                    onClick={() => select(questionIndex, optionIndex)}
                    className={[
                      "min-h-12 rounded-2xl border px-4 py-3 text-left text-sm font-medium",
                      picked
                        ? "border-[#A3E635] bg-[#A3E635]/10 text-white"
                        : "border-[#27272A] bg-[#18181B] text-zinc-300",
                      correct ? "border-[#A3E635] bg-[#A3E635]/15 text-[#D9F99D]" : "",
                      wrong ? "border-[#F97316] bg-[#F97316]/10 text-orange-200" : "",
                    ].join(" ")}
                  >
                    {option}
                  </motion.button>
                );
              })}
            </div>
            {submitted ? (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 rounded-2xl border border-[#27272A] bg-[#18181B] px-4 py-3 text-sm leading-6 text-zinc-400"
              >
                <span className="font-semibold text-white">Pembahasan:</span>{" "}
                {item.explanation}
              </motion.p>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          disabled={answers.length < questions.length || submitted}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A3E635] px-6 font-bold text-[#09090B] hover:bg-[#BEF264] disabled:cursor-not-allowed disabled:bg-[#27272A] disabled:text-zinc-500"
        >
          <CheckCircle2 className="h-4 w-4" />
          Submit
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#27272A] px-6 font-semibold text-zinc-300 hover:border-[#A3E635]/70 hover:text-white"
        >
          <RotateCcw className="h-4 w-4" />
          Ulangi
        </button>
      </div>
    </section>
  );
}
